import { AdminFrame } from "@/components/admin-frame";
import { roundEnabled } from "@/lib/settings";
import { requireDesk } from "@/server/session";

export const dynamic = "force-dynamic";

export const metadata = { robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireDesk();
  const roundOn = await roundEnabled();
  return (
    <AdminFrame user={user} roundOn={roundOn}>
      {children}
    </AdminFrame>
  );
}
