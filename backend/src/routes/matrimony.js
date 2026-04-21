import { Router } from "express";
import { asyncHandler } from "../utils/async-handler.js";
import { requireAuth } from "../middleware/auth.js";
import { MatrimonyProfile } from "../models/MatrimonyProfile.js";
import { MatrimonyInterest } from "../models/MatrimonyInterest.js";
import { serializeDoc } from "../utils/serializers.js";

const router = Router();

router.get(
  "/profiles",
  asyncHandler(async (_req, res) => {
    const profiles = await MatrimonyProfile.find().sort({ created_at: -1 }).limit(60).lean();
    res.json({ profiles: profiles.map((profile) => serializeDoc(profile)) });
  }),
);

router.post(
  "/profiles",
  requireAuth,
  asyncHandler(async (req, res) => {
    const { full_name, gender, date_of_birth, community, city, education, occupation, family_details, about, horoscope, contact_visible } = req.body;
    if (!full_name || !gender) {
      const error = new Error("Full name and gender are required");
      error.statusCode = 400;
      throw error;
    }

    const existing = await MatrimonyProfile.findOne({ user_id: req.user._id });
    if (existing) {
      const error = new Error("Profile already exists. Use update instead.");
      error.statusCode = 409;
      throw error;
    }

    const profile = await MatrimonyProfile.create({
      user_id: req.user._id,
      legacy_user_id: req.user.legacySupabaseId || null,
      full_name,
      gender,
      date_of_birth: date_of_birth || null,
      community: community || null,
      city: city || null,
      education: education || null,
      occupation: occupation || null,
      family_details: family_details || null,
      about: about || null,
      horoscope: horoscope || null,
      contact_visible: Boolean(contact_visible),
    });
    res.status(201).json({ profile: serializeDoc(profile) });
  }),
);

router.patch(
  "/profiles/:id",
  requireAuth,
  asyncHandler(async (req, res) => {
    const profile = await MatrimonyProfile.findById(req.params.id);
    if (!profile) {
      const error = new Error("Profile not found");
      error.statusCode = 404;
      throw error;
    }
    if (String(profile.user_id) !== String(req.user._id)) {
      const error = new Error("You can only edit your own profile");
      error.statusCode = 403;
      throw error;
    }

    const fields = [
      "full_name",
      "gender",
      "date_of_birth",
      "community",
      "city",
      "education",
      "occupation",
      "family_details",
      "about",
      "horoscope",
      "contact_visible",
    ];
    for (const field of fields) {
      if (field in req.body) {
        profile[field] = req.body[field] || (field === "contact_visible" ? false : null);
      }
    }
    await profile.save();
    res.json({ profile: serializeDoc(profile) });
  }),
);

router.get(
  "/interests/mine",
  requireAuth,
  asyncHandler(async (req, res) => {
    const interests = await MatrimonyInterest.find({ from_user_id: req.user._id }).lean();
    res.json({ interests: interests.map((interest) => serializeDoc(interest)) });
  }),
);

router.post(
  "/interests",
  requireAuth,
  asyncHandler(async (req, res) => {
    const { to_profile_id, message } = req.body;
    if (!to_profile_id) {
      const error = new Error("Profile is required");
      error.statusCode = 400;
      throw error;
    }
    const existing = await MatrimonyInterest.findOne({ from_user_id: req.user._id, to_profile_id });
    if (existing) {
      const error = new Error("Interest already sent");
      error.statusCode = 409;
      throw error;
    }
    const interest = await MatrimonyInterest.create({ from_user_id: req.user._id, to_profile_id, message: message || null });
    res.status(201).json({ interest: serializeDoc(interest) });
  }),
);

export default router;
