import { Router } from "express";
import { asyncHandler } from "../utils/async-handler.js";
import { requireAuth } from "../middleware/auth.js";
import { Event } from "../models/Event.js";
import { EventRegistration } from "../models/EventRegistration.js";
import { serializeDoc } from "../utils/serializers.js";

const router = Router();

router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const events = await Event.find().sort({ event_date: 1 }).lean();
    res.json({ events: events.map((event) => serializeDoc(event)) });
  }),
);

router.post(
  "/",
  requireAuth,
  asyncHandler(async (req, res) => {
    const { title, description, event_date, location, category, capacity } = req.body;
    if (!title || !event_date) {
      const error = new Error("Event title and date are required");
      error.statusCode = 400;
      throw error;
    }
    const event = await Event.create({
      user_id: req.user._id,
      legacy_user_id: req.user.legacySupabaseId || null,
      title,
      description: description || null,
      event_date,
      location: location || null,
      category: category || null,
      capacity: capacity ?? null,
    });
    res.status(201).json({ event: serializeDoc(event) });
  }),
);

router.get(
  "/registrations/mine",
  requireAuth,
  asyncHandler(async (req, res) => {
    const registrations = await EventRegistration.find({ user_id: req.user._id }).lean();
    res.json({ registrations: registrations.map((registration) => serializeDoc(registration)) });
  }),
);

router.post(
  "/registrations",
  requireAuth,
  asyncHandler(async (req, res) => {
    const { event_id } = req.body;
    if (!event_id) {
      const error = new Error("Event is required");
      error.statusCode = 400;
      throw error;
    }
    const existing = await EventRegistration.findOne({ event_id, user_id: req.user._id });
    if (existing) {
      const error = new Error("You are already registered for this event");
      error.statusCode = 409;
      throw error;
    }
    const registration = await EventRegistration.create({ event_id, user_id: req.user._id });
    res.status(201).json({ registration: serializeDoc(registration) });
  }),
);

export default router;
