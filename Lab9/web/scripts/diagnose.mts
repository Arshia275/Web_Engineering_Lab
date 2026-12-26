import { db, client } from "../db/client";
import { bookings, users } from "../db/schema";

console.table(
  await db.select({ id: users.id, name: users.name, email: users.email, role: users.role }).from(users).orderBy(users.id),
);
console.table(
  await db.select({ id: bookings.id, student: bookings.student, userId: bookings.userId }).from(bookings).orderBy(bookings.id),
);
await client.close();