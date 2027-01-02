/**
 * Server-side reads of one research session, as the signed-in reader (RLS
 * applies — another reader's session id simply returns nothing). Used by the
 * server-rendered /clippings/[session] and its brief, which is what makes
 * them work with JavaScript off (design/research-sessions.md §2.2).
 */
import { getServerSupabase } from "@/lib/supabase/server";
import { fetchClippings } from "@/lib/session-sync";
import type { Clipping } from "@/lib/sessions";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type SessionRead =
  | { kind: "unconfigured" }
  | { kind: "signed-out" }
  | { kind: "not-found" }
  | { kind: "unreachable" }
  | { kind: "ok"; name: string; startedAt: string; updatedAt: string; items: Clipping[] };

export async function readSession(id: string): Promise<SessionRead> {
  const sb = await getServerSupabase();
  if (!sb) return { kind: "unconfigured" };
  const {
    data: { user },
  } = await sb.auth.getUser();
  if (!user) return { kind: "signed-out" };
  if (!UUID.test(id)) return { kind: "not-found" };
  try {
    const { data, error } = await sb
      .from("research_sessions")
      .select("id, name, created_at, updated_at")
      .eq("id", id)
      .maybeSingle();
    if (error) return { kind: "unreachable" };
    if (!data) return { kind: "not-found" };
    const items = await fetchClippings(sb, id);
    return {
      kind: "ok",
      name: data.name as string,
      startedAt: new Date(data.created_at as string).toISOString(),
      updatedAt: new Date(data.updated_at as string).toISOString(),
      items,
    };
  } catch {
    return { kind: "unreachable" };
  }
}
