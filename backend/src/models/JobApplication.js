import mongoose from "mongoose";

const jobApplicationSchema = new mongoose.Schema(
  {
    job_id: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true, index: true },
    applicant_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    legacy_job_id: { type: String, default: null },
    legacy_applicant_id: { type: String, default: null },
    cover_note: { type: String, default: null },
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);
jobApplicationSchema.index({ job_id: 1, applicant_id: 1 }, { unique: true });

export const JobApplication = mongoose.model("JobApplication", jobApplicationSchema);
