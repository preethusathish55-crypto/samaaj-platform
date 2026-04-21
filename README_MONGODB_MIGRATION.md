# Samaaj MongoDB migration notes

This project has been migrated from direct Supabase calls to a dedicated Express + MongoDB backend.

## What's migrated
- Authentication: email/password auth now runs through MongoDB (`backend/src/routes/auth.js`)
- Profile management: stored on the `User` collection
- Networking: `Business`, `BusinessRequirement`
- Jobs: `Job`, `JobApplication`
- Events: `Event`, `EventRegistration`
- Education: `Scholarship`, `ScholarshipApplication`, `Mentor`
- Matrimony: `MatrimonyProfile`, `MatrimonyInterest`

## Run locally
### Frontend
```bash
npm install
npm run dev
```

### Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

## Required backend env
```env
PORT=4000
MONGODB_URI=mongodb://127.0.0.1:27017/samaaj
JWT_SECRET=replace_with_a_long_random_secret
FRONTEND_ORIGIN=http://localhost:8082,http://localhost:5173,http://localhost:3000
```

## Importing Supabase data
The script currently expects JSON exports placed in `backend/supabase-export-json/`.

Supported file names:
- `auth_users.json`
- `profiles.json`
- `user_roles.json`
- `businesses.json`
- `business_requirements.json`
- `jobs.json`
- `job_applications.json`
- `events.json`
- `event_registrations.json`
- `scholarships.json`
- `scholarship_applications.json`
- `mentors.json`
- `matrimony_profiles.json`
- `matrimony_interests.json`

Then run:
```bash
cd backend
IMPORT_TEMP_PASSWORD=ChangeMe123! npm run migrate:supabase ./supabase-export-json
```

## Important auth note
Supabase password hashes are not migrated here. Imported users receive the temporary password from `IMPORT_TEMP_PASSWORD`. In a production migration, you would normally trigger a password reset flow after import.
