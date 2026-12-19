"use client";

import { useMemo, useState } from "react";
import { Search, ShieldCheck, Trash2, Users } from "lucide-react";
import { Btn, DataTable, KpiCard, KpiGrid, Panel, PersonCell, SelectBox, StatusBadge, useAdminNotify } from "./AdminUi";

export default function MentorsView({ mentors: initialMentors }) {
  const notify = useAdminNotify();
  const [mentors, setMentors] = useState(initialMentors);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("ALL");
  const active = mentors.filter((mentor) => mentor.active).length;
  const verified = mentors.filter((mentor) => mentor.verified && mentor.active).length;
  const rows = useMemo(() => mentors.filter((mentor) => {
    const text = `${mentor.name} ${mentor.email} ${mentor.category} ${mentor.city}`.toLowerCase();
    const state = !mentor.active ? "INACTIVE" : mentor.verified ? "VERIFIED" : "PENDING";
    return (!query || text.includes(query.toLowerCase())) && (status === "ALL" || status === state);
  }), [mentors, query, status]);

  async function update(mentor, patch) {
    const response = await fetch(`/api/admin/mentors/${mentor.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(patch) });
    const result = await response.json();
    if (!response.ok) return notify(result.message || "Unable to update mentor.");
    setMentors((current) => current.map((item) => item.id === mentor.id ? { ...item, ...result.data.mentor } : item));
    notify("Mentor profile updated.");
  }

  async function remove(mentor) {
    if (!window.confirm(`Delete mentor account ${mentor.email}? This also removes associated account records.`)) return;
    const response = await fetch(`/api/admin/users/${mentor.userId}`, { method: "DELETE" });
    const result = await response.json();
    if (!response.ok) return notify(result.message || "Unable to delete mentor.");
    setMentors((current) => current.filter((item) => item.id !== mentor.id));
    notify("Mentor account deleted.");
  }

  async function edit(mentor) {
    const name = window.prompt("Mentor name", mentor.name || "");
    if (name === null) return;
    const category = window.prompt("Mentor category", mentor.category || "");
    if (category === null) return;
    const city = window.prompt("City", mentor.city || "");
    if (city === null) return;
    const headline = window.prompt("Professional headline", mentor.headline || "");
    if (headline === null) return;
    const price = window.prompt("Listed session price (not a paid amount)", mentor.price || "");
    if (price === null) return;
    const availability = window.prompt("Availability", mentor.availability || "");
    if (availability === null) return;
    const response = await fetch(`/api/admin/mentors/${mentor.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, category, city, headline, price, availability }) });
    const result = await response.json();
    if (!response.ok) return notify(result.message || "Unable to update mentor.");
    setMentors((current) => current.map((item) => item.id === mentor.id ? { ...item, name, category, city, headline, price, availability } : item));
    notify("Mentor profile updated.");
  }

  const columns = [
    { label: "Mentor", render: (mentor) => <PersonCell name={mentor.name} sub={mentor.email} /> },
    { label: "Category", render: (mentor) => mentor.category || "—" },
    { label: "City", render: (mentor) => mentor.city || "—" },
    { label: "Rating", render: (mentor) => mentor.rating },
    { label: "Sessions", render: (mentor) => mentor.sessions },
    { label: "Status", render: (mentor) => <StatusBadge status={!mentor.active ? "INACTIVE" : mentor.verified ? "VERIFIED" : "PENDING"} /> },
    { label: "Actions", className: "text-right", render: (mentor) => <div className="flex justify-end gap-2"><Btn size="sm" onClick={() => edit(mentor)}>Edit</Btn><Btn size="sm" onClick={() => update(mentor, { active: !mentor.active })}>{mentor.active ? "Deactivate" : "Activate"}</Btn><Btn variant="outlineRed" size="sm" onClick={() => remove(mentor)}><Trash2 size={15} /> Delete</Btn></div> },
  ];

  return <>
    <KpiGrid>
      <KpiCard label="Mentor profiles" value={mentors.length} icon={Users} tint="blue" />
      <KpiCard label="Verified and active" value={verified} icon={ShieldCheck} tint="green" />
      <KpiCard label="Active profiles" value={active} icon={Users} tint="teal" />
      <KpiCard label="Income" value="Coming soon" sub="Payment totals are not displayed" tint="amber" valueSize="md" />
    </KpiGrid>
    <Panel title="Mentors directory">
      <div className="flex flex-wrap gap-3 px-5 py-4"><input aria-label="Search mentors" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, email, category" className="h-11 min-w-[220px] flex-1 rounded-lg border border-slate-300 px-3" /><SelectBox label="Status" value={status} onChange={setStatus} options={[{ value: "ALL", label: "All statuses" }, { value: "VERIFIED", label: "Verified" }, { value: "PENDING", label: "Pending verification" }, { value: "INACTIVE", label: "Inactive" }]} className="w-52" /></div>
      <DataTable columns={columns} rows={rows} rowKey={(mentor) => mentor.id} footer={`Showing ${rows.length} of ${mentors.length} stored profiles`} empty="No matching database records." />
    </Panel>
  </>;
}
