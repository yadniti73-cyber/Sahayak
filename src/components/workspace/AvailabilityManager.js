"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, CalendarCheck, Check, Plus, Trash2 } from "lucide-react";
import { btnStyles, Card, fieldClass, StatTile, Toggle } from "./ui";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const DAY_INDEX = { Sunday: 0, Monday: 1, Tuesday: 2, Wednesday: 3, Thursday: 4, Friday: 5, Saturday: 6 };

const initialWeek = {
  Monday: { on: true, slots: [["09:00", "13:00"]] },
  Tuesday: { on: true, slots: [["10:00", "12:00"], ["14:00", "16:00"]] },
  Wednesday: { on: true, slots: [["09:00", "13:00"]] },
  Thursday: { on: true, slots: [["10:00", "14:00"]] },
  Friday: { on: true, slots: [["09:00", "13:00"]] },
  Saturday: { on: false, slots: [] },
  Sunday: { on: false, slots: [] },
};

const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const fmt = (t) => {
  const [h, m] = t.split(":").map(Number);
  return `${String(((h + 11) % 12) + 1).padStart(2, "0")}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
};

export function AvailabilityManager() {
  const [active, setActive] = useState(true);
  const [week, setWeek] = useState(initialWeek);
  const [overrides, setOverrides] = useState([
    { id: 1, label: "Nov 25, 2026: All Day", reason: "Vacation" },
  ]);
  const [calendarSync, setCalendarSync] = useState(true);
  const [calendarConnected, setCalendarConnected] = useState(false);
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState({ date: "", allDay: true, from: "14:00", to: "18:00", reason: "" });
  const [notice, setNotice] = useState("");
  const noticeHours = 4;

  const weeklyHours = useMemo(
    () => DAYS.reduce((sum, d) => sum + (week[d].on ? week[d].slots.reduce((s, [a, b]) => s + Math.max(0, toMin(b) - toMin(a)), 0) : 0), 0) / 60,
    [week]
  );

  const nextSlot = useMemo(() => {
    if (!active) return "Paused";
    const now = new Date();
    for (let add = 0; add < 8; add++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + add);
      const name = DAYS.find((n) => DAY_INDEX[n] === d.getDay());
      const cfg = week[name];
      if (!cfg.on) continue;
      const earliest = add === 0 ? now.getHours() * 60 + now.getMinutes() + noticeHours * 60 : -1;
      for (const [start, end] of [...cfg.slots].sort((a, b) => toMin(a[0]) - toMin(b[0]))) {
        const begin = Math.max(toMin(start), earliest);
        if (begin < toMin(end)) {
          const hh = String(Math.floor(begin / 60)).padStart(2, "0");
          const mm = String(Math.ceil((begin % 60) / 15) * 15 % 60).padStart(2, "0");
          return `${add === 0 ? "Today" : add === 1 ? "Tomorrow" : name.slice(0, 3)}, ${fmt(`${hh}:${mm}`)}`;
        }
      }
    }
    return "None this week";
  }, [week, active]);

  const setDay = (day, patch) => setWeek((w) => ({ ...w, [day]: { ...w[day], ...patch } }));
  const setSlot = (day, i, pos, value) =>
    setDay(day, { slots: week[day].slots.map((s, idx) => (idx === i ? (pos === 0 ? [value, s[1]] : [s[0], value]) : s)) });
  const addSlot = (day) =>
    setDay(day, { on: true, slots: [...week[day].slots, week[day].slots.length ? ["16:00", "18:00"] : ["09:00", "13:00"]] });

  function save() {
    const bad = DAYS.find((d) => week[d].on && week[d].slots.some(([a, b]) => toMin(b) <= toMin(a)));
    setNotice(bad ? `${bad}: each end time must be after its start time.` : "Weekly schedule saved on this device. Syncing to the booking system is not connected yet.");
  }

  function addOverride(e) {
    e.preventDefault();
    if (!draft.date) return;
    const date = new Date(`${draft.date}T00:00`).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
    const when = draft.allDay ? "All Day" : `${fmt(draft.from)} - ${fmt(draft.to)}`;
    setOverrides((o) => [...o, { id: Date.now(), label: `${date}: ${when}`, reason: draft.reason.trim() || "Blocked" }]);
    setDraft({ date: "", allDay: true, from: "14:00", to: "18:00", reason: "" });
    setAdding(false);
  }

  return (
    <div className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200/70 bg-white shadow-[0_10px_28px_rgba(15,23,42,0.07)] p-5">
          <div className="flex items-start justify-between">
            <p className="text-sm font-medium text-[#27364f]">Current Status</p>
            <Toggle checked={active} onChange={setActive} label="Open for new bookings" size="lg" />
          </div>
          <p className="mt-1 text-3xl font-extrabold text-[#0f1f3d]">{active ? "Active" : "Paused"}</p>
          <p className="text-sm text-[#44536b]">{active ? "Open for new bookings" : "Not accepting bookings"}</p>
        </div>
        <StatTile label="Available This Week" value={`${Number.isInteger(weeklyHours) ? weeklyHours : weeklyHours.toFixed(1)} Hours`} detail="From recurring schedule" icon={CalendarCheck} tone="blue" />
        <StatTile label="Next Open Slot" value={nextSlot} detail="Based on schedule" icon={CalendarCheck} tone="amber" valueClass="!text-2xl sm:!text-3xl" />
        <StatTile label="Booking Notice" value={`${noticeHours}h advance`} detail="Minimum lead time" icon={AlertTriangle} tone="red" />
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[1.9fr_1fr]">
        <div className="grid gap-4">
          <Card title="Weekly Recurring Schedule" description="Define the days and times you are regularly available for mentoring." bodyClass="px-5 py-1">
            <ul>
              {DAYS.map((day) => {
                const cfg = week[day];
                return (
                  <li key={day} className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[#e3e9f2] py-4 last:border-b-0">
                    <span className="w-28 text-xl font-medium text-[#0f1f3d]">{day}</span>
                    <Toggle checked={cfg.on} onChange={(v) => setDay(day, { on: v, slots: v && !cfg.slots.length ? [["09:00", "13:00"]] : cfg.slots })} label={`${day} available`} size="lg" />
                    {cfg.on ? (
                      <>
                        <div className="flex flex-wrap items-center gap-2">
                          {cfg.slots.map(([a, b], i) => (
                            <span key={i} className="flex items-center gap-1.5 rounded-lg border border-[#d5dde9] bg-[#f1f5fb] px-2 py-1">
                              <input type="time" value={a} onChange={(e) => setSlot(day, i, 0, e.target.value)} aria-label={`${day} start`} className="bg-transparent text-base text-[#0f1f3d] focus:outline-none" />
                              <span className="text-[#27364f]">to</span>
                              <input type="time" value={b} onChange={(e) => setSlot(day, i, 1, e.target.value)} aria-label={`${day} end`} className="bg-transparent text-base text-[#0f1f3d] focus:outline-none" />
                              {cfg.slots.length > 1 ? (
                                <button type="button" aria-label="Remove time range" onClick={() => setDay(day, { slots: cfg.slots.filter((_, idx) => idx !== i) })} className="text-red-600 hover:text-red-800">
                                  <Trash2 size={14} />
                                </button>
                              ) : null}
                            </span>
                          ))}
                        </div>
                        <span className="ml-auto flex items-center gap-4">
                          <button type="button" onClick={() => addSlot(day)} className="text-base text-[#1b2a44] hover:text-[#1f5fd0]">[+ Add hours]</button>
                          <button type="button" aria-label={`Clear ${day}`} onClick={() => setDay(day, { on: false, slots: [] })} className="text-red-600 hover:text-red-800">
                            <Trash2 size={18} />
                          </button>
                        </span>
                      </>
                    ) : (
                      <span className="text-lg text-[#8f9bb0]">Unavailable</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </Card>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={save} className={`${btnStyles.dark} !min-h-11 !px-5 !text-base`}>Save Weekly Schedule</button>
            {notice ? <p role="status" className="text-sm text-[#27364f]">{notice}</p> : null}
          </div>
        </div>

        <div className="grid gap-5">
          <Card title="Calendar Integrations" bodyClass="p-5">
            {calendarConnected ? (
              <div className="grid gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#e8f0fe] text-lg font-bold text-[#1a73e8]">31</span>
                  <div>
                    <p className="flex items-center gap-2 text-lg font-medium text-[#0f1f3d]">
                      Google Calendar <span className="rounded-full bg-[#d3f0de] px-2.5 py-0.5 text-xs font-semibold text-[#17623a]">Connected</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 border-t border-[#e3e9f2] pt-3">
                  <Toggle checked={calendarSync} onChange={setCalendarSync} label="Two-way sync" />
                  <span className="text-lg text-[#0f1f3d]">Two-way Sync</span>
                  <button type="button" onClick={() => setCalendarConnected(false)} className="ml-auto text-base text-[#27364f] underline">Disconnect</button>
                </div>
              </div>
            ) : (
              <div className="grid gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#e8f0fe] text-lg font-bold text-[#1a73e8]">31</span>
                  <p className="text-lg font-medium text-[#0f1f3d]">Google Calendar</p>
                </div>
                <p className="text-sm text-[#44536b]">Connect a calendar so personal events block your booking slots automatically. The Google connection is not available yet.</p>
              </div>
            )}
            <button
              type="button"
              onClick={() => setCalendarConnected(true)}
              disabled={calendarConnected}
              title="Preview only: the Google Calendar API is not wired up yet"
              className="mt-4 w-full rounded-lg border-2 border-dashed border-[#6b7890] py-3 text-lg text-[#0f1f3d] transition hover:bg-[#f1f5fb] disabled:opacity-50"
            >
              [+ Add Calendar Link]
            </button>
          </Card>

          <Card title="Date Overrides & Blockouts" bodyClass="p-5">
            <ul className="grid">
              {overrides.map((o) => (
                <li key={o.id} className="flex items-center justify-between gap-3 border-b border-[#e3e9f2] py-3 first:pt-0">
                  <p className="text-lg text-[#0f1f3d]">{o.label}<br /><span>({o.reason})</span></p>
                  <button type="button" aria-label="Remove block" onClick={() => setOverrides((list) => list.filter((x) => x.id !== o.id))} className="text-red-600 hover:text-red-800">
                    <Trash2 size={18} />
                  </button>
                </li>
              ))}
              {overrides.length === 0 ? <li className="pb-3 text-sm text-[#44536b]">No blocked dates.</li> : null}
            </ul>
            {adding ? (
              <form onSubmit={addOverride} className="mt-3 grid gap-3 rounded-lg bg-[#f1f5fb] p-3">
                <input type="date" required className={fieldClass} value={draft.date} onChange={(e) => setDraft({ ...draft, date: e.target.value })} aria-label="Date" />
                <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={draft.allDay} onChange={(e) => setDraft({ ...draft, allDay: e.target.checked })} /> All day</label>
                {!draft.allDay ? (
                  <div className="flex items-center gap-2">
                    <input type="time" className={fieldClass} value={draft.from} onChange={(e) => setDraft({ ...draft, from: e.target.value })} aria-label="From" />
                    <span>to</span>
                    <input type="time" className={fieldClass} value={draft.to} onChange={(e) => setDraft({ ...draft, to: e.target.value })} aria-label="To" />
                  </div>
                ) : null}
                <input className={fieldClass} placeholder="Reason (e.g. Vacation)" value={draft.reason} onChange={(e) => setDraft({ ...draft, reason: e.target.value })} maxLength={60} />
                <div className="flex gap-2">
                  <button type="submit" className={btnStyles.dark}><Check size={15} /> Block date</button>
                  <button type="button" onClick={() => setAdding(false)} className={btnStyles.outline}>Cancel</button>
                </div>
              </form>
            ) : (
              <button type="button" onClick={() => setAdding(true)} className="mt-3 w-full rounded-lg border-2 border-dashed border-[#6b7890] py-3 text-lg text-[#0f1f3d] transition hover:bg-[#f1f5fb]">
                <Plus size={0} className="hidden" /> [+ Block Specific Date]
              </button>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
