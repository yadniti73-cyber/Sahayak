"use client";

import { useState } from "react";
import { useAdminNotify, KpiCard, KpiGrid, Panel, Btn, StatusBadge } from "./AdminUi";
import { AdminEmptyState } from "./AdminEmptyState";

function display(value) {
  if (value == null || value === "") return "—";
  if (Array.isArray(value)) return value.join(", ") || "—";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

export default function BookingsView({ bookings = [] }) {
  const notify = useAdminNotify();
  const [rows, setRows] = useState(bookings);
  async function changeStatus(booking) {
    const status = window.prompt("Enter booking status", booking.status);
    if (!status || status.toUpperCase() === booking.status) return;
    const response = await fetch(`/api/admin/bookings/${booking.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: status.toUpperCase() }) });
    const result = await response.json();
    if (!response.ok) return notify(result.message || "Unable to update booking.");
    setRows((items) => items.map((item) => item.id === booking.id ? { ...item, status: result.data.booking.status } : item));
    notify("Booking updated.");
  }
  async function remove(booking) {
    if (!window.confirm("Delete this booking permanently?")) return;
    const response = await fetch(`/api/admin/bookings/${booking.id}`, { method: "DELETE" });
    const result = await response.json();
    if (!response.ok) return notify(result.message || "Unable to delete booking.");
    setRows((items) => items.filter((item) => item.id !== booking.id));
    notify("Booking deleted.");
  }
  const requested = rows.filter((booking) => booking.status === "REQUESTED").length;
  if (!rows.length) return <><KpiGrid><KpiCard label="Stored bookings" value="0" /><KpiCard label="Awaiting response" value="0" /><KpiCard label="Payments" value="Coming soon" /></KpiGrid><AdminEmptyState title="Bookings" /></>;
  const columns = Object.keys(bookings[0]);
  return (
    <>
      <KpiGrid><KpiCard label="Stored bookings" value={rows.length} /><KpiCard label="Awaiting response" value={requested} /><KpiCard label="Income" value="Coming soon" sub="Payment amounts are not shown" /></KpiGrid>
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <h2 className="px-5 py-4 text-lg font-semibold text-slate-900">Stored bookings</h2>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm">
        <thead><tr className="bg-slate-50">{columns.map((key) => <th key={key} className="px-5 py-3 font-semibold capitalize text-slate-700">{key.replace(/[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`)}</th>)}<th className="px-5 py-3">Manage</th></tr></thead>
        <tbody className="divide-y divide-slate-200">{rows.map((booking, index) => <tr key={booking.id || index}>{columns.map((key) => <td key={key} className="px-5 py-3 text-slate-700">{key === "status" ? <StatusBadge status={booking.status} /> : key === "price" ? "Coming soon" : display(booking[key])}</td>)}<td className="flex gap-2 px-5 py-3"><Btn size="sm" onClick={() => changeStatus(booking)}>Edit</Btn><Btn size="sm" variant="outlineRed" onClick={() => remove(booking)}>Delete</Btn></td></tr>)}</tbody>
      </table></div>
    </section>
    </>
  );
}
