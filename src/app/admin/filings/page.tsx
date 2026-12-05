import { prisma } from "@/lib/db";
import { pairLine } from "@/lib/format";
import { requirePermission } from "@/server/session";

export default async function AdminFilingsPage() {
  await requirePermission("rounds.read.all");
  const filings = await prisma.roundFiling.findMany({
    include: { pair: true, user: true },
    orderBy: [{ day: "desc" }, { user: { email: "asc" } }],
  });
  return (
    <>
      <h1>Filings</h1>
      <p className="lede">Each row is a date and a round count written by ROUND_DONE.</p>
      <div className="card" style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Round count</th>
              <th>Pair</th>
              <th>Seconds</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {filings.map((filing) => (
              <tr key={filing.id}>
                <td>{filing.day}</td>
                <td>{filing.count}</td>
                <td>{filing.pair.name}</td>
                <td>{pairLine(filing.pair.inhale, filing.pair.exhale)}</td>
                <td>{filing.user.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
