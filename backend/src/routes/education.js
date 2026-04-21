import { Router } from "express";
import { asyncHandler } from "../utils/async-handler.js";
import { requireAuth } from "../middleware/auth.js";
import { Scholarship } from "../models/Scholarship.js";
import { Mentor } from "../models/Mentor.js";
import { ScholarshipApplication } from "../models/ScholarshipApplication.js";
import { serializeDoc } from "../utils/serializers.js";

const router = Router();

const demoScholarships = [
  {
    id: "demo-scholarship-1",
    title: "Community Excellence Scholarship",
    description: "Merit support for undergraduate and postgraduate students with strong academic track records.",
    amount: "₹1,00,000",
    eligibility: "Students with 75%+ marks and active community participation.",
    deadline: "2026-06-15",
    is_demo: true,
  },
  {
    id: "demo-scholarship-2",
    title: "Girls in STEM Fund",
    description: "Financial support for women pursuing engineering, medicine or data science programs.",
    amount: "₹75,000",
    eligibility: "Women in STEM degree programs across India.",
    deadline: "2026-07-01",
    is_demo: true,
  },
  {
    id: "demo-scholarship-3",
    title: "Study Abroad Application Grant",
    description: "Helps cover application, exam and counselling expenses for overseas education.",
    amount: "₹50,000",
    eligibility: "Students applying to master's programs abroad.",
    deadline: "2026-08-10",
    is_demo: true,
  },
];

router.get(
  "/scholarships",
  asyncHandler(async (_req, res) => {
    const scholarships = await Scholarship.find().sort({ deadline: 1, created_at: -1 }).lean();
    if (scholarships.length === 0) {
      res.json({ scholarships: demoScholarships });
      return;
    }
    res.json({ scholarships: scholarships.map((scholarship) => serializeDoc(scholarship)) });
  }),
);

router.get(
  "/mentors",
  asyncHandler(async (_req, res) => {
    const mentors = await Mentor.find({ available: true }).sort({ created_at: -1 }).lean();
    res.json({ mentors: mentors.map((mentor) => serializeDoc(mentor)) });
  }),
);

router.get(
  "/scholarship-applications/mine",
  requireAuth,
  asyncHandler(async (req, res) => {
    const applications = await ScholarshipApplication.find({ applicant_id: req.user._id }).lean();
    res.json({ applications: applications.map((application) => serializeDoc(application)) });
  }),
);

router.post(
  "/scholarship-applications",
  requireAuth,
  asyncHandler(async (req, res) => {
    const { scholarship_id, details } = req.body;
    if (!scholarship_id || String(scholarship_id).startsWith("demo-")) {
      const error = new Error("Demo scholarships cannot accept applications until real data is imported");
      error.statusCode = 400;
      throw error;
    }
    const existing = await ScholarshipApplication.findOne({ scholarship_id, applicant_id: req.user._id });
    if (existing) {
      const error = new Error("You have already applied for this scholarship");
      error.statusCode = 409;
      throw error;
    }
    const application = await ScholarshipApplication.create({ scholarship_id, applicant_id: req.user._id, details: details || null });
    res.status(201).json({ application: serializeDoc(application) });
  }),
);

router.post(
  "/mentors",
  requireAuth,
  asyncHandler(async (req, res) => {
    const { expertise, bio, years_experience } = req.body;
    if (!expertise) {
      const error = new Error("Expertise is required");
      error.statusCode = 400;
      throw error;
    }
    const existing = await Mentor.findOne({ user_id: req.user._id });
    if (existing) {
      const error = new Error("You are already registered as a mentor");
      error.statusCode = 409;
      throw error;
    }
    const mentor = await Mentor.create({
      user_id: req.user._id,
      legacy_user_id: req.user.legacySupabaseId || null,
      expertise,
      bio: bio || null,
      years_experience: years_experience ?? null,
      available: true,
    });
    res.status(201).json({ mentor: serializeDoc(mentor) });
  }),
);

export default router;
