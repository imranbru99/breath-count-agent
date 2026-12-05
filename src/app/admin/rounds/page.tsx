import { DeleteRoundForm } from "@/components/forms";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { pairLine } from "@/lib/format";
import { requirePermission } from "@/server/session";

export default async function AdminRoundsPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  await requirePermission("rounds.read.all");
  const query = await searchParams;
  const rounds = await prisma.roundMark.findMany({
    include: { pair: true, user: true },
    orderBy: [{ markedOn: "desc" }, { createdAt: "desc" }],
    take: 200,
  });
  return (
    <>
      <h1>Rounds</h1>
      <Flash notice={query.notice} error={query.error} />
      <div className="card" style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Person</th>
              <th>Pair</th>
              <th>Seconds</th>
              <th>Note</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rounds.map((round) => (
              <tr key={round.id}>
                <td>{round.markedOn}</td>
                <td>{round.user.email}</td>
                <td>{round.pair.name}</td>
                <td>{pairLine(round.pair.inhale, round.pair.exhale)}</td>
                <td>{round.note}</td>
                <td><DeleteRoundForm id={round.id} scope="admin" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
