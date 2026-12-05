-- Burbank Civic Dashboard — research sessions & clippings
-- (design/research-sessions.md). Run once in the Supabase SQL editor.
--
-- Model: each user owns named research sessions; each clipping belongs to
-- one session. Row-level security means only the owner's sign-in is ever
-- served their rows — no other reader sees them. Clipped titles are
-- immutable by convention (the app never rewrites them); notes and order
-- are last-write-wins.

create table if not exists public.research_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, name)
);

create table if not exists public.clippings (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.research_sessions (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  -- the clip's stable client id (href|title), used for sync upserts
  client_id text not null,
  title text not null check (char_length(title) between 1 and 300),
  href text not null,
  source text,
  as_of text,
  note text check (note is null or char_length(note) <= 1000),
  position integer not null default 0,
  clipped_at timestamptz not null,
  unique (session_id, client_id)
);

alter table public.research_sessions enable row level security;
alter table public.clippings enable row level security;

-- Owner-only access, all four verbs.
create policy "own sessions" on public.research_sessions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "own clippings" on public.clippings
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Per-session cap: 200 clippings (mirrors the client cap).
create or replace function public.enforce_clipping_cap()
returns trigger language plpgsql as $$
begin
  if (select count(*) from public.clippings where session_id = new.session_id) >= 200 then
    raise exception 'session is full (200 clippings) — export or delete first';
  end if;
  return new;
end $$;

drop trigger if exists clipping_cap on public.clippings;
create trigger clipping_cap before insert on public.clippings
  for each row execute function public.enforce_clipping_cap();
