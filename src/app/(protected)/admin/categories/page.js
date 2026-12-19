import { AdminShell } from "@/components/admin/AdminShell";
import { AddCategoryForm } from "@/components/AddCategoryForm";
import { AdminCategoryManager } from "@/components/AdminCategoryManager";
import { requirePageAccess } from "@/server/auth/route-guards";
import { getAdminCategories } from "@/server/dashboard/queries";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  await requirePageAccess(["ADMIN"]);
  const categories = await getAdminCategories();

  return (
    <AdminShell title="Categories Management" description="Manage and optimize GuideShala's mentoring domains, categories, and tags">
      <div className="grid gap-5">
        <AddCategoryForm />
        <AdminCategoryManager categories={categories} />
      </div>
    </AdminShell>
  );
}
