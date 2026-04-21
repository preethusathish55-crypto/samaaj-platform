import mongoose from "mongoose";

const mentorSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true, index: true },
    legacy_user_id: { type: String, default: null },
    legacy_supabase_id: { type: String, default: null, index: true },
    expertise: { type: String, required: true, trim: true },
    bio: { type: String, default: null },
    years_experience: { type: Number, default: null },
    available: { type: Boolean, default: true },
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);

export const Mentor = mongoose.model("Mentor", mentorSchema);
