-- Student Productivity Hub: tables and security rules.
-- Run this once in the Supabase SQL Editor on a new project.
-- It never deletes anything. If any part fails, none of it is applied.

begin;

-- Tables ---------------------------------------------------------------
-- user_id fills itself in with the logged-in user.
-- Deleting an account also deletes that user's rows.

create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null check (btrim(title) <> '' and char_length(title) <= 120),
  subject text not null default '' check (char_length(subject) <= 60),
  priority text not null default 'Medium' check (priority in ('High', 'Medium', 'Low')),
  due_date date, -- empty when the task has no due date
  completed_at timestamptz, -- empty until the task is done
  created_at timestamptz not null default now()
);

create table public.classes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  subject text not null check (btrim(subject) <> '' and char_length(subject) <= 60),
  day smallint not null check (day between 1 and 7), -- 1 is Monday, 7 is Sunday
  start_time time not null,
  end_time time not null,
  room text not null default '' check (char_length(room) <= 40),
  created_at timestamptz not null default now(),
  check (end_time > start_time)
);

create table public.deadlines (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null check (btrim(title) <> '' and char_length(title) <= 120),
  subject text not null default '' check (char_length(subject) <= 60),
  type text not null default 'Assignment' check (type in ('Assignment', 'Exam', 'Project', 'Other')),
  due_date date not null,
  created_at timestamptz not null default now()
);

-- Every query looks up rows by user, so an index keeps that fast.
create index tasks_user_id_idx on public.tasks (user_id);
create index classes_user_id_idx on public.classes (user_id);
create index deadlines_user_id_idx on public.deadlines (user_id);

-- Permissions ----------------------------------------------------------
-- anon is a visitor who is not logged in: no access at all.
-- authenticated is a logged-in user: only the four actions the app needs.

revoke all on public.tasks, public.classes, public.deadlines from anon, authenticated;
grant select, insert, update, delete on public.tasks, public.classes, public.deadlines to authenticated;

-- Row Level Security ---------------------------------------------------
-- using: which existing rows a user can see, change or delete.
-- with check: what a row must look like after it is added or changed.

alter table public.tasks enable row level security;
alter table public.classes enable row level security;
alter table public.deadlines enable row level security;

create policy "Users manage their own tasks" on public.tasks
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users manage their own classes" on public.classes
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users manage their own deadlines" on public.deadlines
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

commit;
