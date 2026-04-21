import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    fullName: { type: String, required: true, trim: true },
    community: { type: String, default: null },
    city: { type: String, default: null },
    phone: { type: String, default: null },
    bio: { type: String, default: null },
    roles: { type: [String], default: ["member"] },
    legacySupabaseId: { type: String, default: null, index: true },
  },
  { timestamps: true },
);

export const User = mongoose.model("User", userSchema);
