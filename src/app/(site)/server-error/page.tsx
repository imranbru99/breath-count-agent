import Link from "next/link";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Server error", "Count Four has a server-error page and does not ship a /500 route.");

export default function ServerErrorPage() {
  return (
    <article className="stack">
      <p className="eyebrow">Server error</p>
      <h1>The app has a recovery page.</h1>
      <p className="lede">
        Unexpected render errors use error.tsx and global-error.tsx. This page is the public place to land after one of those failures.
        Count Four does not include a /500 route. Saved pairs and filed counts are not cleared by a page error.
      </p>
      <div className="actions">
        <Link className="btn" href="/">Home</Link>
        <Link className="btn-ghost" href="/contact">Contact</Link>
      </div>
    </article>
  );
}
