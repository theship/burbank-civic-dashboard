-- Burbank Civic Dashboard — research sessions & clippings
-- (design/research-sessions.md). Run once in the Supabase SQL editor.
--
-- Model: each user owns named research sessions; each clipping belongs to
-- one session. Row-level security means only the owner's sign-in is ever
-- served their rows — no other reader sees them. Clipped titles are
-- immutable by convention (the app never rewrites them); notes and order
-- are last-write-wins.
--
-- The caps and length checks below are cost controls: the invite gate
-- exists to curb hosting costs, so the database enforces the same bounds
-- the client does (200 clippings/session) plus bounds the client can't.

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
  client_id text not null check (char_length(client_id) between 1 and 2400),
  title text not null check (char_length(title) between 1 and 300),
  -- hrefs are same-site paths; sources are http(s) citations
  href text not null check (char_length(href) <= 2048 and href like '/%' and substr(href, 2, 1) not in ('/', E'\\')),
  source text check (source is null or (char_length(source) <= 2048 and source ~ '^https?://')),
  as_of text check (as_of is null or char_length(as_of) <= 60),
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

-- A clipping must belong to the writer AND to a session the writer owns —
-- without the exists() check, any signed-in user who learns another user's
-- session UUID could insert rows into it (the FK alone bypasses RLS).
create policy "own clippings" on public.clippings
  for all using (auth.uid() = user_id)
  with check (
    auth.uid() = user_id
    and exists (
      select 1 from public.research_sessions s
      where s.id = session_id and s.user_id = auth.uid()
    )
  );

-- Per-session cap: 200 clippings (mirrors the client cap).
-- security definer: the count must see every row in the session, not just
-- the inserter's. The parent-row lock serializes concurrent inserts into
-- one session so the cap can't be raced past.
create or replace function public.enforce_clipping_cap()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  perform 1 from public.research_sessions where id = new.session_id for update;
  -- An upsert (INSERT … ON CONFLICT DO UPDATE) fires this trigger even when
  -- the row already exists and only its note or order changes; that is not
  -- a new clipping, so it must not count against a full session.
  if exists (select 1 from public.clippings where session_id = new.session_id and client_id = new.client_id) then
    return new;
  end if;
  if (select count(*) from public.clippings where session_id = new.session_id) >= 200 then
    raise exception 'session is full (200 clippings) — export or delete first';
  end if;
  return new;
end $$;

revoke execute on function public.enforce_clipping_cap() from public, anon, authenticated;

drop trigger if exists clipping_cap on public.clippings;
create trigger clipping_cap before insert on public.clippings
  for each row execute function public.enforce_clipping_cap();

-- Per-user cap: 50 sessions, so the 200-per-session cap actually bounds
-- total storage per account. The advisory lock serializes concurrent
-- session creation per user.
create or replace function public.enforce_session_cap()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  perform pg_advisory_xact_lock(hashtext('session_cap:' || new.user_id::text));
  if (select count(*) from public.research_sessions where user_id = new.user_id) >= 50 then
    raise exception 'account limit reached (50 sessions) — delete an old session first';
  end if;
  return new;
end $$;

revoke execute on function public.enforce_session_cap() from public, anon, authenticated;

drop trigger if exists session_cap on public.research_sessions;
create trigger session_cap before insert on public.research_sessions
  for each row execute function public.enforce_session_cap();
