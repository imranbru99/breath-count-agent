import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireDesk } from "@/server/session";

export default async function RolesPage() {
  const actor = await requireDesk();
  const roles = await prisma.role.findMany({
    include: { _count: { select: { users: true, permissions: true } } },
    orderBy: { name: "asc" },
  });
  return (
    <>
      <h1>Roles</h1>
      {actor.role === "STAFF" ? <p>Staff cannot edit roles. The list is read only.</p> : null}
      <div className="grid-3">
        {roles.map((role) => (
          <article className="card" key={role.id}>
            <h2>{role.name}</h2>
            <p>{role.description}</p>
            <p className="small muted">{role._count.users} people · {role._count.permissions} permissions</p>
            <Link href={`/admin/roles/${role.id}`}>Open</Link>
          </article>
        ))}
      </div>
    </>
  );
}
