import { DashboardShell } from "@/components";
import { EarningsView } from "@/components/workspace/EarningsView";
import { parsePrice } from "@/components/workspace/ui";
import { requirePageAccess } from "@/server/auth/route-guards";
import { getMentorBookingItems } from "@/server/dashboard/queries";

export const dynamic = "force-dynamic";

const DAY = 24 * 60 * 60 * 1000;
const PLATFORM_FEE = 0.1; // mentor keeps 90% (see the onboarding flow and GTM plan)

const monthKey = (d) => `${d.getFullYear()}-${d.getMonth()}`;
const shortDate = (iso) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });

export default async function MentorEarningsPage() {
  const user = await requirePageAccess(["MENTOR"]);
  const items = await getMentorBookingItems(user.id, { statuses: ["CONFIRMED", "COMPLETED"], limit: 1000, sort: -1 });
  const now = Date.now();
  const net = (i) => Math.round(parsePrice(i.price) * (1 - PLATFORM_FEE));

  const completed = items.filter((i) => i.status === "COMPLETED");
  const escrowItems = items.filter((i) => i.status === "CONFIRMED");
  const total = completed.reduce((s, i) => s + net(i), 0);
  const escrow = escrowItems.reduce((s, i) => s + net(i), 0);

  // Completed sessions settle after 48h; until then they are "Processing".
  const released = completed.filter((i) => now - new Date(i.endIso).getTime() > 2 * DAY);
  const balance = released.reduce((s, i) => s + net(i), 0);

  // month-over-month trend
  const today = new Date();
  const thisM = completed.filter((i) => monthKey(new Date(i.startIso)) === monthKey(today)).reduce((s, i) => s + net(i), 0);
  const prev = new Date(today.getFullYear(), today.getMonth() - 1, 1);
  const prevM = completed.filter((i) => monthKey(new Date(i.startIso)) === monthKey(prev)).reduce((s, i) => s + net(i), 0);
  const trend = prevM > 0 ? `${thisM >= prevM ? "+" : ""}${Math.round(((thisM - prevM) / prevM) * 100)}% this month` : "After 10% platform fee";

  const monthly = Array.from({ length: 6 }, (_, k) => {
    const d = new Date(today.getFullYear(), today.getMonth() - 5 + k, 1);
    return {
      label: d.toLocaleDateString("en-US", { month: "short" }),
      value: completed.filter((i) => monthKey(new Date(i.startIso)) === monthKey(d)).reduce((s, i) => s + net(i), 0),
    };
  });
  const weekly = Array.from({ length: 8 }, (_, k) => {
    const end = now - (7 - k) * 7 * DAY;
    const start = end - 7 * DAY;
    return {
      label: new Date(end).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      value: completed.filter((i) => { const t = new Date(i.startIso).getTime(); return t > start && t <= end; }).reduce((s, i) => s + net(i), 0),
    };
  });

  const transactions = [
    ...completed.map((i) => ({
      id: i.id,
      ref: `PAY-${i.id.slice(-4).toUpperCase()}`,
      date: shortDate(i.startIso),
      sort: i.startIso,
      seeker: i.seeker,
      amount: net(i),
      status: now - new Date(i.endIso).getTime() > 2 * DAY ? "Released" : "Processing",
    })),
    ...escrowItems.map((i) => ({
      id: i.id,
      ref: `PAY-${i.id.slice(-4).toUpperCase()}`,
      date: shortDate(i.startIso),
      sort: i.startIso,
      seeker: i.seeker,
      amount: net(i),
      status: "In escrow",
    })),
  ].sort((a, b) => b.sort.localeCompare(a.sort));

  return (
    <DashboardShell
      role="mentor"
      title="Earnings & Payouts"
      description="Track your total consulting income, monitor processing fees, and view complete transaction & payout history."
    >
      <EarningsView
        summary={{ total, balance, escrow, trend, lastPayout: 0, lastPayoutDetail: "No payouts yet" }}
        monthly={monthly}
        weekly={weekly}
        transactions={transactions}
        hasPayoutAccount={false}
      />
    </DashboardShell>
  );
}
