import { PERMISSIONS, STAFF_EXCLUDED } from "@/lib/permissions";
import { requireDesk } from "@/server/session";

export default async function PermissionsPage() {
  await requireDesk();
  return (
    <>
      <h1>Permissions</h1>
      <p className="lede">Staff cannot be given {STAFF_EXCLUDED.join(" or ")}. The role save action rejects both keys on every role except ADMIN.</p>
      <div className="stack">
        {PERMISSIONS.map((permission) => (
          <article className="card" key={permission.key}>
            <h2>{permission.name}</h2>
            <p className="small muted">{permission.key}</p>
            <p>{permission.description}</p>
          </article>
        ))}
      </div>
    </>
  );
}
