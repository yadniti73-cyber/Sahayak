import { BadgeCheck, Gift, Percent, Search, Users } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { Card } from "@/components/workspace/ui";

const steps = [
  {
    n: "1. Source & Outreach", sub: "STEP 1: Target Sourcing & Direct Outreach (LinkedIn & Industry Outreach)", icon: Search,
    points: [
      ["Hunt Top Talent", " (Tech, PM, Design) at mid-to-senior levels (Google, Microsoft, Paytm)."],
      ["Multi-Channel cold outreach", " (LinkedIn InMails, email, referrals)."],
      ["Target:", " Reach 1,000+ prospective experts to secure 100+ onboards."],
      ["Outreach Pitch:", " “Be a Founding Mentor on GuideShala.”"],
    ],
  },
  {
    n: "2. Value Proposition", sub: "STEP 2: The Value Prop Pitch (WIIFM - What's In It For Me)", icon: Percent,
    points: [
      ["Retain 90% Base Fee:", " Highest payout in the market (e.g. ₹900 out of ₹1,000)."],
      ["100% Autonomy:", " Set your price (₹500-₹5,000/hr) and choose your hours."],
      ["White-Glove Onboarding:", " Team creates their profile from LinkedIn, saving busy experts’ time."],
      ["All-in-One Dashboard:", " Hassle-free automatic scheduling, calendars, & HD video."],
    ],
  },
  {
    n: "3. VIP Onboarding", sub: "VIP Verification & KYC onboarding (Onboarding funnel)", icon: BadgeCheck,
    points: [
      ["Speed verification", " (ID & Job confirmation) within 24-48 hours."],
      ["Interactive KYC review", " checking LinkedIn history, Aadhar/PAN, and workplace verification."],
      ["Profile Setup Support:", " Quick-start template to set tags, price, and Calendar Availability."],
      ["Interactive “Guide Intro call”", " with team to verify call quality."],
    ],
  },
  {
    n: "4. Retention & Referrals", sub: "STEP 4: Viral Growth & Retention Loop (Referral Loop)", icon: Gift,
    points: [
      ["Mentor-get-Mentor Program:", " ₹1,000 referral reward for invited peer."],
      ["Personal Brand Elevation:", " Prominent featured highlights on homepage carousel and LinkedIn shares."],
      ["Zero admin friction:", " Real-time automated calendar syncing (Google, Outlook) & automatic WA alerts."],
      ["Feedback loops:", " Real-time user metrics & performance rating tracking to build prestige."],
    ],
  },
];

const goals = [
  ["Goal 1: Target onboarding", "100+ Verified Guides", "(by Dec 2026)"],
  ["Goal 2: Target session volume", "500+ booked calls / month", ""],
  ["Goal 3: Retention Goal", "Average Mentor Rating > 4.5 Stars", ""],
];

export default function MentorAcquisitionPage() {
  return (
    <AdminShell
      title="Phase 5: Mentor Acquisition & Onboarding Plan"
      description="A targeted outreach, value-driven incentive, and VIP onboarding blueprint to secure 100+ vetted Guides and Mentors."
    >
      <div className="grid gap-5">
        <div>
          <h2 className="mb-3 text-2xl font-bold text-[#0f1f3d]">Growth Funnel / Timeline Layout</h2>
          <div className="grid gap-1 sm:grid-cols-4" aria-hidden="true">
            {["bg-[#4a9bbd]", "bg-[#4a9bbd]", "bg-[#34476a]", "bg-[#34476a]/60"].map((c, i) => <span key={i} className={`h-2 rounded-full ${c}`} />)}
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {steps.map(({ n, sub, icon: Icon, points }) => (
            <Card key={n} bodyClass="p-0" className="flex flex-col">
              <p className="bg-[#dde8f5] px-4 py-3 text-sm font-semibold text-[#27364f]">{sub}</p>
              <div className="p-4">
                <h3 className="mb-3 flex items-center justify-between rounded-lg bg-[#eef3fa] px-3 py-2 text-lg font-extrabold uppercase text-[#0f1f3d]">
                  {n} <Icon size={22} className="text-[#2a7b9b]" aria-hidden="true" />
                </h3>
                <p className="mb-2 font-extrabold uppercase text-[#0f1f3d]">No duplicates:</p>
                <ul className="grid list-disc gap-2 pl-5 text-[15px] text-[#27364f]">
                  {points.map(([b, rest]) => <li key={b}><b className="text-[#0f1f3d]">{b}</b>{rest}</li>)}
                </ul>
              </div>
            </Card>
          ))}
        </div>
        <Card bodyClass="grid gap-4 p-5 lg:grid-cols-[1fr_repeat(3,1.2fr)] lg:items-center">
          <div>
            <h3 className="text-2xl font-extrabold text-[#0f1f3d]">Metrics / Targets Tracking</h3>
            <p className="text-xl text-[#27364f]">(Highlighting 3 key Goals)</p>
          </div>
          {goals.map(([a, b, c]) => (
            <div key={a} className="rounded-xl border border-[#d5dde9] bg-[#e8eef6] p-4">
              <p className="text-lg font-semibold text-[#0f1f3d]">{a}</p>
              <p className="text-2xl font-extrabold text-[#0f1f3d]">{b}</p>
              {c ? <p className="text-lg text-[#27364f]">{c}</p> : null}
            </div>
          ))}
        </Card>
      </div>
    </AdminShell>
  );
}
