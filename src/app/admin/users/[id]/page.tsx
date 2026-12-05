import { notFound } from "next/navigation";
import { Flash } from "@/components/flash";
import { UserForm } from "@/components/user-form";
import { prisma } from "@/lib/db";
import { deleteUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function UserPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const actor = await requirePermission("users.read");
  const { id } = await params;
  const query = await searchParams;
  const [user, roles] = await Promise.all([
    prisma.user.findUnique({ where: { id }, include: { role: true, _count: { select: { pairs: true, rounds: true } } } }),
    prisma.role.findMany({ orderBy: { name: "asc" } }),
  ]);
  if (!user) notFound();
  return (
    <>
      <p className="eyebrow">{user._count.pairs} pairs · {user._count.rounds} rounds</p>
      <h1>{user.name}</h1>
      <Flash notice={query.notice} error={query.error} />
      <section className="card">
        <UserForm
          actorRole={actor.role}
          roles={roles}
          user={{
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            address: user.address,
            countNote: user.countNote,
            notifyOnFile: user.notifyOnFile,
            active: user.active,
            roleId: user.roleId,
            roleName: user.role.name,
          }}
        />
      </section>
      {actor.role === "ADMIN" && actor.id !== user.id ? (
        <form action={deleteUser} className="card stack">
          <h2>Delete user</h2>
          <p>Staff cannot delete users. This form is only shown to an admin.</p>
          <input type="hidden" name="id" value={user.id} />
          <label className="check">
            <span>
              <input type="checkbox" name="confirm" value="yes" required /> Confirm deletion of {user.email}
            </span>
          </label>
          <button className="btn-bad" type="submit">Delete user</button>
        </form>
      ) : null}
    </>
  );
}
