"use client";

import { useMemo, useState } from "react";
import { Briefcase, Code2, Folder, GitBranch, Heart, LayoutDashboard, Plus, Rocket, Star } from "lucide-react";
import { CATEGORIES } from "@/lib/admin-demo-data";
import { Btn, ChipGroup, DataTable, KpiCard, KpiGrid, Panel, RowActions, SearchBox, SelectBox, StatusBadge, cn, showing, useAdminNotify } from "./AdminUi";

const ICONS = { briefcase: Briefcase, code: Code2, layout: LayoutDashboard, rocket: Rocket, heart: Heart };
const TILES = {
  teal: "bg-teal-100 text-teal-700",
  navy: "bg-slate-800 text-white",
  indigo: "bg-indigo-100 text-indigo-700",
  amber: "bg-amber-100 text-amber-700",
  green: "bg-emerald-100 text-emerald-700",
};
const TOTAL_CATEGORIES = 18;

export default function CategoriesView() {
  const notify = useAdminNotify();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [domain, setDomain] = useState("All domains");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATEGORIES.filter((c) => {
      if (q && !`${c.name} ${c.tags} ${c.domain}`.toLowerCase().includes(q)) return false;
      if (status && c.status !== status) return false;
      return domain === "All domains" || c.domain === domain;
    });
  }, [query, status, domain]);

  const columns = [
    {
      label: "Category",
      render: (c) => {
        const Icon = ICONS[c.icon] || Folder;
        return (
          <span className="flex items-center gap-3">
            <span className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-lg", TILES[c.tint])}>
              <Icon size={22} aria-hidden="true" />
            </span>
            <span className="max-w-[14rem] text-base font-medium leading-tight text-slate-900">{c.name}</span>
          </span>
        );
      },
    },
    { label: "Tags", render: (c) => <span className="block max-w-xs text-base leading-snug">{c.tags}</span> },
    { label: "Mentors", render: (c) => <span className="text-base">{c.mentors}</span> },
    { label: "Sessions", render: (c) => <span className="text-base">{c.sessions} sessions</span> },
    { label: "Status", render: (c) => <StatusBadge status={c.status} /> },
    {
      label: "Actions",
      className: "text-right",
      render: (c) => (
        <RowActions>
          <Btn onClick={() => notify(c.status === "Draft" ? "Reviewing drafts is not connected to a backend yet." : "Editing categories is not connected to a backend yet.")}>
            {c.status === "Draft" ? "Review" : "Edit Category"}
          </Btn>
        </RowActions>
      ),
    },
  ];

  return (
    <>
      <div className="grid gap-4 lg:grid-cols-[repeat(3,minmax(0,1fr))_auto]">
        <KpiCard label="Total Categories" value={TOTAL_CATEGORIES} sub="+2 this month" subAs="pill" subTone="blue" icon={Folder} tint="blue" />
        <KpiCard label="Sub-categories & Tags" value={124} sub="Active & mapped" subAs="pill" subTone="teal" icon={GitBranch} tint="teal" />
        <KpiCard label="Top Performing Category" value="Career Guidance" valueSize="md" sub="54% of all bookings" icon={Star} tint="amber" />
        <div className="flex flex-col items-stretch justify-center gap-3 lg:items-end">
          <Btn variant="teal" className="h-12 px-6" onClick={() => notify("Adding categories is not connected to a backend yet.")}>
            <Plus size={18} aria-hidden="true" /> Add New Category
          </Btn>
          <Btn className="h-12 px-6" onClick={() => notify("Reordering is not connected to a backend yet.")}>Reorder Categories</Btn>
        </div>
      </div>

      <Panel title="Categories Directory">
        <div className="flex flex-wrap items-center gap-3 px-5 pb-5 pt-4">
          <SearchBox value={query} onChange={setQuery} placeholder="Search by category name, tags, or domain..." className="min-w-[220px] flex-1" />
          <span className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white py-1 pl-3 pr-1 text-sm text-slate-700">
            Status
            <ChipGroup label="Category status" options={["Active", "Inactive"]} value={status} onChange={setStatus} />
          </span>
          <SelectBox prefix="Domains" value={domain} onChange={setDomain} options={["All domains", "Tech", "Business", "Career", "Wellbeing"]} className="w-64" />
        </div>
        <DataTable columns={columns} rows={rows} rowKey={(c) => c.id} footer={showing(rows.length, rows.length === CATEGORIES.length ? TOTAL_CATEGORIES : rows.length)} />
      </Panel>
    </>
  );
}
