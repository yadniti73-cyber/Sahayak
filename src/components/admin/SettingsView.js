"use client";

import { useState } from "react";
import { Briefcase, CalendarClock, ShieldAlert, UserPlus } from "lucide-react";
import { ADMIN_ROLES, DEFAULT_FINANCE, DEFAULT_SECURITY } from "@/lib/admin-demo-data";
import { Btn, DataTable, KpiCard, KpiGrid, Panel, SelectBox, Toggle, useAdminNotify } from "./AdminUi";

const PAYOUTS = {
  weekly: { label: "Weekly (Wednesdays)", title: "Weekly", sub: "Every Wednesday" },
  biweekly: { label: "Bi-weekly (Alternate Wednesdays)", title: "Bi-weekly", sub: "Every other Wednesday" },
  monthly: { label: "Monthly (1st of the month)", title: "Monthly", sub: "1st of every month" },
};
const GST = {
  include: "Include 18% GST on platform fees",
  exclude: "Exclude GST from platform fees",
};
const toOptions = (map) => Object.entries(map).map(([value, item]) => ({ value, label: typeof item === "string" ? item : item.label }));

function SettingRow({ title, children, control }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">{children ? <><p className="text-lg font-bold text-slate-900">{title}</p><div className="text-slate-700">{children}</div></> : <p className="text-slate-900">{title}</p>}</div>
      {control}
    </div>
  );
}

export default function SettingsView() {
  const notify = useAdminNotify();
  const [finance, setFinance] = useState(DEFAULT_FINANCE);
  const [saved, setSaved] = useState(DEFAULT_FINANCE);
  const [security, setSecurity] = useState(DEFAULT_SECURITY);
  const [savedSecurity, setSavedSecurity] = useState(DEFAULT_SECURITY);

  const setF = (key) => (value) => setFinance((prev) => ({ ...prev, [key]: value }));
  const setS = (key) => (value) => setSecurity((prev) => ({ ...prev, [key]: value }));

  function saveFinance(quiet) {
    const commission = Number(finance.commission);
    const minPayout = Number(finance.minPayout);
    if (finance.commission === "" || !Number.isFinite(commission) || commission < 0 || commission > 100) {
      notify("Commission must be a number between 0 and 100.");
      return false;
    }
    if (finance.minPayout === "" || !Number.isFinite(minPayout) || minPayout < 0) {
      notify("Minimum payout must be zero or more.");
      return false;
    }
    setSaved({ ...finance, commission, minPayout });
    if (!quiet) notify("Financial settings saved.");
    return true;
  }

  function saveSecurity(quiet) {
    setSavedSecurity(security);
    if (!quiet) notify("Security settings updated.");
  }

  function saveAll() {
    if (saveFinance(true)) {
      saveSecurity(true);
      notify("All changes saved.");
    }
  }

  const payout = PAYOUTS[saved.payout];
  const columns = [
    { label: "Name", render: (a) => <span className="text-base text-slate-900">{a.name}</span> },
    { label: "Role", render: (a) => a.role },
    { label: "Last Active", render: (a) => a.lastActive },
    { label: "Status", render: (a) => a.access },
    { label: "Actions", className: "text-right", render: () => <button type="button" onClick={() => notify("Role editing is not connected to a backend yet.")} className="font-semibold text-blue-700 hover:underline">Edit Roles</button> },
  ];

  return (
    <>
      <KpiGrid>
        <KpiCard label="Platform Commission" value={`${saved.commission}%`} sub="Standard take-rate" subTone="navy" icon={Briefcase} tint="blue" />
        <KpiCard label="Payout Cycle" value={payout.title} sub={payout.sub} subTone="teal" icon={CalendarClock} tint="teal" />
        <KpiCard
          label="New Registrations"
          value={savedSecurity.autoVerifyMentors ? "Auto-approve" : "Auto-hold"}
          sub={savedSecurity.autoVerifyMentors ? "No manual KYC" : "Pending manual KYC"}
          subTone="amber"
          icon={UserPlus}
          tint="amber"
        />
        <KpiCard label="Platform Status" value="Operational" sub="All systems healthy" subTone="green" icon={ShieldAlert} tint="red" />
      </KpiGrid>

      <div className="grid items-start gap-6 xl:grid-cols-[1.15fr_1fr]">
        <Panel title="Financial & Commission Rules">
          <div className="grid gap-5 p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-[16rem] text-lg text-slate-900">Default Mentor Commission (Platform Take-rate)</p>
              <div className="flex flex-wrap items-center gap-4">
                <span className="flex overflow-hidden rounded-lg border border-slate-300 bg-white focus-within:ring-4 focus-within:ring-blue-100">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="0.5"
                    aria-label="Default mentor commission percent"
                    value={finance.commission}
                    onChange={(e) => setF("commission")(e.target.value)}
                    className="h-11 w-20 px-3 text-lg outline-none"
                  />
                  <span className="flex items-center border-l border-slate-300 bg-slate-100 px-3 text-slate-700">%</span>
                </span>
                <span className="flex items-center gap-3">
                  <Toggle withText={false} label="Enable custom commission for top-rated mentors" checked={finance.customCommission} onChange={setF("customCommission")} />
                  <span className="max-w-[12rem] text-sm leading-snug text-slate-800">Enable custom commission for top-rated mentors</span>
                </span>
              </div>
            </div>

            <label className="grid items-center gap-2 sm:grid-cols-[14rem_1fr]">
              <span className="text-lg text-slate-900">Standard Payout Schedule</span>
              <SelectBox label="Standard payout schedule" value={finance.payout} onChange={setF("payout")} options={toOptions(PAYOUTS)} className="[&_select]:h-12 [&_select]:text-base" />
            </label>

            <label className="grid items-center gap-2 sm:grid-cols-[14rem_1fr]">
              <span className="text-lg text-slate-900">GST & Tax Inclusion</span>
              <SelectBox label="GST and tax inclusion" value={finance.gst} onChange={setF("gst")} options={toOptions(GST)} className="[&_select]:h-12 [&_select]:text-base" />
            </label>

            <label className="grid items-center gap-2 sm:grid-cols-[14rem_1fr]">
              <span className="text-lg text-slate-900">Minimum Payout Threshold</span>
              <span className="flex overflow-hidden rounded-lg border border-slate-300 bg-white focus-within:ring-4 focus-within:ring-blue-100">
                <input type="number" min="0" aria-label="Minimum payout threshold" value={finance.minPayout} onChange={(e) => setF("minPayout")(e.target.value)} className="h-12 min-w-0 flex-1 px-3 text-lg outline-none" />
                <span className="flex items-center border-l border-slate-300 bg-slate-100 px-4 text-slate-700">INR</span>
              </span>
            </label>
          </div>
          <div className="flex justify-end rounded-b-2xl border-t border-slate-200 bg-slate-50 px-5 py-3">
            <Btn variant="primary" className="h-11 px-5 text-base" onClick={() => saveFinance(false)}>Save Financial Settings</Btn>
          </div>
        </Panel>

        <Panel title="Access & Verification Security">
          <div className="grid gap-6 p-5">
            <div>
              <p className="text-lg font-bold text-slate-900">Auto-verify on login</p>
              <div className="mt-3 grid gap-3">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-800">Mentors (requires manual admin KYC approval).</span>
                  <Toggle label="Auto-verify mentors on login" checked={security.autoVerifyMentors} onChange={setS("autoVerifyMentors")} />
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-800">Seekers</span>
                  <Toggle label="Auto-verify seekers on login" checked={security.autoVerifySeekers} onChange={setS("autoVerifySeekers")} />
                </div>
              </div>
            </div>
            <SettingRow title="Session Recording & Monitoring" control={<Toggle label="Session recording and monitoring" checked={security.recording} onChange={setS("recording")} />}>
              <p>(automatic video room recordings for disputes).</p>
            </SettingRow>
            <SettingRow title="Password Policy" control={<Toggle label="Enforce two-factor authentication" checked={security.twoFactor} onChange={setS("twoFactor")} />}>
              <p>Enforce 2-factor authentication for admins and mentors.</p>
            </SettingRow>
          </div>
          <div className="flex justify-end rounded-b-2xl border-t border-slate-200 bg-slate-50 px-5 py-3">
            <Btn className="h-11 px-5 text-base" onClick={() => saveSecurity(false)}>Update Security</Btn>
          </div>
        </Panel>
      </div>

      <Panel title="Admin Users & Permission Roles">
        <div className="mt-4">
          <DataTable columns={columns} rows={ADMIN_ROLES} rowKey={(a) => a.id} />
        </div>
      </Panel>

      <div className="sticky bottom-4 flex justify-end">
        <Btn variant="teal" className="h-12 px-6 text-base shadow-lg" onClick={saveAll}>Save All Changes</Btn>
      </div>
    </>
  );
}
