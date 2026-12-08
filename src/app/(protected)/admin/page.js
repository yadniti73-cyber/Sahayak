import { AdminShell } from "@/components/admin/AdminShell";
import OverviewView from "@/components/admin/OverviewView";
import { requirePageAccess } from "@/server/auth/route-guards";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  await requirePageAccess(["ADMIN"]);

  return (
    <AdminShell title="Admin overview">
      <OverviewView />
    </AdminShell>
  );
}
