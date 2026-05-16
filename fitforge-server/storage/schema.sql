-- =============================================================================
-- FitForge — Supabase PostgreSQL Schema
-- Run this in: Supabase Dashboard → SQL Editor, or `psql`
-- All tables live in the public schema and reference auth.users.
-- =============================================================================

-- ---------------------------------------------------------------------------
-- 0. Extensions
-- ---------------------------------------------------------------------------
create extension if not exists "pgcrypto";   -- gen_random_uuid()
create extension if not exists "uuid-ossp";  -- uuid_generate_v4() fallback


-- ---------------------------------------------------------------------------
-- 1. profiles
--    One row per registered user. id mirrors auth.users.id.
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id          uuid        primary key references auth.users (id) on delete cascade,
  name        text        not null,
  email       text        not null,
  goal        text        not null,
  plan        text        not null default 'free',   -- 'free' | 'pro' | 'elite'
  join_date   timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Users can only see / edit their own profile
create policy "profiles: select own"
  on public.profiles for select
  using (auth.uid() = id);

create policy "profiles: insert own"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "profiles: update own"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);


-- ---------------------------------------------------------------------------
-- 2. workout_logs
--    Each row is one completed workout session.
-- ---------------------------------------------------------------------------
create table if not exists public.workout_logs (
  id          uuid        primary key default gen_random_uuid(),
  user_id     uuid        not null references auth.users (id) on delete cascade,
  workout_id  int         not null,
  duration    int         not null,               -- seconds
  kcal        int         not null default 0,
  status      text        not null default 'completed', -- 'completed' | 'skipped' | 'partial'
  logged_at   date        not null default current_date
);

create index if not exists workout_logs_user_date
  on public.workout_logs (user_id, logged_at desc);

alter table public.workout_logs enable row level security;

create policy "workout_logs: select own"
  on public.workout_logs for select
  using (auth.uid() = user_id);

create policy "workout_logs: insert own"
  on public.workout_logs for insert
  with check (auth.uid() = user_id);

create policy "workout_logs: update own"
  on public.workout_logs for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);


-- ---------------------------------------------------------------------------
-- 3. nutrition_logs
--    Each row is one food item consumed by the user on a given day.
-- ---------------------------------------------------------------------------
create table if not exists public.nutrition_logs (
  id          uuid        primary key default gen_random_uuid(),
  user_id     uuid        not null references auth.users (id) on delete cascade,
  food_id     int         not null,
  food_name   text        not null,
  grams       int         not null,
  kcal        int         not null default 0,
  protein     numeric(7,2) not null default 0,
  carbs       numeric(7,2) not null default 0,
  fats        numeric(7,2) not null default 0,
  logged_at   date        not null default current_date
);

create index if not exists nutrition_logs_user_date
  on public.nutrition_logs (user_id, logged_at desc);

alter table public.nutrition_logs enable row level security;

create policy "nutrition_logs: select own"
  on public.nutrition_logs for select
  using (auth.uid() = user_id);

create policy "nutrition_logs: insert own"
  on public.nutrition_logs for insert
  with check (auth.uid() = user_id);

create policy "nutrition_logs: update own"
  on public.nutrition_logs for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);


-- ---------------------------------------------------------------------------
-- 4. hydration_logs
--    One row per user per calendar day (enforced by UNIQUE constraint).
-- ---------------------------------------------------------------------------
create table if not exists public.hydration_logs (
  id          uuid        primary key default gen_random_uuid(),
  user_id     uuid        not null references auth.users (id) on delete cascade,
  glasses     int         not null default 0,
  goal        int         not null default 8,
  logged_at   date        not null default current_date,

  constraint hydration_logs_user_date_unique unique (user_id, logged_at)
);

create index if not exists hydration_logs_user_date
  on public.hydration_logs (user_id, logged_at desc);

alter table public.hydration_logs enable row level security;

create policy "hydration_logs: select own"
  on public.hydration_logs for select
  using (auth.uid() = user_id);

create policy "hydration_logs: insert own"
  on public.hydration_logs for insert
  with check (auth.uid() = user_id);

create policy "hydration_logs: update own"
  on public.hydration_logs for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);


-- ---------------------------------------------------------------------------
-- 5. transactions
--    Stores payment / subscription records from Stripe / Razorpay.
-- ---------------------------------------------------------------------------
create table if not exists public.transactions (
  id          uuid        primary key default gen_random_uuid(),
  user_id     uuid        not null references auth.users (id) on delete cascade,
  txn_id      text        not null unique,          -- Stripe/Razorpay payment id
  plan        text        not null,                 -- 'pro' | 'elite'
  billing     text        not null,                 -- 'monthly' | 'yearly'
  amount      numeric(10,2) not null,               -- pre-tax amount (INR)
  gst         numeric(10,2) not null default 0,     -- GST @ 18 %
  total       numeric(10,2) not null,               -- amount + gst
  method      text        not null,                 -- 'card' | 'upi' | 'netbanking'
  status      text        not null default 'pending', -- 'pending' | 'paid' | 'failed' | 'refunded'
  created_at  timestamptz not null default now()
);

create index if not exists transactions_user_created
  on public.transactions (user_id, created_at desc);

alter table public.transactions enable row level security;

create policy "transactions: select own"
  on public.transactions for select
  using (auth.uid() = user_id);

create policy "transactions: insert own"
  on public.transactions for insert
  with check (auth.uid() = user_id);

create policy "transactions: update own"
  on public.transactions for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);


-- ---------------------------------------------------------------------------
-- 6. support_tickets
--    Contact-form submissions. No user_id FK — guests can submit tickets.
--    Auth check applied at API layer; no RLS user_id restriction here.
-- ---------------------------------------------------------------------------
create table if not exists public.support_tickets (
  id          uuid        primary key default gen_random_uuid(),
  ticket_id   text        not null unique,    -- human-readable ref e.g. TKT-20240101-XXXX
  name        text        not null,
  email       text        not null,
  subject     text        not null,
  message     text        not null,
  created_at  timestamptz not null default now()
);

alter table public.support_tickets enable row level security;

-- Only authenticated users may insert; no read/update via RLS
-- (admin access happens via service-role key, bypassing RLS)
create policy "support_tickets: insert authenticated"
  on public.support_tickets for insert
  with check (auth.role() = 'authenticated');


-- ---------------------------------------------------------------------------
-- Done.
-- ---------------------------------------------------------------------------
