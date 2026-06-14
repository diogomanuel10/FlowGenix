-- FlowGenix waitlist table.
-- Run this in the Supabase SQL editor (Dashboard -> SQL Editor -> New query).

create table if not exists public.waitlist (
  id          uuid primary key default gen_random_uuid(),
  email       text not null unique,
  name        text,
  company     text,
  locale      text default 'pt',
  created_at  timestamptz not null default now()
);

-- Row Level Security: we only write through the server-side API route using
-- the service_role key (which bypasses RLS), so keep RLS on and grant nothing
-- to anon/public. This prevents anyone from reading the list with the anon key.
alter table public.waitlist enable row level security;

-- Helpful index for sorting signups by date.
create index if not exists waitlist_created_at_idx
  on public.waitlist (created_at desc);
