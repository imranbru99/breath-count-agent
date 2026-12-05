import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="site-wrap stack" style={{ paddingTop: "3rem" }}>
      <p className="eyebrow">Missing page</p>
      <h1>That page is not on Count Four.</h1>
      <p className="lede">The ring, the saved pairs, and the filed counts are still on the desk. Use the links below to get back.</p>
      <div className="actions">
        <Link className="btn" href="/">Home</Link>
        <Link className="btn-ghost" href="/blog">Journal</Link>
        <Link className="btn-ghost" href="/login">Sign in</Link>
      </div>
    </main>
  );
}
