import { NextResponse } from "next/server";
import { requireRole } from "@/server/auth/guards";
import { getMentorApplicationForAdmin } from "@/features/admin/server/mentorVerificationService";
import { successResponse } from "@/server/utils/api-response";
import { handleRouteError } from "@/server/utils/route-helpers";
import mongoose from "mongoose";
import { connectMongo } from "@/server/db/mongo";
import { MentorProfile } from "@/server/models/mentorProfile";
import { revalidatePath } from "next/cache";

export async function GET(_request, { params }) {
  try {
    await requireRole("ADMIN");
    const { id } = await params;
    return NextResponse.json(successResponse(await getMentorApplicationForAdmin(id)));
  } catch (error) {
    return handleRouteError(error, "Unable to load the application.");
  }
}

export async function PATCH(request, { params }) {
  try {
    await requireRole("ADMIN");
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) return NextResponse.json({ success: false, message: "Mentor not found." }, { status: 404 });
    const body = await request.json().catch(() => ({}));
    const update = {};
    for (const field of ["name", "headline", "category", "city", "experience", "price", "availability", "bio"]) {
      if (typeof body[field] === "string") update[field] = body[field].trim().slice(0, field === "bio" ? 5000 : 240);
    }
    if (Array.isArray(body.languages)) update.languages = body.languages.filter((item) => typeof item === "string").map((item) => item.trim()).filter(Boolean).slice(0, 20);
    if (Array.isArray(body.specializations)) update.specializations = body.specializations.filter((item) => typeof item === "string").map((item) => item.trim()).filter(Boolean).slice(0, 30);
    if (typeof body.active === "boolean") update.active = body.active;
    if (typeof body.verified === "boolean") update.verified = body.verified;
    if (!Object.keys(update).length) return NextResponse.json({ success: false, message: "No valid profile fields provided." }, { status: 422 });
    await connectMongo();
    const mentor = await MentorProfile.findByIdAndUpdate(id, { $set: update }, { new: true, runValidators: true }).lean();
    if (!mentor) return NextResponse.json({ success: false, message: "Mentor not found." }, { status: 404 });
    revalidatePath("/mentors");
    revalidatePath(`/mentors/${mentor.slug}`);
    revalidatePath("/category/[slug]", "page");
    return NextResponse.json(successResponse({ mentor: { id: String(mentor._id), active: mentor.active, verified: mentor.verified, category: mentor.category, city: mentor.city, price: mentor.price, availability: mentor.availability, name: mentor.name, headline: mentor.headline } }, "Mentor profile updated."));
  } catch (error) {
    return handleRouteError(error, "Unable to update the mentor profile.");
  }
}
