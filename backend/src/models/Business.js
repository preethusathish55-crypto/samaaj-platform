import mongoose from "mongoose";

const businessSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    legacy_user_id: { type: String, default: null },
    legacy_supabase_id: { type: String, default: null, index: true },
    name: { type: String, required: true, trim: true },
    category: { type: String, default: null },
    description: { type: String, default: null },
    city: { type: String, default: null },
    community: { type: String, default: null },
    contact_email: { type: String, default: null },
    contact_phone: { type: String, default: null },
    website: { type: String, default: null },
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);

export const Business = mongoose.model("Business", businessSchema);
