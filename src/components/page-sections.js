import { Bell, CalendarDays, CheckCircle2, Heart, TrendingUp } from "lucide-react";
import { ButtonLink, CheckItem, Panel, ProgressBar, StatCard } from "./app-primitives";
import { BookingCard, MentorCard } from "./domain-cards";
import { Reveal } from "./Reveal";

// variant "row": one wide card per line (Find Mentors). "tile": three across (category pages).
export function MentorGrid({ items = [], variant = "default" }) {
  const layout =
    variant === "row"
      ? "grid gap-5"
      : variant === "tile"
        ? "grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        : "grid gap-4 lg:grid-cols-2";
  return (
    <div className={layout}>
      {items.map((mentor, i) => (
        <Reveal key={mentor.slug} delay={variant === "tile" ? (i % 3) * 100 : (i % 2) * 100}>
          <MentorCard mentor={mentor} variant={variant} />
        </Reveal>
      ))}
    </div>
  );
}

export function DashboardOverview({ data }) {
  const { stats, upcoming, activity } = data;

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Upcoming" value={String(stats.upcomingThisWeek)} detail="Sessions this week" icon={CalendarDays} />
        <StatCard label="Completed" value={String(stats.completed)} detail="Guidance calls finished" icon={CheckCircle2} />
        <StatCard label="Saved mentors" value={String(stats.savedMentors)} detail="Ready for repeat booking" icon={Heart} />
        <StatCard label="Unread" value={String(stats.unread)} detail="Notifications waiting" icon={Bell} />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Panel>
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-bold">Upcoming sessions</h2>
            <ButtonLink href="/dashboard/bookings" variant="ghost">View all</ButtonLink>
          </div>
          <div className="mt-4 grid gap-3">
            {upcoming.length === 0 ? (
              <div className="rounded-lg bg-slate-50 p-4 text-sm text-app-muted">
                <p>No upcoming sessions.</p>
                <div className="mt-3">
                  <ButtonLink href="/mentors" variant="secondary">Find a mentor</ButtonLink>
                </div>
              </div>
            ) : (
              upcoming.map((booking) => <BookingCard key={booking.id} booking={booking} />)
            )}
          </div>
        </Panel>
        <Panel>
          <h2 className="text-lg font-bold">Recent activity</h2>
          <div className="mt-4 grid gap-3">
            {activity.length === 0 ? (
              <div className="rounded-lg bg-slate-50 p-3 text-sm text-app-muted">No activity yet.</div>
            ) : (
              activity.map((item) => (
                <div key={item.id} className="rounded-lg bg-slate-50 p-3 text-sm text-app-muted">
                  <p className={item.read ? "" : "font-semibold text-app-text"}>{item.title}</p>
                  {item.message ? <p className="mt-1">{item.message}</p> : null}
                </div>
              ))
            )}
          </div>
        </Panel>
      </div>
    </div>
  );
}

export function MentorWorkspaceOverview({ data }) {
  const { stats, strength, pendingRequests, hasProfile } = data;
  const tile = "rounded-2xl border border-slate-200/70 bg-white shadow-[0_10px_28px_rgba(15,23,42,0.07)] p-5";

  return (
    <div className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Today's Schedule", stats.todayCount, stats.todayDetail, CalendarDays, "bg-[#dbe6fb] text-[#2f55b8]"],
          ["Pending Requests", stats.pending, "Waiting for your response", Bell, "bg-[#fbe6c0] text-[#b9770e]"],
          ["Rating", stats.rating, stats.ratingDetail, TrendingUp, "bg-[#cfeaf5] text-[#2a7b9b]"],
          ["Completion", stats.completion, stats.completionDetail, CheckCircle2, "bg-[#cdeedb] text-[#16833a]"],
        ].map(([label, value, detail, Icon, tone]) => (
          <div key={label} className={tile}>
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm font-medium text-[#27364f]">{label}</p>
              <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${tone}`}><Icon size={18} aria-hidden="true" /></span>
            </div>
            <p className="mt-1 text-3xl font-extrabold text-[#0f1f3d]">{String(value)}</p>
            <p className="text-sm text-[#44536b]">{detail}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
        <section className={tile}>
          <h2 className="text-xl font-bold text-[#0f1f3d]">Profile strength</h2>
          <p className="mt-2 text-sm text-[#44536b]">
            {hasProfile
              ? `Your profile is ${strength.percent}% complete. A fuller profile is easier for seekers to trust.`
              : "Your public mentor profile has not been created for this account yet."}
          </p>
          <div className="mt-5"><ProgressBar value={strength.percent} /></div>
          <div className="mt-5 grid gap-3">
            {strength.items.map((item) => (
              <CheckItem key={item.label} done={item.done}>{item.label}</CheckItem>
            ))}
          </div>
        </section>
        <section className={tile}>
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-[#0f1f3d]">Pending requests</h2>
            <ButtonLink href="/mentor/bookings" variant="ghost">View all</ButtonLink>
          </div>
          <div className="mt-4 grid gap-3">
            {pendingRequests.length === 0 ? (
              <div className="rounded-lg bg-[#f1f5fb] p-4 text-sm text-[#44536b]">No pending requests right now.</div>
            ) : (
              pendingRequests.map((booking) => <BookingCard key={booking.id} booking={booking} />)
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
