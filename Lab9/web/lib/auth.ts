import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

export async function requireInstructor() {
  const user = await requireUser();
  if (user.role !== "instructor") notFound();
  return user;
}