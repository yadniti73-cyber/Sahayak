import { DashboardShell } from "@/components";
import { AvailabilityManager } from "@/components/workspace/AvailabilityManager";
import { requirePageAccess } from "@/server/auth/route-guards";

export const dynamic = "force-dynamic";

export default async function MentorAvailabilityPage() {
  await requirePageAccess(["MENTOR"]);
  return (
    <DashboardShell
      role="mentor"
      title="Availability"
      description="Set your regular weekly schedule, connect external calendars, and block out dates for vacations or time off."
    >
      <AvailabilityManager />
    </DashboardShell>
  );
}
