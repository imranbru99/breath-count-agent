import Link from "next/link";
import { CareLine } from "@/components/care-line";
import { SideNav } from "@/components/side-nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { roleLabel } from "@/lib/format";
import type { SessionUser } from "@/lib/types";
import { logoutAction } from "@/server/auth-actions";

const links = [
  { href: "/desk", label: "Desk" },
  { href: "/pairs", label: "Pairs" },
  { href: "/rounds", label: "Rounds" },
  { href: "/filings", label: "Filings" },
  { href: "/export", label: "Export" },
  { href: "/notifications", label: "Notices" },
  { href: "/profile", label: "Profile" },
  { href: "/account", label: "Account" },
];

export function DeskFrame({ user, children }: { user: SessionUser; children: React.ReactNode }) {
  return (
    <div className="shell">
      <aside className="side">
        <Link href="/" className="brand">
          <span className="logo-mark" aria-hidden="true">4</span>
          <span>Count Four</span>
        </Link>
        <div style={{ height: "1rem" }} />
        <SideNav links={links} label="Desk" />
        {user.role === "ADMIN" || user.role === "STAFF" ? (
          <p style={{ marginTop: "1rem" }}>
            <Link href="/admin">Open admin</Link>
          </p>
        ) : null}
      </aside>
      <div>
        <div className="site-wrap">
          <div className="desk-bar">
            <p className="small muted" style={{ margin: 0 }}>
              {user.name} · {roleLabel(user.role)}
            </p>
            <div className="actions">
              <ThemeToggle />
              <form action={logoutAction}>
                <button className="btn-ghost" type="submit">Sign out</button>
              </form>
            </div>
          </div>
          <main id="main" className="stack">{children}</main>
          <footer className="desk-foot">
            <CareLine />
          </footer>
        </div>
      </div>
    </div>
  );
}
