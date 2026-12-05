import Link from "next/link";
import { Flash } from "@/components/flash";
import { dayKey } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { pairLine } from "@/lib/format";
import { requirePermission } from "@/server/session";

export default async function AdminPairsPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  await requirePermission("pairs.read.all");
  const query = await searchParams;
  const today = dayKey();
  const pairs = await prisma.countPair.findMany({
    include: {
      user: true,
      _count: { select: { rounds: { where: { markedOn: today } } } },
    },
    orderBy: { createdAt: "asc" },
  });
  return (
    <>
      <div className="desk-bar">
        <h1>Pairs</h1>
        <Link className="btn" href="/admin/pairs/new">New pair</Link>
      </div>
      <Flash notice={query.notice} error={query.error} />
      <div className="card" style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Seconds</th>
              <th>Person</th>
              <th>Today</th>
              <th>State</th>
            </tr>
          </thead>
          <tbody>
            {pairs.map((pair) => (
              <tr key={pair.id}>
                <td><Link href={`/admin/pairs/${pair.id}`}>{pair.name}</Link></td>
                <td>{pairLine(pair.inhale, pair.exhale)}</td>
                <td>{pair.user.email}</td>
                <td>{pair._count.rounds}</td>
                <td>{pair.active ? "Active" : "Paused"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
