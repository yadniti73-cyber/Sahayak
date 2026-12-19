import { AdminShell } from "@/components/admin/AdminShell";
import OverviewView from "@/components/admin/OverviewView";
import { requirePageAccess } from "@/server/auth/route-guards";
import { getAdminOverview } from "@/server/dashboard/queries";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  await requirePageAccess(["ADMIN"]);
  const data = await getAdminOverview();

  return (
    <AdminShell title="Admin overview">
      <OverviewView data={data} />
    </AdminShell>
  );
}
