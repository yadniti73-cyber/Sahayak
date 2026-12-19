"use client";

import { useMemo, useState } from "react";
import { Search, ShieldAlert, Users, Trash2 } from "lucide-react";
import { Btn, DataTable, KpiCard, KpiGrid, Panel, PersonCell, SelectBox, StatusBadge, useAdminNotify } from "./AdminUi";

export default function UsersView({ data }) {
  const notify = useAdminNotify();
  const [rows, setRows] = useState(data.rows);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("ALL");
  const active = rows.filter((row) => row.status === "ACTIVE").length;
  const filtered = useMemo(() => rows.filter((row) => {
    const text = `${row.name} ${row.email} ${row.role}`.toLowerCase();
    return (!query || text.includes(query.toLowerCase())) && (status === "ALL" || row.status === status);
  }), [rows, query, status]);

  async function setRole(user, role) {
    const response = await fetch(`/api/admin/users/${user.id}/role`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ role }) });
    const result = await response.json();
    if (!response.ok) return notify(result.message || "Could not update role.");
    setRows((current) => current.map((row) => row.id === user.id ? { ...row, role } : row));
    notify("User role updated.");
  }

  async function updateStatus(user, nextStatus) {
    const response = await fetch(`/api/admin/users/${user.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: nextStatus }) });
    const result = await response.json();
    if (!response.ok) return notify(result.message || "Could not update status.");
    setRows((current) => current.map((row) => row.id === user.id ? { ...row, status: nextStatus } : row));
    notify("Account status updated.");
  }

  async function edit(user) {
    const firstName = window.prompt("First name", user.name.split(" ")[0] || "");
    if (firstName === null) return;
    const lastName = window.prompt("Last name", user.name.split(" ").slice(1).join(" "));
    if (lastName === null) return;
    const email = window.prompt("Email address", user.email);
    if (email === null) return;
    const response = await fetch(`/api/admin/users/${user.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ firstName, lastName, email }) });
    const result = await response.json();
    if (!response.ok) return notify(result.message || "Could not update account.");
    setRows((current) => current.map((row) => row.id === user.id ? { ...row, name: `${firstName} ${lastName}`.trim(), email } : row));
    notify("Account details updated.");
  }

  async function remove(user) {
    if (!window.confirm(`Delete ${user.name} and associated account records? This cannot be undone.`)) return;
    const response = await fetch(`/api/admin/users/${user.id}`, { method: "DELETE" });
    const result = await response.json();
    if (!response.ok) return notify(result.message || "Could not delete user.");
    setRows((current) => current.filter((row) => row.id !== user.id));
    notify("User and associated records deleted.");
  }

  const columns = [
    { label: "User", render: (user) => <PersonCell name={user.name} sub={user.email} /> },
    { label: "Role", render: (user) => <select aria-label={`Change ${user.name}'s role`} value={user.role} onChange={(event) => setRole(user, event.target.value)} className="rounded-lg border border-slate-300 bg-white px-2 py-1.5">{["SEEKER", "MENTOR", "ADMIN"].map((role) => <option key={role}>{role}</option>)}</select> },
    { label: "Joined", render: (user) => user.joined || "—" },
    { label: "Sessions", render: (user) => user.sessions },
    { label: "Status", render: (user) => <select aria-label={`Change ${user.name}'s status`} value={user.status} onChange={(event) => updateStatus(user, event.target.value)} className="rounded-lg border border-slate-300 bg-white px-2 py-1.5">{["ACTIVE", "INACTIVE", "LOCKED"].map((value) => <option key={value}>{value}</option>)}</select> },
    { label: "Actions", className: "text-right", render: (user) => <div className="flex justify-end gap-2"><Btn size="sm" onClick={() => edit(user)}>Edit</Btn><Btn variant="outlineRed" size="sm" onClick={() => remove(user)}><Trash2 size={15} /> Delete</Btn></div> },
  ];

  return <>
    <KpiGrid className="lg:grid-cols-3">
      <KpiCard label="Registered accounts" value={data.total} icon={Users} tint="blue" />
      <KpiCard label="Active accounts" value={active} icon={Users} tint="green" />
      <KpiCard label="Inactive / locked" value={rows.length - active} icon={ShieldAlert} tint="amber" />
    </KpiGrid>
    <Panel title="Users directory">
      <div className="flex flex-wrap gap-3 px-5 py-4">
        <label className="relative min-w-[220px] flex-1"><span className="sr-only">Search users</span><Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, email, or role" className="h-11 w-full rounded-lg border border-slate-300 pl-10 pr-3" /></label>
        <SelectBox label="Status" value={status} onChange={setStatus} options={[{ value: "ALL", label: "All statuses" }, { value: "ACTIVE", label: "Active" }, { value: "INACTIVE", label: "Inactive" }, { value: "LOCKED", label: "Locked" }]} className="w-44" />
      </div>
      <DataTable columns={columns} rows={filtered} rowKey={(user) => user.id} footer={`Showing ${filtered.length} of ${data.total} stored accounts`} empty="No matching database records." />
    </Panel>
  </>;
}
