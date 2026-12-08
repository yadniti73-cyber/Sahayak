import { DashboardShell, ProgressBar } from "@/components";
import { MentorProfileSection } from "@/components/mentor-verification/MentorProfileSection";
import { getCategories } from "@/features/catalog/server/service";
import { getMentorApplication } from "@/features/mentor-verification/server/service";
import { requirePageAccess } from "@/server/auth/route-guards";
import { mentorProfileStrength } from "@/server/dashboard/view-models";

export const dynamic = "force-dynamic";

export default async function MentorProfileEditPage() {
  const user = await requirePageAccess(["MENTOR"]);
  const [application, categories] = await Promise.all([getMentorApplication(user.id), getCategories()]);
  const strength = mentorProfileStrength({
    ...application.profile,
    verified: application.status === "APPROVED",
  });

  return (
    <DashboardShell
      role="mentor"
      title="Mentor KYC & Onboarding"
      description="Apply to become a GuideShala Mentor in a few simple, verified steps."
    >
      <div className="grid gap-6">
        <ol className="grid gap-2 rounded-2xl border border-slate-200/70 bg-[#e6f1fb] p-3 text-center text-sm font-semibold text-[#0f1f3d] shadow-sm sm:grid-cols-4 sm:text-lg">
          {["1. Profile", "2. Expertise & Rate", "3. KYC Verification", "4. Bank Payout"].map((step, i) => (
            <li key={step} className="flex flex-col items-center gap-1.5 rounded-xl px-2 py-2">
              {step}
              <span className={`h-3 w-3 rounded-full ${i < 3 ? "bg-[#4a6f9c]" : "bg-[#4a6f9c]"}`} aria-hidden="true" />
            </li>
          ))}
        </ol>
        <div className="app-card max-w-md !rounded-xl p-4">
          <div className="flex justify-between text-sm font-semibold">
            <span>Profile completion</span>
            <span>{strength.percent}%</span>
          </div>
          <div className="mt-2"><ProgressBar value={strength.percent} /></div>
        </div>
        <MentorProfileSection initial={application} categories={categories.map((c) => c.name)} />
        <p className="rounded-lg bg-[#d3f0de] px-4 py-2 text-center text-sm font-semibold text-[#17623a]">
          Your documents are only visible to the Admin KYC review team. Review takes up to 48 hours.
        </p>
      </div>
    </DashboardShell>
  );
}
