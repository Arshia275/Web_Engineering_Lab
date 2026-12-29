import { ilike } from "drizzle-orm";
import { db } from "@/db/client";
import { slots } from "@/db/schema";

export async function searchSlots(q: string) {
  return db
    .select({ id: slots.id, day: slots.day, room: slots.room })
    .from(slots)
    .where(ilike(slots.room, `%${q}%`));
}