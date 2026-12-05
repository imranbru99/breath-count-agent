import { Flash } from "@/components/flash";
import { pageMeta } from "@/lib/seo";
import { registerAction } from "@/server/auth-actions";

export const metadata = pageMeta("Create account", "Create a Count Four user account and save your own inhale and exhale pair.");

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const query = await searchParams;
  return (
    <article className="stack">
      <p className="eyebrow">Register</p>
      <h1>Start with an empty desk.</h1>
      <p className="lede">New accounts are USER. An admin can change a role later. Staff cannot.</p>
      <Flash error={query.error} />
      <form action={registerAction} className="card stack" style={{ maxWidth: 460 }}>
        <label className="field">
          Name
          <input name="name" required minLength={2} maxLength={80} autoComplete="name" />
        </label>
        <label className="field">
          Email
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label className="field">
          Password
          <input name="password" type="password" required minLength={8} autoComplete="new-password" />
        </label>
        <label className="field">
          Confirm password
          <input name="confirm" type="password" required minLength={8} autoComplete="new-password" />
        </label>
        <button className="btn" type="submit">Create account</button>
      </form>
    </article>
  );
}
