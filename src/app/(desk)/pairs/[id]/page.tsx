import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { DeletePairForm } from "@/components/forms";
import { Flash } from "@/components/flash";
import { SecondRing } from "@/components/ring";
import { dayKey } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { pairLine } from "@/lib/format";
import { requireUser } from "@/server/session";

export default async function PairPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;
  const query = await searchParams;
  const pair = await prisma.countPair.findUnique({
    where: { id },
    include: {
      rounds: { orderBy: { createdAt: "desc" }, take: 12 },
      filings: { orderBy: { day: "desc" }, take: 8 },
    },
  });
  if (!pair) notFound();
  if (pair.userId !== user.id) redirect("/forbidden");
  const todayCount = pair.rounds.filter((round) => round.markedOn === dayKey()).length;
  return (
    <>
      <p className="eyebrow">{pair.active ? "Active pair" : "Paused pair"}</p>
      <h1>{pair.name}</h1>
      <Flash notice={query.notice} error={query.error} />
      <div className="grid-2">
        <div className="ring-card">
          <SecondRing second={pair.inhale} total={pair.inhale} />
          <p className="phase">{pairLine(pair.inhale, pair.exhale)}</p>
        </div>
        <div className="stack">
          <section className="card">
            <p className="stat"><strong>{todayCount}</strong></p>
            <p className="small muted">Rounds marked today</p>
            {pair.note ? <p>{pair.note}</p> : null}
            <div className="actions">
              <Link className="btn" href={`/desk?pair=${pair.id}`}>Count</Link>
              <Link className="btn-ghost" href={`/pairs/${pair.id}/edit`}>Edit</Link>
            </div>
          </section>
          <section className="card">
            <h2>Recent filings</h2>
            {pair.filings.length === 0 ? <p>No filing yet.</p> : null}
            <ul>
              {pair.filings.map((filing) => (
                <li key={filing.id}>{filing.day}: filed count {filing.count}</li>
              ))}
            </ul>
          </section>
          <DeletePairForm id={pair.id} scope="desk" />
        </div>
      </div>
    </>
  );
}
