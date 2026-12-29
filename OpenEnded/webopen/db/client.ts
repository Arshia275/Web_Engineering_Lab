import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import * as schema from "./schema";

// Keep one PGlite instance even when Next.js hot-reloads in dev.
const g = globalThis as unknown as { pgliteClient?: PGlite };
export const client = g.pgliteClient ?? new PGlite("./data/pgdata");
if (process.env.NODE_ENV !== "production") g.pgliteClient = client;

export const db = drizzle(client, { schema });
