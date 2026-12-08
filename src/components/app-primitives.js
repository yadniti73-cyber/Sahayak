import Link from "next/link";
import { ArrowRight, Circle, CheckCircle2, Star } from "lucide-react";

export function ButtonLink({ href, children, variant = "primary", className = "" }) {
  const styles = {
    primary: "bg-[#0b1736] text-white hover:bg-[#15275a] border border-[#0b1736]",
    green: "bg-[#0e8a5f] text-white hover:bg-[#0b744f] border border-[#0e8a5f]",
    secondary: "bg-white/70 text-[#0b1736] hover:bg-white border border-[#0b1736]",
    ghost: "bg-transparent text-app-text hover:bg-slate-100 border border-transparent",
  };

  return (
    <Link
      href={href}
      className={`group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 hover:shadow-soft ${styles[variant]} ${className}`}
    >
      {children}
      {variant !== "ghost" ? (
        <ArrowRight size={16} className="transition group-hover:translate-x-1" aria-hidden="true" />
      ) : null}
    </Link>
  );
}

export function Badge({ children, tone = "blue" }) {
  const tones = {
    blue: "bg-[#e4f0fd] text-[#1d5fc4] border-[#b8d6f6]",
    green: "bg-[#e6f8ec] text-[#16803c] border-[#b6e6c4]",
    amber: "bg-[#fff3dc] text-[#c26a00] border-[#f6d9a0]",
    purple: "bg-[#f2e9fd] text-[#7b3fc4] border-[#d9c3f5]",
    gray: "bg-slate-50 text-slate-600 border-slate-200",
    red: "bg-red-50 text-red-700 border-red-100",
  };

  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function Panel({ children, className = "", ...rest }) {
  return <section className={`app-card p-5 ${className}`} {...rest}>{children}</section>;
}

// `highlight` is rendered in the blue-to-green gradient after `title`.
// Use as="h2" for any heading that is not the page's main title.
export function SectionHeading({ eyebrow, eyebrowTone = "green", title, highlight, description, align = "left", as: Tag = "h1", size = "lg", serif = false }) {
  const eyebrowCls = eyebrowTone === "blue" ? "text-[#2b5fa8]" : "text-emerald-700";
  return (
    <div className={align === "center" ? "mx-auto max-w-4xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p className={`text-sm font-bold uppercase tracking-wide ${eyebrowCls}`}>{eyebrow}</p>
      ) : null}
      <Tag className={`mt-3 ${serif ? "font-display font-bold" : "font-extrabold tracking-tight"} leading-[1.1] text-[#0b1736] ${size === "sm" ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl lg:text-6xl"}`}>
        {title}
        {highlight ? (
          <>
            {" "}
            <span className="bg-gradient-to-r from-blue-700 to-emerald-600 bg-clip-text text-transparent">
              {highlight}
            </span>
          </>
        ) : null}
      </Tag>
      {description ? (
        <p className="mt-4 text-base leading-7 text-slate-600 sm:text-xl sm:leading-8">{description}</p>
      ) : null}
    </div>
  );
}

export function StatCard({ label, value, detail, icon: Icon }) {
  return (
    <div className="app-card group p-5 transition duration-200 hover:-translate-y-1 hover:shadow-soft">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-app-muted">{label}</p>
          <p className="mt-2 text-2xl font-bold text-app-text">{value}</p>
        </div>
        {Icon ? (
          <span className="rounded-full bg-[#eceff5] p-3 text-[#0b1736] transition group-hover:bg-emerald-50 group-hover:text-emerald-700">
            <Icon size={20} aria-hidden="true" />
          </span>
        ) : null}
      </div>
      {detail ? <p className="mt-3 text-sm text-app-muted">{detail}</p> : null}
    </div>
  );
}

export function Avatar({ initials, src, alt = "", size = "md" }) {
  const sizes = {
    sm: "h-10 w-10 text-sm",
    md: "h-14 w-14 text-base",
    lg: "h-24 w-24 text-2xl",
  };

  return (
    <div className={`${sizes[size]} flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-blue-100 to-green-100 font-bold text-app-primary ring-1 ring-blue-100`}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
      ) : (
        initials
      )}
    </div>
  );
}

export function Rating({ value, reviews }) {
  return (
    <div className="flex items-center gap-1 text-sm font-semibold text-app-text">
      <Star size={16} className="fill-amber-400 text-amber-400" aria-hidden="true" />
      <span>{value}</span>
      {reviews ? <span className="font-normal text-app-muted">({reviews})</span> : null}
    </div>
  );
}

export function CheckItem({ children, done = true }) {
  const Icon = done ? CheckCircle2 : Circle;
  return (
    <div className={`flex gap-3 text-sm ${done ? "text-app-muted" : "text-slate-400"}`}>
      <Icon size={18} className={`mt-0.5 shrink-0 ${done ? "text-emerald-600" : "text-slate-300"}`} aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

export function ProgressBar({ value }) {
  return (
    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
      <div
        className="h-full rounded-full bg-gradient-to-r from-app-primary to-green-600 transition-[width] duration-1000"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

export function EmptyState({ title, description, action }) {
  return (
    <Panel className="text-center">
      <h2 className="text-lg font-bold text-app-text">{title}</h2>
      {description ? <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-app-muted">{description}</p> : null}
      {action ? <div className="mt-5">{action}</div> : null}
    </Panel>
  );
}
