import { AdminShell } from "@/components/admin/AdminShell";
import ReportsView from "@/components/admin/ReportsView";
import { requirePageAccess } from "@/server/auth/route-guards";
import { getAdminOverview } from "@/server/dashboard/queries";

export const dynamic = "force-dynamic";

export default async function AdminReportsPage() {
  await requirePageAccess(["ADMIN"]);
  const data = await getAdminOverview();

  return (
    <AdminShell title="Reports" description="A comprehensive overview of platform earnings, user growth, session trends, and key financial analytics.">
      <ReportsView data={data} />
    </AdminShell>
  );
}
