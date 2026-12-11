import { asc } from "drizzle-orm";
import { db } from "@/db/client";
import { slots } from "@/db/schema";

export async function getSlots() {
  return db.query.slots.findMany({
    with: { bookings: true },
    orderBy: [asc(slots.id)],
  });
}