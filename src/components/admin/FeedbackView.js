"use client";

import { useEffect, useState } from "react";
import { Btn, DataTable, Panel, PersonCell, useAdminNotify } from "./AdminUi";

export default function FeedbackView() {
  const notify = useAdminNotify();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    fetch("/api/admin/feedback").then((response) => response.json()).then((result) => {
      if (!active) return;
      if (result.success) setRows(result.data.feedback || []);
      else notify(result.message || "Unable to load feedback.");
    }).catch(() => notify("Unable to load feedback.")).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [notify]);
  async function remove(item) {
    if (!window.confirm("Delete this feedback record permanently?")) return;
    const response = await fetch(`/api/admin/feedback/${item.id}`, { method: "DELETE" });
    const result = await response.json();
    if (!response.ok) return notify(result.message || "Unable to delete feedback.");
    setRows((current) => current.filter((row) => row.id !== item.id));
    notify("Feedback deleted.");
  }
  async function reply(item) {
    const message = window.prompt(`Reply to ${item.name}`);
    if (!message?.trim()) return;
    const response = await fetch(`/api/admin/feedback/${item.id}/reply`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message }) });
    const result = await response.json();
    notify(response.ok ? result.message || "Reply sent." : result.message || "Unable to send reply.");
  }
  const columns = [
    { label: "From", render: (item) => <PersonCell name={item.name} sub={item.email} /> },
    { label: "Topic", render: (item) => item.topic || "General" },
    { label: "Message", render: (item) => <span className="line-clamp-3 max-w-xl">{item.message}</span> },
    { label: "Rating", render: (item) => item.rating ?? "—" },
    { label: "Received", render: (item) => item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "—" },
    { label: "Actions", className: "text-right", render: (item) => <div className="flex justify-end gap-2"><Btn size="sm" onClick={() => reply(item)}>Reply</Btn><Btn variant="outlineRed" size="sm" onClick={() => remove(item)}>Delete</Btn></div> },
  ];
  return <Panel title="Feedback records"><DataTable columns={columns} rows={rows} rowKey={(item) => item.id} empty={loading ? "Loading saved feedback…" : "No feedback records are saved."} footer={`${rows.length} saved feedback records`} /></Panel>;
}
