import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    legacy_user_id: { type: String, default: null },
    legacy_supabase_id: { type: String, default: null, index: true },
    title: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    description: { type: String, default: null },
    location: { type: String, default: null },
    job_type: { type: String, default: null },
    salary_range: { type: String, default: null },
    contact_email: { type: String, default: null },
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);

export const Job = mongoose.model("Job", jobSchema);
