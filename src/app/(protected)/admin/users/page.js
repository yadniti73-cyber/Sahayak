import { AdminShell } from "@/components/admin/AdminShell";
import UsersView from "@/components/admin/UsersView";
import { requirePageAccess } from "@/server/auth/route-guards";
import { getAdminUsers } from "@/server/dashboard/queries";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  await requirePageAccess(["ADMIN"]);
  const data = await getAdminUsers();

  return (
    <AdminShell title="Users" showSearch>
      <UsersView data={data} />
    </AdminShell>
  );
}
