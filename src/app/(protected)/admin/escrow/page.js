import { AdminShell } from "@/components/admin/AdminShell";
import EscrowView from "@/components/admin/EscrowView";
import { requirePageAccess } from "@/server/auth/route-guards";
import { getAdminBookings } from "@/server/dashboard/queries";

export const dynamic = "force-dynamic";

export default async function AdminEscrowPage() {
  await requirePageAccess(["ADMIN"]);
  const bookings = await getAdminBookings({ limit: 200 });

  return (
    <AdminShell title="Escrow & Dispute Resolution" description="Monitor live escrow funds, inspect reported issues, examine call logs, and approve payouts or seeker refunds.">
      <EscrowView bookings={bookings} />
    </AdminShell>
  );
}
