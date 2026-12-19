import { DashboardShell } from "@/components";
import { MentorSettingsForm } from "@/components/workspace/MentorSettingsForm";
import { STATUS_META } from "@/features/mentor-verification/constants";
import { connectMongo } from "@/server/db/mongo";
import { MentorProfile } from "@/server/models/mentorProfile";
import { requirePageAccess } from "@/server/auth/route-guards";

export const dynamic = "force-dynamic";

function parseProfilePrice(value) {
  const match = String(value ?? "").match(/\d[\d,]*(\.\d+)?/);
  return match ? Number(match[0].replace(/,/g, "")) || 0 : 0;
}

export default async function MentorSettingsPage() {
  const user = await requirePageAccess(["MENTOR"]);
  await connectMongo();
  const p = await MentorProfile.findOne({ userId: user.id }).lean();
  const verified = Boolean(p?.verified);
  const status = String(p?.verificationStatus || "DRAFT").toUpperCase();

  const profile = {
    verified,
    statusLabel: STATUS_META[status]?.label || "Not submitted",
    since: verified && p?.verifiedAt ? `Since ${new Date(p.verifiedAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })}` : "Verification pending",
    fee: parseProfilePrice(p?.price),
    domains: [p?.category, ...(p?.specializations || [])].filter(Boolean).join(", "),
    rating: p?.reviewsCount ? Number(p.rating || 0).toFixed(1) : "-",
    reviews: p?.reviewsCount || 0,
    preferences: p?.preferences || {},
  };

  return (
    <DashboardShell
      role="mentor"
      title="Mentor Settings"
      description="Manage your professional profile, consulting fees, bank payouts, availability, and notifications."
    >
      <MentorSettingsForm profile={profile} />
    </DashboardShell>
  );
}
