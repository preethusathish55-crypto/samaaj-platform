import mongoose from "mongoose";

const scholarshipApplicationSchema = new mongoose.Schema(
  {
    scholarship_id: { type: mongoose.Schema.Types.ObjectId, ref: "Scholarship", required: true, index: true },
    applicant_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    legacy_scholarship_id: { type: String, default: null },
    legacy_applicant_id: { type: String, default: null },
    details: { type: String, default: null },
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);
scholarshipApplicationSchema.index({ scholarship_id: 1, applicant_id: 1 }, { unique: true });

export const ScholarshipApplication = mongoose.model("ScholarshipApplication", scholarshipApplicationSchema);
