import { SECOND_MAX, SECOND_MIN } from "@/lib/constants";

export function textValue(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

export function parseBounded(value: string, min: number, max: number) {
  return value.length >= min && value.length <= max ? value : null;
}

export function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? null : "Enter a valid email.";
}

export function validatePassword(password: string) {
  if (password.length < 8 || password.length > 80) return "Use 8 to 80 characters.";
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) return "Include a letter and a number.";
  return null;
}

export function validatePersonName(name: string) {
  return parseBounded(name, 2, 80) ? null : "Enter a name between 2 and 80 characters.";
}

export function parseSeconds(value: string) {
  if (!/^\d+$/.test(value)) return null;
  const number = Number(value);
  if (!Number.isInteger(number) || number < SECOND_MIN || number > SECOND_MAX) return null;
  return number;
}

export function checkedYes(formData: FormData, name: string) {
  return formData.getAll(name).includes("yes");
}

export function safeNext(value: string) {
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return "";
  if (value.startsWith("/login") || value.startsWith("/register")) return "";
  return value;
}

export function landingPath(role: string, nextPath: string) {
  const next = safeNext(nextPath);
  if (role === "USER") {
    if (!next || next.startsWith("/admin")) return "/desk";
    return next;
  }
  if (!next || next === "/desk") return "/admin";
  return next;
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function localPath(value: string) {
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("..")) return null;
  if (value.length < 2 || value.length > 160) return null;
  return value;
}
