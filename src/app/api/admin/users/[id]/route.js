import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { requireRole } from "@/server/auth/guards";
import { connectMongo } from "@/server/db/mongo";
import { User } from "@/server/models/user";
import { Booking } from "@/server/models/booking";
import { Favorite } from "@/server/models/favorite";
import { Notification } from "@/server/models/notification";
import { MentorProfile } from "@/server/models/mentorProfile";
import { MentorVerification } from "@/server/models/mentorVerification";
import { MentorApplication } from "@/server/models/mentorApplication";
import { MentorDocument } from "@/server/models/mentorDocument";
import { AuthSession } from "@/server/models/authSession";
import { Review } from "@/server/models/review";
import { PaymentTest } from "@/server/models/paymentTest";
import { PasswordResetToken } from "@/server/models/passwordResetToken";
import { EmailOtp } from "@/server/models/emailOtp";
import { successResponse } from "@/server/utils/api-response";
import { handleRouteError } from "@/server/utils/route-helpers";

export async function PATCH(request, { params }) {
  try {
    const actor = await requireRole("ADMIN");
    const { id } = await params;
    if (!mongoose.isValidObjectId(id))
      return NextResponse.json(
        { success: false, message: "Invalid user." },
        { status: 400 },
      );
    const body = await request.json().catch(() => ({}));
    const update = {};
    if (["ACTIVE", "INACTIVE", "LOCKED"].includes(body.status))
      update.status = body.status;
    if (typeof body.firstName === "string")
      update.firstName = body.firstName.trim().slice(0, 80);
    if (typeof body.lastName === "string")
      update.lastName = body.lastName.trim().slice(0, 80);
    if (
      typeof body.email === "string" &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())
    )
      update.email = body.email.trim().toLowerCase();
    if (!Object.keys(update).length)
      return NextResponse.json(
        { success: false, message: "No valid fields provided." },
        { status: 422 },
      );
    await connectMongo();
    const target = await User.findById(id).select("role status").lean();
    if (!target)
      return NextResponse.json(
        { success: false, message: "User not found." },
        { status: 404 },
      );
    if (
      update.status &&
      update.status !== "ACTIVE" &&
      String(actor.id) === String(id)
    )
      return NextResponse.json(
        {
          success: false,
          message: "You cannot deactivate your own admin account.",
        },
        { status: 409 },
      );
    if (
      target.role === "ADMIN" &&
      target.status === "ACTIVE" &&
      update.status &&
      update.status !== "ACTIVE" &&
      (await User.countDocuments({ role: "ADMIN", status: "ACTIVE" })) <= 1
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "The last active admin cannot be deactivated.",
        },
        { status: 409 },
      );
    }
    const user = await User.findByIdAndUpdate(
      id,
      { $set: update },
      { new: true, runValidators: true },
    )
      .select("firstName lastName email role status")
      .lean();
    if (!user)
      return NextResponse.json(
        { success: false, message: "User not found." },
        { status: 404 },
      );
    return NextResponse.json(
      successResponse(
        { user: { ...user, id: String(user._id) } },
        "Account updated.",
      ),
    );
  } catch (error) {
    return handleRouteError(error, "Unable to update user.");
  }
}

export async function DELETE(_request, { params }) {
  let session;
  try {
    const actor = await requireRole("ADMIN");
    const { id } = await params;
    if (!mongoose.isValidObjectId(id))
      return NextResponse.json(
        { success: false, message: "Invalid user." },
        { status: 400 },
      );
    if (String(actor.id) === String(id))
      return NextResponse.json(
        {
          success: false,
          message: "You cannot delete your own admin account.",
        },
        { status: 409 },
      );
    await connectMongo();
    session = await mongoose.startSession();
    await session.withTransaction(async () => {
      const target = await User.findById(id).session(session).lean();
      if (!target) {
        const error = new Error("User not found.");
        error.status = 404;
        throw error;
      }
      if (
        target.role === "ADMIN" &&
        target.status === "ACTIVE" &&
        (await User.countDocuments({ role: "ADMIN", status: "ACTIVE" }).session(
          session,
        )) <= 1
      ) {
        const error = new Error("The last active admin cannot be deleted.");
        error.status = 409;
        throw error;
      }
      const objectId = new mongoose.Types.ObjectId(id);
      const ownedBookings = await Booking.find(
        { $or: [{ seekerId: objectId }, { mentorId: objectId }] },
        { _id: 1 },
      ).session(session).lean();
      const bookingIds = ownedBookings.map((booking) => booking._id);
      const { BookingEvent } = await import("@/server/models/bookingEvent");
      if (bookingIds.length)
        await BookingEvent.deleteMany({ bookingId: { $in: bookingIds } }, { session });
      await Booking.deleteMany({ _id: { $in: bookingIds } }, { session });
      await Favorite.deleteMany(
        { $or: [{ seekerId: objectId }, { mentorId: objectId }] },
        { session },
      );
      await Review.deleteMany(
        { $or: [{ seekerId: objectId }, { mentorId: objectId }, { bookingId: { $in: bookingIds } }] },
        { session },
      );
      await Notification.deleteMany({ userId: objectId }, { session });
      await PasswordResetToken.deleteMany({ userId: objectId }, { session });
      await EmailOtp.deleteMany({ email: target.email }, { session });
      await PaymentTest.deleteMany({ userId: objectId }, { session });
      await MentorProfile.deleteMany({ userId: objectId }, { session });
      await MentorVerification.deleteMany({ userId: objectId }, { session });
      await MentorApplication.deleteMany({ userId: objectId }, { session });
      await MentorDocument.deleteMany({ userId: objectId }, { session });
      await AuthSession.deleteMany({ userId: objectId }, { session });
      await User.deleteOne({ _id: objectId }, { session });
    });
    return NextResponse.json(
      successResponse({ id }, "User and associated account records deleted."),
    );
  } catch (error) {
    return handleRouteError(error, "Unable to delete user.");
  } finally {
    if (session) await session.endSession();
  }
}
