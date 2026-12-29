import { count, desc, eq, ilike, or } from "drizzle-orm";
import { db } from "@/db/client";
import { groupMembers, groups, users } from "@/db/schema";

// Drizzle sends the search text as a query parameter ($1), never joined into the SQL.
// We only escape the LIKE wildcards so "%" and "_" are searched literally.
export async function listGroups(q: string) {
  const term = q.trim().slice(0, 100);
  const pattern = `%${term.replace(/[\\%_]/g, "\\$&")}%`;
  return db
    .select({
      id: groups.id,
      title: groups.title,
      course: groups.course,
      seatLimit: groups.seatLimit,
      createdAt: groups.createdAt,
      ownerName: users.name,
      taken: count(groupMembers.userId),
    })
    .from(groups)
    .innerJoin(users, eq(groups.ownerId, users.id))
    .leftJoin(groupMembers, eq(groupMembers.groupId, groups.id))
    .where(term ? or(ilike(groups.title, pattern), ilike(groups.course, pattern)) : undefined)
    .groupBy(groups.id, users.name)
    .orderBy(desc(groups.createdAt), desc(groups.id));
}

export async function getGroup(id: number) {
  const group = await db.query.groups.findFirst({
    where: eq(groups.id, id),
    with: {
      owner: { columns: { id: true, name: true } },
      members: { with: { user: { columns: { id: true, name: true } } } },
    },
  });
  return group ?? null;
}
