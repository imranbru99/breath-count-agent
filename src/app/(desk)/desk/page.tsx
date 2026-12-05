import Link from "next/link";
import { Flash } from "@/components/flash";
import { RoundForm } from "@/components/forms";
import { SecondStage } from "@/components/second-stage";
import { dayKey, formatDay } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { pairLine } from "@/lib/format";
import { pageMeta } from "@/lib/seo";
import { requireUser } from "@/server/session";

export const metadata = pageMeta("Desk", "Your Count Four desk: the current second, today marks, and the filed count.");

export default async function DeskPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string; pair?: string }>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const today = dayKey();
  const pairs = await prisma.countPair.findMany({
    where: { userId: user.id, active: true },
    orderBy: { createdAt: "asc" },
    include: {
      _count: { select: { rounds: { where: { markedOn: today } } } },
      filings: { where: { day: today } },
    },
  });
  const selected = pairs.find((pair) => pair.id === query.pair) ?? pairs[0];
  const filed = selected?.filings[0]?.count;

  return (
    <>
      <p className="eyebrow">{formatDay(today)}</p>
      <h1>Desk</h1>
      <Flash notice={query.notice} error={query.error} />
      {selected ? (
        <div className="grid-2">
          <SecondStage inhale={selected.inhale} exhale={selected.exhale} name={selected.name} />
          <div className="stack">
            <section className="card">
              <p className="eyebrow">Filed count</p>
              <p className="stat">
                <strong>{filed ?? 0}</strong>
              </p>
              <p className="small muted">
                {pairLine(selected.inhale, selected.exhale)} · {selected._count.rounds} marked today
              </p>
            </section>
            <section className="card">
              <h2>Mark a round</h2>
              <RoundForm pairs={pairs} back="/desk" pairId={selected.id} />
            </section>
          </div>
        </div>
      ) : (
        <section className="card">
          <h2>No active pair yet.</h2>
          <p>Save an inhale and an exhale before the ring can count.</p>
          <Link className="btn" href="/pairs/new">Save a pair</Link>
        </section>
      )}
      {pairs.length > 1 ? (
        <div className="actions">
          {pairs.map((pair) => (
            <Link key={pair.id} className="btn-ghost" href={`/desk?pair=${pair.id}`}>
              {pair.name}
            </Link>
          ))}
        </div>
      ) : null}
    </>
  );
}
