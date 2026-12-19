import mongoose from "mongoose";

const PlatformSettingsSchema = new mongoose.Schema({
  key: { type: String, unique: true, default: "global" },
  bookingsEnabled: { type: Boolean, default: true },
  mentorApplicationsEnabled: { type: Boolean, default: true },
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
}, { timestamps: true, collection: "platformSettings" });

export const PlatformSettings = mongoose.models.PlatformSettings || mongoose.model("PlatformSettings", PlatformSettingsSchema);
