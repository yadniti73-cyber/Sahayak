"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CalendarDays, ChevronLeft, ChevronRight, Filter, Loader2, MoreHorizontal, Search } from "lucide-react";
import { Avatar } from "../app-primitives";
import { modeLabel } from "../domain-cards";
import { btnStyles, fieldClass, Pill } from "./ui";

const PENDING = ["REQUESTED", "RESCHEDULE_REQUESTED"];
const PAGE_SIZE = 5;

const initials = (name = "") =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join("") || "S";

function statusPills(item) {
  if (PENDING.includes(item.status)) return [["Pending Confirmation", "amber"]];
  if (item.status === "CONFIRMED" && !item.isPast) {
    const mins = Math.round((new Date(item.startIso).getTime() - Date.now()) / 60000);
    const pills = [["Upcoming", "green"]];
    if (mins > 0 && mins <= 24 * 60) pills.push([mins < 60 ? `Starts in ${mins}m` : `Starts in ${Math.round(mins / 60)}h`, "mint"]);
    return pills;
  }
  const map = {
    COMPLETED: ["Completed", "gray"],
    CONFIRMED: ["Awaiting completion", "yellow"],
    CANCELLED: ["Cancelled", "red"],
    REJECTED: ["Rejected", "red"],
    NO_SHOW: ["No show", "red"],
    CLOSED: ["Closed", "gray"],
  };
  return [map[item.status] || [item.status, "gray"]];
}

function Row({ item, onDone }) {
  const router = useRouter();
  const [panel, setPanel] = useState(null); // "reject" | "later" | "details" | "menu"
  const [message, setMessage] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("18:00");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const pending = PENDING.includes(item.status);
  const upcoming = item.status === "CONFIRMED" && !item.isPast;
  const canComplete = item.status === "CONFIRMED" && item.isPast;
  const done = item.status === "COMPLETED";
  const toggle = (name) => { setPanel(panel === name ? null : name); setError(""); };

  async function send(action, extra = {}) {
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`/api/bookings/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ action, message: message.trim() || undefined, ...extra }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        setError(result.message || "Unable to update this session.");
        setBusy(false);
        return;
      }
      setPanel(null);
      setMessage("");
      setBusy(false);
      onDone(action);
      router.refresh();
    } catch {
      setError("Unable to update this session. Please try again.");
      setBusy(false);
    }
  }

  function submitLater(event) {
    event.preventDefault();
    if (!date) return send("SCHEDULE_LATER");
    const start = new Date(`${date}T${time}`);
    if (Number.isNaN(start.getTime()) || start <= new Date()) return setError("Please pick a time in the future.");
    return send("SCHEDULE_LATER", { startAtUtc: start.toISOString() });
  }

  const dots = (
    <button type="button" aria-label="More actions" onClick={() => toggle("menu")} className={`${btnStyles.outline} !px-2.5`}>
      <MoreHorizontal size={16} aria-hidden="true" />
    </button>
  );

  return (
    <li className="border-b border-[#e3e9f2] last:border-b-0">
      <div className="grid items-center gap-3 px-5 py-4 lg:grid-cols-[minmax(0,2.4fr)_1.2fr_0.8fr_1.2fr_1.6fr]">
        <div className="flex min-w-0 items-center gap-3">
          <Avatar initials={initials(item.seeker)} alt="" size="md" />
          <div className="min-w-0">
            <p className="truncate text-lg font-bold text-[#0f1f3d]">{item.seeker}</p>
            <p className="truncate text-sm text-[#27364f]">{item.notes || "Mentoring session"}</p>
          </div>
        </div>
        <p className="text-base text-[#0f1f3d]">{item.dateLabel}, {item.timeLabel}</p>
        <p className="text-base text-[#0f1f3d]">{item.mode === "VIDEO" ? "Video Call" : modeLabel[item.mode] || item.mode}</p>
        <div className="flex flex-wrap gap-1.5 lg:flex-col lg:items-start">
          {statusPills(item).map(([text, tone]) => <Pill key={text} tone={tone}>{text}</Pill>)}
        </div>
        <div className="flex flex-wrap items-center gap-2 lg:justify-end">
          {pending ? (
            <>
              <button type="button" disabled={busy} onClick={() => send("CONFIRM")} className={btnStyles.dark}>
                {busy && !panel ? <Loader2 size={15} className="animate-spin" aria-hidden="true" /> : null} Accept &amp; Confirm
              </button>
              <button type="button" disabled={busy} onClick={() => toggle("later")} className={btnStyles.outline}>Reschedule</button>
              <button type="button" disabled={busy} onClick={() => toggle("reject")} className={btnStyles.danger}>Reject</button>
            </>
          ) : null}
          {upcoming ? (
            <>
              <button
                type="button"
                disabled
                title="Video links are not set up yet. Share the meeting link with your student directly."
                className={btnStyles.primary}
              >
                Join Session
              </button>
              {dots}
            </>
          ) : null}
          {canComplete ? (
            <>
              <button type="button" disabled={busy} onClick={() => send("COMPLETE")} className={btnStyles.green}>Mark completed</button>
              {dots}
            </>
          ) : null}
          {done ? (
            <>
              <button type="button" disabled title="Session summaries are coming soon" className={btnStyles.outline}>Add Summary</button>
              <button type="button" onClick={() => toggle("details")} className={btnStyles.outline}>View Details</button>
            </>
          ) : null}
          {!pending && !upcoming && !canComplete && !done ? (
            <button type="button" onClick={() => toggle("details")} className={btnStyles.outline}>Session Details</button>
          ) : null}
        </div>
      </div>

      {panel === "menu" ? (
        <div className="mx-5 mb-4 flex flex-wrap gap-2 rounded-lg bg-[#f1f5fb] p-3">
          <button type="button" onClick={() => toggle("later")} className={btnStyles.outline}>Reschedule</button>
          <button type="button" onClick={() => toggle("details")} className={btnStyles.outline}>View Details</button>
        </div>
      ) : null}

      {panel === "details" ? (
        <div className="mx-5 mb-4 grid gap-1 rounded-lg bg-[#f1f5fb] p-4 text-sm text-[#27364f]">
          <p><b>When:</b> {item.dateLabel}, {item.timeLabel} - {item.endTimeLabel}</p>
          <p><b>Mode:</b> {modeLabel[item.mode] || item.mode}{item.price ? ` · ${item.price}` : ""}</p>
          <p><b>Student notes:</b> {item.notes || "None"}</p>
        </div>
      ) : null}

      {panel === "reject" ? (
        <div className="mx-5 mb-4 grid gap-3 rounded-lg bg-[#f1f5fb] p-4">
          <label className="grid gap-1.5 text-sm font-semibold">
            Reason (optional, sent to the student)
            <textarea className={`${fieldClass} min-h-20 resize-none`} maxLength={500} value={message} onChange={(e) => setMessage(e.target.value)} />
          </label>
          <div className="flex gap-2">
            <button type="button" disabled={busy} onClick={() => send("REJECT")} className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60">
              {busy ? <Loader2 size={15} className="animate-spin" aria-hidden="true" /> : null} Reject and notify
            </button>
            <button type="button" onClick={() => setPanel(null)} className={btnStyles.outline}>Cancel</button>
          </div>
        </div>
      ) : null}

      {panel === "later" ? (
        <form onSubmit={submitLater} className="mx-5 mb-4 grid gap-3 rounded-lg bg-[#f1f5fb] p-4">
          <p className="text-sm text-[#44536b]">Suggest another time, or leave the date empty to tell the student you will schedule it later.</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="grid gap-1.5 text-sm font-semibold">
              New date (optional)
              <input className={fieldClass} type="date" value={date} onChange={(e) => setDate(e.target.value)} min={new Date().toISOString().slice(0, 10)} />
            </label>
            <label className="grid gap-1.5 text-sm font-semibold">
              New time
              <input className={fieldClass} type="time" value={time} onChange={(e) => setTime(e.target.value)} disabled={!date} />
            </label>
          </div>
          <label className="grid gap-1.5 text-sm font-semibold">
            Message (optional)
            <textarea className={`${fieldClass} min-h-16 resize-none`} maxLength={500} value={message} onChange={(e) => setMessage(e.target.value)} />
          </label>
          <div className="flex gap-2">
            <button type="submit" disabled={busy} className={btnStyles.dark}>
              {busy ? <Loader2 size={15} className="animate-spin" aria-hidden="true" /> : null}
              {date ? "Suggest this time" : "Schedule later"} and notify
            </button>
            <button type="button" onClick={() => setPanel(null)} className={btnStyles.outline}>Cancel</button>
          </div>
        </form>
      ) : null}

      {error ? <p role="alert" className="mx-5 mb-4 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}
    </li>
  );
}

const DONE_TEXT = {
  CONFIRM: "Session confirmed. The student has been notified.",
  REJECT: "Request rejected. The student has been notified.",
  SCHEDULE_LATER: "Saved. The student has been notified.",
  COMPLETE: "Session marked as completed.",
};

export function MentorSessions({ items }) {
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState("ALL");
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(0);
  const [notice, setNotice] = useState("");

  const isUpcoming = (i) => i.status === "CONFIRMED" && !i.isPast;
  const isPending = (i) => PENDING.includes(i.status);
  const isCompleted = (i) => i.status === "COMPLETED";

  const counts = {
    all: items.length,
    upcoming: items.filter(isUpcoming).length,
    pending: items.filter(isPending).length,
    completed: items.filter(isCompleted).length,
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const tests = { all: () => true, upcoming: isUpcoming, pending: isPending, completed: isCompleted };
    return items
      .filter(tests[tab])
      .filter((i) => mode === "ALL" || i.mode === mode)
      .filter((i) => !q || i.seeker.toLowerCase().includes(q) || i.notes.toLowerCase().includes(q))
      // needs-action first, then upcoming soonest, then most recent history
      .sort((a, b) => {
        const rank = (i) => (isPending(i) ? 0 : isUpcoming(i) ? 1 : 2);
        return rank(a) - rank(b) || (rank(a) === 2 ? b.startIso.localeCompare(a.startIso) : a.startIso.localeCompare(b.startIso));
      });
  }, [items, tab, query, mode]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pages - 1);
  const shown = filtered.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);

  const tabs = [
    ["all", "All Sessions", "bg-[#2b3a55] text-white"],
    ["upcoming", "Upcoming", "bg-[#d4e4fb] text-[#2f55b8]"],
    ["pending", "Pending", "bg-[#fbe2b0] text-[#a56a07]"],
    ["completed", "Completed", "bg-[#dfe4ec] text-[#3d485c]"],
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-[0_10px_28px_rgba(15,23,42,0.07)]">
      <div className="flex flex-wrap items-center gap-3 border-b border-[#e3e9f2] px-4 py-3">
        <div role="tablist" className="flex flex-wrap items-center gap-1">
          {tabs.map(([key, label, badge]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              onClick={() => { setTab(key); setPage(0); }}
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-base font-medium transition ${tab === key ? "bg-[#e3e8f0] text-[#0f1f3d]" : "text-[#27364f] hover:bg-[#f1f5fb]"}`}
            >
              {label}
              <span className={`rounded-full px-2 py-0.5 text-sm font-semibold ${key === "all" ? "bg-[#2b3a55] text-white" : badge}`}>{counts[key]}</span>
            </button>
          ))}
        </div>
        <div className="relative ml-auto min-w-[220px] flex-1 sm:max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b7890]" aria-hidden="true" />
          <input
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(0); }}
            placeholder="Search by student name or topic..."
            aria-label="Search sessions"
            className={`${fieldClass} !pl-9`}
          />
        </div>
        <Link href="/mentor/availability" className={btnStyles.outline}>
          <CalendarDays size={16} aria-hidden="true" /> Integrate Google Calendar
        </Link>
        <button type="button" onClick={() => setShowFilters((v) => !v)} className={btnStyles.outline} aria-expanded={showFilters}>
          <Filter size={16} aria-hidden="true" /> Filters
        </button>
      </div>

      {showFilters ? (
        <div className="flex flex-wrap items-center gap-3 border-b border-[#e3e9f2] bg-[#f6f9fd] px-5 py-3 text-sm">
          <label className="flex items-center gap-2 font-semibold text-[#27364f]">
            Mode
            <select className={`${fieldClass} !w-auto`} value={mode} onChange={(e) => { setMode(e.target.value); setPage(0); }}>
              <option value="ALL">All modes</option>
              <option value="VIDEO">Video call</option>
              <option value="PHONE">Phone</option>
              <option value="IN_PERSON">In person</option>
            </select>
          </label>
        </div>
      ) : null}

      <div className="hidden grid-cols-[minmax(0,2.4fr)_1.2fr_0.8fr_1.2fr_1.6fr] gap-3 border-b border-[#e3e9f2] bg-[#f1f5fb] px-5 py-3 text-sm font-semibold uppercase tracking-wide text-[#27364f] lg:grid">
        <span>Student &nbsp; Session Topic</span>
        <span>Date &amp; Time</span>
        <span>Mode</span>
        <span>Status</span>
        <span className="text-right">Actions</span>
      </div>

      {notice ? <p role="status" className="border-b border-emerald-100 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-800">{notice}</p> : null}

      {shown.length === 0 ? (
        <p className="px-5 py-12 text-center text-[#44536b]">No sessions match. New requests from students will appear here.</p>
      ) : (
        <ul>{shown.map((item) => <Row key={item.id} item={item} onDone={(a) => setNotice(DONE_TEXT[a] || "Updated.")} />)}</ul>
      )}

      <div className="flex items-center justify-between gap-3 border-t border-[#e3e9f2] px-5 py-3 text-base text-[#27364f]">
        <span>
          Showing {filtered.length === 0 ? 0 : safePage * PAGE_SIZE + 1}-{safePage * PAGE_SIZE + shown.length} of {filtered.length} sessions
        </span>
        <div className="flex gap-1">
          <button type="button" aria-label="Previous page" disabled={safePage === 0} onClick={() => setPage(safePage - 1)} className={`${btnStyles.outline} !px-2`}><ChevronLeft size={16} /></button>
          <button type="button" aria-label="Next page" disabled={safePage >= pages - 1} onClick={() => setPage(safePage + 1)} className={`${btnStyles.outline} !px-2`}><ChevronRight size={16} /></button>
        </div>
      </div>
    </div>
  );
}
