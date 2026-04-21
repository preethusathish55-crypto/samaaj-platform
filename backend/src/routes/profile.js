import { Router } from "express";
import { asyncHandler } from "../utils/async-handler.js";
import { requireAuth } from "../middleware/auth.js";
import { serializeUser } from "../utils/serializers.js";

const router = Router();

router.patch(
  "/me",
  requireAuth,
  asyncHandler(async (req, res) => {
    const { full_name, community, city, phone, bio } = req.body;
    if (typeof full_name === "string") req.user.fullName = full_name.slice(0, 120);
    if (typeof community === "string") req.user.community = community.slice(0, 80) || null;
    if (typeof city === "string") req.user.city = city.slice(0, 80) || null;
    if (typeof phone === "string") req.user.phone = phone.slice(0, 30) || null;
    if (typeof bio === "string") req.user.bio = bio.slice(0, 500) || null;
    await req.user.save();
    res.json({ user: serializeUser(req.user) });
  }),
);

export default router;
