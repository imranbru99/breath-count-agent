"use server";

import bcrypt from "bcryptjs";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { fail } from "@/lib/http";
import { checkedYes, parseBounded, textValue, validatePassword, validatePersonName } from "@/lib/validators";
import { requireUser } from "@/server/session";

export async function saveProfile(formData: FormData) {
  const actor = await requireUser();
  const name = textValue(formData.get("name"));
  const phone = textValue(formData.get("phone"));
  const address = textValue(formData.get("address"));
  const countNote = textValue(formData.get("countNote"));
  if (validatePersonName(name)) fail("/profile", "name");
  if (phone.length > 40 || address.length > 200 || countNote.length > 500) fail("/profile", "fields");
  await prisma.user.update({
    where: { id: actor.id },
    data: {
      name,
      phone,
      address,
      countNote,
      notifyOnFile: checkedYes(formData, "notifyOnFile"),
    },
  });
  await writeAudit(actor.id, "profile.update", "User", actor.id, `Updated profile for ${actor.email}.`);
  const { redirect } = await import("next/navigation");
  redirect("/profile?notice=profile-saved");
}

export async function savePassword(formData: FormData) {
  const actor = await requireUser();
  const current = String(formData.get("current") || "");
  const password = String(formData.get("password") || "");
  const confirm = String(formData.get("confirm") || "");
  const user = await prisma.user.findUnique({ where: { id: actor.id } });
  if (!user) fail("/account", "user-missing");
  const matches = await bcrypt.compare(current, user.passwordHash);
  if (!matches) fail("/account", "credentials");
  if (validatePassword(password)) fail("/account", "password");
  if (password !== confirm) fail("/account", "password-match");
  if (!parseBounded(password, 8, 80)) fail("/account", "password");
  await prisma.user.update({
    where: { id: actor.id },
    data: { passwordHash: await bcrypt.hash(password, 10) },
  });
  await writeAudit(actor.id, "profile.password", "User", actor.id, "Updated password.");
  const { redirect } = await import("next/navigation");
  redirect("/account?notice=password-saved");
}

export async function markOwnNotificationRead(formData: FormData) {
  const actor = await requireUser();
  const id = textValue(formData.get("id"));
  await prisma.notification.updateMany({ where: { id, userId: actor.id }, data: { read: true } });
  const { redirect } = await import("next/navigation");
  redirect("/notifications?notice=notifications-read");
}
