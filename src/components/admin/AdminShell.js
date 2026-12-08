"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BarChart3, Bell, BookOpen, CalendarDays, Home, LogOut, Menu, MessageSquareText, Scale, Search, Settings, ShieldCheck, UserPlus, Users, X } from "lucide-react";
import { dashboardNavigation } from "@/lib/navigation";
import { APP_ROUTES } from "@/lib/routes";
import { GLogo } from "../GLogo";
import { getInitials, useAuth } from "../providers/AuthContext";
import { AdminNotifyProvider, PersonAvatar, cn } from "./AdminUi";

const ICONS = {
  Overview: Home,
  Users,
  Mentors: ShieldCheck,
  Categories: BookOpen,
  Bookings: CalendarDays,
  "Escrow & Disputes": Scale,
  "Mentor Acquisition": UserPlus,
  Reports: BarChart3,
  Feedback: MessageSquareText,
  Settings,
};

function SidebarContent({ items, activeHref, user, authLoading, onNavigate, onLogout }) {
  const fullName = user ? `${user.firstName || ""} ${user.lastName || ""}`.trim() || user.email : "";
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between gap-2 border-b border-slate-200 px-5">
        <Link href="/" onClick={onNavigate} className="flex items-center gap-2" aria-label="GuideShala home">
          <GLogo size={34} />
          <span className="text-xl font-extrabold tracking-tight text-[#0b1736]">
            Guide<span className="text-emerald-700">Shala</span>
          </span>
        </Link>
        <span className="rounded-md border border-[#cfd7f6] bg-[#e3e8fb] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#2f3f9e]">Admin</span>
      </div>

      <nav aria-label="Admin navigation" className="grid flex-1 content-start gap-1.5 overflow-y-auto p-4">
        {items.map((item) => {
          const Icon = ICONS[item.label] || Home;
          const active = item.href === activeHref;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-xl border px-3 py-2.5 text-[15px] font-medium transition",
                active ? "border-[#9fd8b8] bg-[#c9ecd8] text-[#0b5d36]" : "border-transparent text-slate-700 hover:bg-white hover:text-emerald-700"
              )}
            >
              <Icon size={18} aria-hidden="true" className={active ? "text-emerald-700" : "text-slate-600"} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="grid gap-3 p-4">
        <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
          <Link href={APP_ROUTES.adminSettings} onClick={onNavigate} aria-label="Open settings" className="flex min-w-0 flex-1 items-center gap-3 rounded-lg p-1.5 transition hover:bg-slate-50">
            {authLoading || !user ? (
              <span className="h-10 w-10 shrink-0 animate-pulse rounded-full bg-slate-100" aria-hidden="true" />
            ) : (
              <PersonAvatar name={fullName || getInitials(user.firstName, user.lastName)} src={user.pictureUrl} />
            )}
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold text-slate-900">{user ? fullName : "Admin"}</span>
              <span className="block truncate text-xs text-slate-600">{user ? user.email : ""}</span>
            </span>
          </Link>
          <button type="button" onClick={onLogout} aria-label="Log out" title="Log out" className="shrink-0 rounded-lg p-2 text-slate-600 transition hover:bg-red-50 hover:text-red-600">
            <LogOut size={18} aria-hidden="true" />
          </button>
        </div>
        <Link href="/" onClick={onNavigate} className="block text-center text-sm font-medium text-slate-600 transition hover:text-blue-700">
          Back to website
        </Link>
      </div>
    </div>
  );
}

export function AdminShell({ title, description, showSearch = false, children }) {
  const items = dashboardNavigation.admin;
  const pathname = usePathname() || "";
  const router = useRouter();
  const { user, loading: authLoading, clearUser } = useAuth();
  const [drawer, setDrawer] = useState(false);

  // Longest matching href wins, so /admin does not light up on every admin page.
  const activeHref = items
    .map((item) => item.href)
    .filter((href) => pathname === href || pathname.startsWith(`${href}/`))
    .sort((a, b) => b.length - a.length)[0];

  useEffect(() => {
    setDrawer(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer]);

  async function logout() {
    try {
      await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" });
    } finally {
      clearUser();
      router.push("/login");
      router.refresh();
    }
  }

  const fullName = user ? `${user.firstName || ""} ${user.lastName || ""}`.trim() || user.email : "Admin";
  const sidebar = (onNavigate) => (
    <SidebarContent items={items} activeHref={activeHref} user={user} authLoading={authLoading} onNavigate={onNavigate} onLogout={logout} />
  );

  return (
    <AdminNotifyProvider>
      <div className="workspace-shell admin-workspace min-h-screen text-[#0b1736]">
        <div className="grid min-h-screen lg:grid-cols-[250px_1fr]">
          <aside className="sticky top-0 hidden h-screen border-r border-slate-200/70 bg-white/90 backdrop-blur lg:block">{sidebar(undefined)}</aside>

          <div className={cn("fixed inset-0 z-50 lg:hidden", drawer ? "visible" : "invisible")}>
            <button type="button" aria-label="Close menu" onClick={() => setDrawer(false)} className={cn("absolute inset-0 bg-slate-900/40 transition-opacity duration-300", drawer ? "opacity-100" : "opacity-0")} />
            <aside className={cn("absolute left-0 top-0 h-full w-72 max-w-[85%] bg-white shadow-xl transition-transform duration-300", drawer ? "translate-x-0" : "-translate-x-full")}>
              <button type="button" onClick={() => setDrawer(false)} aria-label="Close menu" className="absolute right-3 top-3 z-10 rounded-lg p-1.5 text-slate-600 hover:bg-slate-100">
                <X size={18} aria-hidden="true" />
              </button>
              {sidebar(() => setDrawer(false))}
            </aside>
          </div>

          <div className="min-w-0">
            <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/70 backdrop-blur">
              <div className="flex min-h-[72px] items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
                <button type="button" onClick={() => setDrawer(true)} aria-label="Open menu" className="rounded-lg border border-slate-300 bg-white p-2 text-slate-700 hover:bg-slate-50 lg:hidden">
                  <Menu size={19} aria-hidden="true" />
                </button>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Admin workspace</p>
                  <h1 className="truncate text-xl font-bold leading-tight text-[#0b1736] sm:text-2xl">{title}</h1>
                  {description ? <p className="mt-0.5 hidden text-sm text-slate-700 sm:block">{description}</p> : null}
                </div>
                {showSearch ? (
                  <label className="relative ml-4 hidden w-72 md:block">
                    <span className="sr-only">Search</span>
                    <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input type="search" placeholder="Search" className="h-11 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-3 text-sm placeholder:text-slate-500 focus:border-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-100" />
                  </label>
                ) : null}
                <div className="ml-auto flex items-center gap-3">
                  <button type="button" aria-label="Notifications" className="relative rounded-lg border border-slate-300 bg-white p-2.5 text-slate-700 transition hover:bg-slate-50">
                    <Bell size={19} aria-hidden="true" />
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-white" aria-hidden="true" />
                  </button>
                  <PersonAvatar name={fullName} src={user?.pictureUrl} />
                </div>
              </div>
            </header>
            <main className="px-4 py-6 sm:px-6 lg:px-8">
              <div className="mx-auto grid max-w-[1400px] gap-6">{children}</div>
            </main>
          </div>
        </div>
      </div>
    </AdminNotifyProvider>
  );
}
