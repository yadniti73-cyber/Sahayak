"use client";

import { useMemo, useState } from "react";
import { Plus, ShieldAlert, Users } from "lucide-react";
import { USERS } from "@/lib/admin-demo-data";
import { Btn, DataTable, KpiCard, KpiGrid, Panel, PersonCell, RowActions, SearchBox, SelectBox, StatusBadge, showing, useAdminNotify } from "./AdminUi";

const JOIN_FILTERS = [
  { value: "all", label: "Join Date" },
  { value: "7", label: "Last 7 days" },
  { value: "30", label: "Last 30 days" },
];

export default function UsersView() {
  const notify = useAdminNotify();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [joined, setJoined] = useState("all");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return USERS.filter((u) => {
      if (q && !`${u.name} ${u.email}`.toLowerCase().includes(q)) return false;
      if (status !== "All" && u.status !== status) return false;
      if (joined !== "all" && u.joinedDaysAgo > Number(joined)) return false;
      return true;
    });
  }, [query, status, joined]);
  const filtered = rows.length !== USERS.length;

  const columns = [
    { label: "User", render: (u) => <PersonCell name={u.name} /> },
    { label: "Email", render: (u) => u.email },
    { label: "Joined Date", render: (u) => u.joined },
    { label: "Last Active", render: (u) => u.lastActive },
    { label: "Sessions Booked", render: (u) => `${u.sessions} sessions` },
    { label: "Status", render: (u) => <StatusBadge status={u.status} /> },
    {
      label: "Actions",
      className: "text-right",
      render: () => (
        <RowActions>
          <Btn onClick={() => notify("User detail pages are not connected to a backend yet.")}>View Details</Btn>
        </RowActions>
      ),
    },
  ];

  return (
    <>
      <KpiGrid className="lg:grid-cols-3">
        <KpiCard label="Total Seekers" value={USERS.length} sub="+2 today" subAs="pill" subTone="blue" icon={Users} tint="blue" />
        <KpiCard label="Active Seeker (Last 30 Days)" value={USERS.filter((u) => u.status === "Active").length} icon={Users} tint="red" />
        <KpiCard label="Pending Suspension/Issues" value={0} sub="All clear" subAs="pill" subTone="green" icon={ShieldAlert} tint="green" />
      </KpiGrid>

      <Panel title="Users Directory">
        <div className="flex flex-wrap items-center gap-3 px-5 pb-5 pt-4">
          <SearchBox value={query} onChange={setQuery} placeholder="Search by Name, Email..." className="min-w-[220px] flex-1" />
          <SelectBox prefix="Status" value={status} onChange={setStatus} options={["All", "Active", "Suspended", "Inactive"]} className="w-48" />
          <SelectBox label="Join date" value={joined} onChange={setJoined} options={JOIN_FILTERS} className="w-44" />
          <Btn variant="green" className="h-11" onClick={() => notify("Adding users is not connected to a backend yet.")}>
            <Plus size={18} aria-hidden="true" /> Add New User
          </Btn>
        </div>
        <DataTable columns={columns} rows={rows} rowKey={(u) => u.id} footer={showing(rows.length, filtered ? rows.length : USERS.length)} />
      </Panel>
    </>
  );
}
