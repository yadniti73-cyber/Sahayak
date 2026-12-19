import { DashboardShell } from "@/components";
import { EarningsView } from "@/components/workspace/EarningsView";
import { requirePageAccess } from "@/server/auth/route-guards";
import { getMentorBookingItems } from "@/server/dashboard/queries";

export const dynamic = "force-dynamic";

export default async function MentorEarningsPage() {
  const user = await requirePageAccess(["MENTOR"]);
  const items = await getMentorBookingItems(user.id, { statuses: ["CONFIRMED", "COMPLETED"], limit: 1000, sort: -1 });

  return (
    <DashboardShell
      role="mentor"
      title="Earnings & Payouts"
      description="Payment amounts and payout history will appear when verified payment records are connected."
    >
      <EarningsView sessionCount={items.length} />
    </DashboardShell>
  );
}
