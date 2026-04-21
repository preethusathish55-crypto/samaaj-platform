import mongoose from "mongoose";

const scholarshipSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    legacy_user_id: { type: String, default: null },
    legacy_supabase_id: { type: String, default: null, index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: null },
    amount: { type: String, default: null },
    eligibility: { type: String, default: null },
    deadline: { type: String, default: null },
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);

export const Scholarship = mongoose.model("Scholarship", scholarshipSchema);
