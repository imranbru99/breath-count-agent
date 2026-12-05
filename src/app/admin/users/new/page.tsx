import { Flash } from "@/components/flash";
import { UserForm } from "@/components/user-form";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function NewUserPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const actor = await requirePermission("users.write");
  const query = await searchParams;
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  return (
    <>
      <h1>New user</h1>
      <Flash error={query.error} />
      <section className="card">
        <UserForm roles={roles} actorRole={actor.role} />
      </section>
    </>
  );
}
