import { AdminShell } from "@/components/admin/AdminShell";
import CategoriesView from "@/components/admin/CategoriesView";
import { requirePageAccess } from "@/server/auth/route-guards";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  await requirePageAccess(["ADMIN"]);

  return (
    <AdminShell title="Categories Management" description="Manage and optimize GuideShala's mentoring domains, categories, and tags">
      <CategoriesView />
    </AdminShell>
  );
}
