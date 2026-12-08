import { AdminShell } from "@/components/admin/AdminShell";
import UsersView from "@/components/admin/UsersView";
import { requirePageAccess } from "@/server/auth/route-guards";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  await requirePageAccess(["ADMIN"]);

  return (
    <AdminShell title="Users" showSearch>
      <UsersView />
    </AdminShell>
  );
}
