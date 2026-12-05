import Link from "next/link";
import { CareLine } from "@/components/care-line";
import { SideNav } from "@/components/side-nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { roleLabel } from "@/lib/format";
import type { SessionUser } from "@/lib/types";
import { logoutAction } from "@/server/auth-actions";

const links = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/pairs", label: "Pairs" },
  { href: "/admin/rounds", label: "Rounds" },
  { href: "/admin/filings", label: "Filings" },
  { href: "/admin/jobs", label: "Jobs" },
  { href: "/admin/users", label: "Users" },
  { href: "/admin/roles", label: "Roles" },
  { href: "/admin/permissions", label: "Permissions" },
  { href: "/admin/blog", label: "Journal" },
  { href: "/admin/messages", label: "Messages" },
  { href: "/admin/notifications", label: "Notices" },
  { href: "/admin/audit", label: "Audit" },
  { href: "/admin/content", label: "Content" },
  { href: "/admin/media", label: "Media" },
  { href: "/admin/settings", label: "Settings" },
];

export function AdminFrame({
  user,
  roundOn,
  children,
}: {
  user: SessionUser;
  roundOn: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="shell">
      <aside className="side">
        <Link href="/" className="brand">
          <span className="logo-mark" aria-hidden="true">4</span>
          <span>Count Four</span>
        </Link>
        <p className="small muted">roundEnabled {roundOn ? "on" : "off"}</p>
        <SideNav links={links} label="Admin" />
      </aside>
      <div>
        <div className="site-wrap">
          <div className="admin-bar">
            <p className="small muted" style={{ margin: 0 }}>
              {user.name} · {roleLabel(user.role)}
              {user.role === "STAFF" ? " · staff cannot edit roles or delete users" : ""}
            </p>
            <div className="actions">
              <Link className="btn-ghost" href="/desk">Desk</Link>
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
