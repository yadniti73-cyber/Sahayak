import { AdminShell } from "@/components/admin/AdminShell";
import FeedbackView from "@/components/admin/FeedbackView";
import { requirePageAccess } from "@/server/auth/route-guards";

export const dynamic = "force-dynamic";

export default async function AdminFeedbackPage() {
  await requirePageAccess(["ADMIN"]);

  return (
    <AdminShell title="Feedback" description="Monitor, moderate, and analyze reviews, ratings, and issue reports from seekers and mentors.">
      <FeedbackView />
    </AdminShell>
  );
}
