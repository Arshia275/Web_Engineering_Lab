import { db, client } from "../db/client";
import { bookings } from "../db/schema";

const rows = await db
  .select({ id: bookings.id, student: bookings.student, userId: bookings.userId })
  .from(bookings)
  .orderBy(bookings.id);
console.table(rows);
await client.close();