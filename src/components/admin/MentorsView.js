"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Plus, ShieldCheck, Star, Users } from "lucide-react";
import { MENTORS } from "@/lib/admin-demo-data";
import { Btn, ChipGroup, DataTable, KpiCard, KpiGrid, Panel, PersonCell, RowActions, SearchBox, SelectBox, StatusBadge, showing, useAdminNotify } from "./AdminUi";

const TOTAL_MENTORS = 15;

export default function MentorsView() {
  const notify = useAdminNotify();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All Statuses");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENTORS.filter((m) => {
      if (q && !`${m.name} ${m.email} ${m.domain} ${m.status}`.toLowerCase().includes(q)) return false;
      return status === "All Statuses" || m.status === status;
    });
  }, [query, status]);
  const unfiltered = rows.length === MENTORS.length;

  const columns = [
    { label: "User", render: (m) => <PersonCell name={m.name} /> },
    { label: "Email", render: (m) => m.email },
    { label: "Domain", render: (m) => m.domain },
    { label: "Added", render: (m) => m.added },
    {
      label: "Rating",
      render: (m) => (
        <span className="block leading-tight">
          <span className="flex items-center gap-1.5 font-medium text-slate-900">
            {m.rating ? <Star size={16} fill="currentColor" aria-hidden="true" className="text-amber-500" /> : null}
            {m.rating ?? "--"}
          </span>
          <span className="text-slate-700">{m.sessions} sessions</span>
        </span>
      ),
    },
    { label: "Status", render: (m) => <StatusBadge status={m.status} /> },
    {
      label: "Actions",
      className: "text-right",
      render: (m) => (
        <RowActions>
          {m.status === "Pending" ? (
            <Btn href="/admin/mentors/applications?status=SUBMITTED">Review KYC</Btn>
          ) : (
            <Btn onClick={() => notify("Mentor profiles are not connected to this list yet.")}>View Details</Btn>
          )}
        </RowActions>
      ),
    },
  ];

  return (
    <>
      <KpiGrid>
        <KpiCard label="Total Mentors" value={TOTAL_MENTORS} sub="+3 this week" subAs="pill" subTone="blue" icon={Users} tint="blue" />
        <KpiCard label="Verified Mentors" value={12} sub="Active" subAs="pill" subTone="green" icon={ShieldCheck} tint="green" />
        <KpiCard label="Pending Verification" value={3} sub="Review Required" subAs="pill" subTone="amber" icon={AlertTriangle} tint="amber" />
        <KpiCard label="Top Performers" value="5 Mentors" sub="Rating > 4.5" />
      </KpiGrid>

      <Panel title="Mentors Directory">
        <div className="flex flex-wrap items-center gap-3 px-5 pb-5 pt-4">
          <SearchBox value={query} onChange={setQuery} placeholder="Search by mentor name, skill, or status..." className="min-w-[220px] flex-1" />
          <SelectBox label="Status" value={status} onChange={setStatus} options={["All Statuses", "Pending", "Active", "Suspended"]} className="w-44" />
          <ChipGroup label="Quick status filter" options={["Pending", "Active", "Suspended"]} value={status === "All Statuses" ? "" : status} onChange={(v) => setStatus(v || "All Statuses")} />
          <Btn variant="green" className="h-11" onClick={() => notify("Adding mentors is not connected to a backend yet.")}>
            <Plus size={18} aria-hidden="true" /> Add New Mentor
          </Btn>
        </div>
        <DataTable columns={columns} rows={rows} rowKey={(m) => m.id} footer={showing(rows.length, unfiltered ? TOTAL_MENTORS : rows.length)} />
      </Panel>
    </>
  );
}
