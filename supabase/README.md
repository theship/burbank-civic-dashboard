# Supabase setup (optional — the site runs open without it)

Accounts exist for two reasons: an invite-only gate to curb hosting costs,
and carrying a reader's research (named clipping sessions) across devices.
With no keys configured, everything below is simply off: the site is open
and clippings stay in the browser.

## One-time checklist (~10 minutes)

1. **Create the project** at [supabase.com](https://supabase.com) → New project
   (free tier is fine; pick a region near LA, e.g. `us-west-1`).
2. **Copy the two keys** from Project Settings → API:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` / `public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

   Put them in `.env.local` (see `.env.example`; never commit `.env.local`).
3. **Disable public signup**: Authentication → Sign In / Up →
   turn **off** "Allow new users to sign up". (The login page has no signup
   form, but this closes the API path too — invite-only means invite-only.)
   While you're there, Authentication → Rate Limits shows the built-in
   sign-in/token throttles; the defaults are fine to start. Storage is
   bounded separately by the schema's caps (200 clippings per session,
   50 sessions per user).
4. **Run the schema**: SQL Editor → paste all of `supabase/schema.sql` → Run.
   (If you ran an earlier copy before Dec 18, 2026, re-run just the
   `enforce_clipping_cap` function from it: the fixed version no longer
   counts edits to an existing clipping against a full session.)
   It creates `research_sessions` + `clippings` with row-level security
   (only a user's own sign-in is ever served their rows) and the 200-per-
   session cap.
5. **Invite users**: Authentication → Users → "Add user" → "Create new user",
   with email + a password you hand them (or "Send invitation" to let them
   set their own).
6. **Optional — Slack alerts on signups and sign-ins** (review legitimacy
   without adding friction for users):
   - In your Slack workspace: [api.slack.com/apps](https://api.slack.com/apps)
     → Create New App → From scratch → enable **Incoming Webhooks** → Add
     New Webhook, pick the channel → copy the `https://hooks.slack.com/…` URL.
   - In the SQL editor, store it as a Vault secret (the URL is a secret —
     anyone holding it can post to your channel; it never goes in this repo):

     ```sql
     select vault.create_secret('https://hooks.slack.com/services/…', 'slack_webhook');
     ```

   - Then paste all of `supabase/notifications.sql` → Run. You'll get one
     message per new account (a tripwire in case public signup is ever
     re-enabled) and one per real sign-in (token refreshes don't ping).
   - To pause alerts later: delete the `slack_webhook` secret under
     Project Settings → Vault; the triggers then do nothing.
7. **Optional — gate the whole site**: add `NEXT_PUBLIC_SITE_GATE=invite`
   to the env. Signed-out visitors are redirected to `/login` by
   `src/proxy.ts`. Leave it unset to keep the site public while accounts
   only power clipping sync.
8. Restart `next dev` (env changes need it). On Vercel later: add the same
   three env vars in the project settings.

## What the app does with it

- `/login` — email + password only, no signup, no password reset UI
  (reset by re-inviting from the dashboard).
- `/clippings` — stays local-first: every clip lands in the current
  research session on the device instantly. Signed in, sessions sync in
  the background (`src/components/session-sync-agent.tsx`), the switcher
  lists every session in the account, and a fresh device resumes the
  last-active one. Clips made while signed out are offered to the account
  once, never merged silently. Sync failure never touches local data.
- `/clippings/[id]` and `/clippings/[id]/brief` — one session, server-
  rendered from the reader's own rows (works with JavaScript off); the
  brief prints to PDF through the browser.
- `src/proxy.ts` — refreshes the auth cookie on each request; enforces the
  gate only when `NEXT_PUBLIC_SITE_GATE=invite`.

## Honest privacy note (mirrored in the site's glossary)

RLS means no other reader can ever be served someone's rows — but like any
hosted service, the database operator (the maintainer) could technically
access stored rows. Deleting a session deletes its rows; export-then-delete
is the escape hatch.
