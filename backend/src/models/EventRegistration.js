import mongoose from "mongoose";

const eventRegistrationSchema = new mongoose.Schema(
  {
    event_id: { type: mongoose.Schema.Types.ObjectId, ref: "Event", required: true, index: true },
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    legacy_event_id: { type: String, default: null },
    legacy_user_id: { type: String, default: null },
  },
  { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } },
);
eventRegistrationSchema.index({ event_id: 1, user_id: 1 }, { unique: true });

export const EventRegistration = mongoose.model("EventRegistration", eventRegistrationSchema);
