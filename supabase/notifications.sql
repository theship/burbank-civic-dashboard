-- Slack alerts for auth activity (optional — run after schema.sql).
--
-- Posts to a Slack incoming webhook on every new account and every real
-- sign-in (a new auth.sessions row; token refreshes don't create sessions,
-- so you are not pinged hourly). The maintainer reviews legitimacy after
-- the fact — no friction is added to the user's sign-in.
--
-- The webhook URL is a secret: it lives in Supabase Vault, never in this
-- repo. Before running this file, store it once in the SQL editor:
--
--   select vault.create_secret('https://hooks.slack.com/services/…', 'slack_webhook');
--
-- Every function here swallows its own errors: a notification must never
-- be able to break account creation or sign-in. pg_net posts asynchronously,
-- so auth never waits on Slack either.

create extension if not exists pg_net with schema extensions;

create or replace function public.notify_slack(message text)
returns void language plpgsql security definer set search_path = '' as $$
declare
  webhook text;
begin
  select decrypted_secret into webhook
    from vault.decrypted_secrets
    where name = 'slack_webhook'
    limit 1;
  if webhook is null then
    return; -- no secret stored: alerts are simply off
  end if;
  perform net.http_post(
    url := webhook,
    body := jsonb_build_object('text', message),
    headers := '{"Content-Type": "application/json"}'::jsonb
  );
exception when others then
  null; -- never let a failed alert surface into an auth transaction
end $$;

-- Only triggers may call this (it reads the Vault secret's existence).
revoke execute on function public.notify_slack(text) from public, anon, authenticated;

create or replace function public.notify_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  perform public.notify_slack(
    ':new: New account: ' || coalesce(new.email, new.id::text)
    || ' — ' || to_char(now() at time zone 'America/Los_Angeles', 'Mon FMDD, HH24:MI') || ' PT.'
    || ' Signup is invite-only; if you did not invite this person, public signup may have been re-enabled.'
  );
  return new;
exception when others then
  return new;
end $$;

revoke execute on function public.notify_new_user() from public, anon, authenticated;

drop trigger if exists notify_on_user_created on auth.users;
create trigger notify_on_user_created
  after insert on auth.users
  for each row execute function public.notify_new_user();

create or replace function public.notify_sign_in()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  u_email text;
begin
  select email into u_email from auth.users where id = new.user_id;
  perform public.notify_slack(
    ':key: Sign-in: ' || coalesce(u_email, new.user_id::text)
    || ' — ' || to_char(now() at time zone 'America/Los_Angeles', 'Mon FMDD, HH24:MI') || ' PT'
  );
  return new;
exception when others then
  return new;
end $$;

revoke execute on function public.notify_sign_in() from public, anon, authenticated;

drop trigger if exists notify_on_session_created on auth.sessions;
create trigger notify_on_session_created
  after insert on auth.sessions
  for each row execute function public.notify_sign_in();
