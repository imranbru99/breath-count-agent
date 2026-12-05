import { writeAudit } from "@/lib/audit";
import { JOB_TYPE } from "@/lib/constants";
import { prisma } from "@/lib/db";
import { roundEnabled } from "@/lib/settings";

type RoundPayload = { userId?: string; day?: string };

export function parseJobPayload(payload: string): RoundPayload {
  try {
    const parsed = JSON.parse(payload) as RoundPayload;
    return {
      userId: typeof parsed.userId === "string" ? parsed.userId : undefined,
      day: typeof parsed.day === "string" ? parsed.day : undefined,
    };
  } catch {
    return {};
  }
}

export async function fileRounds(userId: string, day: string, actorId: string | null) {
  if (!(await roundEnabled())) {
    return `Skipped ${day} because roundEnabled is off. Filed counts were left unchanged.`;
  }

  const person = await prisma.user.findUnique({ where: { id: userId } });
  if (!person) throw new Error("That person is no longer on this install.");

  const pairs = await prisma.countPair.findMany({
    where: { userId },
    orderBy: { createdAt: "asc" },
  });
  if (pairs.length === 0) {
    return `${person.email} has no saved pairs for ${day}.`;
  }

  const lines: string[] = [];
  for (const pair of pairs) {
    const count = await prisma.roundMark.count({ where: { pairId: pair.id, markedOn: day } });
    const existing = await prisma.roundFiling.findUnique({
      where: { pairId_day: { pairId: pair.id, day } },
    });
    if (count === 0 && !existing) {
      lines.push(`Inhale ${pair.inhale} and exhale ${pair.exhale} has 0 rounds on ${day}.`);
      continue;
    }
    await prisma.roundFiling.upsert({
      where: { pairId_day: { pairId: pair.id, day } },
      create: { userId, pairId: pair.id, day, count },
      update: { count },
    });
    lines.push(`Filed count ${count} for inhale ${pair.inhale} and exhale ${pair.exhale} on ${day}.`);
    if (person.notifyOnFile && (!existing || existing.count !== count)) {
      await prisma.notification.create({
        data: {
          userId,
          title: `Filed count ${count}`,
          body: `${pair.name} on ${day} is filed at ${count}.`,
        },
      });
    }
  }

  const detail = lines.join(" ");
  await writeAudit(actorId, "rounds.file", "RoundFiling", null, detail);
  return detail;
}

export async function enqueueRoundDone(createdById: string, userId: string, day: string) {
  if (!(await roundEnabled())) return null;
  const pending = await prisma.job.findMany({
    where: { type: JOB_TYPE, status: "pending" },
    select: { payload: true },
  });
  const same = pending.some((job) => {
    const parsed = parseJobPayload(job.payload);
    return parsed.userId === userId && parsed.day === day;
  });
  if (same) return null;
  return prisma.job.create({
    data: {
      type: JOB_TYPE,
      payload: JSON.stringify({ userId, day }),
      status: "pending",
      runAt: new Date(),
      createdById,
    },
  });
}

async function runJob(type: string, payload: string, actorId: string | null) {
  if (type !== JOB_TYPE) {
    throw new Error(`No handler is registered for job type ${type}.`);
  }
  const parsed = parseJobPayload(payload);
  if (!parsed.userId || !parsed.day) throw new Error("ROUND_DONE needs a userId and a day.");
  return fileRounds(parsed.userId, parsed.day, actorId);
}

export async function processDueJobs(now = new Date()) {
  const due = await prisma.job.findMany({
    where: { status: "pending", runAt: { lte: now } },
    orderBy: { runAt: "asc" },
    take: 25,
  });
  const summary = { processed: 0, completed: 0, failed: 0 };

  for (const job of due) {
    const locked = await prisma.job.updateMany({
      where: { id: job.id, status: "pending" },
      data: { status: "processing", attempts: { increment: 1 } },
    });
    if (locked.count === 0) continue;
    summary.processed += 1;
    try {
      const result = await runJob(job.type, job.payload, job.createdById);
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "completed", result: result.slice(0, 4000), lastError: "" },
      });
      summary.completed += 1;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Job failed";
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "failed", lastError: message.slice(0, 1000) },
      });
      summary.failed += 1;
    }
  }

  return summary;
}
