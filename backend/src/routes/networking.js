import { Router } from "express";
import { asyncHandler } from "../utils/async-handler.js";
import { requireAuth } from "../middleware/auth.js";
import { Business } from "../models/Business.js";
import { BusinessRequirement } from "../models/BusinessRequirement.js";
import { serializeDoc } from "../utils/serializers.js";

const router = Router();

router.get(
  "/businesses",
  asyncHandler(async (_req, res) => {
    const businesses = await Business.find().sort({ created_at: -1 }).limit(50).lean();
    res.json({ businesses: businesses.map((business) => serializeDoc(business)) });
  }),
);

router.post(
  "/businesses",
  requireAuth,
  asyncHandler(async (req, res) => {
    const { name, category, description, city, community, contact_email, contact_phone, website } = req.body;
    if (!name) {
      const error = new Error("Business name is required");
      error.statusCode = 400;
      throw error;
    }
    const business = await Business.create({
      user_id: req.user._id,
      legacy_user_id: req.user.legacySupabaseId || null,
      name,
      category: category || null,
      description: description || null,
      city: city || null,
      community: community || null,
      contact_email: contact_email || null,
      contact_phone: contact_phone || null,
      website: website || null,
    });
    res.status(201).json({ business: serializeDoc(business) });
  }),
);

router.get(
  "/business-requirements",
  asyncHandler(async (_req, res) => {
    const requirements = await BusinessRequirement.find().sort({ created_at: -1 }).limit(20).lean();
    res.json({ requirements: requirements.map((requirement) => serializeDoc(requirement)) });
  }),
);

router.post(
  "/business-requirements",
  requireAuth,
  asyncHandler(async (req, res) => {
    const { title, description, category, city, community } = req.body;
    if (!title) {
      const error = new Error("Requirement title is required");
      error.statusCode = 400;
      throw error;
    }
    const requirement = await BusinessRequirement.create({
      user_id: req.user._id,
      legacy_user_id: req.user.legacySupabaseId || null,
      title,
      description: description || null,
      category: category || null,
      city: city || null,
      community: community || null,
    });
    res.status(201).json({ requirement: serializeDoc(requirement) });
  }),
);

export default router;
