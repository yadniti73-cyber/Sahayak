"use client";

import { useEffect, useState } from "react";
import { Btn, Panel, Toggle, useAdminNotify } from "./AdminUi";

export default function SettingsView() {
  const notify = useAdminNotify();
  const [settings, setSettings] = useState(null);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch("/api/admin/settings").then((response) => response.json()).then((result) => {
      if (!result.success) return notify(result.message || "Unable to load settings.");
      if (result.data.settings) { setSettings(result.data.settings); setSaved(true); }
    }).catch(() => notify("Unable to load settings.")).finally(() => setLoading(false));
  }, [notify]);
  const defaults = { bookingsEnabled: false, mentorApplicationsEnabled: false };
  const value = settings || defaults;
  const fields = [
    ["bookingsEnabled", "Bookings enabled", "Allow seekers to create new booking requests."],
    ["mentorApplicationsEnabled", "Mentor applications enabled", "Allow mentors to submit verification applications."],
  ];
  async function save() {
    const response = await fetch("/api/admin/settings", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(value) });
    const result = await response.json();
    if (!response.ok) return notify(result.message || "Unable to save settings.");
    setSettings(result.data.settings); setSaved(true); notify("Settings saved to the database.");
  }
  return <Panel title="Platform settings">
    <div className="grid gap-5 p-5">
      {loading ? <p className="text-sm text-slate-600">Loading saved settings…</p> : null}
      {!loading && !saved ? <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">No platform settings are saved yet. These controls are unsaved until you choose and save their values.</p> : null}
      {fields.map(([key, title, detail]) => <div key={key} className="flex items-center justify-between gap-6 border-b border-slate-100 pb-4"><div><h3 className="font-semibold text-slate-900">{title}</h3><p className="mt-1 text-sm text-slate-600">{detail}</p><p className="mt-1 text-xs text-slate-500">{saved ? "Saved setting" : "Not saved"}</p></div><Toggle label={title} checked={Boolean(value[key])} onChange={(checked) => { setSettings((current) => ({ ...(current || defaults), [key]: checked })); setSaved(false); }} /></div>)}
      <div className="flex justify-end"><Btn variant="green" onClick={save} disabled={loading}>Save settings</Btn></div>
    </div>
  </Panel>;
}
