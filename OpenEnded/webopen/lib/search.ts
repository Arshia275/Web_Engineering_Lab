import { sql } from "drizzle-orm";
import { db } from "@/db/client";

export async function searchSlots(q: string) {
  const result = await db.execute(
    sql.raw(`SELECT id, day, room FROM slots WHERE room ILIKE '%${q}%'`),
  );
  return result.rows as { id: number; day: string; room: string }[];
}