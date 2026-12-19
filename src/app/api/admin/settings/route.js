import { NextResponse } from "next/server";
import { requireRole } from "@/server/auth/guards";
import { connectMongo } from "@/server/db/mongo";
import { PlatformSettings } from "@/server/models/platformSettings";
import { successResponse } from "@/server/utils/api-response";
import { handleRouteError } from "@/server/utils/route-helpers";

const KEYS = ["bookingsEnabled", "mentorApplicationsEnabled"];

export async function GET() {
  try {
    await requireRole("ADMIN");
    await connectMongo();
    const saved = await PlatformSettings.findOne({ key: "global" }).lean();
    return NextResponse.json(successResponse({ settings: saved ? Object.fromEntries(KEYS.map((key) => [key, Boolean(saved[key])])) : null }));
  } catch (error) { return handleRouteError(error, "Unable to load platform settings."); }
}

export async function PATCH(request) {
  try {
    const actor = await requireRole("ADMIN");
    const body = await request.json().catch(() => ({}));
    const settings = {};
    for (const key of KEYS) if (typeof body[key] === "boolean") settings[key] = body[key];
    if (!Object.keys(settings).length) return NextResponse.json({ success: false, message: "No valid settings supplied." }, { status: 422 });
    await connectMongo();
    const saved = await PlatformSettings.findOneAndUpdate(
      { key: "global" },
      { $set: { ...settings, updatedBy: actor.id } },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    ).lean();
    return NextResponse.json(successResponse({ settings: Object.fromEntries(KEYS.map((key) => [key, Boolean(saved[key])])) }, "Platform settings saved."));
  } catch (error) { return handleRouteError(error, "Unable to save platform settings."); }
}
