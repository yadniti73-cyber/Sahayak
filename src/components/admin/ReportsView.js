"use client";

import { CalendarDays, ShieldCheck, Users } from "lucide-react";
import { KpiCard, KpiGrid, Panel } from "./AdminUi";

export default function ReportsView({ data }) {
  const { stats, rows } = data;
  return <>
    <KpiGrid>
      <KpiCard label="Registered accounts" value={stats.users} icon={Users} tint="blue" />
      <KpiCard label="Verified mentors" value={stats.verifiedMentors} icon={ShieldCheck} tint="green" />
      <KpiCard label="Bookings" value={stats.totalBookings} icon={CalendarDays} tint="teal" />
      <KpiCard label="Revenue report" value="Coming soon" sub="Only verified paid transactions will be counted" tint="amber" valueSize="md" />
    </KpiGrid>
    <Panel title="Live operational report">
      <div className="overflow-x-auto"><table className="w-full min-w-[580px] text-left text-sm"><thead><tr className="bg-[#e6f1fb] text-xs uppercase text-slate-700">{["Metric", "Database total", "Details"].map((label) => <th key={label} className="px-5 py-3">{label}</th>)}</tr></thead><tbody className="divide-y divide-slate-200">{rows.map(([area, volume, detail]) => <tr key={area}><td className="px-5 py-4 font-semibold text-slate-900">{area}</td><td className="px-5 py-4">{volume}</td><td className="px-5 py-4">{detail}</td></tr>)}</tbody></table></div>
    </Panel>
    <Panel title="Financial analytics"><p className="px-5 py-5 text-sm text-slate-600">Coming soon — no income totals or estimates are shown until successful payment records are available.</p></Panel>
  </>;
}
