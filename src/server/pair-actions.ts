"use server";

import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { dayKey, parseDay } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { fail } from "@/lib/http";
import { enqueueRoundDone } from "@/lib/jobs";
import { roundEnabled } from "@/lib/settings";
import { checkedYes, parseBounded, parseSeconds, textValue } from "@/lib/validators";
import { can, requireUser } from "@/server/session";

function scopeBack(formData: FormData, id: string) {
  const admin = textValue(formData.get("scope")) === "admin";
  if (admin) return id ? `/admin/pairs/${id}` : "/admin/pairs/new";
  return id ? `/pairs/${id}/edit` : "/pairs/new";
}

export async function savePair(formData: FormData) {
  const actor = await requireUser();
  const id = textValue(formData.get("id"));
  const admin = textValue(formData.get("scope")) === "admin";
  const back = scopeBack(formData, id);
  const name = textValue(formData.get("name"));
  const inhale = parseSeconds(textValue(formData.get("inhale")));
  const exhale = parseSeconds(textValue(formData.get("exhale")));
  const note = textValue(formData.get("note"));
  const requestedUser = textValue(formData.get("userId"));
  if (!parseBounded(name, 2, 80)) fail(back, "name");
  if (inhale == null || exhale == null) fail(back, "seconds");
  if (note.length > 500) fail(back, "note");

  const existing = id ? await prisma.countPair.findUnique({ where: { id } }) : null;
  if (id && !existing) fail(admin ? "/admin/pairs" : "/pairs", "pair-missing");

  const ownerId = existing?.userId ?? (requestedUser || actor.id);
  const owns = ownerId === actor.id;
  const writingAll = can(actor, "pairs.write.all");
  if (!owns && !writingAll) redirect("/forbidden");
  if (owns && !writingAll && !can(actor, "pairs.write.own")) redirect("/forbidden");
  if (requestedUser && requestedUser !== ownerId && !writingAll) redirect("/forbidden");

  if (ownerId !== actor.id) {
    const owner = await prisma.user.findUnique({ where: { id: ownerId } });
    if (!owner) fail(back, "user-missing");
  }

  const active = checkedYes(formData, "active");
  if (existing) {
    await prisma.countPair.update({
      where: { id: existing.id },
      data: { name, inhale, exhale, note, active },
    });
    await writeAudit(actor.id, "pairs.update", "CountPair", existing.id, `Saved inhale ${inhale} and exhale ${exhale}.`);
    redirect(admin ? `/admin/pairs/${existing.id}?notice=pair-saved` : `/pairs/${existing.id}?notice=pair-saved`);
  }

  const created = await prisma.countPair.create({
    data: { name, inhale, exhale, note, active, userId: ownerId },
  });
  await writeAudit(actor.id, "pairs.create", "CountPair", created.id, `Saved inhale ${inhale} and exhale ${exhale}.`);
  redirect(admin ? `/admin/pairs/${created.id}?notice=pair-saved` : `/pairs/${created.id}?notice=pair-saved`);
}

export async function deletePair(formData: FormData) {
  const actor = await requireUser();
  const id = textValue(formData.get("id"));
  const admin = textValue(formData.get("scope")) === "admin";
  const back = admin ? `/admin/pairs/${id}` : `/pairs/${id}`;
  if (formData.get("confirm") !== "yes") fail(back, "confirm");
  const existing = await prisma.countPair.findUnique({ where: { id } });
  if (!existing) fail(admin ? "/admin/pairs" : "/pairs", "pair-missing");
  const owns = existing.userId === actor.id;
  if (!owns && !can(actor, "pairs.write.all")) redirect("/forbidden");
  if (owns && !can(actor, "pairs.write.own") && !can(actor, "pairs.write.all")) redirect("/forbidden");
  await writeAudit(actor.id, "pairs.delete", "CountPair", id, `Removed inhale ${existing.inhale} and exhale ${existing.exhale}.`);
  await prisma.countPair.delete({ where: { id } });
  redirect(admin ? "/admin/pairs?notice=pair-deleted" : "/pairs?notice=pair-deleted");
}

export async function markRound(formData: FormData) {
  const actor = await requireUser();
  const pairId = textValue(formData.get("pairId"));
  const back = textValue(formData.get("back")) || "/desk";
  const safeBack = back.startsWith("/") && !back.startsWith("//") ? back.split("?")[0] : "/desk";
  const day = parseDay(textValue(formData.get("markedOn")) || dayKey());
  const note = textValue(formData.get("note"));
  if (!day) fail(safeBack, "day");
  if (note.length > 240) fail(safeBack, "note");
  const pair = await prisma.countPair.findUnique({ where: { id: pairId } });
  if (!pair) fail(safeBack, "pair-missing");
  const owns = pair.userId === actor.id;
  if (!owns && !can(actor, "rounds.write.all")) redirect("/forbidden");
  if (owns && !can(actor, "rounds.write.own") && !can(actor, "rounds.write.all")) redirect("/forbidden");
  if (!pair.active && !can(actor, "rounds.write.all")) fail(safeBack, "pair-paused");

  await prisma.roundMark.create({
    data: { userId: pair.userId, pairId: pair.id, markedOn: day, note },
  });
  await writeAudit(
    actor.id,
    "rounds.mark",
    "RoundMark",
    pair.id,
    `Marked a round on ${day} for inhale ${pair.inhale} and exhale ${pair.exhale}.`,
  );
  const enabled = await roundEnabled();
  if (enabled) await enqueueRoundDone(actor.id, pair.userId, day);
  redirect(`${safeBack}?notice=${enabled ? "round-queued" : "round-marked"}`);
}

export async function deleteRound(formData: FormData) {
  const actor = await requireUser();
  const id = textValue(formData.get("id"));
  const admin = textValue(formData.get("scope")) === "admin";
  const back = admin ? "/admin/rounds" : "/rounds";
  const existing = await prisma.roundMark.findUnique({ where: { id }, include: { pair: true } });
  if (!existing) fail(back, "round-missing");
  const owns = existing.userId === actor.id;
  if (!owns && !can(actor, "rounds.write.all")) redirect("/forbidden");
  if (owns && !can(actor, "rounds.write.own") && !can(actor, "rounds.write.all")) redirect("/forbidden");
  await prisma.roundMark.delete({ where: { id } });
  await writeAudit(actor.id, "rounds.delete", "RoundMark", id, `Removed a round marked on ${existing.markedOn}.`);
  const enabled = await roundEnabled();
  if (enabled) await enqueueRoundDone(actor.id, existing.userId, existing.markedOn);
  redirect(`${back}?notice=${enabled ? "round-removed" : "round-removed-off"}`);
}
