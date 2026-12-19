import { AdminEmptyState } from "./AdminEmptyState";
import BookingsView from "./BookingsView";

export default function EscrowView({ bookings = [] }) {
  const tracked = bookings.filter((booking) => ["CONFIRMED", "COMPLETED", "NO_SHOW", "CANCELLED"].includes(booking.status));
  return <>
    <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
      <h2 className="font-semibold text-amber-950">Payment amounts hidden</h2>
      <p className="mt-1 text-sm text-amber-900">There is no verified payment ledger connected yet. Booking prices are not treated as escrow, paid income, or payout amounts.</p>
    </section>
    {tracked.length ? <BookingsView bookings={tracked} /> : <AdminEmptyState title="No saved escrow-related bookings" />}
  </>;
}
