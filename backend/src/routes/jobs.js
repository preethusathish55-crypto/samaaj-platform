import { Router } from "express";
import { asyncHandler } from "../utils/async-handler.js";
import { requireAuth } from "../middleware/auth.js";
import { Job } from "../models/Job.js";
import { JobApplication } from "../models/JobApplication.js";
import { serializeDoc } from "../utils/serializers.js";

const router = Router();

router.get(
  "/",
  asyncHandler(async (_req, res) => {
    const jobs = await Job.find().sort({ created_at: -1 }).lean();
    res.json({ jobs: jobs.map((job) => serializeDoc(job)) });
  }),
);

router.post(
  "/",
  requireAuth,
  asyncHandler(async (req, res) => {
    const { title, company, description, location, job_type, salary_range, contact_email } = req.body;
    if (!title || !company) {
      const error = new Error("Job title and company are required");
      error.statusCode = 400;
      throw error;
    }
    const job = await Job.create({
      user_id: req.user._id,
      legacy_user_id: req.user.legacySupabaseId || null,
      title,
      company,
      description: description || null,
      location: location || null,
      job_type: job_type || null,
      salary_range: salary_range || null,
      contact_email: contact_email || null,
    });
    res.status(201).json({ job: serializeDoc(job) });
  }),
);

router.get(
  "/applications/mine",
  requireAuth,
  asyncHandler(async (req, res) => {
    const applications = await JobApplication.find({ applicant_id: req.user._id }).lean();
    res.json({ applications: applications.map((app) => serializeDoc(app)) });
  }),
);

router.post(
  "/applications",
  requireAuth,
  asyncHandler(async (req, res) => {
    const { job_id, cover_note } = req.body;
    if (!job_id) {
      const error = new Error("Job is required");
      error.statusCode = 400;
      throw error;
    }

    const existing = await JobApplication.findOne({ job_id, applicant_id: req.user._id });
    if (existing) {
      const error = new Error("You have already applied for this job");
      error.statusCode = 409;
      throw error;
    }

    const application = await JobApplication.create({ job_id, applicant_id: req.user._id, cover_note: cover_note || null });
    res.status(201).json({ application: serializeDoc(application) });
  }),
);

export default router;
