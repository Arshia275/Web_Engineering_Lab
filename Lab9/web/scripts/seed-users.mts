import { eq } from "drizzle-orm";
import { db } from "../db/client";
import { bookings, slots, users } from "../db/schema";
import { hashPassword } from "../lib/password";

const passwordHash = hashPassword("password123");

await db.insert(users).values([
  { name: "Sara", email: "sara@example.com", passwordHash, role: "student" },
  { name: "Omar", email: "omar@example.com", passwordHash, role: "student" },
  { name: "Ms Dar", email: "dar@example.com", passwordHash, role: "instructor" },
]);

const [sara] = await db.select().from(users).where(eq(users.email, "sara@example.com"));
const [omar] = await db.select().from(users).where(eq(users.email, "omar@example.com"));
const [tuesday] = await db.select().from(slots).where(eq(slots.day, "Tuesday"));
const [thursday] = await db.select().from(slots).where(eq(slots.day, "Thursday"));

await db.insert(bookings).values([
  { slotId: tuesday.id, student: "Sara", userId: sara.id },
  { slotId: thursday.id, student: "Omar", userId: omar.id },
]);

const rows = await db
  .select({ id: bookings.id, student: bookings.student, slot: bookings.slotId })
  .from(bookings);
console.table(rows);