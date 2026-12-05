import Link from "next/link";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Forbidden", "That Count Four action is outside this account.");

export default function ForbiddenPage() {
  return (
    <article className="stack">
      <p className="eyebrow">Forbidden</p>
      <h1>This account cannot do that.</h1>
      <p className="lede">
        Staff cannot edit roles or delete users. A user account cannot open admin. If you need a different seat, ask an admin.
      </p>
      <div className="actions">
        <Link className="btn" href="/desk">Desk</Link>
        <Link className="btn-ghost" href="/">Home</Link>
      </div>
    </article>
  );
}
