import { saveUser } from "@/server/admin-actions";

type RoleOption = { id: string; name: string };

export function UserForm({
  user,
  roles,
  actorRole,
}: {
  user?: {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    countNote: string;
    notifyOnFile: boolean;
    active: boolean;
    roleId: string;
    roleName: string;
  };
  roles: RoleOption[];
  actorRole: string;
}) {
  return (
    <form action={saveUser} className="stack">
      {user ? <input type="hidden" name="id" value={user.id} /> : null}
      <label className="field">
        Name
        <input name="name" required minLength={2} maxLength={80} defaultValue={user?.name ?? ""} />
      </label>
      <label className="field">
        Email
        <input name="email" type="email" required defaultValue={user?.email ?? ""} />
      </label>
      <label className="field">
        Password {user ? "(leave blank to keep the current one)" : ""}
        <input name="password" type="password" autoComplete="new-password" required={!user} minLength={user ? undefined : 8} />
      </label>
      <label className="field">
        Phone
        <input name="phone" maxLength={40} defaultValue={user?.phone ?? ""} />
      </label>
      <label className="field">
        Address
        <input name="address" maxLength={200} defaultValue={user?.address ?? ""} />
      </label>
      <label className="field">
        Desk note
        <textarea name="countNote" maxLength={500} defaultValue={user?.countNote ?? ""} />
      </label>
      {actorRole === "ADMIN" ? (
        <label className="field">
          Role
          <select name="roleId" defaultValue={user?.roleId ?? roles.find((role) => role.name === "USER")?.id} required>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <p>Role stays {user?.roleName ?? "USER"}. Staff cannot edit roles.</p>
      )}
      <label className="check">
        <span>
          <input type="checkbox" name="notifyOnFile" value="yes" defaultChecked={user?.notifyOnFile ?? true} />
          Notify when a filed count changes
        </span>
      </label>
      <label className="check">
        <span>
          <input type="checkbox" name="active" value="yes" defaultChecked={user?.active ?? true} />
          Active account
        </span>
      </label>
      <button className="btn" type="submit">Save account</button>
    </form>
  );
}
