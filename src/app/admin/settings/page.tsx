import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { saveSettings } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  await requirePermission("settings.write");
  const query = await searchParams;
  const rows = await prisma.setting.findMany();
  const map = Object.fromEntries(rows.map((row) => [row.key, row.value]));
  return (
    <>
      <h1>Settings</h1>
      <Flash notice={query.notice} error={query.error} />
      <form action={saveSettings} className="card stack">
        <label className="field">
          Company name
          <input name="companyName" required minLength={2} maxLength={60} defaultValue={map.companyName ?? "Count Four"} />
        </label>
        <label className="field">
          Support email
          <input name="supportEmail" type="email" required defaultValue={map.supportEmail ?? "desk@countfour.test"} />
        </label>
        <label className="check">
          <span>
            <input type="checkbox" name="roundEnabled" value="yes" defaultChecked={map.roundEnabled !== "false"} />
            roundEnabled
          </span>
        </label>
        <p className="small muted">When roundEnabled is off, ROUND_DONE leaves filed counts unchanged.</p>
        <button className="btn" type="submit">Save settings</button>
      </form>
    </>
  );
}
