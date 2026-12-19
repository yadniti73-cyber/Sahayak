"use client";

import { Bell, CalendarDays, ShieldCheck, Users } from "lucide-react";
import { KpiCard, KpiGrid, Panel } from "./AdminUi";

export default function OverviewView({ data }) {
  const { stats, rows } = data;
  return (
    <>
      <KpiGrid>
        <KpiCard label="Registered users" value={stats.users} sub={`${stats.signupsToday} joined today`} icon={Users} tint="blue" />
        <KpiCard label="Verified mentors" value={stats.verifiedMentors} sub={`${stats.pendingMentors} awaiting review`} icon={ShieldCheck} tint="green" />
        <KpiCard label="Upcoming sessions" value={stats.upcomingConfirmed} sub={`${stats.totalBookings} stored bookings`} icon={CalendarDays} tint="teal" />
        <KpiCard label="Pending requests" value={stats.pendingRequests} sub="Awaiting mentor response" icon={Bell} tint="amber" />
      </KpiGrid>
      <Panel title="Platform activity">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead><tr className="bg-[#e6f1fb] text-xs uppercase text-slate-700">{["Area", "Stored records", "Status"].map((h) => <th key={h} className="px-5 py-3">{h}</th>)}</tr></thead>
            <tbody className="divide-y divide-slate-200">{rows.map(([area, volume, status]) => <tr key={area}><td className="px-5 py-4 font-semibold text-slate-900">{area}</td><td className="px-5 py-4 text-slate-700">{volume}</td><td className="px-5 py-4 text-slate-700">{status}</td></tr>)}</tbody>
          </table>
        </div>
      </Panel>
      <Panel title="Income and payouts"><p className="px-5 py-5 text-sm text-slate-600">Coming soon — payment totals will appear after verified payment records are connected.</p></Panel>
    </>
  );
}
