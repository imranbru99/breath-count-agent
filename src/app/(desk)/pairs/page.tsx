import Link from "next/link";
import { Flash } from "@/components/flash";
import { dayKey } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { pairLine } from "@/lib/format";
import { pageMeta } from "@/lib/seo";
import { requireUser } from "@/server/session";

export const metadata = pageMeta("Pairs", "Saved inhale and exhale pairs on your Count Four desk.");

export default async function PairsPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const today = dayKey();
  const pairs = await prisma.countPair.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "asc" },
    include: { _count: { select: { rounds: { where: { markedOn: today } } } } },
  });
  return (
    <>
      <div className="desk-bar">
        <div>
          <p className="eyebrow">Pairs</p>
          <h1>Saved seconds</h1>
        </div>
        <Link className="btn" href="/pairs/new">New pair</Link>
      </div>
      <Flash notice={query.notice} error={query.error} />
      {pairs.length === 0 ? <p>No pairs yet.</p> : null}
      <div className="grid-2">
        {pairs.map((pair) => (
          <article className="card" key={pair.id}>
            <h2>{pair.name}</h2>
            <p>{pairLine(pair.inhale, pair.exhale)}</p>
            <p className="small muted">{pair.active ? "Active" : "Paused"} · {pair._count.rounds} rounds today</p>
            <Link href={`/pairs/${pair.id}`}>Open</Link>
          </article>
        ))}
      </div>
    </>
  );
}
