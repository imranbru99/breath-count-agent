import Link from "next/link";
import { CareLine } from "@/components/care-line";
import { TopNav } from "@/components/side-nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { logoutAction } from "@/server/auth-actions";
import type { SessionUser } from "@/lib/types";

const links = [
  { href: "/rings", label: "Rings" },
  { href: "/seconds", label: "Seconds" },
  { href: "/marking", label: "Marking" },
  { href: "/filing", label: "Filing" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Journal" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function SiteFrame({
  user,
  companyName,
  children,
}: {
  user: SessionUser | null;
  companyName: string;
  children: React.ReactNode;
}) {
  return (
    <div className="site-wrap">
      <header className="topbar">
        <Link href="/" className="brand">
          <span className="logo-mark" aria-hidden="true">4</span>
          <span>{companyName}</span>
        </Link>
        <div className="actions">
          <ThemeToggle />
          {user ? (
            <>
              <Link className="btn" href={user.role === "USER" ? "/desk" : "/admin"}>
                {user.role === "USER" ? "Desk" : "Admin"}
              </Link>
              <form action={logoutAction}>
                <button className="btn-ghost" type="submit">Sign out</button>
              </form>
            </>
          ) : (
            <>
              <Link className="btn-ghost" href="/login">Sign in</Link>
              <Link className="btn" href="/register">Create account</Link>
            </>
          )}
        </div>
      </header>
      <TopNav links={[{ href: "/", label: "Home" }, ...links]} />
      <main id="main">{children}</main>
      <footer className="site-footer">
        <CareLine />
        <div className="nav-row">
          <Link href="/about">About</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/disclaimer">Disclaimer</Link>
          <Link href="/accessibility">Accessibility</Link>
        </div>
      </footer>
    </div>
  );
}
