import Link from "next/link";
import { Flash } from "@/components/flash";
import { roleLabel } from "@/lib/format";
import { prisma } from "@/lib/db";
import { can, requirePermission } from "@/server/session";

export default async function UsersPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const actor = await requirePermission("users.read");
  const query = await searchParams;
  const users = await prisma.user.findMany({ include: { role: true }, orderBy: { email: "asc" } });
  return (
    <>
      <div className="desk-bar">
        <h1>Users</h1>
        {can(actor, "users.write") ? <Link className="btn" href="/admin/users/new">New user</Link> : null}
      </div>
      <Flash notice={query.notice} error={query.error} />
      {actor.role === "STAFF" ? <p>Staff cannot edit roles or delete users.</p> : null}
      <div className="card" style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>State</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td><Link href={`/admin/users/${user.id}`}>{user.name}</Link></td>
                <td>{user.email}</td>
                <td>{roleLabel(user.role.name)}</td>
                <td>{user.active ? "Active" : "Paused"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
