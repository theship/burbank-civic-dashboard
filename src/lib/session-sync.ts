/**
 * The network half of research sessions (design/research-sessions.md §1.5):
 * every call here talks to Supabase under the reader's own sign-in, so
 * row-level security (supabase/schema.sql) is what keeps rows private.
 * Nothing in this file touches localStorage — the sync agent in
 * src/components/clip.tsx decides when to call it and records the results
 * through the pure functions in src/lib/sessions.ts.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { sanitizeClipping, type Clipping, type LocalSession, type RemoteSession } from "@/lib/sessions";

export async function fetchRemoteSessions(sb: SupabaseClient): Promise<RemoteSession[]> {
  const { data, error } = await sb
    .from("research_sessions")
    .select("id, name, created_at, updated_at, clippings(count)")
    .order("updated_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map((s) => ({
    id: s.id as string,
    name: s.name as string,
    // normalized to JS ISO strings so they compare with local timestamps
    created_at: new Date(s.created_at as string).toISOString(),
    updated_at: new Date(s.updated_at as string).toISOString(),
    count: ((s.clippings as { count: number }[] | null)?.[0]?.count ?? 0) as number,
  }));
}

export async function fetchClippings(sb: SupabaseClient, sessionId: string): Promise<Clipping[]> {
  const { data, error } = await sb
    .from("clippings")
    .select("client_id, title, href, source, as_of, note, clipped_at, position")
    .eq("session_id", sessionId)
    .order("position", { ascending: true });
  if (error) throw error;
  return (data ?? []).map((r) =>
    sanitizeClipping({
      id: r.client_id as string,
      title: r.title as string,
      href: r.href as string,
      source: (r.source as string | null) ?? undefined,
      asOf: (r.as_of as string | null) ?? undefined,
      note: (r.note as string | null) ?? undefined,
      clippedAt: new Date(r.clipped_at as string).toISOString(),
    }),
  );
}

const UNIQUE_VIOLATION = "23505";

/**
 * Write one session as a snapshot: the session row, every clipping in the
 * reader's order, and deletion of rows no longer in it (the your-data
 * promise — deleting locally deletes from the account). Returns the row id
 * and the name actually stored (suffixed if another session had it).
 */
export async function pushSession(
  sb: SupabaseClient,
  uid: string,
  s: LocalSession,
): Promise<{ id: string; name: string; updatedAt: string }> {
  const updatedAt = s.touchedAt;
  let id = s.remoteId;
  let name = s.name;

  for (let attempt = 2; ; attempt++) {
    const row = { user_id: uid, name, updated_at: updatedAt };
    const res = id
      ? await sb.from("research_sessions").update(row).eq("id", id).select("id").maybeSingle()
      : await sb.from("research_sessions").insert(row).select("id").single();
    if (!res.error && res.data) {
      id = res.data.id as string;
      break;
    }
    if (!res.error && !res.data && id) {
      // the row vanished between list and push: re-create it
      id = undefined;
      continue;
    }
    if (res.error?.code === UNIQUE_VIOLATION && attempt < 20) {
      name = `${s.name.slice(0, 54)} (${attempt})`;
      continue;
    }
    throw res.error ?? new Error("no session row");
  }

  const rows = s.items.map((c, i) => ({
    session_id: id,
    user_id: uid,
    client_id: c.id,
    title: c.title,
    href: c.href,
    source: c.source ?? null,
    as_of: c.asOf ?? null,
    note: c.note ?? null,
    position: i,
    clipped_at: c.clippedAt,
  }));
  if (rows.length > 0) {
    const { error } = await sb.from("clippings").upsert(rows, { onConflict: "session_id,client_id" });
    if (error) throw error;
  }
  // Stale rows are matched by their uuid, so odd characters in client ids
  // can't break the filter.
  const keep = new Set(s.items.map((c) => c.id));
  const { data: remote, error: e3 } = await sb.from("clippings").select("id, client_id").eq("session_id", id);
  if (e3) throw e3;
  const stale = (remote ?? []).filter((r) => !keep.has(r.client_id as string)).map((r) => r.id as string);
  if (stale.length > 0) {
    const { error } = await sb.from("clippings").delete().in("id", stale);
    if (error) throw error;
  }
  return { id: id as string, name, updatedAt };
}

export async function deleteRemoteSessions(sb: SupabaseClient, ids: string[]): Promise<void> {
  if (ids.length === 0) return;
  const { error } = await sb.from("research_sessions").delete().in("id", ids);
  if (error) throw error;
}
