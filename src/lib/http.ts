import { redirect } from "next/navigation";

export function fail(path: string, code: string): never {
  const join = path.includes("?") ? "&" : "?";
  redirect(`${path}${join}error=${encodeURIComponent(code)}`);
}
