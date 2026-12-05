export const PERMISSIONS = [
  {
    key: "pairs.read.own",
    name: "Read own pairs",
    description: "View the signed-in person saved inhale and exhale pairs.",
  },
  {
    key: "pairs.write.own",
    name: "Edit own pairs",
    description: "Save and update the signed-in person pairs. Seconds must be integers from 2 to 8.",
  },
  {
    key: "pairs.read.all",
    name: "Read every pair",
    description: "View saved pairs for every account.",
  },
  {
    key: "pairs.write.all",
    name: "Edit every pair",
    description: "Correct a saved pair on any account. Does not include deleting users.",
  },
  {
    key: "rounds.read.own",
    name: "Read own rounds",
    description: "View rounds the signed-in person marked done.",
  },
  {
    key: "rounds.write.own",
    name: "Mark own rounds",
    description: "Mark a round done or remove one of the signed-in person marks.",
  },
  {
    key: "rounds.read.all",
    name: "Read every round",
    description: "View round marks for every account.",
  },
  {
    key: "rounds.write.all",
    name: "Edit every round",
    description: "Mark or remove a round on any account.",
  },
  {
    key: "users.read",
    name: "Read users",
    description: "View the user directory.",
  },
  {
    key: "users.write",
    name: "Edit users",
    description: "Create and update user accounts. Staff cannot change roles with this permission.",
  },
  {
    key: "users.delete",
    name: "Delete users",
    description: "Remove user accounts. Admins only. Staff cannot receive this permission.",
  },
  {
    key: "roles.write",
    name: "Edit roles",
    description: "Change which permissions a role holds. Admins only. Staff cannot receive this permission.",
  },
  {
    key: "jobs.read",
    name: "Read jobs",
    description: "View the ROUND_DONE queue.",
  },
  {
    key: "jobs.process",
    name: "Process jobs",
    description: "Run due jobs and queue ROUND_DONE work.",
  },
  {
    key: "settings.write",
    name: "Edit settings",
    description: "Change the install name and the roundEnabled flag.",
  },
  {
    key: "blog.write",
    name: "Edit the journal",
    description: "Publish and edit journal posts.",
  },
  {
    key: "content.write",
    name: "Edit site content",
    description: "Edit pricing plans, quotes, and the media register.",
  },
  {
    key: "notifications.read",
    name: "Read all notices",
    description: "View notices across accounts.",
  },
  {
    key: "audit.read",
    name: "Read the audit log",
    description: "View the audit trail.",
  },
  {
    key: "export.rounds",
    name: "Export every filing",
    description: "Download a CSV of date and round count for every account.",
  },
  {
    key: "messages.read",
    name: "Read contact messages",
    description: "View messages sent from the public contact form.",
  },
] as const;

export type PermissionKey = (typeof PERMISSIONS)[number]["key"];

export const STAFF_EXCLUDED: PermissionKey[] = ["users.delete", "roles.write"];

export const USER_PERMISSIONS: PermissionKey[] = [
  "pairs.read.own",
  "pairs.write.own",
  "rounds.read.own",
  "rounds.write.own",
];

export function can(user: { role: string; permissions: string[] }, permission: string) {
  if (user.role === "STAFF" && (permission === "users.delete" || permission === "roles.write")) return false;
  return user.role === "ADMIN" || user.permissions.includes(permission);
}

export function isDeskRole(role: string) {
  return role === "ADMIN" || role === "STAFF";
}
