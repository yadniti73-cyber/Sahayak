"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, BadgeCheck, CreditCard, Star } from "lucide-react";
import { btnStyles, Card, fieldClass, StatTile, Toggle } from "./ui";

export function MentorSettingsForm({ profile }) {
  const [domains, setDomains] = useState(profile.domains);
  const [fee, setFee] = useState(String(profile.fee || ""));
  const [prefs, setPrefs] = useState({ sameDay: Boolean(profile.preferences?.sameDay), vacation: Boolean(profile.preferences?.vacation), sms: Boolean(profile.preferences?.sms), digest: Boolean(profile.preferences?.digest), twoFactor: Boolean(profile.preferences?.twoFactor) });
  const [notice, setNotice] = useState("");
  const set = (k) => (v) => setPrefs((p) => ({ ...p, [k]: v }));
  const feeNum = Number(fee);
  const feeValid = Number.isFinite(feeNum) && feeNum >= 500 && feeNum <= 5000;

  async function save(section) {
    if (section === "pay" && !feeValid) return setNotice("Consultation fee must be between ₹500 and ₹5,000 per hour.");
    setNotice("Saving…");
    const domainParts = domains.split(",").map((item) => item.trim()).filter(Boolean);
    const response = await fetch("/api/mentor/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...(section === "pay" ? { category: domainParts[0] || "", specializations: domainParts.slice(1), price: fee } : {}),
        ...(section === "prefs" ? { preferences: prefs } : {}),
      }),
    });
    const result = await response.json().catch(() => ({}));
    setNotice(response.ok ? "Settings saved to your account." : result.message || "Unable to save settings.");
  }

  const rows = [
    ["sameDay", "Allow same-day booking", "Seekers can book up to 4 hours in advance"],
    ["vacation", "Vacation Mode", "Block all new incoming session requests"],
    ["sms", "SMS/WhatsApp Notifications", "Receive instant alerts for new bookings"],
    ["digest", "Weekly digest", ""],
    ["twoFactor", "Two-Factor Authentication", "Keep your financial and session data secure"],
  ];

  return (
    <div className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile label="Account Status" value={profile.verified ? "Verified Mentor" : profile.statusLabel} detail={profile.since} icon={BadgeCheck} tone="blue" valueClass="!text-2xl sm:!text-3xl" />
        <StatTile label="Per Session Fees" value={profile.fee ? `₹${Number(profile.fee).toLocaleString("en-IN")} / hr` : "Not set"} detail="Standard rate" icon={CreditCard} tone="sky" valueClass="!text-2xl sm:!text-3xl" />
        <StatTile label="Payout Method" value="Coming soon" detail="Payout integration is not connected" icon={CreditCard} tone="amber" valueClass="!text-2xl sm:!text-3xl" />
        <StatTile
          label="Mentor Rating"
          value={<span className="flex items-center gap-2"><Star className="fill-amber-400 text-amber-400" size={28} />{profile.rating}</span>}
          detail={`Based on ${profile.reviews} reviews`}
          icon={AlertTriangle}
          tone="red"
        />
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[1fr_1fr]">
        <Card title="Consulting & Payouts" bodyClass="grid gap-4 p-5">
          <label className="grid items-center gap-2 sm:grid-cols-[170px_1fr]">
            <span className="text-lg text-[#0f1f3d]">Mentoring Domains</span>
            <input className={fieldClass} value={domains} onChange={(e) => setDomains(e.target.value)} />
          </label>
          <label className="grid items-center gap-2 sm:grid-cols-[170px_1fr]">
            <span className="text-lg text-[#0f1f3d]">Consultation Fee (Per Hour)</span>
            <span className="flex">
              <input className={`${fieldClass} !rounded-r-none`} inputMode="numeric" value={fee} onChange={(e) => setFee(e.target.value.replace(/\D/g, ""))} aria-invalid={!feeValid} />
              <span className="flex items-center rounded-r-lg border border-l-0 border-[#c9d3e2] bg-[#eef3fa] px-3 text-sm font-semibold">INR</span>
            </span>
          </label>
          {fee && feeValid ? <p className="text-sm text-[#44536b]">Payment and commission estimates are unavailable until platform payment settings are configured.</p> : null}

          <div className="rounded-xl border border-[#d5dde9] bg-[#f6f9fd] p-4">
            <h3 className="text-xl font-semibold text-[#0f1f3d]">Bank Account & UPI Payouts</h3>
            <p className="mt-2 text-base text-[#27364f]">
              Payout details are not connected yet. No bank account or UPI information is shown in this dashboard.
            </p>
            <p className={`${btnStyles.dark} mt-3 !w-full !min-h-12 !text-lg opacity-70`}>Payout management coming soon</p>
            <p className="mt-3 text-base text-[#27364f]">No payment amounts will be displayed until successful payment records are available.</p>
          </div>
          <div className="flex justify-end">
            <button type="button" onClick={() => save("pay")} className={`${btnStyles.primary} !min-h-11`}>Save Consulting & Payouts</button>
          </div>
        </Card>

        <Card title="Availability & Security" bodyClass="p-5">
          <ul className="grid gap-5">
            {rows.map(([key, title, sub]) => (
              <li key={key} className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xl text-[#0f1f3d]">{title}</p>
                  {sub ? <p className="text-lg text-[#27364f]">{sub}</p> : null}
                </div>
                <Toggle checked={prefs[key]} onChange={set(key)} label={title} withText size="lg" />
              </li>
            ))}
            <li className="flex items-center justify-between gap-4">
              <p className="text-xl text-[#b0261c]">Change Password</p>
              <Link href="/forgot-password" className={btnStyles.outline}>Change Password</Link>
            </li>
          </ul>
          <div className="mt-5 flex justify-end">
            <button type="button" onClick={() => save("prefs")} className={btnStyles.outline}>Update Settings</button>
          </div>
        </Card>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3">
        {notice ? <p role="status" className="mr-auto text-sm text-[#27364f]">{notice}</p> : null}
        <button type="button" onClick={() => save("pay")} className={`${btnStyles.dark} !min-h-12 !px-6 !text-lg`}>Save All Changes</button>
      </div>
    </div>
  );
}
