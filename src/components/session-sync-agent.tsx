"use client";

/**
 * The background sync follower (design/research-sessions.md §1.5). Mounted
 * once in the root layout; renders nothing. When Supabase is configured and
 * the reader is signed in, it:
 *   - resumes the account's last-active session on a fresh device;
 *   - pushes pending sessions a moment after each local change, and again
 *     when the network returns or the tab comes back into view;
 *   - pulls a session another device changed more recently (last write wins);
 *   - carries out deletions queued while offline.
 * It never blocks clipping and never discards local data on failure — a
 * failed push simply leaves the session pending.
 *
 * UI reads its state through useSyncState(); actions (open a session from
 * the account, accept/decline the signed-out merge offer) are exported.
 */
import { useEffect, useSyncExternalStore } from "react";
import { getSupabase } from "@/lib/supabase/browser";
import { supabaseConfigured } from "@/lib/supabase/config";
import { CHANGE_EVENT, loadStore, updateStore } from "@/components/clip";
import {
  acceptOrphans,
  applyPulled,
  declineOrphans,
  dropSessions,
  markPushed,
  planSync,
  replacePlaceholder,
  resumeTarget,
  setAuth,
  shouldSync,
  switchTo,
  type RemoteSession,
} from "@/lib/sessions";
import { deleteRemoteSessions, fetchClippings, fetchRemoteSessions, pushSession } from "@/lib/session-sync";

export type SyncState = {
  configured: boolean;
  /** undefined until the first auth check answers */
  email: string | null | undefined;
  /** the account's sessions, as last listed; null = not (yet) reachable */
  remote: RemoteSession[] | null;
  phase: "idle" | "saving" | "loading" | "failed";
  /** a one-off line for the status slot, e.g. after a failed open */
  note: string | null;
};

let state: SyncState = { configured: supabaseConfigured, email: undefined, remote: null, phase: "idle", note: null };
const listeners = new Set<() => void>();

function setState(patch: Partial<SyncState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

export function useSyncState(): SyncState {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
    () => state,
  );
}

/* ---------------- the sync loop ---------------- */

let inflight = false;
let again = false;
let timer: number | undefined;

function needsWork(): boolean {
  const s = loadStore();
  return Boolean(s.uid) && (s.tombstones.length > 0 || s.sessions.some((x) => shouldSync(x, s.uid)));
}

function schedule(ms = 1200) {
  if (!state.email) return;
  window.clearTimeout(timer);
  timer = window.setTimeout(() => void runSync(), ms);
}

async function runSync(opts: { resume?: boolean } = {}) {
  const sb = getSupabase();
  if (!sb || !loadStore().uid) return;
  if (inflight) {
    again = true;
    return;
  }
  inflight = true;
  if (needsWork()) setState({ phase: "saving", note: null });
  try {
    const tomb = loadStore().tombstones;
    if (tomb.length > 0) {
      await deleteRemoteSessions(sb, tomb);
      updateStore((s) => ({ ...s, tombstones: s.tombstones.filter((t) => !tomb.includes(t)) }));
    }

    let remote = await fetchRemoteSessions(sb);
    setState({ remote });

    if (opts.resume) {
      const target = resumeTarget(loadStore(), remote);
      if (target) {
        setState({ phase: "loading" });
        const items = await fetchClippings(sb, target.id);
        updateStore((s) => replacePlaceholder(applyPulled(s, target, items), target.id));
      }
    }

    const plan = planSync(loadStore(), remote);
    updateStore((s) => dropSessions(s, plan.drop));
    for (const r of plan.pull) {
      const items = await fetchClippings(sb, r.id);
      updateStore((s) => applyPulled(s, r, items));
    }
    const uid = loadStore().uid as string;
    if (plan.push.length > 0) {
      setState({ phase: "saving" });
      for (const snap of plan.push) {
        const res = await pushSession(sb, uid, snap);
        updateStore((s) => markPushed(s, { ...snap, name: res.name }, res.id, res.updatedAt));
      }
      remote = await fetchRemoteSessions(sb);
      setState({ remote });
    }
    setState({ phase: "idle" });
  } catch {
    setState({ phase: "failed" });
  } finally {
    inflight = false;
    if (again) {
      again = false;
      schedule(200);
    }
  }
}

/* ---------------- actions for the UI ---------------- */

/** Make a session current, fetching it from the account if this device has no copy. */
export async function openRemoteSession(r: RemoteSession): Promise<void> {
  const mirrored = loadStore().sessions.find((s) => s.remoteId === r.id);
  if (mirrored) {
    updateStore((s) => switchTo(s, mirrored.key));
    return;
  }
  const sb = getSupabase();
  if (!sb) return;
  setState({ phase: "loading", note: null });
  try {
    const items = await fetchClippings(sb, r.id);
    updateStore((s) => {
      const next = applyPulled(s, r, items);
      const key = next.sessions.find((x) => x.remoteId === r.id)?.key;
      return key ? switchTo(next, key) : next;
    });
    setState({ phase: "idle" });
  } catch {
    setState({ phase: "idle", note: `Couldn't retrieve “${r.name}” — nothing on this device was touched.` });
  }
}

export function acceptOffer() {
  updateStore((s) => acceptOrphans(s));
}

export function declineOffer() {
  updateStore((s) => declineOrphans(s));
}

export function syncNow() {
  void runSync();
}

/* ---------------- the component ---------------- */

export function SessionSyncAgent() {
  useEffect(() => {
    const sb = getSupabase();
    if (!sb) return;

    const onAuth = (uid: string | null, email: string | null) => {
      updateStore((s) => setAuth(s, uid));
      setState({ email, remote: uid ? state.remote : null, phase: "idle" });
      if (uid) void runSync({ resume: true });
    };

    sb.auth.getUser().then(({ data }) => onAuth(data.user?.id ?? null, data.user?.email ?? null));
    const { data: sub } = sb.auth.onAuthStateChange((event, session) => {
      // the initial event duplicates getUser(); token refreshes change nothing
      if (event === "INITIAL_SESSION" || event === "TOKEN_REFRESHED") return;
      onAuth(session?.user?.id ?? null, session?.user?.email ?? null);
    });

    const onChange = () => {
      if (needsWork()) schedule();
    };
    const onOnline = () => schedule(0);
    const onVisible = () => {
      if (document.visibilityState === "visible") schedule(0);
    };
    window.addEventListener(CHANGE_EVENT, onChange);
    window.addEventListener("storage", onChange);
    window.addEventListener("online", onOnline);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      sub.subscription.unsubscribe();
      window.removeEventListener(CHANGE_EVENT, onChange);
      window.removeEventListener("storage", onChange);
      window.removeEventListener("online", onOnline);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  return null;
}
