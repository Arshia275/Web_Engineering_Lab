import Link from "next/link";
import { listGroups } from "@/lib/groups";

export const dynamic = "force-dynamic";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q) ?? "";
  const items = await listGroups(query);

  return (
    <>
      <h1>Study groups</h1>
      <form method="get" role="search" className="search">
        <label htmlFor="q">Search by title or course</label>
        <input id="q" name="q" defaultValue={query} maxLength={100} />
        <button type="submit">Search</button>
      </form>

      {items.length === 0 ? (
        <p>No groups found.</p>
      ) : (
        <ul className="cards">
          {items.map((g) => (
            <li key={g.id} className="card">
              <h2>
                <Link href={`/groups/${g.id}`}>{g.title}</Link>
              </h2>
              <p>
                {g.course} · by {g.ownerName}
              </p>
              <p>
                {g.seatLimit - g.taken} of {g.seatLimit} seats left
              </p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
