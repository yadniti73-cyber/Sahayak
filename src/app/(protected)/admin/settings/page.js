import { AdminShell } from "@/components/admin/AdminShell";
import SettingsView from "@/components/admin/SettingsView";
import { requirePageAccess } from "@/server/auth/route-guards";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  await requirePageAccess(["ADMIN"]);

  return (
    <AdminShell title="Settings" description="Configure, manage, and update platform-wide settings, financial commission rates, verification policies, and security.">
      <SettingsView />
    </AdminShell>
  );
}
