import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function JobPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("jobs.read");
  const { id } = await params;
  const job = await prisma.job.findUnique({ where: { id }, include: { createdBy: true } });
  if (!job) notFound();
  return (
    <>
      <p className="eyebrow">{job.status}</p>
      <h1>{job.type}</h1>
      <section className="card stack">
        <p>Attempts: {job.attempts}</p>
        <p>Queued by: {job.createdBy?.email ?? "system"}</p>
        <p>Run at: {job.runAt.toLocaleString("en-US")}</p>
        <h2>Payload</h2>
        <pre>{job.payload}</pre>
        <h2>Result</h2>
        <p>{job.result || "No result yet."}</p>
        {job.lastError ? <p className="banner bad">{job.lastError}</p> : null}
      </section>
    </>
  );
}
