import { AdminShell } from "@/components/admin/AdminShell";
import MentorsView from "@/components/admin/MentorsView";
import { requirePageAccess } from "@/server/auth/route-guards";

export const dynamic = "force-dynamic";

export default async function AdminMentorsPage() {
  await requirePageAccess(["ADMIN"]);

  return (
    <AdminShell title="Mentors Overview">
      <MentorsView />
    </AdminShell>
  );
}
