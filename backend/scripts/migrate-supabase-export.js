import fs from "fs/promises";
import path from "path";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDatabase } from "../src/config/db.js";
import { User } from "../src/models/User.js";
import { Business } from "../src/models/Business.js";
import { BusinessRequirement } from "../src/models/BusinessRequirement.js";
import { Job } from "../src/models/Job.js";
import { JobApplication } from "../src/models/JobApplication.js";
import { Event } from "../src/models/Event.js";
import { EventRegistration } from "../src/models/EventRegistration.js";
import { Scholarship } from "../src/models/Scholarship.js";
import { ScholarshipApplication } from "../src/models/ScholarshipApplication.js";
import { Mentor } from "../src/models/Mentor.js";
import { MatrimonyProfile } from "../src/models/MatrimonyProfile.js";
import { MatrimonyInterest } from "../src/models/MatrimonyInterest.js";

const inputDir = process.argv[2] || "./supabase-export-json";
const tempPassword = process.env.IMPORT_TEMP_PASSWORD || "ChangeMe123!";

async function readJson(filename) {
  try {
    const fullPath = path.join(process.cwd(), inputDir, filename);
    const raw = await fs.readFile(fullPath, "utf8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function upsertUsers() {
  const authUsers = await readJson("auth_users.json");
  const profiles = await readJson("profiles.json");
  const userRoles = await readJson("user_roles.json");
  const roleMap = new Map();
  for (const role of userRoles) {
    const roles = roleMap.get(role.user_id) || [];
    roles.push(role.role);
    roleMap.set(role.user_id, Array.from(new Set(roles)));
  }
  const profileMap = new Map(profiles.map((profile) => [profile.id, profile]));
  const passwordHash = await bcrypt.hash(tempPassword, 10);
  const userIdMap = new Map();

  for (const authUser of authUsers) {
    const profile = profileMap.get(authUser.id) || {};
    const user = await User.findOneAndUpdate(
      { legacySupabaseId: authUser.id },
      {
        email: String(authUser.email || "").toLowerCase(),
        passwordHash,
        fullName: profile.full_name || authUser.email || "Imported User",
        community: profile.community || null,
        city: profile.city || null,
        phone: profile.phone || null,
        bio: profile.bio || null,
        roles: roleMap.get(authUser.id) || ["member"],
        legacySupabaseId: authUser.id,
      },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
    userIdMap.set(authUser.id, user._id);
  }

  return userIdMap;
}

async function importCollection(filename, Model, transform) {
  const rows = await readJson(filename);
  for (const row of rows) {
    const payload = await transform(row);
    if (!payload) continue;
    await Model.findOneAndUpdate(
      { legacy_supabase_id: row.id },
      { ...payload, legacy_supabase_id: row.id },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );
  }
}

async function main() {
  await connectDatabase();
  const userIdMap = await upsertUsers();

  const mapUser = (legacyId) => userIdMap.get(legacyId) || null;
  const mapByLegacy = async (Model, legacyId) => {
    if (!legacyId) return null;
    const doc = await Model.findOne({ legacy_supabase_id: legacyId }).select("_id").lean();
    return doc?._id || null;
  };

  await importCollection("businesses.json", Business, async (row) => ({ ...row, user_id: mapUser(row.user_id), legacy_user_id: row.user_id }));
  await importCollection("business_requirements.json", BusinessRequirement, async (row) => ({ ...row, user_id: mapUser(row.user_id), legacy_user_id: row.user_id }));
  await importCollection("jobs.json", Job, async (row) => ({ ...row, user_id: mapUser(row.user_id), legacy_user_id: row.user_id }));
  await importCollection("events.json", Event, async (row) => ({ ...row, user_id: mapUser(row.user_id), legacy_user_id: row.user_id }));
  await importCollection("scholarships.json", Scholarship, async (row) => ({ ...row, user_id: mapUser(row.user_id), legacy_user_id: row.user_id }));
  await importCollection("mentors.json", Mentor, async (row) => ({ ...row, user_id: mapUser(row.user_id), legacy_user_id: row.user_id }));
  await importCollection("matrimony_profiles.json", MatrimonyProfile, async (row) => ({ ...row, user_id: mapUser(row.user_id), legacy_user_id: row.user_id }));

  const jobIdMap = new Map((await Job.find().select("_id legacy_supabase_id").lean()).map((job) => [job.legacy_supabase_id, job._id]));
  const eventIdMap = new Map((await Event.find().select("_id legacy_supabase_id").lean()).map((event) => [event.legacy_supabase_id, event._id]));
  const scholarshipIdMap = new Map((await Scholarship.find().select("_id legacy_supabase_id").lean()).map((sch) => [sch.legacy_supabase_id, sch._id]));
  const profileIdMap = new Map((await MatrimonyProfile.find().select("_id legacy_supabase_id").lean()).map((profile) => [profile.legacy_supabase_id, profile._id]));

  await importCollection("job_applications.json", JobApplication, async (row) => ({
    job_id: jobIdMap.get(row.job_id),
    applicant_id: mapUser(row.applicant_id),
    legacy_job_id: row.job_id,
    legacy_applicant_id: row.applicant_id,
    cover_note: row.cover_note || null,
    created_at: row.created_at,
  }));

  await importCollection("event_registrations.json", EventRegistration, async (row) => ({
    event_id: eventIdMap.get(row.event_id),
    user_id: mapUser(row.user_id),
    legacy_event_id: row.event_id,
    legacy_user_id: row.user_id,
    created_at: row.created_at,
  }));

  await importCollection("scholarship_applications.json", ScholarshipApplication, async (row) => ({
    scholarship_id: scholarshipIdMap.get(row.scholarship_id),
    applicant_id: mapUser(row.applicant_id),
    legacy_scholarship_id: row.scholarship_id,
    legacy_applicant_id: row.applicant_id,
    details: row.details || null,
    created_at: row.created_at,
  }));

  await importCollection("matrimony_interests.json", MatrimonyInterest, async (row) => ({
    from_user_id: mapUser(row.from_user_id),
    to_profile_id: profileIdMap.get(row.to_profile_id),
    legacy_from_user_id: row.from_user_id,
    legacy_to_profile_id: row.to_profile_id,
    message: row.message || null,
    created_at: row.created_at,
  }));

  console.log(`Import complete from ${inputDir}`);
  console.log(`Imported users can sign in with temporary password: ${tempPassword}`);
  await mongoose.disconnect();
}

main().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
