import mongoose from "mongoose";

const matrimonyProfileSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true, index: true },
    legacy_user_id: { type: String, default: null },
    legacy_supabase_id: { type: String, default: null, index: true },
    full_name: { type: String, required: true, trim: true },
    gender: { type: String, required: true },
    date_of_birth: { type: String, default: null },
    community: { type: String, default: null },
    city: { type: String, default: null },
    education: { type: String, default: null },
    occupation: { type: String, default: null },
    family_details: { type: String, default: null },
    about: { type: String, default: null },
    horoscope: { type: String, default: null },
    contact_visible: { type: Boolean, default: false },
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);

export const MatrimonyProfile = mongoose.model("MatrimonyProfile", matrimonyProfileSchema);
