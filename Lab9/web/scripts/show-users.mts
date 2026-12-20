import { db } from "../db/client";
import { sessions, users } from "../db/schema";

for (const user of await db.select().from(users)) {
  console.log(user.id, user.email, user.passwordHash.slice(0, 40) + "...");
}
console.log("Open sessions:", (await db.select().from(sessions)).length);