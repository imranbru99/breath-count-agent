import { Flash } from "@/components/flash";
import { roleLabel } from "@/lib/format";
import { pageMeta } from "@/lib/seo";
import { savePassword } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata = pageMeta("Account", "Change the password on your Count Four account.");

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  return (
    <>
      <p className="eyebrow">Account</p>
      <h1>Password</h1>
      <p className="small muted">{user.email} · {roleLabel(user.role)}</p>
      <Flash notice={query.notice} error={query.error} />
      <form action={savePassword} className="card stack" style={{ maxWidth: 480 }}>
        <label className="field">
          Current password
          <input name="current" type="password" required autoComplete="current-password" />
        </label>
        <label className="field">
          New password
          <input name="password" type="password" required minLength={8} autoComplete="new-password" />
        </label>
        <label className="field">
          Confirm new password
          <input name="confirm" type="password" required minLength={8} autoComplete="new-password" />
        </label>
        <button className="btn" type="submit">Update password</button>
      </form>
    </>
  );
}
