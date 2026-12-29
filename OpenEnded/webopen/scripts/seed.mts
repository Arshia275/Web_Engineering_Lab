import { db } from "../db/client";
import { groupMembers, groups, users } from "../db/schema";
import { hashPassword } from "../lib/password";

const [ali, sara] = await db
  .insert(users)
  .values([
    { name: "Ali Khan", email: "ali@example.com", passwordHash: hashPassword("password123") },
    { name: "Sara Ahmed", email: "sara@example.com", passwordHash: hashPassword("password123") },
  ])
  .returning();

const rows = await db
  .insert(groups)
  .values([
    { title: "Databases exam prep", course: "CS-301", description: "Weekly SQL and normalisation practice.", seatLimit: 4, ownerId: ali.id },
    { title: "Web Engineering lab help", course: "CS-325", description: "Help with Next.js and Drizzle labs.", seatLimit: 5, ownerId: sara.id },
    { title: "Calculus revision circle", course: "MT-101", description: "Past papers every Sunday.", seatLimit: 3, ownerId: ali.id },
    { title: "Operating systems reading", course: "CS-330", description: "Chapter-by-chapter discussion.", seatLimit: 6, ownerId: sara.id },
    { title: "Data structures drill", course: "CS-210", description: "Trees, graphs and complexity.", seatLimit: 2, ownerId: ali.id },
    { title: "Networks lab partners", course: "CS-340", description: "Packet tracer and socket labs.", seatLimit: 4, ownerId: sara.id },
  ])
  .returning();

// Owners take the first seat; Sara also joins two of Ali's groups.
await db.insert(groupMembers).values([
  ...rows.map((g) => ({ groupId: g.id, userId: g.ownerId })),
  { groupId: rows[0].id, userId: sara.id },
  { groupId: rows[4].id, userId: sara.id }, // fills the 2-seat group
]);

console.table(await db.select({ id: groups.id, title: groups.title, seats: groups.seatLimit }).from(groups));
console.log("Seeded users: ali@example.com and sara@example.com, password: password123");
