import { notFound, redirect } from "next/navigation";
import { Flash } from "@/components/flash";
import { PairForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export default async function EditPairPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;
  const query = await searchParams;
  const pair = await prisma.countPair.findUnique({ where: { id } });
  if (!pair) notFound();
  if (pair.userId !== user.id) redirect("/forbidden");
  return (
    <>
      <p className="eyebrow">Edit pair</p>
      <h1>{pair.name}</h1>
      <Flash error={query.error} />
      <section className="card">
        <PairForm scope="desk" pair={pair} />
      </section>
    </>
  );
}
