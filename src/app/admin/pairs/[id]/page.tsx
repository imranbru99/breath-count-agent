import { notFound } from "next/navigation";
import { DeletePairForm, PairForm } from "@/components/forms";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function AdminPairPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  await requirePermission("pairs.read.all");
  const { id } = await params;
  const query = await searchParams;
  const [pair, users] = await Promise.all([
    prisma.countPair.findUnique({ where: { id }, include: { user: true } }),
    prisma.user.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true, email: true } }),
  ]);
  if (!pair) notFound();
  return (
    <>
      <p className="eyebrow">{pair.user.email}</p>
      <h1>{pair.name}</h1>
      <Flash notice={query.notice} error={query.error} />
      <section className="card">
        <PairForm scope="admin" pair={pair} users={users} />
      </section>
      <DeletePairForm id={pair.id} scope="admin" />
    </>
  );
}
