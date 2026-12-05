import { notFound } from "next/navigation";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { saveRole } from "@/server/admin-actions";
import { requireDesk } from "@/server/session";

export default async function RolePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const actor = await requireDesk();
  const { id } = await params;
  const query = await searchParams;
  const role = await prisma.role.findUnique({
    where: { id },
    include: { permissions: true },
  });
  if (!role) notFound();
  const permissions = await prisma.permission.findMany({ orderBy: { key: "asc" } });
  const selected = new Set(role.permissions.map((row) => row.permissionId));
  return (
    <>
      <h1>{role.name}</h1>
      <Flash notice={query.notice} error={query.error} />
      {actor.role === "STAFF" ? (
        <section className="card">
          <p>Staff cannot edit roles.</p>
          <ul>
            {permissions.filter((permission) => selected.has(permission.id)).map((permission) => (
              <li key={permission.id}>{permission.key}</li>
            ))}
          </ul>
        </section>
      ) : (
        <form action={saveRole} className="card stack">
          <label className="field">
            Description
            <textarea name="description" required minLength={8} maxLength={400} defaultValue={role.description} />
          </label>
          <input type="hidden" name="id" value={role.id} />
          <fieldset className="stack">
            <legend>Permissions</legend>
            {permissions.map((permission) => {
              const blocked = role.name !== "ADMIN" && (permission.key === "users.delete" || permission.key === "roles.write");
              return (
                <label className="check" key={permission.id}>
                  <span>
                    <input
                      type="checkbox"
                      name="permission"
                      value={permission.id}
                      defaultChecked={selected.has(permission.id)}
                      disabled={blocked}
                    />
                    {permission.name}
                    {blocked ? " — staff cannot hold this" : ""}
                  </span>
                  <span className="small muted">{permission.description}</span>
                </label>
              );
            })}
          </fieldset>
          <button className="btn" type="submit">Save role</button>
        </form>
      )}
    </>
  );
}
