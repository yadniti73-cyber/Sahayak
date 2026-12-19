import { AdminShell } from "@/components/admin/AdminShell";
import BookingsView from "@/components/admin/BookingsView";
import { requirePageAccess } from "@/server/auth/route-guards";
import { getAdminBookings } from "@/server/dashboard/queries";

export const dynamic = "force-dynamic";

export default async function AdminBookingsPage() {
  await requirePageAccess(["ADMIN"]);
  const bookings = await getAdminBookings({ limit: 200 });

  return (
    <AdminShell title="Bookings" description="Manage, track, and monitor all student and mentor sessions, transactions, and status.">
      <BookingsView bookings={bookings} />
    </AdminShell>
  );
}
