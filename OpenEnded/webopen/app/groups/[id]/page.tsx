import { notFound } from "next/navigation";
import { deleteGroup, leaveGroup } from "@/app/actions";
import { JoinForm } from "@/components/Forms";
import { getGroup } from "@/lib/groups";
import { getCurrentUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function GroupPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d{1,9}$/.test(id)) notFound();

  const group = await getGroup(Number(id));
  if (!group) notFound();

  const user = await getCurrentUser();
  const isOwner = user?.id === group.ownerId;
  const isMember = !!user && group.members.some((m) => m.userId === user.id);
  const left = group.seatLimit - group.members.length;

  return (
    <article>
      <h1>{group.title}</h1>
      <p>
        {group.course} · created by {group.owner.name}
      </p>
      <p className="description">{group.description}</p>
      <p>
        {left} of {group.seatLimit} seats left
      </p>

      <h2>Members</h2>
      <ul>
        {group.members.map((m) => (
          <li key={m.id}>{m.user.name}</li>
        ))}
      </ul>

      {!user ? (
        <p>Log in to join this group.</p>
      ) : isMember ? (
        !isOwner && (
          <form action={leaveGroup}>
            <input type="hidden" name="groupId" value={group.id} />
            <button type="submit">Leave group</button>
          </form>
        )
      ) : left > 0 ? (
        <JoinForm groupId={group.id} />
      ) : (
        <p>This group is full.</p>
      )}

      {isOwner && (
        <form action={deleteGroup}>
          <input type="hidden" name="groupId" value={group.id} />
          <button type="submit" className="danger">
            Delete group
          </button>
        </form>
      )}
    </article>
  );
}
