export type AppRole = "ADMIN" | "STAFF" | "USER";

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  phone: string;
  address: string;
  countNote: string;
  notifyOnFile: boolean;
  role: AppRole;
  permissions: string[];
};
