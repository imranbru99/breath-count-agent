import { Flash } from "@/components/flash";
import { pageMeta } from "@/lib/seo";
import { saveProfile } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata = pageMeta("Profile", "Update your Count Four name, contact details, and filing notices.");

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string }>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  return (
    <>
      <p className="eyebrow">Profile</p>
      <h1>{user.name}</h1>
      <Flash notice={query.notice} error={query.error} />
      <form action={saveProfile} className="card stack">
        <label className="field">
          Name
          <input name="name" required minLength={2} maxLength={80} defaultValue={user.name} />
        </label>
        <label className="field">
          Phone
          <input name="phone" maxLength={40} defaultValue={user.phone} />
        </label>
        <label className="field">
          Address
          <input name="address" maxLength={200} defaultValue={user.address} />
        </label>
        <label className="field">
          Desk note
          <textarea name="countNote" maxLength={500} defaultValue={user.countNote} />
        </label>
        <label className="check">
          <span>
            <input type="checkbox" name="notifyOnFile" value="yes" defaultChecked={user.notifyOnFile} />
            Notify me when a filed count changes
          </span>
        </label>
        <button className="btn" type="submit">Save profile</button>
      </form>
    </>
  );
}
