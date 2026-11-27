-- ============================================================================
-- AI Investment Web — Supabase schema
-- Run this once in the Supabase SQL editor (Dashboard → SQL Editor) after
-- creating your project, then set NEXT_PUBLIC_SUPABASE_URL and
-- NEXT_PUBLIC_SUPABASE_ANON_KEY in your deployment's environment variables.
--
-- Tables:
--   profiles       — one row per user, holds the display username
--   user_companies — companies a user adds to their own web
--   user_notes     — a user's personal notes on any node (seed or their own)
-- All tables have Row Level Security enabled: users can only read and write
-- their own rows. Profiles usernames are publicly readable (they are display
-- names), but only writable by their owner.
-- ============================================================================

-- ------------------------------------------------------------- profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null unique check (char_length(username) between 2 and 30),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Profiles are publicly readable"
  on public.profiles for select
  using (true);

create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Create a profile automatically when a user confirms sign-up, using the
-- username stored in their auth metadata by the sign-up form.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, username)
  values (
    new.id,
    coalesce(
      nullif(new.raw_user_meta_data ->> 'username', ''),
      split_part(new.email, '@', 1)
    )
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ------------------------------------------------------------- user_companies
create table if not exists public.user_companies (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  ticker text not null default 'Private',
  category text not null,
  description text not null default '',
  role text not null default '',
  links text[] not null default '{}',
  created_at timestamptz not null default now()
);

create index if not exists user_companies_user_id_idx
  on public.user_companies (user_id);

alter table public.user_companies enable row level security;

create policy "Users can read their own companies"
  on public.user_companies for select
  using (auth.uid() = user_id);

create policy "Users can add their own companies"
  on public.user_companies for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own companies"
  on public.user_companies for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete their own companies"
  on public.user_companies for delete
  using (auth.uid() = user_id);

-- ------------------------------------------------------------- user_notes
create table if not exists public.user_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  -- Node ids: a seed company id (e.g. 'nvidia'), a category id prefixed
  -- 'cat:' is NOT used — categories are stored as 'category:<id>', and
  -- user companies by their uuid.
  node_id text not null,
  note text not null,
  updated_at timestamptz not null default now(),
  unique (user_id, node_id)
);

create index if not exists user_notes_user_id_idx
  on public.user_notes (user_id);

alter table public.user_notes enable row level security;

create policy "Users can read their own notes"
  on public.user_notes for select
  using (auth.uid() = user_id);

create policy "Users can add their own notes"
  on public.user_notes for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own notes"
  on public.user_notes for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete their own notes"
  on public.user_notes for delete
  using (auth.uid() = user_id);
