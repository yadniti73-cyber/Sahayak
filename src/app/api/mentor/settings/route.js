import { NextResponse } from "next/server";
import { requireRole } from "@/server/auth/guards";
import { connectMongo } from "@/server/db/mongo";
import { MentorProfile } from "@/server/models/mentorProfile";
import { getOrCreateMentorProfile, HttpError } from "@/features/mentor-profiles/server/service";
import { successResponse } from "@/server/utils/api-response";
import { handleRouteError } from "@/server/utils/route-helpers";

const PREFERENCE_KEYS = ["sameDay", "vacation", "sms", "digest", "twoFactor"];

export async function PATCH(request) {
  try {
    const user = await requireRole("MENTOR");
    const body = await request.json().catch(() => ({}));
    await connectMongo();
    const profile = await getOrCreateMentorProfile(user);
    if (profile.verificationStatus === "PENDING_REVIEW") throw new HttpError("Your profile is locked while verification is under review.", 409);

    const set = {};
    if (typeof body.category === "string") set.category = body.category.trim().slice(0, 60);
    if (Array.isArray(body.specializations)) set.specializations = body.specializations.filter((v) => typeof v === "string").map((v) => v.trim()).filter(Boolean).slice(0, 30);
    if (typeof body.price === "string") {
      const price = body.price.trim().slice(0, 40);
      const amount = Number(price.replace(/[^\d.]/g, ""));
      if (price && (!Number.isFinite(amount) || amount < 500 || amount > 5000)) throw new HttpError("Consultation fee must be between ₹500 and ₹5,000.", 422);
      set.price = price;
    }
    if (body.preferences && typeof body.preferences === "object") {
      for (const key of PREFERENCE_KEYS) {
        if (typeof body.preferences[key] === "boolean") set[`preferences.${key}`] = body.preferences[key];
      }
    }
    if (!Object.keys(set).length) throw new HttpError("No valid settings were supplied.", 422);

    const updated = await MentorProfile.findByIdAndUpdate(profile._id, { $set: set }, { new: true, runValidators: true }).lean();
    return NextResponse.json(successResponse({ settings: { category: updated.category, specializations: updated.specializations, price: updated.price, preferences: updated.preferences } }, "Settings saved."));
  } catch (error) { return handleRouteError(error, "Unable to save mentor settings."); }
}
