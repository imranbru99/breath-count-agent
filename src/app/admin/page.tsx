import Link from "next/link";
import { dayKey } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { roundEnabled } from "@/lib/settings";
import { runJobsAction } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function AdminHome() {
  const actor = await requirePermission("jobs.read");
  const today = dayKey();
  const [people, pairs, rounds, filings, pending, flag] = await Promise.all([
    prisma.user.count(),
    prisma.countPair.count(),
    prisma.roundMark.count({ where: { markedOn: today } }),
    prisma.roundFiling.count(),
    prisma.job.count({ where: { status: "pending" } }),
    roundEnabled(),
  ]);
  return (
    <>
      <p className="eyebrow">Admin</p>
      <h1>Count Four</h1>
      <p className="lede">
        roundEnabled is {flag ? "on" : "off"}. Staff cannot edit roles or delete users.
        {actor.role === "STAFF" ? " You are signed in as staff." : ""}
      </p>
      <div className="grid-3">
        <div className="card stat"><strong>{people}</strong><span>Accounts</span></div>
        <div className="card stat"><strong>{pairs}</strong><span>Pairs</span></div>
        <div className="card stat"><strong>{rounds}</strong><span>Rounds today</span></div>
        <div className="card stat"><strong>{filings}</strong><span>Filings</span></div>
        <div className="card stat"><strong>{pending}</strong><span>Pending jobs</span></div>
        <div className="card stat"><strong>{flag ? "On" : "Off"}</strong><span>roundEnabled</span></div>
      </div>
      <form action={runJobsAction}>
        <button className="btn" type="submit">Run due jobs</button>
      </form>
      <div className="actions">
        <Link href="/admin/jobs">Job queue</Link>
        <Link href="/admin/filings">Filings</Link>
        <Link href="/admin/settings">Flag</Link>
      </div>
    </>
  );
}
