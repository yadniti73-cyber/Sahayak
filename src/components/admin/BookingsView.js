"use client";

import { useMemo, useState } from "react";
import { Ban, Clock, Download, Plus, Wallet } from "lucide-react";
import { BOOKINGS } from "@/lib/admin-demo-data";
import { Btn, ChipGroup, DataTable, KpiCard, KpiGrid, Panel, PersonCell, RowActions, SearchBox, SelectBox, StatusBadge, downloadCsv, showing, useAdminNotify } from "./AdminUi";

const TOTAL_BOOKINGS = 148;
const CHIP_TO_STATUS = { Upcoming: "Upcoming", Completed: "Completed", Pending: "Awaiting Approval", Cancelled: "Cancelled", Disputed: "Disputed" };

export default function BookingsView() {
  const notify = useAdminNotify();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All Statuses");
  const [range, setRange] = useState("Last 30 Days");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BOOKINGS.filter((b) => {
      if (q && !`${b.id} ${b.seeker} ${b.mentor}`.toLowerCase().includes(q)) return false;
      if (status === "All Statuses") return true;
      return b.status === (CHIP_TO_STATUS[status] || status);
    });
  }, [query, status]);
  const chipValue = Object.keys(CHIP_TO_STATUS).includes(status) ? status : "";

  function actionFor(b) {
    switch (b.status) {
      case "Ongoing":
        return <Btn variant="primary" onClick={() => notify("Live session rooms are not connected yet.")}>Join Live</Btn>;
      case "Completed":
        return <Btn variant="primary" onClick={() => notify("Payout release is not connected to a backend yet.")}>Release Payout</Btn>;
      case "Awaiting Approval":
        return <Btn onClick={() => notify("Booking requests are not connected to a backend yet.")}>View Request</Btn>;
      case "Disputed":
        return <Btn href="/admin/escrow" variant="outlineRed">Review Dispute</Btn>;
      default:
        return <Btn onClick={() => notify("Booking details are not connected to a backend yet.")}>View Details</Btn>;
    }
  }

  const columns = [
    { label: "Booking ID", render: (b) => <span className="font-medium text-slate-900">{b.id}</span> },
    { label: "Seeker", render: (b) => <PersonCell name={b.seeker} size="sm" /> },
    { label: "Mentor", render: (b) => <PersonCell name={b.mentor} sub={b.domain} size="sm" /> },
    { label: "Date & Time", render: (b) => b.when },
    { label: "Amount", render: (b) => `${b.amount} INR` },
    { label: "Status", render: (b) => <StatusBadge status={b.status} /> },
    { label: "Actions", className: "text-right", render: (b) => <RowActions>{actionFor(b)}</RowActions> },
  ];

  return (
    <>
      <KpiGrid>
        <KpiCard label="Total Bookings" value={TOTAL_BOOKINGS} sub="+12 today" subAs="pill" subTone="blue" icon={Wallet} tint="blue" />
        <KpiCard label="Today's Sessions" value={8} sub="4 ongoing, 4 upcoming" subAs="pill" subTone="teal" icon={Clock} tint="teal" />
        <KpiCard label="Pending Approval" value={3} sub="Awaiting response" subAs="pill" subTone="amber" icon={Clock} tint="amber" />
        <KpiCard label="Disputed / Cancelled" value={2} sub="Action required" subAs="pill" subTone="red" icon={Ban} tint="red" />
      </KpiGrid>

      <div className="flex flex-wrap justify-end gap-3">
        <Btn
          className="h-11"
          onClick={() => downloadCsv("bookings.csv", ["Booking ID", "Seeker", "Mentor", "Domain", "Date & Time", "Amount (INR)", "Status"], rows.map((b) => [b.id, b.seeker, b.mentor, b.domain, b.when, b.amount, b.status]))}
        >
          <Download size={18} aria-hidden="true" /> Export CSV
        </Btn>
        <Btn variant="teal" className="h-11" onClick={() => notify("Creating bookings is not connected to a backend yet.")}>
          <Plus size={18} aria-hidden="true" /> Create New Booking
        </Btn>
      </div>

      <Panel>
        <div className="flex flex-wrap items-center gap-3 p-5">
          <SearchBox value={query} onChange={setQuery} placeholder="Search by Booking ID, user, or mentor name..." className="min-w-[220px] flex-1" />
          <SelectBox label="Status" value={status} onChange={setStatus} options={["All Statuses", "Upcoming", "Ongoing", "Completed", "Pending", "Cancelled", "Disputed"]} className="w-48" />
          <ChipGroup label="Quick status filter" options={Object.keys(CHIP_TO_STATUS)} value={chipValue} onChange={(v) => setStatus(v || "All Statuses")} />
          <SelectBox label="Date range" value={range} onChange={setRange} options={["Last 7 Days", "Last 30 Days", "Last 90 Days"]} className="w-44" />
        </div>
        <DataTable columns={columns} rows={rows} rowKey={(b) => b.id} footer={showing(rows.length, rows.length === BOOKINGS.length ? TOTAL_BOOKINGS : rows.length)} />
      </Panel>
    </>
  );
}
