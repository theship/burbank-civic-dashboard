"use client";

/**
 * The account strip on /clippings (design/research-sessions.md): local-first
 * always — this layer only adds "save this session to your account" and
 * "resume a session" when Supabase is configured and the reader is signed in.
 * Sync status speaks in the honesty voice: pending is recessive amber, never
 * an alarm; failure links out and loses nothing local.
 */
import { useEffect, useState } from "react";
import Link from "next/link";
import { getSupabase } from "@/lib/supabase/browser";
import { supabaseConfigured } from "@/lib/supabase/config";
import { loadStore, sanitizeClipping, useClippings, type Clipping } from "@/components/clip";

type RemoteSession = { id: string; name: string; updated_at: string; count: number };

export function AccountSync() {
  const { store, update } = useClippings();
  const [email, setEmail] = useState<string | null>(null);
  const [sessions, setSessions] = useState<RemoteSession[] | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!supabaseConfigured) return;
    getSupabase()
      ?.auth.getUser()
      .then(({ data }) => setEmail(data.user?.email ?? null));
  }, []);

  useEffect(() => {
    if (!email) return;
    void refreshSessions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [email]);

  async function refreshSessions() {
    const supabase = getSupabase();
    if (!supabase) return;
    const { data, error } = await supabase
      .from("research_sessions")
      .select("id, name, updated_at, clippings(count)")
      .order("updated_at", { ascending: false });
    if (error) {
      setStatus("Couldn't reach your sessions — everything local is safe.");
      return;
    }
    setSessions(
      (data ?? []).map((s) => ({
        id: s.id as string,
        name: s.name as string,
        updated_at: s.updated_at as string,
        count: ((s.clippings as { count: number }[] | null)?.[0]?.count ?? 0) as number,
      })),
    );
  }

  async function saveUp() {
    const supabase = getSupabase();
    if (!supabase) return;
    const local = loadStore();
    setPending(true);
    setStatus("Saving to your session…");
    try {
      const { data: me } = await supabase.auth.getUser();
      const uid = me.user?.id;
      if (!uid) throw new Error("signed out");
      const { data: sess, error: e1 } = await supabase
        .from("research_sessions")
        .upsert({ user_id: uid, name: local.session, updated_at: new Date().toISOString() }, { onConflict: "user_id,name" })
        .select("id")
        .single();
      if (e1 || !sess) throw e1 ?? new Error("no session row");
      const rows = local.items.map((c, i) => ({
        session_id: sess.id,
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
        const { error: e2 } = await supabase
          .from("clippings")
          .upsert(rows, { onConflict: "session_id,client_id" });
        if (e2) throw e2;
      }
      // Saving is a snapshot: rows you deleted locally leave the account
      // too, as the your-data policy promises. Stale rows are matched by
      // their uuid, so odd characters in client ids can't break the filter.
      const keep = new Set(local.items.map((c) => c.id));
      const { data: remote, error: e3 } = await supabase
        .from("clippings")
        .select("id, client_id")
        .eq("session_id", sess.id);
      if (e3) throw e3;
      const stale = (remote ?? []).filter((r) => !keep.has(r.client_id as string)).map((r) => r.id as string);
      if (stale.length > 0) {
        const { error: e4 } = await supabase.from("clippings").delete().in("id", stale);
        if (e4) throw e4;
      }
      setStatus(`Saved — “${local.session}” is in your account.`);
      void refreshSessions();
    } catch {
      setStatus("Sync didn't go through — your clippings are still safe on this device.");
    } finally {
      setPending(false);
    }
  }

  async function loadDown(s: RemoteSession) {
    const supabase = getSupabase();
    if (!supabase) return;
    const local = loadStore();
    if (
      local.items.length > 0 &&
      !window.confirm(
        `Resume “${s.name}”? Your current ${local.items.length} local clipping${local.items.length === 1 ? "" : "s"} will be replaced — save them to your account first if they matter.`,
      )
    )
      return;
    setPending(true);
    setStatus(`Retrieving “${s.name}”…`);
    const { data, error } = await supabase
      .from("clippings")
      .select("client_id, title, href, source, as_of, note, clipped_at, position")
      .eq("session_id", s.id)
      .order("position", { ascending: true });
    setPending(false);
    if (error) {
      setStatus("Couldn't retrieve that session — nothing local was touched.");
      return;
    }
    const items: Clipping[] = (data ?? []).map((r) =>
      sanitizeClipping({
        id: r.client_id as string,
        title: r.title as string,
        href: r.href as string,
        source: (r.source as string | null) ?? undefined,
        asOf: (r.as_of as string | null) ?? undefined,
        note: (r.note as string | null) ?? undefined,
        clippedAt: r.clipped_at as string,
      }),
    );
    update(() => ({ session: s.name, items }));
    setStatus(`Resumed “${s.name}” (${items.length} clipping${items.length === 1 ? "" : "s"}).`);
  }

  async function deleteRemote(s: RemoteSession) {
    const supabase = getSupabase();
    if (!supabase) return;
    if (
      !window.confirm(
        `Delete “${s.name}” (${s.count} clipping${s.count === 1 ? "" : "s"}) from your account? Anything on this device stays; the account copy is gone for good.`,
      )
    )
      return;
    setPending(true);
    setStatus(`Deleting “${s.name}” from your account…`);
    const { error } = await supabase.from("research_sessions").delete().eq("id", s.id);
    setPending(false);
    if (error) {
      setStatus("Couldn't delete that session — it is still in your account.");
      return;
    }
    setStatus(`Deleted — “${s.name}” is no longer in your account.`);
    void refreshSessions();
  }

  if (!supabaseConfigured) return null;

  return (
    <div className="bg-surface-2 border border-edge rounded-lg px-4 py-3 print:hidden flex flex-col gap-2">
      {email ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-ink-2">
              <span className="text-2xs uppercase tracking-wider text-ink-3 mr-1.5">Account</span>
              {email} — private to your account: saved on this device first, then synced to your session.
            </span>
            <button
              onClick={saveUp}
              disabled={pending || store.items.length === 0}
              className="text-xs bg-link text-page rounded px-2.5 py-1 hover:bg-accent-hover disabled:opacity-50"
            >
              Save “{store.session}” to account
            </button>
          </div>
          {sessions && sessions.length > 0 && (
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-2xs uppercase tracking-wider text-ink-3">Resume</span>
              {sessions.map((s) => (
                <span key={s.id} className="inline-flex items-baseline gap-1">
                  <button
                    onClick={() => loadDown(s)}
                    disabled={pending}
                    className="text-xs text-link hover:text-accent-hover underline decoration-link/30 underline-offset-2 disabled:opacity-50"
                  >
                    {s.name} ({s.count})
                  </button>
                  <button
                    onClick={() => deleteRemote(s)}
                    disabled={pending}
                    aria-label={`Delete ${s.name} from your account`}
                    title="Delete this session from your account"
                    className="text-2xs text-ink-3 hover:text-warning disabled:opacity-50"
                  >
                    ✕
                  </button>
                </span>
              ))}
            </div>
          )}
          {status && (
            <p className={`text-2xs ${status.includes("didn't") || status.includes("Couldn't") ? "text-warning italic" : "text-ink-3"}`} role="status">
              {status}
            </p>
          )}
        </>
      ) : (
        <p className="text-xs text-ink-2">
          Signed out — clips keep saving on this device and can join your account
          when you <Link href="/login" className="text-link underline">sign in</Link>.
        </p>
      )}
    </div>
  );
}
