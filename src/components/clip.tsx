"use client";

/**
 * Clippings (design/feature-spec.md 1.1 + design/research-sessions.md):
 * local-first, always. Clipping writes localStorage synchronously and never
 * waits on a network; the reader's work is theirs. One current session,
 * auto-named with the house dateline; Supabase sync (when accounts are
 * configured) layers on top without changing this contract.
 */

import { useCallback, useEffect, useState } from "react";

export type Clipping = {
  id: string;
  title: string;
  /** site path (with anchor) the clip points back to */
  href: string;
  /** the primary source URL, if the claim carries one */
  source?: string;
  /** the dataset's as-of dateline at clip time */
  asOf?: string;
  note?: string;
  clippedAt: string; // ISO
};

export type ClipStore = {
  session: string;
  items: Clipping[];
};

const KEY = "bc:clippings:v1";
const CAP = 200;

function dateline(d = new Date()): string {
  return d.toLocaleDateString("en-US", {
    timeZone: "America/Los_Angeles",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/**
 * Clips are written from trusted code, but they re-enter from localStorage
 * and from account sync — storage an attacker could reach is one bug away.
 * So on every load: hrefs must be same-site paths, sources http(s); anything
 * else is dropped to a harmless value rather than rendered into an anchor.
 */
export function sanitizeClipping(c: Clipping): Clipping {
  const href = typeof c.href === "string" && c.href.startsWith("/") && !c.href.startsWith("//") ? c.href : "/";
  const source = typeof c.source === "string" && /^https?:\/\//.test(c.source) ? c.source : undefined;
  return { ...c, href, source };
}

export function loadStore(): ClipStore {
  if (typeof window === "undefined") return { session: dateline(), items: [] };
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return { session: dateline(), items: [] };
    const parsed = JSON.parse(raw) as ClipStore;
    if (!Array.isArray(parsed.items)) throw new Error("bad shape");
    return { session: parsed.session || dateline(), items: parsed.items.map(sanitizeClipping) };
  } catch {
    return { session: dateline(), items: [] };
  }
}

function saveStore(s: ClipStore) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(s));
    window.dispatchEvent(new CustomEvent("bc:clippings"));
  } catch {
    /* storage full or blocked — the UI stays usable, the clip is just not kept */
  }
}

export function useClippings() {
  const [store, setStore] = useState<ClipStore>({ session: "", items: [] });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setStore(loadStore());
    setReady(true);
    const onChange = () => setStore(loadStore());
    window.addEventListener("bc:clippings", onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener("bc:clippings", onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  const update = useCallback((fn: (s: ClipStore) => ClipStore) => {
    // Compute from localStorage (the source of truth) and save OUTSIDE the
    // React updater: saveStore dispatches a window event whose listeners
    // (other mounted components, e.g. AccountSync) call setState, and React
    // forbids that while another component is mid-render.
    const next = fn(loadStore());
    saveStore(next);
    setStore(next);
  }, []);

  return { store, ready, update };
}

export function addClipping(c: Omit<Clipping, "id" | "clippedAt">): "added" | "exists" | "full" {
  const s = loadStore();
  const id = `${c.href}|${c.title}`.slice(0, 200);
  if (s.items.some((x) => x.id === id)) return "exists";
  if (s.items.length >= CAP) return "full";
  s.items.push({ ...c, id, clippedAt: new Date().toISOString() });
  saveStore(s);
  return "added";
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
    const r = addClipping({ title, href, source, asOf });
    const session = loadStore().session;
    setFlash(
      r === "added"
        ? `Clipped to ${session}`
        : r === "exists"
          ? "Already in your clippings"
          : "Clippings full (200) — export or clear first",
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
        title="Clip this to your collection (saved on this device)"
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
