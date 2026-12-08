"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Coins, FileText, HandCoins, Wallet } from "lucide-react";
import { GENERATED_REPORTS, REPORT_CATEGORY_SHARE, REPORT_GMV, REPORT_MONTHS, REPORT_REVENUE } from "@/lib/admin-demo-data";
import { Btn, DataTable, KpiCard, KpiGrid, MoreButton, Panel, SearchBox, SelectBox, downloadCsv, smoothPath, useAdminNotify } from "./AdminUi";

const RANGES = {
  "Quarterly View / Month Range": [0, 11],
  "Q1 (Jan–Mar)": [0, 2],
  "Q2 (Apr–Jun)": [3, 5],
  "Q3 (Jul–Sep)": [6, 8],
  "Q4 (Oct–Dec)": [9, 11],
};

function TrendChart({ range }) {
  const [from, to] = RANGES[range];
  const months = REPORT_MONTHS.slice(from, to + 1);
  const gmv = REPORT_GMV.slice(from, to + 1);
  const revenue = REPORT_REVENUE.slice(from, to + 1);
  const W = 720;
  const H = 300;
  const X0 = 20;
  const X1 = 700;
  const BASE = 250;
  const TOP = 20;
  const max = 5.4;
  const xAt = (i) => (months.length === 1 ? (X0 + X1) / 2 : X0 + (i / (months.length - 1)) * (X1 - X0));
  const yAt = (v) => BASE - (v / max) * (BASE - TOP);
  const gPoints = gmv.map((v, i) => [xAt(i), yAt(v)]);
  const rPoints = revenue.map((v, i) => [xAt(i), yAt(v)]);
  const gLine = smoothPath(gPoints);
  const rLine = smoothPath(rPoints);
  const fill = (line) => `${line} L${xAt(months.length - 1)},${BASE} L${xAt(0)},${BASE} Z`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Monthly GMV and revenue" className="h-auto w-full">
      <defs>
        <linearGradient id="gs-rep-gold" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#d9a93f" stopOpacity="0.35" />
          <stop offset="1" stopColor="#d9a93f" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="gs-rep-teal" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#14a38b" stopOpacity="0.4" />
          <stop offset="1" stopColor="#14a38b" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <line x1={X0} x2={X1} y1={BASE} y2={BASE} stroke="#e2e8f0" />
      {gPoints.length > 1 ? (
        <>
          <path d={fill(gLine)} fill="url(#gs-rep-gold)" />
          <path d={fill(rLine)} fill="url(#gs-rep-teal)" />
          <path d={gLine} fill="none" stroke="#d4a43a" strokeWidth="3" strokeLinecap="round" />
          <path d={rLine} fill="none" stroke="#14968a" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : null}
      {months.map((m, i) => (
        <text key={m} x={xAt(i)} y={BASE + 28} textAnchor="middle" fontSize="14" fill="#334155">
          {m}
        </text>
      ))}
      <text x={(X0 + X1) / 2} y={H - 6} textAnchor="middle" fontSize="14" fill="#334155">
        Year 2026
      </text>
    </svg>
  );
}

function Donut() {
  const cx = 240;
  const cy = 150;
  const r = 80;
  const stroke = 42;
  const circumference = 2 * Math.PI * r;
  const total = REPORT_CATEGORY_SHARE.reduce((sum, s) => sum + s.value, 0);
  let acc = 0;
  const segments = REPORT_CATEGORY_SHARE.map((s) => {
    const start = acc / total;
    acc += s.value;
    const mid = (start + s.value / total / 2) * 2 * Math.PI;
    return { ...s, start, mid, length: (s.value / total) * circumference };
  });
  const at = (radius, angle) => [cx + radius * Math.sin(angle), cy - radius * Math.cos(angle)];

  return (
    <svg viewBox="0 0 480 300" role="img" aria-label="Top performance categories" className="h-auto w-full overflow-visible">
      <g transform={`rotate(-90 ${cx} ${cy})`}>
        {segments.map((s) => (
          <circle key={s.label} cx={cx} cy={cy} r={r} fill="none" stroke={s.color} strokeWidth={stroke} strokeDasharray={`${s.length} ${circumference - s.length}`} strokeDashoffset={-s.start * circumference} />
        ))}
      </g>
      {segments.map((s) => {
        const [px, py] = at(r, s.mid);
        const [lx, ly] = at(r + stroke / 2 + 22, s.mid);
        const side = Math.sin(s.mid);
        return (
          <g key={`${s.label}-label`}>
            <text x={px} y={py + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">
              {s.value}%
            </text>
            <text x={lx} y={ly + 4} textAnchor={side > 0.25 ? "start" : side < -0.25 ? "end" : "middle"} fontSize="14" fill="#1e293b">
              {s.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function ReportsView() {
  const notify = useAdminNotify();
  const [range, setRange] = useState("Quarterly View / Month Range");
  const [dateRange, setDateRange] = useState("Year to Date");
  const [query, setQuery] = useState("");
  const [exportChoice, setExportChoice] = useState("Export Data");

  const reports = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GENERATED_REPORTS.filter((r) => !q || r.name.toLowerCase().includes(q));
  }, [query]);

  function exportSummary(choice) {
    setExportChoice("Export Data");
    if (choice === "CSV") {
      downloadCsv("platform-summary.csv", ["Month", "GMV (k USD)", "Revenue (k USD)"], REPORT_MONTHS.map((m, i) => [m, REPORT_GMV[i], REPORT_REVENUE[i]]));
    } else if (choice === "PDF") {
      notify("PDF export is not connected to a backend yet.");
    }
  }

  function download(report) {
    if (report.format === "CSV") {
      downloadCsv(`${report.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.csv`, ["Report", "Time range", "Completed on"], [[report.name, report.range, report.completed]]);
    } else {
      notify("PDF downloads are not connected to a backend yet.");
    }
  }

  const columns = [
    { label: "Report Name", render: (r) => <span className="text-base text-slate-900">{r.name}</span> },
    { label: "Time Range", render: (r) => r.range },
    { label: "Completed On", render: (r) => r.completed },
    { label: "Format", render: (r) => r.format },
    { label: "File Size", render: (r) => r.size },
    {
      label: "Actions",
      className: "text-right",
      render: (r) => (
        <div className="flex items-center justify-end gap-2">
          <Btn onClick={() => download(r)}>Download {r.format}</Btn>
          <MoreButton />
        </div>
      ),
    },
  ];

  return (
    <>
      <KpiGrid>
        <KpiCard label="Total GMV" labelNote="(Gross Merchandise Value)" value="$34.8k" sub="+18.4% YoY" subTone="green" icon={Wallet} tint="blue" />
        <KpiCard label="Platform Revenue" labelNote="(Commission)" value="$4.5k" sub="+14.2% YoY" subTone="green" icon={HandCoins} tint="teal" />
        <KpiCard label="Avg. Session Value (AOV)" value="$140" sub="1 hr average session" subTone="amber" icon={Coins} tint="amber" />
        <KpiCard label="Successful Bookings" value="94%" sub="2% Cancel/Disputed" subTone="red" icon={AlertTriangle} tint="red" />
      </KpiGrid>

      <div className="flex flex-wrap items-center justify-end gap-3">
        <span className="relative inline-flex items-center">
          <FileText size={18} aria-hidden="true" className="pointer-events-none absolute left-3 text-slate-700" />
          <SelectBox label="Export data" value={exportChoice} onChange={exportSummary} options={["Export Data", "CSV", "PDF"]} className="w-44 [&_select]:pl-10" />
        </span>
        <span className="inline-flex items-center gap-2 text-sm font-medium text-slate-800">
          Date Range
          <SelectBox label="Date range" value={dateRange} onChange={setDateRange} options={["Year to Date", "Last 30 Days", "Last Quarter"]} className="w-44" />
        </span>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.55fr_1fr]">
        <Panel title="Monthly Revenue & GMV Trend" action={<SelectBox label="Chart range" value={range} onChange={setRange} options={Object.keys(RANGES)} className="w-72" />}>
          <div className="px-5 pb-5">
            <p className="flex flex-wrap gap-x-6 text-sm text-slate-700">
              <span className="inline-flex items-center gap-2"><span className="h-1 w-5 rounded bg-[#d4a43a]" aria-hidden="true" />GMV (Gold Line)</span>
              <span className="inline-flex items-center gap-2"><span className="h-1 w-5 rounded bg-[#14968a]" aria-hidden="true" />Revenue (Teal Line)</span>
            </p>
            <TrendChart range={range} />
          </div>
        </Panel>
        <Panel title="Top Performance Categories">
          <div className="px-5 pb-5 pt-2">
            <Donut />
          </div>
        </Panel>
      </div>

      <Panel title="Recent Activity & Generated Reports" action={<SearchBox value={query} onChange={setQuery} placeholder="Search" className="w-full sm:w-72" />}>
        <div className="mt-4">
          <DataTable columns={columns} rows={reports} rowKey={(r) => r.id} empty="No reports match your search." />
        </div>
      </Panel>
    </>
  );
}
