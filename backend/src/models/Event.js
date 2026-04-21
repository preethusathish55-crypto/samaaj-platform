import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    legacy_user_id: { type: String, default: null },
    legacy_supabase_id: { type: String, default: null, index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: null },
    event_date: { type: Date, required: true },
    location: { type: String, default: null },
    category: { type: String, default: null },
    capacity: { type: Number, default: null },
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);

export const Event = mongoose.model("Event", eventSchema);
