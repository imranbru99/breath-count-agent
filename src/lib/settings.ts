import { prisma } from "@/lib/db";

export async function getSetting(key: string, fallback = "") {
  const row = await prisma.setting.findUnique({ where: { key } });
  return row?.value ?? fallback;
}

export async function roundEnabled() {
  return (await getSetting("roundEnabled", "true")) === "true";
}

export async function publicBrand() {
  const [companyName, supportEmail] = await Promise.all([
    getSetting("companyName", "Count Four"),
    getSetting("supportEmail", "desk@countfour.test"),
  ]);
  return { companyName, supportEmail };
}
