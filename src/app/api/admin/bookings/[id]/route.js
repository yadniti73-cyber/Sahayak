import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { requireRole } from "@/server/auth/guards";
import { connectMongo } from "@/server/db/mongo";
import { Booking } from "@/server/models/booking";
import { BookingEvent } from "@/server/models/bookingEvent";
import { successResponse } from "@/server/utils/api-response";
import { handleRouteError } from "@/server/utils/route-helpers";

const STATUSES = new Set(["REQUESTED", "CONFIRMED", "REJECTED", "CANCELLED", "COMPLETED", "RESCHEDULE_REQUESTED", "NO_SHOW", "CLOSED"]);

export async function PATCH(request, { params }) {
  try {
    await requireRole("ADMIN");
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) return NextResponse.json({ success: false, message: "Booking not found." }, { status: 404 });
    const body = await request.json().catch(() => ({}));
    const update = {};
    if (typeof body.status === "string" && STATUSES.has(body.status)) update.status = body.status;
    if (typeof body.notes === "string") update.notes = body.notes.trim().slice(0, 1000);
    if (typeof body.price === "string") update.price = body.price.trim().slice(0, 40);
    if (["VIDEO", "PHONE", "IN_PERSON"].includes(body.mode)) update.mode = body.mode;
    if (typeof body.startAtUtc === "string" && !Number.isNaN(Date.parse(body.startAtUtc))) update.startAtUtc = new Date(body.startAtUtc);
    if (typeof body.endAtUtc === "string" && !Number.isNaN(Date.parse(body.endAtUtc))) update.endAtUtc = new Date(body.endAtUtc);
    if (!Object.keys(update).length) return NextResponse.json({ success: false, message: "No valid fields provided." }, { status: 422 });
    await connectMongo();
    const existing = await Booking.findById(id, { startAtUtc: 1, endAtUtc: 1 }).lean();
    if (!existing) return NextResponse.json({ success: false, message: "Booking not found." }, { status: 404 });
    const start = update.startAtUtc || existing.startAtUtc;
    const end = update.endAtUtc || existing.endAtUtc;
    if (end <= start) return NextResponse.json({ success: false, message: "The booking end must be after its start." }, { status: 422 });
    const booking = await Booking.findByIdAndUpdate(id, { $set: update }, { new: true, runValidators: true }).lean();
    if (!booking) return NextResponse.json({ success: false, message: "Booking not found." }, { status: 404 });
    return NextResponse.json(successResponse({ booking: { id: String(booking._id), status: booking.status, topic: booking.notes, mode: booking.mode, startAtUtc: booking.startAtUtc, endAtUtc: booking.endAtUtc } }, "Booking updated."));
  } catch (error) { return handleRouteError(error, "Unable to update booking."); }
}

export async function DELETE(_request, { params }) {
  try {
    await requireRole("ADMIN");
    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) return NextResponse.json({ success: false, message: "Booking not found." }, { status: 404 });
    await connectMongo();
    await BookingEvent.deleteMany({ bookingId: id });
    const result = await Booking.deleteOne({ _id: id });
    if (!result.deletedCount) return NextResponse.json({ success: false, message: "Booking not found." }, { status: 404 });
    return NextResponse.json(successResponse({ id }, "Booking deleted."));
  } catch (error) { return handleRouteError(error, "Unable to delete booking."); }
}
