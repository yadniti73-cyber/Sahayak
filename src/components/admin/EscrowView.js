"use client";

import { useState } from "react";
import { AlertTriangle, BadgeCheck, RefreshCw } from "lucide-react";
import { DISPUTES, ESCROW_STATS } from "@/lib/admin-demo-data";
import { Btn, KpiCard, KpiGrid, Panel, PersonAvatar, SelectBox, cn, inr, useAdminNotify } from "./AdminUi";

const PRIORITY = {
  High: "bg-red-100 text-red-600",
  Medium: "bg-yellow-100 text-yellow-700",
  Low: "bg-emerald-100 text-emerald-700",
};
const PRIORITY_RANK = { High: 0, Medium: 1, Low: 2 };
const LOG_TONE = { red: "bg-red-100 text-red-600", amber: "bg-amber-100 text-amber-700" };

export default function EscrowView() {
  const notify = useAdminNotify();
  const [open, setOpen] = useState(DISPUTES);
  const [selectedId, setSelectedId] = useState(DISPUTES[0].id);
  const [sort, setSort] = useState("Priority");
  const [held, setHeld] = useState(ESCROW_STATS.held);
  const [released, setReleased] = useState(ESCROW_STATS.releasedToday);
  const [resolved, setResolved] = useState(ESCROW_STATS.resolved30d);

  const list = [...open].sort((a, b) => (sort === "Priority" ? PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority] : b.id.localeCompare(a.id)));
  const selected = open.find((d) => d.id === selectedId) || list[0] || null;

  function resolve(kind) {
    if (!selected) return;
    const total = selected.base + selected.fee;
    setOpen((prev) => prev.filter((d) => d.id !== selected.id));
    setResolved((n) => n + 1);
    if (kind === "release") {
      setHeld((n) => n - total);
      setReleased((n) => n + selected.base);
      notify(`Released ${inr(selected.base)} to ${selected.mentor} for #${selected.id}.`);
    } else if (kind === "refund") {
      setHeld((n) => n - total);
      notify(`Refunded ${inr(total)} to ${selected.seeker} for #${selected.id}.`);
    } else {
      notify(`#${selected.id} sent back for rescheduling. Both parties will be notified.`);
    }
    setSelectedId(list.find((d) => d.id !== selected.id)?.id || "");
  }

  return (
    <>
      <p className="-mt-2 flex items-center justify-end gap-1.5 text-sm text-slate-700">
        Logged in <span className="font-bold text-slate-900">master admin</span>
        <BadgeCheck size={18} aria-hidden="true" className="text-sky-500" />
      </p>

      <KpiGrid>
        <KpiCard label="Total Escrow Held" value={inr(held)} sub={`In ${ESCROW_STATS.activeBookings} Active Bookings`} />
        <KpiCard surface="amber" label="Open Disputes" value={`${open.length} Tickets`} sub="Needs Resolution Action" subTone="navy" icon={AlertTriangle} tint="amber" />
        <KpiCard surface="green" label="Resolved (Last 30 Days)" value={`${resolved} disputes`} sub="average resolution time < 4 hours" subTone="navy" />
        <KpiCard surface="green" label="24h Payout Released" value={inr(released)} sub="Automatic Bank Payouts" subTone="navy" />
      </KpiGrid>

      <div className="grid items-start gap-6 xl:grid-cols-[1fr_1.15fr]">
        <section aria-label="Open disputes" className="grid gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-bold text-slate-900">Open Disputes ({open.length})</h2>
            <SelectBox label="Sort disputes" value={sort} onChange={setSort} options={["Priority", "Date"]} className="w-36" />
          </div>
          {list.length === 0 ? <p className="rounded-2xl bg-white p-8 text-center text-slate-600 ring-1 ring-slate-200">All disputes are resolved. Nice work.</p> : null}
          {list.map((d) => {
            const active = selected && d.id === selected.id;
            return (
              <button
                key={d.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedId(d.id)}
                className={cn("rounded-2xl bg-white p-4 text-left shadow-sm ring-1 transition hover:shadow-md", active ? "bg-sky-50/70 ring-2 ring-sky-500" : "ring-slate-200")}
              >
                <span className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-2">
                    <span className="font-semibold text-slate-900">#{d.id}</span>
                    <span className={cn("rounded-md px-2.5 py-0.5 text-sm font-medium", PRIORITY[d.priority])}>{d.priority} Priority</span>
                  </span>
                  {active ? <span className="rounded-md bg-slate-200 px-2.5 py-0.5 text-sm text-slate-700">Active</span> : null}
                </span>
                <span className="mt-3 flex flex-wrap items-center gap-2 text-slate-900">
                  Seeker: <b>{d.seeker}</b> <PersonAvatar name={d.seeker} size="xs" /> vs Mentor: <b>{d.mentor}</b> <PersonAvatar name={d.mentor} size="xs" />
                </span>
                <span className="mt-2 block text-slate-900">
                  Issue: <b>&quot;{d.issue}&quot;</b>
                </span>
                <span className="mt-1 block text-sm text-slate-800">
                  Date & Time: {d.when} ({d.sessionLabel}, {inr(d.base)})
                </span>
                {active ? <span className="mt-2 block text-slate-800">Description: {d.description}</span> : null}
              </button>
            );
          })}
        </section>

        <section aria-label="Dispute detail" className="grid gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Dispute Detail & Logs Investigation</h2>
            {selected ? <p className="mt-2 inline-block border-b-4 border-blue-700 pb-1 text-lg text-slate-900">Case File #{selected.id}</p> : null}
          </div>
          {selected ? (
            <>
              <Panel title="Evidence & Logs (Verification Details)">
                <div className="grid gap-4 p-5 md:grid-cols-2">
                  <div className="grid content-start gap-4">
                    <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
                      <h3 className="text-lg font-bold text-slate-900">Video Call logs</h3>
                      <dl className="mt-2 grid gap-1 text-slate-900">
                        <div>Seeker: {selected.logs.seeker}</div>
                        <div>Mentor: {selected.logs.mentor}</div>
                        <div>Call duration: {selected.logs.duration}</div>
                        <div className="flex flex-wrap items-center gap-2">
                          Status <span className={cn("rounded-md px-2.5 py-0.5 text-sm font-medium", LOG_TONE[selected.logs.tone])}>{selected.logs.status}</span>
                        </div>
                      </dl>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
                      <p className="text-lg font-bold text-slate-900">Escrow Amount Held: {inr(selected.base + selected.fee)}</p>
                      <p className="text-slate-800">(Base {inr(selected.base)} + Conv Fee {inr(selected.fee)})</p>
                    </div>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
                    <h3 className="text-lg font-bold text-slate-900">Chat History Preview</h3>
                    <ul className="mt-2 grid gap-2">
                      {selected.chat.map((m) => (
                        <li key={`${m.time}-${m.text}`} className="flex items-start justify-between gap-3 text-slate-900">
                          <span>{m.who}: &quot;{m.text}&quot;</span>
                          <span className="shrink-0 text-sm text-slate-700">{m.time}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 text-slate-800">{selected.chatNote}</p>
                  </div>
                </div>
              </Panel>

              <Panel title="Rapid Resolution Center (Decision Actions)">
                <div className="p-5">
                  <div className="flex flex-wrap gap-3">
                    <Btn variant="gray" className="h-12 px-5 text-base" onClick={() => resolve("release")}>Release to Mentor</Btn>
                    <Btn variant="teal" className="h-12 px-5 text-base" onClick={() => resolve("refund")}>Full Refund to Seeker</Btn>
                    <Btn className="h-12 px-5 text-base" onClick={() => resolve("reschedule")}>
                      Force Reschedule <RefreshCw size={16} aria-hidden="true" />
                    </Btn>
                  </div>
                  <p className="mt-4 text-sm text-slate-800">
                    <b>Note:</b> Full refund will send {inr(selected.base + selected.fee)} back to seeker&apos;s original payment method (Razorpay/UPI). Mentors will receive a notification email with a reason.
                  </p>
                </div>
              </Panel>
            </>
          ) : (
            <Panel>
              <p className="p-8 text-center text-slate-600">Select a dispute to inspect its evidence and logs.</p>
            </Panel>
          )}
        </section>
      </div>
    </>
  );
}
