import { Flash } from "@/components/flash";
import { RoundForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { pageMeta } from "@/lib/seo";
import { requireUser } from "@/server/session";

export const metadata = pageMeta("Mark a round", "Mark one inhale plus one exhale as done.");

export default async function NewRoundPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const pairs = await prisma.countPair.findMany({
    where: { userId: user.id, active: true },
    orderBy: { name: "asc" },
  });
  return (
    <>
      <p className="eyebrow">New mark</p>
      <h1>Mark a round done.</h1>
      <Flash error={query.error} />
      {pairs.length === 0 ? (
        <p>Save an active pair first.</p>
      ) : (
        <section className="card">
          <RoundForm pairs={pairs} back="/rounds" />
        </section>
      )}
    </>
  );
}
