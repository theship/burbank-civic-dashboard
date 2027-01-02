"use client";

/**
 * Clippings (design/feature-spec.md 1.1 + design/research-sessions.md):
 * local-first, always. Clipping writes localStorage synchronously and never
 * waits on a network; the reader's work is theirs. Every clip lands in the
 * current research session (dateline auto-named); the session rules live in
 * src/lib/sessions.ts and account sync layers on top
 * (src/components/session-sync-agent.tsx) without changing this contract.
 */

import { useCallback, useEffect, useState } from "react";
import {
  addClip,
  currentSession,
  emptyStore,
  parseStore,
  type ClipResult,
  type Clipping,
  type LocalSession,
  type Store,
} from "@/lib/sessions";
import { supabaseConfigured } from "@/lib/supabase/config";

export type { Clipping, LocalSession, Store } from "@/lib/sessions";

const KEY = "bc:clippings:v1";
export const CHANGE_EVENT = "bc:clippings";

export function loadStore(): Store {
  if (typeof window === "undefined") return emptyStore();
  try {
    return parseStore(window.localStorage.getItem(KEY));
  } catch {
    return emptyStore();
  }
}

function saveStore(s: Store) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* storage full or blocked — the UI stays usable, the change is just not kept */
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
}

/**
 * Apply a change to the store. Always computed from localStorage (the
 * source of truth, shared across tabs and components) and saved outside any
 * React updater: saving dispatches a window event whose listeners call
 * setState, and React forbids that while another component is mid-render.
 */
export function updateStore(fn: (s: Store) => Store): Store {
  const prev = loadStore();
  const next = fn(prev);
  if (next !== prev) saveStore(next);
  return next;
}

export function useClippings() {
  const [store, setStore] = useState<Store | null>(null);

  useEffect(() => {
    setStore(loadStore());
    const onChange = () => setStore(loadStore());
    window.addEventListener(CHANGE_EVENT, onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener(CHANGE_EVENT, onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  const update = useCallback((fn: (s: Store) => Store) => {
    setStore(updateStore(fn));
  }, []);

  const current: LocalSession | null = store ? currentSession(store) : null;
  return { store, current, ready: store !== null, update };
}

export function addClipping(c: Omit<Clipping, "id" | "clippedAt">): { result: ClipResult; session: string } {
  let result: ClipResult = "exists";
  const next = updateStore((s) => {
    const r = addClip(s, c);
    result = r.result;
    return r.store;
  });
  return { result, session: currentSession(next).name };
}

/* ---------------- the ＋ Clip button ---------------- */

export function ClipButton({
  title,
  fragment,
  source,
  asOf,
  compact,
}: {
  title: string;
  /** anchor on the current page (panel id); omitted → clip the page itself */
  fragment?: string;
  source?: string;
  asOf?: string;
  compact?: boolean;
}) {
  const [flash, setFlash] = useState<string | null>(null);

  const onClip = () => {
    const href =
      typeof window !== "undefined"
        ? `${window.location.pathname}${fragment ? `#${fragment}` : ""}`
        : fragment
          ? `#${fragment}`
          : "/";
    const { result, session } = addClipping({ title, href, source, asOf });
    setFlash(
      result === "added"
        ? `Clipped to ${session} session`
        : result === "exists"
          ? `Already in ${session}`
          : "Session full (200) — start a new session, or export and clear",
    );
    window.setTimeout(() => setFlash(null), 2200);
  };

  return (
    <span className="relative inline-flex">
      <button
        onClick={onClip}
        className={`inline-flex items-center gap-1 text-2xs uppercase tracking-wider text-ink-3 hover:text-accent-hover ${
          compact ? "" : "border border-edge rounded px-1.5 py-0.5 bg-surface-2 hover:border-link/50"
        }`}
        title={
          supabaseConfigured
            ? "Save to your clippings — private to your account, in your current session. Export it later with full citations."
            : "Save to your clippings — kept on this device, in your current session. Export it later with full citations."
        }
      >
        ＋ Clip
      </button>
      {flash && (
        <span
          role="status"
          className="absolute right-0 top-full mt-1 z-30 whitespace-nowrap bg-ink text-page text-2xs rounded px-2 py-1 shadow-card"
        >
          {flash}
        </span>
      )}
    </span>
  );
}
