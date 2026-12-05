"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function SideNav({ links, label }: { links: { href: string; label: string }[]; label: string }) {
  const path = usePathname();
  return (
    <nav className="grid gap-1" aria-label={label}>
      {links.map((link) => {
        const exact = link.href === "/admin" || link.href === "/desk" || link.href === "/";
        const on = exact ? path === link.href : path === link.href || path.startsWith(`${link.href}/`);
        return (
          <Link key={link.href} href={link.href} className="nav-link" aria-current={on ? "page" : undefined}>
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function TopNav({ links }: { links: { href: string; label: string }[] }) {
  const path = usePathname();
  return (
    <nav className="nav-row" aria-label="Primary">
      {links.map((link) => {
        const on = link.href === "/" ? path === "/" : path === link.href || path.startsWith(`${link.href}/`);
        return (
          <Link key={link.href} href={link.href} aria-current={on ? "page" : undefined}>
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
