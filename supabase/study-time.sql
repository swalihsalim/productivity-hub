-- Student Productivity Hub: study time.
-- Run this once in the Supabase SQL Editor, after schema.sql.
-- It never deletes anything. If any part fails, none of it is applied.

begin;

create table public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  subject text not null default '' check (char_length(subject) <= 60),
  study_date date not null,
  minutes smallint not null check (minutes between 1 and 1440), -- 1440 minutes is 24 hours
  created_at timestamptz not null default now()
);

create index study_sessions_user_id_idx on public.study_sessions (user_id);

-- The same rules as the other tables: visitors get nothing,
-- and logged-in users can reach only their own rows.
revoke all on public.study_sessions from anon, authenticated;
grant select, insert, update, delete on public.study_sessions to authenticated;

alter table public.study_sessions enable row level security;

create policy "Users manage their own study sessions" on public.study_sessions
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

commit;
