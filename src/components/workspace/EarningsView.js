"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, Clock, Coins, Download, Wallet } from "lucide-react";
import { btnStyles, Card, inr, Pill, StatTile } from "./ui";

const statusTone = { Processing: "amber", Released: "mint", "In escrow": "yellow", Transferred: "mint" };

function AreaChart({ points }) {
  const W = 760, H = 230, padL = 36, padB = 34, padT = 16, padR = 16;
  const max = Math.max(1, ...points.map((p) => p.value));
  const x = (i) => padL + (points.length === 1 ? (W - padL - padR) / 2 : (i * (W - padL - padR)) / (points.length - 1));
  const y = (v) => padT + (1 - v / max) * (H - padT - padB);
  const line = points.map((p, i) => `${i ? "L" : "M"}${x(i)},${y(p.value)}`).join(" ");
  const area = `${line} L${x(points.length - 1)},${H - padB} L${x(0)},${H - padB} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Earnings over time" className="h-auto w-full">
      <defs>
        <linearGradient id="earnFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#3aa08c" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#3aa08c" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      {[0, 0.5, 1].map((t) => (
        <g key={t}>
          <line x1={padL} x2={W - padR} y1={y(max * t)} y2={y(max * t)} stroke="#e3e9f2" />
          <text x={padL - 6} y={y(max * t) + 4} textAnchor="end" fontSize="11" fill="#5a6577">{inr(max * t)}</text>
        </g>
      ))}
      <path d={area} fill="url(#earnFill)" />
      <path d={line} fill="none" stroke="#c9a53a" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      {points.map((p, i) => (
        <g key={p.label}>
          <circle cx={x(i)} cy={y(p.value)} r="4.5" fill="#fff" stroke="#2f8f7e" strokeWidth="2.5" />
          <text x={x(i)} y={H - 10} textAnchor="middle" fontSize="12" fill="#27364f">{p.label}</text>
        </g>
      ))}
    </svg>
  );
}

export function EarningsView({ summary, monthly, weekly, transactions, hasPayoutAccount }) {
  const [range, setRange] = useState("monthly");
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(0);
  const points = range === "monthly" ? monthly : weekly;

  const rows = useMemo(() => transactions.filter((t) => filter === "all" || t.status === filter), [transactions, filter]);
  const pages = Math.max(1, Math.ceil(rows.length / 5));
  const safePage = Math.min(page, pages - 1);
  const shown = rows.slice(safePage * 5, safePage * 5 + 5);

  return (
    <div className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile label="Total Earnings" value={inr(summary.total)} detail={summary.trend} icon={Coins} tone="green" />
        <StatTile label="Current Balance" value={inr(summary.balance)} detail="Will withdraw in next cycle" icon={Wallet} tone="blue" />
        <StatTile label="Pending in Escrow" value={inr(summary.escrow)} detail="From upcoming sessions awaiting release" icon={Clock} tone="amber" />
        <StatTile label="Last Payout" value={summary.lastPayout ? inr(summary.lastPayout) : "-"} detail={summary.lastPayoutDetail} icon={Download} tone="red" />
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[1.9fr_1fr]">
        <Card
          title="Income Analytics"
          action={
            <label className="relative">
              <span className="sr-only">Range</span>
              <select value={range} onChange={(e) => setRange(e.target.value)} className="appearance-none rounded-lg border border-[#c9d3e2] bg-[#eef3fa] py-2 pl-3 pr-8 text-base text-[#0f1f3d]">
                <option value="monthly">Monthly</option>
                <option value="weekly">Weekly</option>
              </select>
              <ChevronDown size={16} className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2" />
            </label>
          }
        >
          <p className="mb-2 text-xl text-[#0f1f3d]">Earnings Over Time</p>
          {points.every((p) => p.value === 0) ? (
            <p className="py-10 text-center text-[#44536b]">No earnings yet. Completed sessions will show up here.</p>
          ) : (
            <AreaChart points={points} />
          )}
        </Card>

        <Card title="Receiving Account">
          <p className="text-xl text-[#0f1f3d]">Primary Payout Method</p>
          {hasPayoutAccount ? null : (
            <p className="mt-2 text-base text-[#27364f]">No payout account linked yet. Add a bank account or UPI ID to receive weekly automatic payouts.</p>
          )}
          <Link href="/mentor/settings" className={`${btnStyles.teal} mt-4 !w-full !min-h-11 !text-lg`}>Edit / Manage Accounts →</Link>
          <button type="button" disabled title="Immediate payouts are not available yet" className="mt-3 block w-full text-center text-lg text-[#1f5fd0] underline decoration-dashed underline-offset-4 disabled:opacity-60">
            Request Immediate Payout
          </button>
        </Card>
      </div>

      <Card
        title="Transactions & Payout History"
        bodyClass="p-0"
        action={
          <label className="relative">
            <span className="sr-only">Filter transactions</span>
            <select value={filter} onChange={(e) => { setFilter(e.target.value); setPage(0); }} className="appearance-none rounded-lg border border-[#c9d3e2] bg-[#eef3fa] py-2 pl-3 pr-8 text-base text-[#0f1f3d]">
              <option value="all">All Transactions</option>
              <option value="Processing">Processing</option>
              <option value="Released">Released</option>
              <option value="In escrow">In escrow</option>
            </select>
            <ChevronDown size={16} className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2" />
          </label>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead>
              <tr className="bg-[#f1f5fb] text-sm font-semibold uppercase tracking-wide text-[#27364f]">
                {["Transaction ID", "Date", "Seeker / Activity", "Revenue", "Status", "Actions"].map((h) => <th key={h} className="px-5 py-3">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {shown.map((t) => (
                <tr key={t.id} className="border-t border-[#e3e9f2] text-base text-[#0f1f3d]">
                  <td className="px-5 py-3">#{t.ref}</td>
                  <td className="px-5 py-3">{t.date}</td>
                  <td className="px-5 py-3">{t.seeker} (Session payout)</td>
                  <td className="px-5 py-3 font-semibold text-[#16833a]">+{inr(t.amount)}</td>
                  <td className="px-5 py-3"><Pill tone={statusTone[t.status] || "gray"} className="!text-sm">{t.status}</Pill></td>
                  <td className="px-5 py-3"><Link href="/mentor/bookings" className={btnStyles.outline}>View Session</Link></td>
                </tr>
              ))}
              {shown.length === 0 ? <tr><td colSpan={6} className="px-5 py-10 text-center text-[#44536b]">No transactions yet.</td></tr> : null}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-[#e3e9f2] px-5 py-3 text-base text-[#27364f]">
          <span>Showing {rows.length ? safePage * 5 + 1 : 0}-{safePage * 5 + shown.length} of {rows.length} transactions.</span>
          <div className="flex gap-2">
            <button type="button" disabled={safePage === 0} onClick={() => setPage(safePage - 1)} className={btnStyles.outline}>Previous</button>
            <button type="button" disabled={safePage >= pages - 1} onClick={() => setPage(safePage + 1)} className={btnStyles.outline}>Next</button>
          </div>
        </div>
      </Card>
    </div>
  );
}
