/**
 * Supabase wiring is entirely optional (design/research-sessions.md):
 * with no env keys the site runs open and clippings stay local-only.
 * Set in .env.local (never committed):
 *   NEXT_PUBLIC_SUPABASE_URL=...        — the project's URL
 *   NEXT_PUBLIC_SUPABASE_ANON_KEY=...   — the anon/public key (RLS enforces privacy)
 *   NEXT_PUBLIC_SITE_GATE=invite        — optional: require sign-in for the whole site
 */

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const supabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

/** "invite" → proxy redirects signed-out visitors to /login. */
export const siteGated =
  supabaseConfigured && process.env.NEXT_PUBLIC_SITE_GATE === "invite";
