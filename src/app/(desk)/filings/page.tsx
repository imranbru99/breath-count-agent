import { SecondRing } from "@/components/ring";
import { prisma } from "@/lib/db";
import { pairLine } from "@/lib/format";
import { pageMeta } from "@/lib/seo";
import { requireUser } from "@/server/session";

export const metadata = pageMeta("Filings", "Filed round counts on your Count Four desk.");

export default async function FilingsPage() {
  const user = await requireUser();
  const filings = await prisma.roundFiling.findMany({
    where: { userId: user.id },
    include: { pair: true },
    orderBy: [{ day: "desc" }, { pair: { name: "asc" } }],
  });
  const latest = filings[0];
  return (
    <>
      <p className="eyebrow">Filings</p>
      <h1>Filed counts</h1>
      {latest ? (
        <div className="ring-card" style={{ maxWidth: 420 }}>
          <SecondRing second={latest.count} total={Math.max(latest.count, 1)} />
          <p className="phase">Filed count {latest.count} · {latest.day}</p>
        </div>
      ) : (
        <p>No filing yet. Mark a round and run ROUND_DONE.</p>
      )}
      <div className="card" style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Round count</th>
              <th>Pair</th>
              <th>Seconds</th>
            </tr>
          </thead>
          <tbody>
            {filings.map((filing) => (
              <tr key={filing.id}>
                <td>{filing.day}</td>
                <td>{filing.count}</td>
                <td>{filing.pair.name}</td>
                <td>{pairLine(filing.pair.inhale, filing.pair.exhale)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
