import { Router } from "express";
import bcrypt from "bcryptjs";
import { asyncHandler } from "../utils/async-handler.js";
import { User } from "../models/User.js";
import { signToken } from "../utils/auth.js";
import { serializeUser } from "../utils/serializers.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.post(
  "/signup",
  asyncHandler(async (req, res) => {
    const { email, password, fullName, community, city } = req.body;
    if (!email || !password || !fullName) {
      const error = new Error("Email, password and full name are required");
      error.statusCode = 400;
      throw error;
    }

    const existingUser = await User.findOne({ email: String(email).toLowerCase() });
    if (existingUser) {
      const error = new Error("An account with this email already exists");
      error.statusCode = 409;
      throw error;
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
      email: String(email).toLowerCase(),
      passwordHash,
      fullName,
      community: community || null,
      city: city || null,
      roles: ["member"],
    });

    const token = signToken(user._id.toString());
    res.status(201).json({ token, user: serializeUser(user) });
  }),
);

router.post(
  "/signin",
  asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
      const error = new Error("Email and password are required");
      error.statusCode = 400;
      throw error;
    }

    const user = await User.findOne({ email: String(email).toLowerCase() });
    if (!user) {
      const error = new Error("Invalid email or password");
      error.statusCode = 401;
      throw error;
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) {
      const error = new Error("Invalid email or password");
      error.statusCode = 401;
      throw error;
    }

    const token = signToken(user._id.toString());
    res.json({ token, user: serializeUser(user) });
  }),
);

router.get(
  "/me",
  requireAuth,
  asyncHandler(async (req, res) => {
    res.json({ user: serializeUser(req.user) });
  }),
);

export default router;
