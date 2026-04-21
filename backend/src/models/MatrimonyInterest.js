import mongoose from "mongoose";

const matrimonyInterestSchema = new mongoose.Schema(
  {
    from_user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    to_profile_id: { type: mongoose.Schema.Types.ObjectId, ref: "MatrimonyProfile", required: true, index: true },
    legacy_from_user_id: { type: String, default: null },
    legacy_to_profile_id: { type: String, default: null },
    message: { type: String, default: null },
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);
matrimonyInterestSchema.index({ from_user_id: 1, to_profile_id: 1 }, { unique: true });

export const MatrimonyInterest = mongoose.model("MatrimonyInterest", matrimonyInterestSchema);
