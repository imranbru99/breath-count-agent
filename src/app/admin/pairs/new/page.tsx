import { Flash } from "@/components/flash";
import { PairForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function AdminNewPairPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  await requirePermission("pairs.write.all");
  const query = await searchParams;
  const users = await prisma.user.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true, email: true } });
  return (
    <>
      <h1>New pair</h1>
      <Flash error={query.error} />
      <section className="card">
        <PairForm scope="admin" users={users} />
      </section>
    </>
  );
}
