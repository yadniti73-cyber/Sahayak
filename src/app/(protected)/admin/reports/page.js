import { AdminShell } from "@/components/admin/AdminShell";
import ReportsView from "@/components/admin/ReportsView";
import { requirePageAccess } from "@/server/auth/route-guards";

export const dynamic = "force-dynamic";

export default async function AdminReportsPage() {
  await requirePageAccess(["ADMIN"]);

  return (
    <AdminShell title="Reports" description="A comprehensive overview of platform earnings, user growth, session trends, and key financial analytics.">
      <ReportsView />
    </AdminShell>
  );
}
