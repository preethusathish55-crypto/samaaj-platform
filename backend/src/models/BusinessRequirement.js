import mongoose from "mongoose";

const businessRequirementSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    legacy_user_id: { type: String, default: null },
    legacy_supabase_id: { type: String, default: null, index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: null },
    category: { type: String, default: null },
    city: { type: String, default: null },
    community: { type: String, default: null },
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);

export const BusinessRequirement = mongoose.model("BusinessRequirement", businessRequirementSchema);
