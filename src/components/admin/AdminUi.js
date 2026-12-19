"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Bell, CalendarDays, ShieldCheck, Users, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { ChevronDown, MoreHorizontal, Search, Star } from "lucide-react";

export const cn = (...parts) => parts.filter(Boolean).join(" ");

/* ---------- admin notifications ---------- */
const NotifyContext = createContext(() => {});
export function useAdminNotify() {
  return useContext(NotifyContext);
}

export function AdminNotifyProvider({ children }) {
  const [message, setMessage] = useState(null);
  const timer = useRef(null);
  const notify = useCallback((text) => {
    setMessage(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(null), 3200);
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <NotifyContext.Provider value={notify}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 px-4"
      >
        {message ? (
          <div className="pointer-events-auto rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-lg">
            {message}
          </div>
        ) : null}
      </div>
    </NotifyContext.Provider>
  );
}

/* ---------- avatar ---------- */
const AVATAR_TONES = [
  "from-sky-400 to-blue-600",
  "from-emerald-400 to-teal-600",
  "from-amber-400 to-orange-500",
  "from-fuchsia-400 to-purple-600",
  "from-rose-400 to-red-500",
  "from-indigo-400 to-blue-700",
];

function hash(text) {
  let h = 0;
  for (const ch of String(text)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}

export function initialsOf(name) {
  const parts = String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const first = parts[0] ? parts[0][0] : "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase() || "?";
}

const AVATAR_SIZES = {
  xs: "h-6 w-6 text-[10px]",
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
};

export function PersonAvatar({ name, src, size = "md", className = "" }) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={name || ""}
        className={cn(
          "shrink-0 rounded-full object-cover",
          AVATAR_SIZES[size],
          className,
        )}
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br font-bold text-white",
        AVATAR_TONES[hash(name) % AVATAR_TONES.length],
        AVATAR_SIZES[size],
        className,
      )}
    >
      {initialsOf(name)}
    </span>
  );
}

export function PersonCell({ name, sub, size = "md" }) {
  return (
    <span className="flex items-center gap-3">
      <PersonAvatar name={name} size={size} />
      <span className="min-w-0">
        <span className="block font-medium text-slate-900">{name}</span>
        {sub ? (
          <span className="block text-sm text-slate-600">{sub}</span>
        ) : null}
      </span>
    </span>
  );
}

/* ---------- KPI card ---------- */
const TINTS = {
  blue: "bg-blue-100 text-blue-600",
  teal: "bg-cyan-100 text-cyan-600",
  amber: "bg-amber-100 text-amber-600",
  red: "bg-red-100 text-red-500",
  green: "bg-emerald-100 text-emerald-600",
  purple: "bg-violet-100 text-violet-600",
};
const PILLS = {
  blue: "bg-blue-100 text-blue-700",
  teal: "bg-cyan-100 text-cyan-800",
  green: "bg-emerald-100 text-emerald-700",
  amber: "bg-amber-100 text-amber-700",
  red: "bg-red-100 text-red-600",
  purple: "bg-violet-100 text-violet-700",
  muted: "bg-slate-100 text-slate-600",
};
const TEXTS = {
  blue: "text-blue-700",
  teal: "text-cyan-700",
  green: "text-emerald-600",
  amber: "text-amber-600",
  red: "text-red-600",
  navy: "text-slate-700",
  muted: "text-slate-600",
};

export function KpiCard({
  label,
  labelNote,
  value,
  sub,
  subTone = "muted",
  subAs = "text",
  icon,
  tint = "blue",
  valueSize = "lg",
  surface = "white",
  className = "",
}) {
  const icons = { Bell, CalendarDays, ShieldCheck, Users, ShieldAlert };
  const Icon = typeof icon === "string" ? icons[icon] : icon;
  const surfaces = {
    white: "bg-white ring-slate-200/60",
    amber: "bg-amber-50 ring-amber-200",
    green: "bg-emerald-50 ring-emerald-200",
  };
  return (
    <div
      className={cn(
        "rounded-2xl p-5 shadow-[0_10px_28px_rgba(15,23,42,0.07)] ring-1",
        surfaces[surface],
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-700">{label}</p>
          {labelNote ? (
            <p className="text-xs text-slate-500">{labelNote}</p>
          ) : null}
        </div>
        {Icon ? (
          <span
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
              TINTS[tint],
            )}
          >
            <Icon size={20} aria-hidden="true" />
          </span>
        ) : null}
      </div>
      <p
        className={cn(
          "mt-2 font-extrabold leading-tight text-slate-900",
          valueSize === "md" ? "text-3xl" : "text-4xl",
        )}
      >
        {value}
      </p>
      {sub ? (
        subAs === "pill" ? (
          <span
            className={cn(
              "mt-2 inline-block rounded-md px-2.5 py-1 text-sm font-medium",
              PILLS[subTone],
            )}
          >
            {sub}
          </span>
        ) : (
          <p className={cn("mt-2 text-sm font-medium", TEXTS[subTone])}>
            {sub}
          </p>
        )
      ) : null}
    </div>
  );
}

/* ---------- badges, buttons ---------- */
const STATUS_TONES = {
  Active: "green",
  Published: "green",
  Completed: "green",
  Upcoming: "green",
  Pending: "amber",
  "Awaiting Approval": "amber",
  "Under Review": "amber",
  Draft: "amber",
  Suspended: "red",
  Inactive: "red",
  Disputed: "red",
  Cancelled: "red",
  Ongoing: "blue",
};
const BADGES = {
  green: "bg-emerald-100 text-emerald-700",
  amber: "bg-amber-100 text-amber-700",
  red: "bg-red-100 text-red-600",
  blue: "bg-blue-100 text-blue-700",
  gray: "bg-slate-100 text-slate-600",
};

export function StatusBadge({ status, tone }) {
  return (
    <span
      className={cn(
        "inline-flex whitespace-nowrap rounded-lg px-3 py-1 text-sm font-medium",
        BADGES[tone || STATUS_TONES[status] || "gray"],
      )}
    >
      {status}
    </span>
  );
}

const BUTTONS = {
  outline: "border-[#0b1736] bg-white/70 text-[#0b1736] hover:bg-white",
  outlineRed: "border-red-700 bg-white text-red-700 hover:bg-red-50",
  primary: "border-[#0b1736] bg-[#0b1736] text-white hover:bg-[#15275a]",
  green: "border-[#0e8a5f] bg-[#0e8a5f] text-white hover:bg-[#0b744f]",
  teal: "border-[#0b1736] bg-[#0b1736] text-white hover:bg-[#15275a]",
  navy: "border-[#0b1736] bg-[#0b1736] text-white hover:bg-[#15275a]",
  gray: "border-slate-300 bg-slate-300 text-slate-700 hover:bg-slate-400/70",
};

export function Btn({
  href,
  variant = "outline",
  size = "md",
  className = "",
  children,
  ...rest
}) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500",
    size === "sm" ? "px-3.5 py-2 text-sm" : "px-4 py-2.5 text-sm",
    BUTTONS[variant],
    className,
  );
  if (href) {
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}

export function MoreButton({ label = "More actions" }) {
  const notify = useAdminNotify();
  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => notify("More actions are not connected to a backend yet.")}
      className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-600 transition hover:bg-slate-50"
    >
      <MoreHorizontal size={18} aria-hidden="true" />
    </button>
  );
}

export function RowActions({ children }) {
  return (
    <div className="flex items-center justify-end gap-2">
      {children}
      <MoreButton />
    </div>
  );
}

/* ---------- layout ---------- */
export function Panel({ title, action, children, className = "" }) {
  return (
    <section
      className={cn(
        "rounded-2xl bg-white shadow-[0_10px_28px_rgba(15,23,42,0.07)] ring-1 ring-slate-200/70",
        className,
      )}
    >
      {title ? (
        <header className="flex flex-wrap items-center justify-between gap-3 px-5 pt-5">
          <h2 className="text-lg font-bold text-slate-900">{title}</h2>
          {action}
        </header>
      ) : null}
      {children}
    </section>
  );
}

export function KpiGrid({ children, className = "lg:grid-cols-4" }) {
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2", className)}>{children}</div>
  );
}

/* ---------- form controls ---------- */
export function SearchBox({ value, onChange, placeholder, className = "" }) {
  return (
    <label className={cn("relative block", className)}>
      <span className="sr-only">{placeholder}</span>
      <Search
        size={18}
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
      />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-3 text-sm text-slate-800 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100"
      />
    </label>
  );
}

export function SelectBox({
  value,
  onChange,
  options,
  label,
  prefix,
  className = "",
}) {
  return (
    <div className={cn("relative inline-flex items-center", className)}>
      {prefix ? (
        <span className="pointer-events-none absolute left-3 text-sm text-slate-600">
          {prefix}
        </span>
      ) : null}
      <select
        aria-label={label || prefix}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={cn(
          "h-11 w-full appearance-none rounded-lg border border-slate-300 bg-white pr-9 text-sm font-medium text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100",
          prefix ? "pl-[4.75rem]" : "pl-3",
        )}
      >
        {options.map((option) => {
          const item =
            typeof option === "string"
              ? { value: option, label: option }
              : option;
          return (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          );
        })}
      </select>
      <ChevronDown
        size={16}
        aria-hidden="true"
        className="pointer-events-none absolute right-3 text-slate-600"
      />
    </div>
  );
}

// Click the selected chip again to clear the filter.
export function ChipGroup({ options, value, onChange, label }) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-300 bg-white p-1"
    >
      {options.map((option) => {
        const selected = value === option;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(selected ? "" : option)}
            className={cn(
              "rounded-md px-3 py-1.5 text-sm font-medium transition",
              selected
                ? "bg-slate-200 text-slate-900"
                : "text-slate-700 hover:bg-slate-100",
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

export function Toggle({ checked, onChange, label, withText = true }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-8 shrink-0 items-center rounded-full text-xs font-bold transition",
        withText ? "w-[60px] px-2.5" : "w-12",
        checked ? "bg-blue-700 text-white" : "bg-slate-200 text-slate-600",
        checked ? "justify-start" : "justify-end",
      )}
    >
      {withText ? <span>{checked ? "On" : "Off"}</span> : null}
      <span
        className={cn(
          "absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all",
          checked ? "right-1" : "left-1",
        )}
      />
    </button>
  );
}

export function Stars({ value, max = 5 }) {
  const tone = value >= 5 ? "text-emerald-600" : "text-amber-500";
  return (
    <span
      className="inline-flex items-center gap-2 whitespace-nowrap"
      aria-label={`${value} out of ${max} stars`}
    >
      <span className="font-medium text-slate-900">{value}</span>
      <span className={cn("inline-flex", tone)}>
        {Array.from({ length: max }, (_, i) => (
          <Star
            key={i}
            size={16}
            aria-hidden="true"
            fill={i < value ? "currentColor" : "none"}
          />
        ))}
      </span>
    </span>
  );
}

/* ---------- table ---------- */
export function DataTable({
  columns,
  rows,
  rowKey,
  footer,
  empty = "Nothing matches your filters.",
}) {
  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead>
            <tr className="bg-[#e6f1fb] text-xs font-semibold uppercase tracking-wide text-slate-700">
              {columns.map((column) => (
                <th
                  key={column.label}
                  scope="col"
                  className={cn("px-5 py-3", column.className)}
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {rows.length ? (
              rows.map((row) => (
                <tr
                  key={rowKey(row)}
                  className="transition hover:bg-blue-50/50"
                >
                  {columns.map((column) => (
                    <td
                      key={column.label}
                      className={cn(
                        "px-5 py-3.5 align-middle text-slate-800",
                        column.className,
                      )}
                    >
                      {column.render(row)}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-5 py-10 text-center text-slate-500"
                >
                  {empty}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {footer ? (
        <div className="border-t border-slate-200 px-5 py-4 text-sm text-slate-600">
          {footer}
        </div>
      ) : null}
    </>
  );
}

export function showing(count, total) {
  return count === 0 ? "No results" : `Showing 1–${count} of ${total}`;
}

/* ---------- helpers ---------- */
export function downloadCsv(filename, headers, rows) {
  if (typeof window === "undefined") return;
  const escape = (cell) => {
    const text = String(cell ?? "");
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  const csv = [headers, ...rows]
    .map((line) => line.map(escape).join(","))
    .join("\r\n");
  const url = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

// Smooth curve through points (Catmull-Rom converted to cubic Beziers).
export function smoothPath(points) {
  if (points.length < 2) return "";
  const f = (n) => n.toFixed(1);
  let d = `M${f(points[0][0])},${f(points[0][1])}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${f(c1[0])},${f(c1[1])} ${f(c2[0])},${f(c2[1])} ${f(p2[0])},${f(p2[1])}`;
  }
  return d;
}

export const inr = (amount) => `₹${Number(amount).toLocaleString("en-IN")}`;
