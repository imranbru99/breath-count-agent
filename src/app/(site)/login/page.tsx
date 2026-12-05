import { Flash } from "@/components/flash";
import { pageMeta } from "@/lib/seo";
import { safeNext } from "@/lib/validators";
import { loginAction } from "@/server/auth-actions";

export const metadata = pageMeta("Sign in", "Sign in to Count Four with your desk email and password.");

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const query = await searchParams;
  const next = safeNext(query.next || "");
  return (
    <article className="stack">
      <p className="eyebrow">Sign in</p>
      <h1>Back to the ring.</h1>
      <Flash error={query.error} />
      <form action={loginAction} className="card stack" style={{ maxWidth: 460 }}>
        <input type="hidden" name="next" value={next} />
        <label className="field">
          Email
          <input name="email" type="email" required autoComplete="username" />
        </label>
        <label className="field">
          Password
          <input name="password" type="password" required autoComplete="current-password" />
        </label>
        <button className="btn" type="submit">Sign in</button>
      </form>
      <p className="small muted">
        Sample desks: admin@countfour.test, staff@countfour.test, and user@countfour.test. Passwords are on the install notes.
      </p>
    </article>
  );
}
