"use client";

import { AlertTriangle, CalendarClock, CheckSquare, HandCoins } from "lucide-react";
import { useId } from "react";

/** Shared building blocks for the mentor/admin workspace pages (tiles, cards, pills, toggles). */

const statIcons = { AlertTriangle, CalendarClock, CheckSquare, HandCoins };

export function StatTile({ label, value, detail, icon, tone = "blue", valueClass = "" }) {
  const Icon = typeof icon === "string" ? statIcons[icon] : icon;
  const tones = {
    blue: "bg-[#dbe6fb] text-[#2f55b8]",
    sky: "bg-[#cfeaf5] text-[#2a7b9b]",
    amber: "bg-[#fbe6c0] text-[#b9770e]",
    red: "bg-[#fbd5d2] text-[#c5392e]",
    green: "bg-[#cdeedb] text-[#16833a]",
  };
  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white shadow-[0_10px_28px_rgba(15,23,42,0.07)] p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-[#27364f]">{label}</p>
        {Icon ? (
          <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${tones[tone]}`}>
            <Icon size={18} aria-hidden="true" />
          </span>
        ) : null}
      </div>
      <p className={`mt-1 text-3xl font-extrabold leading-tight text-[#0f1f3d] ${valueClass}`}>{value}</p>
      {detail ? <p className="mt-0.5 text-sm text-[#44536b]">{detail}</p> : null}
    </div>
  );
}

export function Card({ title, description, action, children, className = "", bodyClass = "" }) {
  return (
    <section className={`overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-[0_10px_28px_rgba(15,23,42,0.07)] ${className}`}>
      {title ? (
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#e3e9f2] px-5 py-4">
          <div>
            <h2 className="text-xl font-bold text-[#0f1f3d]">{title}</h2>
            {description ? <p className="mt-0.5 text-sm text-[#44536b]">{description}</p> : null}
          </div>
          {action}
        </div>
      ) : null}
      <div className={bodyClass || "p-5"}>{children}</div>
    </section>
  );
}

const pillTones = {
  green: "bg-[#2f8f55] text-white",
  mint: "bg-[#d3f0de] text-[#17623a]",
  amber: "bg-[#f7a928] text-white",
  gray: "bg-[#6f7785] text-white",
  yellow: "bg-[#fbe9b7] text-[#8a5a05]",
  red: "bg-[#fbd5d2] text-[#a3281e]",
  blue: "bg-[#dbe6fb] text-[#2f55b8]",
};

export function Pill({ children, tone = "green", className = "" }) {
  return (
    <span className={`inline-flex items-center whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${pillTones[tone]} ${className}`}>
      {children}
    </span>
  );
}

const btn = "inline-flex min-h-9 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-1.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60";
export const btnStyles = {
  primary: `${btn} bg-[#0b1736] text-white hover:bg-[#15275a]`,
  teal: `${btn} bg-[#0b1736] text-white hover:bg-[#15275a]`,
  dark: `${btn} bg-[#0b1736] text-white hover:bg-[#15275a]`,
  green: `${btn} bg-[#0e8a5f] text-white hover:bg-[#0b744f]`,
  outline: `${btn} border border-[#0b1736] bg-white/70 text-[#0b1736] hover:bg-white`,
  danger: `${btn} border border-red-200 bg-white text-red-700 hover:bg-red-50`,
};

export function Toggle({ checked, onChange, label, size = "md", withText = false }) {
  const id = useId();
  const w = size === "lg" ? "h-8 w-[3.6rem]" : "h-7 w-12";
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative shrink-0 rounded-full transition ${w} ${checked ? "bg-[#1f8a5b]" : "bg-[#c5ccd8]"} ${withText ? "!w-[3.9rem]" : ""}`}
    >
      {withText ? (
        <span className={`absolute top-1/2 -translate-y-1/2 text-[11px] font-bold ${checked ? "left-2.5 text-white" : "right-2.5 text-[#5a6577]"}`}>
          {checked ? "On" : "Off"}
        </span>
      ) : null}
      <span
        className={`absolute top-1 h-[calc(100%-0.5rem)] aspect-square rounded-full bg-white shadow transition-all ${checked ? "right-1" : "left-1"}`}
      />
    </button>
  );
}

export const fieldClass =
  "w-full rounded-lg border border-[#c9d3e2] bg-white px-3 py-2 text-sm text-[#0f1f3d] focus:border-[#1f5fd0] focus:outline-none focus:ring-4 focus:ring-blue-100";

export function inr(n) {
  return `₹${Math.round(n).toLocaleString("en-IN")}`;
}

// "₹1,000", "Rs. 1000 / hr" -> 1000
export function parsePrice(text) {
  const n = Number(String(text || "").replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}
