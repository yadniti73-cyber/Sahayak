import { AdminShell } from "@/components/admin/AdminShell";
import BookingsView from "@/components/admin/BookingsView";
import { requirePageAccess } from "@/server/auth/route-guards";

export const dynamic = "force-dynamic";

export default async function AdminBookingsPage() {
  await requirePageAccess(["ADMIN"]);

  return (
    <AdminShell title="Bookings" description="Manage, track, and monitor all student and mentor sessions, transactions, and status.">
      <BookingsView />
    </AdminShell>
  );
}
