"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  Bell,
  BookOpen,
  CalendarCheck,
  CalendarDays,
  Heart,
  Home,
  LogOut,
  Menu,
  MessageSquareText,
  MessagesSquare,
  Search,
  Wallet,
  Settings,
  ShieldCheck,
  User,
  Users,
  X,
} from "lucide-react";
import { dashboardNavigation } from "@/lib/navigation";
import { APP_ROUTES } from "@/lib/routes";
import { Avatar } from "../app-primitives";
import { GLogo } from "../GLogo";
import { getInitials, useAuth } from "../providers/AuthContext";

const iconMap = {
  Dashboard: Home,
  Overview: Home,
  Bookings: CalendarDays,
  Favorites: Heart,
  Profile: User,
  Settings,
  Schedule: CalendarCheck,
  Availability: MessagesSquare,
  Analytics: BarChart3,
  Users,
  Mentors: ShieldCheck,
  Categories: BookOpen,
  Reports: BarChart3,
  Feedback: MessageSquareText,
  "My Sessions": CalendarDays,
  "Earnings & Payouts": Wallet,
  "Mentor Acquisition": Users,
};

const roleTone = {
  seeker: "bg-blue-50 text-app-primary border-blue-100",
  mentor: "bg-emerald-50 text-emerald-700 border-emerald-100",
  admin: "bg-slate-900 text-white border-slate-900",
  seekerAdmin: "bg-[#e3e8fb] text-[#2f3f9e] border-[#cfd7f6]",
};

const profileRoute = {
  seeker: APP_ROUTES.dashboardProfile,
  mentor: APP_ROUTES.mentorProfile,
  admin: APP_ROUTES.adminSettings, // admins have no profile page; settings is the closest thing
};

function SidebarUser({ role, user, loading, onNavigate, onLogout }) {
  const fullName = user ? `${user.firstName || ""} ${user.lastName || ""}`.trim() || user.email : "";

  return (
    <div className="flex items-center gap-1 rounded-xl border border-app-border bg-white p-2">
      <Link
        href={profileRoute[role] || APP_ROUTES.dashboardProfile}
        onClick={onNavigate}
        aria-label="Open profile"
        className="flex min-w-0 flex-1 items-center gap-3 rounded-lg p-1.5 transition hover:bg-blue-50"
      >
        {loading || !user ? (
          <span className="h-10 w-10 shrink-0 animate-pulse rounded-full bg-slate-100" aria-hidden="true" />
        ) : (
          <Avatar initials={getInitials(user.firstName, user.lastName)} src={user.pictureUrl} alt={fullName} size="sm" />
        )}
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-app-text">{user ? fullName : "Profile"}</span>
          <span className="block truncate text-xs text-app-muted">{user ? user.email : "View profile"}</span>
        </span>
      </Link>
      <button
        type="button"
        onClick={onLogout}
        aria-label="Log out"
        title="Log out"
        className="shrink-0 rounded-lg p-2 text-app-muted transition hover:bg-red-50 hover:text-red-600"
      >
        <LogOut size={18} aria-hidden="true" />
      </button>
    </div>
  );
}

function SidebarContent({ role, navItems, activeHref, onNavigate, user, authLoading, onLogout }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between border-b border-app-border px-5">
        <Link href="/" onClick={onNavigate} className="flex items-center gap-2.5" aria-label="GuideShala home">
          <GLogo size={34} />
          <span className="text-xl font-extrabold tracking-tight text-[#0b1736]">
            Guide<span className="text-emerald-700">Shala</span>
          </span>
        </Link>
        {role === "admin" ? (
          <span className={`rounded-md border px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${roleTone.seekerAdmin}`}>
            Admin
          </span>
        ) : null}
      </div>

      <nav className="grid flex-1 content-start gap-1 overflow-y-auto p-4" aria-label={`${role} navigation`}>
        {navItems.map((item) => {
          const Icon = iconMap[item.label] || Home;
          const active = item.href === activeHref;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition duration-200 ${
                active
                  ? "bg-[#c9ecd8] text-[#0b5d36] ring-1 ring-[#9fd8b8]"
                  : "text-slate-700 hover:translate-x-0.5 hover:bg-white hover:text-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
              }`}
            >
              <span
                className={`hidden absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-gradient-to-b from-app-primary to-green-500 transition-opacity ${
                  active ? "opacity-100" : "opacity-0"
                }`}
                aria-hidden="true"
              />
              <Icon size={18} className={active ? "text-green-600" : "transition group-hover:text-green-600"} aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="grid gap-3 p-4">
        <SidebarUser role={role} user={user} loading={authLoading} onNavigate={onNavigate} onLogout={onLogout} />
        <Link href="/" onClick={onNavigate} className="block text-center text-xs font-semibold text-app-muted transition hover:text-app-primary">
          Back to website
        </Link>
      </div>
    </div>
  );
}

export function DashboardShell({ children, role = "seeker", title = "Dashboard", description = "", actions = null, className = "" }) {
  const navItems = dashboardNavigation[role] || dashboardNavigation.seeker;
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading: authLoading, clearUser } = useAuth();
  const [drawer, setDrawer] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [notificationsLoading, setNotificationsLoading] = useState(false);
  const notificationPanelRef = useRef(null);
  

  // Longest matching nav href wins, so /dashboard and /dashboard/home do not both light up.
  const activeHref = navItems
    .map((i) => i.href)
    .filter((h) => pathname === h || pathname.startsWith(`${h}/`))
    .sort((a, b) => b.length - a.length)[0];

  useEffect(() => {
    setDrawer(false);
    setNotificationsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!user) return undefined;
    let active = true;
    setNotificationsLoading(true);
    fetch("/api/notifications?limit=20", { credentials: "same-origin" })
      .then((response) => response.json())
      .then((result) => {
        if (active && result.success) setNotifications(result.data?.notifications || []);
      })
      .catch(() => {})
      .finally(() => { if (active) setNotificationsLoading(false); });
    return () => { active = false; };
  }, [notificationsOpen, user]);

  useEffect(() => {
    if (!notificationsOpen) return undefined;
    function closeOnOutsideClick(event) {
      if (!notificationPanelRef.current?.contains(event.target)) setNotificationsOpen(false);
    }
    function closeOnEscape(event) {
      if (event.key === "Escape") setNotificationsOpen(false);
    }
    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [notificationsOpen]);

  async function openNotification(notification) {
    if (!notification.read) {
      setNotifications((current) => current.map((item) => item._id === notification._id ? { ...item, read: true } : item));
      fetch(`/api/notifications/${notification._id}/read`, { method: "PATCH", credentials: "same-origin" }).catch(() => {});
    }
    setNotificationsOpen(false);
    if (notification.link) router.push(notification.link);
  }

  const unreadCount = notifications.filter((notification) => !notification.read).length;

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

  return (
    <div className={`workspace-shell min-h-screen text-[#0b1736] ${role === "admin" ? "admin-workspace" : ""} ${className}`}>
      <div className="grid min-h-screen lg:grid-cols-[260px_1fr]">
        <aside className="sticky top-0 hidden h-screen border-r border-slate-200/70 bg-white/90 backdrop-blur lg:block">
          <SidebarContent role={role} navItems={navItems} activeHref={activeHref} user={user} authLoading={authLoading} onLogout={logout} />
        </aside>

        {/* Mobile drawer */}
        <div className={`fixed inset-0 z-50 lg:hidden ${drawer ? "visible" : "invisible"}`}>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setDrawer(false)}
            className={`absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300 ${drawer ? "opacity-100" : "opacity-0"}`}
          />
          <aside
            className={`absolute left-0 top-0 h-full w-72 max-w-[85%] bg-white shadow-soft transition-transform duration-300 ${
              drawer ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <button
              type="button"
              onClick={() => setDrawer(false)}
              aria-label="Close menu"
              className="absolute right-3 top-3 z-10 rounded-lg p-1.5 text-app-muted hover:bg-blue-50 hover:text-app-primary"
            >
              <X size={18} aria-hidden="true" />
            </button>
            <SidebarContent role={role} navItems={navItems} activeHref={activeHref} onNavigate={() => setDrawer(false)} user={user} authLoading={authLoading} onLogout={logout} />
          </aside>
        </div>

        <div className="min-w-0">
          <header className="px-4 pb-2 pt-5 sm:px-6 lg:px-8">
            <div className="flex items-start gap-3">
              <button
                type="button"
                onClick={() => setDrawer(true)}
                aria-label="Open menu"
                className="mt-1 rounded-lg border border-app-border bg-white p-2 text-app-primary transition hover:bg-blue-50 lg:hidden"
              >
                <Menu size={19} aria-hidden="true" />
              </button>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#0f7a5a]">{role} workspace</p>
                <h1 className="text-2xl font-bold leading-tight text-[#0b1736] sm:text-3xl">{title}</h1>
                {description ? <p className="mt-1 text-sm text-[#27364f] sm:text-base">{description}</p> : null}
              </div>
              <div className="ml-auto flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  aria-label="Search"
                  className="hidden rounded-lg border border-app-border bg-white p-2.5 text-[#27364f] shadow-sm transition hover:text-app-primary sm:block"
                >
                  <Search size={18} aria-hidden="true" />
                </button>
                {actions}
                <div className="relative" ref={notificationPanelRef}>
                  <button
                    type="button"
                    onClick={() => setNotificationsOpen((open) => !open)}
                    className="relative rounded-lg border border-app-border bg-white p-2.5 text-[#27364f] shadow-sm transition hover:text-green-700"
                    aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`}
                    aria-expanded={notificationsOpen}
                    aria-haspopup="dialog"
                  >
                    <Bell size={18} aria-hidden="true" />
                    {unreadCount > 0 ? <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white">{unreadCount > 9 ? "9+" : unreadCount}</span> : null}
                  </button>
                  {notificationsOpen ? (
                    <section role="dialog" aria-label="Notifications" className="absolute right-0 z-40 mt-2 w-[min(22rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
                      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                        <h2 className="font-semibold text-[#0b1736]">Notifications</h2>
                        {unreadCount > 0 ? <span className="text-xs font-medium text-emerald-700">{unreadCount} new</span> : null}
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {notificationsLoading ? <p className="px-4 py-8 text-center text-sm text-slate-500">Loading notifications…</p> : null}
                        {!notificationsLoading && notifications.length === 0 ? (
                          <div className="px-5 py-9 text-center">
                            <Bell size={22} className="mx-auto text-slate-300" aria-hidden="true" />
                            <p className="mt-2 text-sm font-semibold text-slate-700">You’re all caught up</p>
                            <p className="mt-1 text-xs text-slate-500">New booking and account updates will show up here.</p>
                          </div>
                        ) : null}
                        {!notificationsLoading ? notifications.map((notification) => (
                          <button key={notification._id} type="button" onClick={() => openNotification(notification)} className={`block w-full border-b border-slate-100 px-4 py-3 text-left transition hover:bg-slate-50 ${notification.read ? "" : "bg-emerald-50/50"}`}>
                            <span className="flex items-start gap-2">
                              {!notification.read ? <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-600" aria-label="Unread" /> : <span className="w-2 shrink-0" />}
                              <span className="min-w-0">
                                <span className="block text-sm font-semibold text-slate-800">{notification.title}</span>
                                <span className="mt-0.5 block text-xs leading-5 text-slate-600">{notification.message}</span>
                                <span className="mt-1 block text-[11px] text-slate-400">{new Date(notification.createdAt).toLocaleString()}</span>
                              </span>
                            </span>
                          </button>
                        )) : null}
                      </div>
                    </section>
                  ) : null}
                </div>
                {user ? (
                  <Avatar initials={getInitials(user.firstName, user.lastName)} src={user.pictureUrl} alt="" size="sm" />
                ) : null}
              </div>
            </div>
          </header>
          <main className="px-4 pb-10 pt-4 sm:px-6 lg:px-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
