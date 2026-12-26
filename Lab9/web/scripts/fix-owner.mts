import { eq } from "drizzle-orm";
import { db, client } from "../db/client";
import { bookings } from "../db/schema";

await db.update(bookings).set({ userId: 7 }).where(eq(bookings.id, 34));
console.table(
  await db.select({ id: bookings.id, student: bookings.student, userId: bookings.userId }).from(bookings).orderBy(bookings.id),
);
await client.close();