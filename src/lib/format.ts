export function roleLabel(role: string) {
  if (role === "ADMIN") return "Admin";
  if (role === "STAFF") return "Staff";
  return "User";
}

export function pairLine(inhale: number, exhale: number) {
  return `Inhale ${inhale} · Exhale ${exhale}`;
}

export function digits(value: string | undefined) {
  return value && /^\d+$/.test(value) ? value : "0";
}
