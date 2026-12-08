"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, DollarSign, MessageSquare, MoreVertical, ShieldCheck, UserCheck, Users, X } from "lucide-react";
import { OVERVIEW_AREAS, OVERVIEW_KPIS, OVERVIEW_NOTIFICATIONS, OVERVIEW_TREND } from "@/lib/admin-demo-data";
import { Btn, KpiCard, KpiGrid, Panel, SelectBox, cn, smoothPath } from "./AdminUi";

const NOTIFICATION_STYLE = {
  signup: { icon: UserCheck, tone: "bg-emerald-100 text-emerald-600" },
  session: { icon: Users, tone: "bg-red-100 text-red-500" },
  kyc: { icon: ShieldCheck, tone: "bg-blue-100 text-blue-600" },
};
const NOTIFICATION_FILTERS = [
  { value: "all", label: "Notifications" },
  { value: "signup", label: "Signups" },
  { value: "session", label: "Sessions" },
  { value: "kyc", label: "Verification" },
];
const DOT = { amber: "bg-orange-500", green: "bg-emerald-600", blue: "bg-blue-600" };

const W = 560;
const H = 300;
const X0 = 20;
const X1 = 540;
const BASE = 260;
const TOP = 20;
const xOf = (day) => X0 + (day / 30) * (X1 - X0);
const yOf = (value) => BASE - value * (BASE - TOP);

function TrendChart() {
  const points = OVERVIEW_TREND.map(([day, value]) => [xOf(day), yOf(value)]);
  const line = smoothPath(points);
  const area = `${line} L${xOf(30)},${BASE} L${xOf(0)},${BASE} Z`;
  const focus = OVERVIEW_TREND.find(([day]) => day === 20) || OVERVIEW_TREND[0];
  const ticks = Array.from({ length: 13 }, (_, i) => i * 2.5);
  const labels = { 0: "0", 5: "5", 10: "10", 15: "15", 20: "20 day", 25: "25", 30: "30 day" };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Revenue and booking trend over the last 30 days" className="h-auto w-full">
      <defs>
        <linearGradient id="gs-trend-stroke" gradientUnits="userSpaceOnUse" x1={X0} x2={X1} y1="0" y2="0">
          <stop offset="0" stopColor="#c026d3" />
          <stop offset="0.3" stopColor="#6366f1" />
          <stop offset="0.62" stopColor="#22b8f0" />
          <stop offset="1" stopColor="#22c55e" />
        </linearGradient>
        <linearGradient id="gs-trend-fade" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="gs-trend-mask">
          <rect x="0" y="0" width={W} height={BASE} fill="url(#gs-trend-fade)" />
        </mask>
      </defs>
      <path d={area} fill="url(#gs-trend-stroke)" fillOpacity="0.35" mask="url(#gs-trend-mask)" />
      <path d={line} fill="none" stroke="url(#gs-trend-stroke)" strokeWidth="4" strokeLinecap="round" />
      <line x1={xOf(focus[0])} x2={xOf(focus[0])} y1={yOf(focus[1])} y2={BASE + 8} stroke="#94a3b8" strokeDasharray="4 4" />
      <circle cx={xOf(focus[0])} cy={yOf(focus[1])} r="7" fill="#fff" stroke="#2f9bf5" strokeWidth="4" />
      {ticks.map((day) => (
        <circle key={day} cx={xOf(day)} cy={BASE + 8} r={day === 20 ? 5 : 3.5} fill={day === 20 ? "#6366f1" : "#cbd5e1"} />
      ))}
      {Object.entries(labels).map(([day, text]) => (
        <text key={day} x={xOf(Number(day))} y={BASE + 34} textAnchor="middle" fontSize="13" fill="#475569">
          {text}
        </text>
      ))}
    </svg>
  );
}

export default function OverviewView() {
  const [alertOpen, setAlertOpen] = useState(true);
  const [filter, setFilter] = useState("all");
  const notifications = OVERVIEW_NOTIFICATIONS.filter((n) => filter === "all" || n.kind === filter);
  const k = OVERVIEW_KPIS;

  return (
    <>
      <KpiGrid className="lg:grid-cols-3 xl:grid-cols-5">
        <KpiCard label="Registered Users" value={k.registeredUsers.value} sub={k.registeredUsers.sub} subAs="pill" subTone="blue" icon={Users} tint="blue" />
        <KpiCard label="Verified Mentors" value={k.verifiedMentors.value} sub={k.verifiedMentors.sub} subAs="pill" subTone="teal" icon={ShieldCheck} tint="teal" />
        <KpiCard label="Upcoming Sessions" value={k.upcomingSessions.value} sub={k.upcomingSessions.sub} subAs="pill" subTone="purple" icon={CalendarDays} tint="purple" />
        <KpiCard label="Pending Requests" value={k.pendingRequests.value} sub={k.pendingRequests.sub} subAs="pill" subTone="red" icon={MessageSquare} tint="red" />
        <KpiCard label="New Added - Platform Earnings (Financials)" value={k.earnings.value} sub={k.earnings.sub} subTone="green" icon={DollarSign} tint="green" />
      </KpiGrid>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_1fr]">
        <Panel title="Pending approvals & Alerts" action={<SelectBox label="Filter notifications" value={filter} onChange={setFilter} options={NOTIFICATION_FILTERS} className="w-44" />}>
          <div className="grid gap-4 p-5 md:grid-cols-[1fr_1.1fr]">
            <div className="flex min-h-[230px] flex-col rounded-xl border border-slate-200 p-4">
              {alertOpen ? (
                <>
                  <div className="flex items-start justify-between">
                    <span className="rounded-md bg-orange-100 px-2.5 py-1 text-sm font-medium text-orange-700">Active alert</span>
                    <button type="button" aria-label="Dismiss alert" onClick={() => setAlertOpen(false)} className="rounded p-1 text-slate-500 hover:bg-slate-100">
                      <X size={18} aria-hidden="true" />
                    </button>
                  </div>
                  <p className="mt-4 text-xl font-bold leading-snug text-slate-900">Review 2 pending mentor KYC applications</p>
                  <div className="mt-auto pt-5">
                    <Btn href="/admin/mentors/applications?status=SUBMITTED" variant="navy">
                      Review Now <ArrowRight size={16} aria-hidden="true" />
                    </Btn>
                  </div>
                </>
              ) : (
                <p className="m-auto text-sm text-slate-500">No active alerts.</p>
              )}
            </div>
            <ul className="max-h-[260px] divide-y divide-slate-200 overflow-y-auto rounded-xl border border-slate-200 px-4">
              {notifications.length ? (
                notifications.map((n) => {
                  const style = NOTIFICATION_STYLE[n.kind];
                  const Icon = style.icon;
                  return (
                    <li key={n.id} className="flex items-center gap-3 py-3">
                      <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl", style.tone)}>
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold text-slate-900">{n.title}</span>
                        <span className="block truncate text-sm text-slate-600">{n.detail}</span>
                      </span>
                    </li>
                  );
                })
              ) : (
                <li className="py-10 text-center text-sm text-slate-500">Nothing here.</li>
              )}
            </ul>
          </div>
        </Panel>

        <Panel
          title="Revenue & Booking Trends"
          action={
            <span className="flex items-center gap-2">
              <span className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700">30 day timeline</span>
              <MoreVertical size={18} aria-hidden="true" className="text-slate-600" />
            </span>
          }
        >
          <div className="p-5">
            <TrendChart />
          </div>
        </Panel>
      </div>

      <section className="overflow-hidden rounded-2xl bg-white shadow-[0_10px_28px_rgba(15,23,42,0.07)] ring-1 ring-slate-200/70">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="bg-[#e3edf9] text-xs font-semibold uppercase tracking-wide text-slate-700">
                <th scope="col" className="px-5 py-3">Area</th>
                <th scope="col" className="px-5 py-3">Volume</th>
                <th scope="col" className="px-5 py-3">Status</th>
                <th scope="col" className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {OVERVIEW_AREAS.map((row) => (
                <tr key={row.id} className="hover:bg-blue-50/50">
                  <td className="px-5 py-4 text-base text-slate-900">{row.area}</td>
                  <td className="px-5 py-4 text-slate-800">{row.volume}</td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-2 text-slate-800">
                      <span className={cn("h-3 w-3 rounded-full", DOT[row.tone])} aria-hidden="true" />
                      {row.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    {row.primary ? (
                      <Btn href={row.href} variant="primary" size="sm">{row.action}</Btn>
                    ) : (
                      <Link href={row.href} className="font-semibold text-slate-900 hover:text-blue-700 hover:underline">{row.action}</Link>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
