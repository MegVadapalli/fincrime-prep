-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- ─────────────────────────────────────────
-- PROFILES
-- Extends Supabase auth.users 1:1
-- ─────────────────────────────────────────
create table public.profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  email        text not null,
  full_name    text,
  avatar_url   text,
  created_at   timestamptz default now(),
  updated_at   timestamptz default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


-- ─────────────────────────────────────────
-- RESOURCE PROGRESS
-- One row per user per resource
-- resource_id matches IDs in lesson-data.ts
-- ─────────────────────────────────────────
create table public.resource_progress (
  id            uuid default uuid_generate_v4() primary key,
  user_id       uuid not null references auth.users(id) on delete cascade,
  topic_id      text not null,
  resource_id   text not null,
  completed     boolean default false,
  completed_at  timestamptz,
  notes         text,
  created_at    timestamptz default now(),
  updated_at    timestamptz default now(),

  unique(user_id, resource_id)
);

alter table public.resource_progress enable row level security;

create policy "Users can manage own resource progress"
  on public.resource_progress for all
  using (auth.uid() = user_id);

create index idx_resource_progress_user_topic
  on public.resource_progress(user_id, topic_id);


-- ─────────────────────────────────────────
-- CHAT SESSIONS
-- ─────────────────────────────────────────
create table public.chat_sessions (
  id          uuid default uuid_generate_v4() primary key,
  user_id     uuid not null references auth.users(id) on delete cascade,
  title       text not null default 'New Session',
  scenario    text,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

alter table public.chat_sessions enable row level security;

create policy "Users can manage own chat sessions"
  on public.chat_sessions for all
  using (auth.uid() = user_id);


-- ─────────────────────────────────────────
-- CHAT MESSAGES
-- ─────────────────────────────────────────
create table public.chat_messages (
  id          uuid default uuid_generate_v4() primary key,
  session_id  uuid not null references public.chat_sessions(id) on delete cascade,
  user_id     uuid not null references auth.users(id) on delete cascade,
  role        text not null check (role in ('user', 'assistant')),
  content     text not null,
  created_at  timestamptz default now()
);

alter table public.chat_messages enable row level security;

create policy "Users can manage own chat messages"
  on public.chat_messages for all
  using (auth.uid() = user_id);

create index idx_chat_messages_session
  on public.chat_messages(session_id, created_at);


-- ─────────────────────────────────────────
-- STUDY STREAKS
-- ─────────────────────────────────────────
create table public.study_streaks (
  user_id         uuid primary key references auth.users(id) on delete cascade,
  current_streak  int default 0,
  longest_streak  int default 0,
  last_studied_at date,
  updated_at      timestamptz default now()
);

alter table public.study_streaks enable row level security;

create policy "Users can manage own streak"
  on public.study_streaks for all
  using (auth.uid() = user_id);
