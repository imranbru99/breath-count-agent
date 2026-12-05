import Link from "next/link";
import { Flash } from "@/components/flash";
import { dayKey } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { queueRoundJob, runJobsAction } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string; error?: string; processed?: string; completed?: string; failed?: string }>;
}) {
  await requirePermission("jobs.read");
  const query = await searchParams;
  const [jobs, users] = await Promise.all([
    prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 50, include: { createdBy: true } }),
    prisma.user.findMany({ orderBy: { email: "asc" }, select: { id: true, email: true } }),
  ]);
  return (
    <>
      <h1>ROUND_DONE</h1>
      <Flash notice={query.notice} error={query.error} processed={query.processed} completed={query.completed} failed={query.failed} />
      <div className="grid-2">
        <form action={runJobsAction} className="card stack">
          <h2>Run the queue</h2>
          <p>This button and npm run jobs call the same processor.</p>
          <button className="btn" type="submit">Run due jobs</button>
        </form>
        <form action={queueRoundJob} className="card stack">
          <h2>Queue a day</h2>
          <label className="field">
            Person
            <select name="userId" required>
              {users.map((user) => (
                <option key={user.id} value={user.id}>{user.email}</option>
              ))}
            </select>
          </label>
          <label className="field">
            Date
            <input type="date" name="day" defaultValue={dayKey()} max={dayKey()} required />
          </label>
          <button className="btn" type="submit">Queue ROUND_DONE</button>
        </form>
      </div>
      <div className="card" style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Status</th>
              <th>When</th>
              <th>By</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td><Link href={`/admin/jobs/${job.id}`}>{job.type}</Link></td>
                <td>{job.status}</td>
                <td>{job.runAt.toLocaleString("en-US")}</td>
                <td>{job.createdBy?.email ?? "system"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
