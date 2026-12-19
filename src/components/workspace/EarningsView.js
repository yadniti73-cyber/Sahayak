"use client";

import Link from "next/link";
import { Clock, Coins, Download, Wallet } from "lucide-react";
import { btnStyles, Card, StatTile } from "./ui";

const PENDING = "Coming soon";

export function EarningsView({ sessionCount = 0 }) {
  return (
    <div className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile label="Total Earnings" value={PENDING} detail="Verified payment records are not connected" icon={Coins} tone="green" />
        <StatTile label="Current Balance" value={PENDING} detail="No payout amount is displayed" icon={Wallet} tone="blue" />
        <StatTile label="Pending in Escrow" value={PENDING} detail="Payment processing is not connected" icon={Clock} tone="amber" />
        <StatTile label="Last Payout" value={PENDING} detail="Payout history will appear here" icon={Download} tone="red" />
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[1.9fr_1fr]">
        <Card title="Income analytics">
          <div className="py-12 text-center">
            <p className="text-lg font-semibold text-[#0f1f3d]">Coming soon</p>
            <p className="mt-2 text-sm text-[#44536b]">Income charts will use confirmed payment records only. No booking prices are treated as paid income.</p>
            <p className="mt-3 text-sm text-[#44536b]">{sessionCount} confirmed or completed sessions stored</p>
          </div>
        </Card>

        <Card title="Receiving Account">
          <p className="text-base text-[#0f1f3d]">Primary payout method</p>
          <p className="mt-2 text-sm text-[#44536b]">Payout account management is coming soon.</p>
          <Link href="/mentor/settings" className={`${btnStyles.teal} mt-4 !w-full !min-h-11 !text-lg`}>Manage account →</Link>
        </Card>
      </div>

      <Card title="Transactions & payout history" bodyClass="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead><tr className="bg-[#f1f5fb] text-sm font-semibold uppercase tracking-wide text-[#27364f]">{["Transaction", "Date", "Activity", "Payment", "Status"].map((label) => <th key={label} className="px-5 py-3">{label}</th>)}</tr></thead>
            <tbody><tr><td colSpan={5} className="px-5 py-10 text-center text-[#44536b]">No verified payment records are available. Booking records are not shown as transactions.</td></tr></tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
