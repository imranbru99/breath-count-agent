import Link from "next/link";
import { DeleteRoundForm } from "@/components/forms";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { pairLine } from "@/lib/format";
import { pageMeta } from "@/lib/seo";
import { requireUser } from "@/server/session";

export const metadata = pageMeta("Rounds", "Rounds you marked done on Count Four.");

export default async function RoundsPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const rounds = await prisma.roundMark.findMany({
    where: { userId: user.id },
    include: { pair: true },
    orderBy: [{ markedOn: "desc" }, { createdAt: "desc" }],
    take: 100,
  });
  return (
    <>
      <div className="desk-bar">
        <div>
          <p className="eyebrow">Rounds</p>
          <h1>Marks</h1>
        </div>
        <Link className="btn" href="/rounds/new">Mark a round</Link>
      </div>
      <Flash notice={query.notice} error={query.error} />
      <div className="card" style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr>
              <th>Date</th>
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
                <td>{round.pair.name}</td>
                <td>{pairLine(round.pair.inhale, round.pair.exhale)}</td>
                <td>{round.note}</td>
                <td><DeleteRoundForm id={round.id} scope="desk" /></td>
              </tr>
            ))}
          </tbody>
        </table>
        {rounds.length === 0 ? <p>No rounds marked yet.</p> : null}
      </div>
    </>
  );
}
