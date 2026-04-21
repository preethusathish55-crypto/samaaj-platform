-- BUSINESSES
create table public.businesses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  category text,
  description text,
  city text,
  community text,
  contact_email text,
  contact_phone text,
  website text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.businesses enable row level security;
create policy "Businesses viewable by authenticated" on public.businesses for select to authenticated using (true);
create policy "Users insert own business" on public.businesses for insert to authenticated with check (auth.uid() = user_id);
create policy "Users update own business" on public.businesses for update to authenticated using (auth.uid() = user_id);
create policy "Users delete own business" on public.businesses for delete to authenticated using (auth.uid() = user_id);
create policy "Admins manage businesses" on public.businesses for all to authenticated using (has_role(auth.uid(), 'admin')) with check (has_role(auth.uid(), 'admin'));
create trigger trg_businesses_updated before update on public.businesses for each row execute function public.set_updated_at();

-- BUSINESS REQUIREMENTS
create table public.business_requirements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text,
  category text,
  city text,
  community text,
  created_at timestamptz not null default now()
);
alter table public.business_requirements enable row level security;
create policy "Requirements viewable by authenticated" on public.business_requirements for select to authenticated using (true);
create policy "Users insert own requirement" on public.business_requirements for insert to authenticated with check (auth.uid() = user_id);
create policy "Users update own requirement" on public.business_requirements for update to authenticated using (auth.uid() = user_id);
create policy "Users delete own requirement" on public.business_requirements for delete to authenticated using (auth.uid() = user_id);

-- JOBS
create table public.jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  company text not null,
  description text,
  location text,
  job_type text,
  salary_range text,
  contact_email text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.jobs enable row level security;
create policy "Jobs viewable by authenticated" on public.jobs for select to authenticated using (true);
create policy "Users insert own job" on public.jobs for insert to authenticated with check (auth.uid() = user_id);
create policy "Users update own job" on public.jobs for update to authenticated using (auth.uid() = user_id);
create policy "Users delete own job" on public.jobs for delete to authenticated using (auth.uid() = user_id);
create trigger trg_jobs_updated before update on public.jobs for each row execute function public.set_updated_at();

create table public.job_applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs(id) on delete cascade,
  applicant_id uuid not null references auth.users(id) on delete cascade,
  cover_note text,
  created_at timestamptz not null default now(),
  unique (job_id, applicant_id)
);
alter table public.job_applications enable row level security;
create policy "Applicants view own applications" on public.job_applications for select to authenticated using (auth.uid() = applicant_id);
create policy "Job owners view applications" on public.job_applications for select to authenticated using (exists (select 1 from public.jobs j where j.id = job_id and j.user_id = auth.uid()));
create policy "Users apply" on public.job_applications for insert to authenticated with check (auth.uid() = applicant_id);
create policy "Users withdraw own application" on public.job_applications for delete to authenticated using (auth.uid() = applicant_id);

-- EVENTS
create table public.events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text,
  event_date timestamptz not null,
  location text,
  category text,
  capacity integer,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.events enable row level security;
create policy "Events viewable by authenticated" on public.events for select to authenticated using (true);
create policy "Users insert own event" on public.events for insert to authenticated with check (auth.uid() = user_id);
create policy "Users update own event" on public.events for update to authenticated using (auth.uid() = user_id);
create policy "Users delete own event" on public.events for delete to authenticated using (auth.uid() = user_id);
create trigger trg_events_updated before update on public.events for each row execute function public.set_updated_at();

create table public.event_registrations (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (event_id, user_id)
);
alter table public.event_registrations enable row level security;
create policy "Users view own registrations" on public.event_registrations for select to authenticated using (auth.uid() = user_id);
create policy "Event owners view registrations" on public.event_registrations for select to authenticated using (exists (select 1 from public.events e where e.id = event_id and e.user_id = auth.uid()));
create policy "Users register" on public.event_registrations for insert to authenticated with check (auth.uid() = user_id);
create policy "Users unregister" on public.event_registrations for delete to authenticated using (auth.uid() = user_id);

-- SCHOLARSHIPS
create table public.scholarships (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text,
  amount text,
  eligibility text,
  deadline date,
  created_at timestamptz not null default now()
);
alter table public.scholarships enable row level security;
create policy "Scholarships viewable by authenticated" on public.scholarships for select to authenticated using (true);
create policy "Admins manage scholarships" on public.scholarships for all to authenticated using (has_role(auth.uid(), 'admin')) with check (has_role(auth.uid(), 'admin'));
create policy "Creator updates own scholarship" on public.scholarships for update to authenticated using (auth.uid() = user_id);

create table public.scholarship_applications (
  id uuid primary key default gen_random_uuid(),
  scholarship_id uuid not null references public.scholarships(id) on delete cascade,
  applicant_id uuid not null references auth.users(id) on delete cascade,
  details text,
  created_at timestamptz not null default now(),
  unique (scholarship_id, applicant_id)
);
alter table public.scholarship_applications enable row level security;
create policy "Applicants view own scholarship apps" on public.scholarship_applications for select to authenticated using (auth.uid() = applicant_id);
create policy "Users apply scholarship" on public.scholarship_applications for insert to authenticated with check (auth.uid() = applicant_id);
create policy "Users withdraw scholarship app" on public.scholarship_applications for delete to authenticated using (auth.uid() = applicant_id);

-- MENTORS
create table public.mentors (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  expertise text not null,
  bio text,
  years_experience integer,
  available boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.mentors enable row level security;
create policy "Mentors viewable by authenticated" on public.mentors for select to authenticated using (true);
create policy "Users become mentor" on public.mentors for insert to authenticated with check (auth.uid() = user_id);
create policy "Users update own mentor profile" on public.mentors for update to authenticated using (auth.uid() = user_id);
create policy "Users remove own mentor profile" on public.mentors for delete to authenticated using (auth.uid() = user_id);

-- MATRIMONY
create table public.matrimony_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  full_name text not null,
  gender text not null,
  date_of_birth date,
  community text,
  city text,
  education text,
  occupation text,
  family_details text,
  about text,
  horoscope text,
  contact_visible boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.matrimony_profiles enable row level security;
create policy "Matrimony viewable by authenticated" on public.matrimony_profiles for select to authenticated using (true);
create policy "Users insert own matrimony" on public.matrimony_profiles for insert to authenticated with check (auth.uid() = user_id);
create policy "Users update own matrimony" on public.matrimony_profiles for update to authenticated using (auth.uid() = user_id);
create policy "Users delete own matrimony" on public.matrimony_profiles for delete to authenticated using (auth.uid() = user_id);
create trigger trg_matrimony_updated before update on public.matrimony_profiles for each row execute function public.set_updated_at();

create table public.matrimony_interests (
  id uuid primary key default gen_random_uuid(),
  from_user_id uuid not null references auth.users(id) on delete cascade,
  to_profile_id uuid not null references public.matrimony_profiles(id) on delete cascade,
  message text,
  created_at timestamptz not null default now(),
  unique (from_user_id, to_profile_id)
);
alter table public.matrimony_interests enable row level security;
create policy "Sender views own interests" on public.matrimony_interests for select to authenticated using (auth.uid() = from_user_id);
create policy "Recipient views interests" on public.matrimony_interests for select to authenticated using (exists (select 1 from public.matrimony_profiles p where p.id = to_profile_id and p.user_id = auth.uid()));
create policy "Users send interest" on public.matrimony_interests for insert to authenticated with check (auth.uid() = from_user_id);
create policy "Users withdraw interest" on public.matrimony_interests for delete to authenticated using (auth.uid() = from_user_id);