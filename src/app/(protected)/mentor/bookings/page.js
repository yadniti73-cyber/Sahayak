import { AlertTriangle, CalendarClock, CheckSquare, HandCoins } from "lucide-react";
import { DashboardShell } from "@/components";
import { MentorSessions } from "@/components/workspace/MentorSessions";
import { StatTile } from "@/components/workspace/ui";
import { requirePageAccess } from "@/server/auth/route-guards";
import { getMentorBookingItems } from "@/server/dashboard/queries";

export const dynamic = "force-dynamic";

const DAY = 24 * 60 * 60 * 1000;

export default async function MentorBookingsPage() {
  const user = await requirePageAccess(["MENTOR"]);
  const items = await getMentorBookingItems(user.id, { limit: 500, sort: -1 });
  const now = Date.now();

  const completed = items.filter((i) => i.status === "COMPLETED").length;
  const upcomingWeek = items.filter(
    (i) => i.status === "CONFIRMED" && !i.isPast && new Date(i.startIso).getTime() < now + 7 * DAY
  ).length;
  const pending = items.filter((i) => ["REQUESTED", "RESCHEDULE_REQUESTED"].includes(i.status)).length;
  const cancelled = items.filter(
    (i) => ["CANCELLED", "REJECTED"].includes(i.status) && new Date(i.startIso).getTime() > now - 30 * DAY
  ).length;

  return (
    <DashboardShell
      role="mentor"
      title="My Sessions"
      description="View, manage, and track all your upcoming, pending, and completed mentoring sessions."
    >
      <div className="grid gap-5">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatTile label="Total Completed" value={`${completed} Sessions`} detail="All time" icon={CheckSquare} tone="blue" />
          <StatTile label="Upcoming This Week" value={`${upcomingWeek} Sessions`} detail="Ready to go" icon={CalendarClock} tone="sky" />
          <StatTile label="Pending Approval" value={`${pending} Requests`} detail="Needs response" icon={HandCoins} tone="amber" />
          <StatTile label="Cancelled / Rejected" value={String(cancelled)} detail="In last 30 days" icon={AlertTriangle} tone="red" />
        </div>
        <MentorSessions items={items} />
      </div>
    </DashboardShell>
  );
}
