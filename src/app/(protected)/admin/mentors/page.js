import { AdminShell } from "@/components/admin/AdminShell";
import MentorsView from "@/components/admin/MentorsView";
import { requirePageAccess } from "@/server/auth/route-guards";
import { getAdminMentors } from "@/server/dashboard/queries";

export const dynamic = "force-dynamic";

export default async function AdminMentorsPage() {
  await requirePageAccess(["ADMIN"]);
  const mentors = await getAdminMentors();

  return (
    <AdminShell title="Mentors Overview">
      <MentorsView mentors={mentors} />
    </AdminShell>
  );
}
