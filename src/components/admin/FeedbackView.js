"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Download, MessageSquareText, Star } from "lucide-react";
import { FEEDBACK } from "@/lib/admin-demo-data";
import { Btn, DataTable, KpiCard, KpiGrid, MoreButton, Panel, PersonCell, SearchBox, SelectBox, Stars, StatusBadge, cn, downloadCsv, showing, useAdminNotify } from "./AdminUi";

const TOTAL_REVIEWS = 324;
const LEGEND = [
  { label: "5 Stars", dot: "bg-blue-600" },
  { label: "4 Stars", dot: "bg-teal-500" },
  { label: "3 Stars", dot: "bg-yellow-400" },
  { label: "1-2 Stars (Alert)", dot: "bg-orange-500" },
  { label: "Reported", dot: "bg-red-600" },
];
const FILTERS = ["All Ratings", ...LEGEND.map((l) => l.label)];

function matchesRating(item, filter) {
  switch (filter) {
    case "5 Stars":
      return item.rating === 5;
    case "4 Stars":
      return item.rating === 4;
    case "3 Stars":
      return item.rating === 3;
    case "1-2 Stars (Alert)":
      return item.rating <= 2;
    case "Reported":
      return item.reported;
    default:
      return true;
  }
}

export default function FeedbackView() {
  const notify = useAdminNotify();
  const [query, setQuery] = useState("");
  const [rating, setRating] = useState("All Ratings");
  const [range, setRange] = useState("Last 30 Days");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FEEDBACK.filter((f) => (!q || `${f.seeker} ${f.mentor} ${f.comment}`.toLowerCase().includes(q)) && matchesRating(f, rating));
  }, [query, rating]);

  const columns = [
    { label: "Seeker", render: (f) => <PersonCell name={f.seeker} size="sm" /> },
    { label: "Mentor", render: (f) => <PersonCell name={f.mentor} sub={f.domain} size="sm" /> },
    { label: "Rating", render: (f) => <Stars value={f.rating} /> },
    { label: "Comment", render: (f) => <span className="block max-w-xs text-base leading-snug">{f.comment}</span> },
    { label: "Date", render: (f) => f.date },
    { label: "Status", render: (f) => <StatusBadge status={f.status} /> },
    {
      label: "Actions",
      className: "text-right",
      render: (f) => (
        <div className="flex items-center justify-end gap-2">
          {f.status === "Under Review" ? (
            <Btn variant="navy" onClick={() => notify("Issue review is not connected to a backend yet.")}>Review Issue</Btn>
          ) : (
            <Btn onClick={() => notify("Feedback details are not connected to a backend yet.")}>View Details</Btn>
          )}
          <MoreButton />
        </div>
      ),
    },
  ];

  return (
    <>
      <KpiGrid>
        <KpiCard label="Average Rating" value="4.8 / 5.0" sub="+0.2 this month" subTone="green" icon={Star} tint="blue" />
        <KpiCard label="Total Reviews" value={TOTAL_REVIEWS} sub="12 new this week" subTone="green" icon={MessageSquareText} tint="teal" />
        <KpiCard label="Poor Ratings (1-2★)" value={3} sub="Needs attention / review" subTone="amber" icon={AlertTriangle} tint="amber" />
        <KpiCard label="Satisfaction Rate (NPS)" value="94%" sub="+1.5% from last month" subTone="green" icon={AlertTriangle} tint="red" />
      </KpiGrid>

      <Panel>
        <div className="flex flex-wrap items-center gap-3 p-5">
          <SearchBox value={query} onChange={setQuery} placeholder="Search by seeker, mentor, or comment..." className="min-w-[240px] flex-1" />
          <SelectBox label="Rating filter" value={rating} onChange={setRating} options={FILTERS} className="w-48" />
          <div role="group" aria-label="Rating legend" className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {LEGEND.map((l) => (
              <button
                key={l.label}
                type="button"
                aria-pressed={rating === l.label}
                onClick={() => setRating(rating === l.label ? "All Ratings" : l.label)}
                className={cn("inline-flex items-center gap-2 rounded-md px-1.5 py-1 text-sm text-slate-800 transition hover:bg-slate-100", rating === l.label && "bg-slate-200 font-semibold")}
              >
                <span className={cn("h-3.5 w-3.5 rounded-[4px]", l.dot)} aria-hidden="true" />
                {l.label}
              </button>
            ))}
          </div>
          <SelectBox label="Date range" value={range} onChange={setRange} options={["Last 7 Days", "Last 30 Days", "Last 90 Days"]} className="w-44" />
          <Btn className="h-11" onClick={() => downloadCsv("feedback.csv", ["Seeker", "Mentor", "Rating", "Comment", "Date", "Status"], rows.map((f) => [f.seeker, f.mentor, f.rating, f.comment, f.date, f.status]))}>
            <Download size={18} aria-hidden="true" /> Export CSV
          </Btn>
        </div>
        <DataTable columns={columns} rows={rows} rowKey={(f) => f.id} footer={showing(rows.length, rows.length === FEEDBACK.length ? TOTAL_REVIEWS : rows.length)} />
      </Panel>
    </>
  );
}
