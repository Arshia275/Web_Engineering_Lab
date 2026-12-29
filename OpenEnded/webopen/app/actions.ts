"use server";

import { notFound, redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { and, count, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { groupMembers, groups, users } from "@/db/schema";
import { hashPassword, verifyPassword } from "@/lib/password";
import { createSession, destroySession, getCurrentUser } from "@/lib/session";

export type FormState = { error?: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const text = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();

function parseId(value: string): number | null {
  if (!/^\d{1,9}$/.test(value)) return null;
  return Number(value);
}

function isUniqueViolation(e: unknown) {
  const cause = (e as { cause?: { code?: string } }).cause ?? (e as { code?: string });
  return cause?.code === "23505";
}

async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

/* ---------- accounts ---------- */

export async function register(_prev: FormState, fd: FormData): Promise<FormState> {
  const name = text(fd, "name");
  const email = text(fd, "email").toLowerCase();
  const password = String(fd.get("password") ?? "");

  if (!name || name.length > 50) return { error: "Name is required (at most 50 characters)." };
  if (!EMAIL.test(email) || email.length > 100) return { error: "Enter a valid email address." };
  if (password.length < 8 || password.length > 100) {
    return { error: "Password must be 8 to 100 characters." };
  }

  let userId: number;
  try {
    const [row] = await db
      .insert(users)
      .values({ name, email, passwordHash: hashPassword(password) })
      .returning({ id: users.id });
    userId = row.id;
  } catch (e) {
    if (isUniqueViolation(e)) return { error: "That email is already registered." };
    throw e;
  }
  await createSession(userId);
  redirect("/");
}

export async function login(_prev: FormState, fd: FormData): Promise<FormState> {
  const email = text(fd, "email").toLowerCase();
  const password = String(fd.get("password") ?? "");

  const [user] = await db.select().from(users).where(eq(users.email, email));
  // The same message for "no such user" and "wrong password".
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return { error: "Wrong email or password." };
  }
  await createSession(user.id);
  redirect("/");
}

export async function logout() {
  await destroySession();
  redirect("/");
}

/* ---------- groups ---------- */

export async function createGroup(_prev: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser(); // the owner comes from the session, never from the form

  const title = text(fd, "title");
  const course = text(fd, "course");
  const description = text(fd, "description");
  const seatsRaw = text(fd, "seatLimit");

  if (!title) return { error: "Title is required." };
  if (title.length < 3 || title.length > 80) return { error: "Title must be 3 to 80 characters." };
  if (!course) return { error: "Course is required." };
  if (course.length > 30) return { error: "Course must be at most 30 characters." };
  if (!description) return { error: "Description is required." };
  if (description.length > 500) return { error: "Description must be at most 500 characters." };
  if (!/^\d{1,3}$/.test(seatsRaw)) return { error: "Seats must be a whole number." };
  const seatLimit = Number(seatsRaw);
  if (seatLimit < 2 || seatLimit > 50) return { error: "Seats must be between 2 and 50." };

  const id = await db.transaction(async (tx) => {
    const [group] = await tx
      .insert(groups)
      .values({ title, course, description, seatLimit, ownerId: user.id })
      .returning({ id: groups.id });
    // The creator takes the first seat.
    await tx.insert(groupMembers).values({ groupId: group.id, userId: user.id });
    return group.id;
  });
  redirect(`/groups/${id}`);
}

class JoinError extends Error {}

export async function joinGroup(_prev: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser();
  const groupId = parseId(text(fd, "groupId"));
  if (groupId === null) return { error: "Group not found." };

  try {
    await db.transaction(async (tx) => {
      // Lock the group row so two students cannot take the last seat together.
      const [group] = await tx.select().from(groups).where(eq(groups.id, groupId)).for("update");
      if (!group) throw new JoinError("Group not found.");

      const [{ taken }] = await tx
        .select({ taken: count() })
        .from(groupMembers)
        .where(eq(groupMembers.groupId, groupId));
      if (taken >= group.seatLimit) throw new JoinError("This group is full.");

      await tx.insert(groupMembers).values({ groupId, userId: user.id });
    });
  } catch (e) {
    if (e instanceof JoinError) return { error: e.message };
    if (isUniqueViolation(e)) return { error: "You already joined this group." };
    throw e;
  }
  revalidatePath(`/groups/${groupId}`);
  return {};
}

export async function leaveGroup(fd: FormData) {
  const user = await requireUser();
  const groupId = parseId(text(fd, "groupId"));
  if (groupId === null) notFound();

  const [group] = await db.select().from(groups).where(eq(groups.id, groupId));
  if (!group) notFound();
  if (group.ownerId !== user.id) {
    await db
      .delete(groupMembers)
      .where(and(eq(groupMembers.groupId, groupId), eq(groupMembers.userId, user.id)));
  }
  revalidatePath(`/groups/${groupId}`);
}

export async function deleteGroup(fd: FormData) {
  const user = await requireUser();
  const groupId = parseId(text(fd, "groupId"));
  if (groupId === null) notFound();

  const [group] = await db.select().from(groups).where(eq(groups.id, groupId));
  // Ownership is checked here, not only by hiding the button.
  if (!group || group.ownerId !== user.id) notFound();

  await db.delete(groups).where(eq(groups.id, groupId)); // members are removed by ON DELETE CASCADE
  redirect("/");
}
