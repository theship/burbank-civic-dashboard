"use client";

/**
 * Your clippings (design/research-sessions.md): the reader-built collection,
 * kept in named research sessions. Local-first — the current session renders
 * instantly from this browser's storage and works offline and signed out;
 * signed in, sessions follow the reader to any device via the sync agent
 * (src/components/session-sync-agent.tsx). The brief view prints via the
 * browser's Save-as-PDF.
 */

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useClippings, type Clipping } from "@/components/clip";
import { Retrieving } from "@/components/ui";
import { BriefDocument } from "@/components/brief";
import {
  acceptOffer,
  declineOffer,
  openRemoteSession,
  syncNow,
  useSyncState,
} from "@/components/session-sync-agent";
import {
  deleteSession,
  editCurrent,
  isPending,
  NOTE_MAX,
  offerable,
  orphans,
  renameSession,
  sessionMarkdown,
  SESSION_CAP,
  startSession,
  switchTo,
  visibleSessions,
  type LocalSession,
  type RemoteSession,
  type Store,
} from "@/lib/sessions";

function fmtDay(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    timeZone: "America/Los_Angeles",
    month: "short",
    day: "numeric",
  });
}

function span(startIso: string, endIso: string): string {
  const a = fmtDay(startIso);
  const today = fmtDay(new Date().toISOString());
  const b = fmtDay(endIso);
  const end = b === today ? "today" : b;
  return a === b ? a : `${a} – ${end}`;
}

function downloadMarkdown(name: string, items: Clipping[]) {
  const md = sessionMarkdown(name, items, window.location.origin);
  const url = URL.createObjectURL(new Blob([md], { type: "text/markdown;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `${name.replace(/[^\w\s()-]+/g, "").trim() || "clippings"}.md`;
  a.click();
  URL.revokeObjectURL(url);
}

/** One row of the switcher: local sessions and account-only sessions together. */
type Row =
  | { kind: "local"; s: LocalSession; count: number }
  | { kind: "remote"; r: RemoteSession };

function switcherRows(store: Store, remote: RemoteSession[] | null): Row[] {
  const local = visibleSessions(store);
  const mirrored = new Set(local.map((s) => s.remoteId).filter(Boolean));
  const rows: (Row & { at: string })[] = local.map((s) => ({ kind: "local" as const, s, count: s.items.length, at: s.touchedAt }));
  for (const r of remote ?? []) {
    if (!mirrored.has(r.id) && !store.tombstones.some((t) => t.id === r.id)) rows.push({ kind: "remote", r, at: r.updated_at });
  }
  return rows.sort((a, b) => (a.at < b.at ? 1 : -1));
}

function ClippingsBody() {
  const { store, current, ready, update } = useClippings();
  const sync = useSyncState();
  const params = useSearchParams();
  const [copied, setCopied] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [clearing, setClearing] = useState(false);

  // /clippings?session=<id> — arriving from the server-rendered session page
  const wanted = params.get("session");
  const opened = useRef<string | null>(null);
  useEffect(() => {
    if (!wanted || !sync.remote || opened.current === wanted) return;
    const r = sync.remote.find((x) => x.id === wanted);
    if (r) {
      opened.current = wanted;
      void openRemoteSession(r);
    }
  }, [wanted, sync.remote]);

  if (!ready || !store || !current) return <Retrieving label="Loading your clippings…" rows={3} />;

  const signedIn = Boolean(sync.email);
  const pending = signedIn && current.owner === store.uid && current.items.length > 0 && isPending(current);
  const offer = offerable(store);
  const offerCount = offer.reduce((n, s) => n + s.items.length, 0);
  const deviceOnly = signedIn ? orphans(store).filter((s) => !offer.includes(s)) : [];
  const rows = switcherRows(store, sync.remote);
  const remoteNames = (sync.remote ?? []).map((r) => r.name);

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(sessionMarkdown(current.name, current.items, window.location.origin));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked — export and print still work */
    }
  };

  const subtitle = !sync.configured
    ? "Private to this device — saved in your browser's storage; clipping never waits on a network."
    : signedIn
      ? "Private to your account — saved on this device first, then synced to your session."
      : "Signed out — clips keep saving on this device and will join your account when you sign back in.";

  return (
    <div className="flex flex-col gap-5 max-w-3xl">
      <div className="print:hidden">
        <h1 className="text-2xl font-bold tracking-tight">
          Your clippings <span className="text-ink-3 font-normal tabular-nums">({current.items.length})</span>
        </h1>
        <p className="text-lede text-ink-2 mt-2 leading-relaxed">
          The claims you&apos;ve collected, in your order, with their citations —
          raw material for a public comment, a paper, or a letter.
        </p>
        <p className="text-xs text-ink-2 mt-1">
          {subtitle}{" "}
          {sync.configured && !signedIn && (
            <Link href="/login?next=/clippings" className="text-link underline">Sign in</Link>
          )}{" "}
          <Link href="/trust/your-data" className="text-ink-3 underline hover:text-accent-hover">more ↗</Link>
        </p>
      </div>

      {/* §1.4 — the one-time, explicit offer for clips made while signed out */}
      {signedIn && offerCount > 0 && (
        <div className="bg-surface-2 border border-edge rounded-lg px-4 py-3 text-sm text-ink-2 print:hidden" role="region" aria-label="Clippings saved while signed out">
          <p>
            {offerCount} clipping{offerCount === 1 ? " was" : "s were"} saved on this device while you were
            signed out — add {offerCount === 1 ? "it" : "them"} to{" "}
            {current.items.length + offerCount > SESSION_CAP ? "a new session (this one is too full)" : `“${current.name}”`}?
          </p>
          <div className="flex gap-2 mt-2">
            <button onClick={acceptOffer} className="text-xs bg-link text-page rounded px-2.5 py-1 hover:bg-accent-hover">
              Add
            </button>
            <button
              onClick={() => {
                offer.forEach((s) => downloadMarkdown(s.name, s.items));
                declineOffer();
              }}
              className="text-xs bg-surface border border-edge rounded px-2.5 py-1 hover:border-link/50"
            >
              Keep out — export instead
            </button>
          </div>
        </div>
      )}

      {/* session header + switcher */}
      <div className="bg-surface border border-edge rounded-lg px-4 py-3 print:hidden flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-2xs uppercase tracking-wider text-ink-3">Session</span>
            {renaming ? (
              <input
                autoFocus
                aria-label="Session name"
                defaultValue={current.name}
                maxLength={60}
                onBlur={(e) => {
                  const v = e.target.value;
                  const clash = visibleSessions(store).some((s) => s.key !== current.key && s.name === v.trim()) ||
                    (sync.remote ?? []).some((r) => r.id !== current.remoteId && r.name === v.trim());
                  if (!clash) update((s) => renameSession(s, current.key, v));
                  setRenaming(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") (e.target as HTMLInputElement).blur();
                  if (e.key === "Escape") setRenaming(false);
                }}
                className="bg-surface-2 border border-edge rounded px-2 py-0.5 text-sm font-semibold"
              />
            ) : (
              <button
                onClick={() => setSwitcherOpen((o) => !o)}
                aria-expanded={switcherOpen}
                aria-controls="session-switcher"
                className="text-sm font-semibold hover:text-accent-hover truncate"
                title="Switch to another session"
              >
                {current.name} ▾
              </button>
            )}
            {!renaming && (
              <button onClick={() => setRenaming(true)} className="text-2xs text-ink-3 hover:text-accent-hover" title="Rename this session">
                ✎ rename
              </button>
            )}
          </div>
          <span className="text-2xs text-ink-3 tabular-nums">
            {current.items.length} / {SESSION_CAP}
          </span>
        </div>

        {/* sync state: silence when synced; amber when pending; words when failing */}
        <div aria-live="polite" className="min-h-0">
          {sync.phase === "loading" ? (
            <span className="pending text-xs"><span className="glyph" aria-hidden>↻</span> Loading your clippings…</span>
          ) : sync.phase === "failed" && pending ? (
            <p className="text-xs text-ink">
              Sync unreachable — your clippings are safe on this device and will sync when it returns.{" "}
              <button onClick={syncNow} className="text-link underline">Try now</button>
            </p>
          ) : sync.phase === "saving" && pending ? (
            <span className="pending text-xs"><span className="glyph" aria-hidden>↻</span> Saving to your session…</span>
          ) : pending ? (
            <span className="pending text-xs"><span className="glyph" aria-hidden>~</span> On this device — not yet synced</span>
          ) : null}
          {sync.note && <p className="text-xs text-ink">{sync.note}</p>}
        </div>

        {switcherOpen && (
          <ul id="session-switcher" className="list-none m-0 p-0 border-t border-grid pt-2 flex flex-col gap-1">
            {rows.map((row) => {
              const isCur = row.kind === "local" && row.s.key === current.key;
              const name = row.kind === "local" ? row.s.name : row.r.name;
              const count = row.kind === "local" ? row.count : row.r.count;
              const dates = row.kind === "local" ? span(row.s.startedAt, row.s.touchedAt) : span(row.r.created_at, row.r.updated_at);
              const rowPending = row.kind === "local" && signedIn && row.s.items.length > 0 && isPending(row.s);
              return (
                <li key={row.kind === "local" ? row.s.key : row.r.id}>
                  <button
                    onClick={() => {
                      if (row.kind === "local") update((s) => switchTo(s, row.s.key));
                      else void openRemoteSession(row.r);
                      setSwitcherOpen(false);
                    }}
                    className={`w-full text-left flex flex-wrap items-baseline justify-between gap-x-3 rounded px-2 py-1 hover:bg-surface-2 ${isCur ? "font-semibold" : ""}`}
                    aria-current={isCur ? "true" : undefined}
                  >
                    <span className="text-sm min-w-0 truncate">
                      <span className="inline-block w-3 text-link" aria-hidden>{isCur ? "●" : ""}</span>
                      {name}
                    </span>
                    <span className="text-2xs text-ink-3 tabular-nums">
                      {count} clipping{count === 1 ? "" : "s"} · {dates}
                      {rowPending && <span className="text-warning" title="On this device — not yet synced"> ~</span>}
                    </span>
                  </button>
                </li>
              );
            })}
            <li className="border-t border-grid mt-1 pt-1">
              <button
                onClick={() => {
                  update((s) => startSession(s, remoteNames));
                  setSwitcherOpen(false);
                }}
                className="text-sm text-link hover:text-accent-hover px-2 py-1"
              >
                ＋ New session
              </button>
            </li>
            {deviceOnly.length > 0 && (
              <li className="border-t border-grid mt-1 pt-1 px-2 text-2xs text-ink-3">
                On this device only: {deviceOnly.map((s) => `${s.name} (${s.items.length})`).join(" · ")} —{" "}
                <button
                  onClick={() => deviceOnly.forEach((s) => downloadMarkdown(s.name, s.items))}
                  className="underline hover:text-accent-hover"
                >
                  export
                </button>
              </li>
            )}
          </ul>
        )}
      </div>

      {current.items.length === 0 ? (
        <div className="bg-surface border border-edge rounded-lg px-4 py-6 text-sm text-ink-2 print:hidden">
          <p>
            Nothing clipped in this session yet. Look for <span className="text-ink-3 uppercase text-2xs tracking-wider border border-edge rounded px-1.5 py-0.5 bg-surface-2">＋ Clip</span>{" "}
            on any panel or docket line — start on{" "}
            <Link href="/" className="text-link underline">the Desk</Link>.
          </p>
          <p className="text-xs text-ink-3 mt-2">
            One worked example lives in <Link href="/help" className="underline hover:text-accent-hover">Help → one scenario, walked</Link>.
          </p>
        </div>
      ) : (
        <>
          {current.items.length >= 180 && (
            <p className="text-xs text-warning print:hidden">
              {current.items.length} of {SESSION_CAP} — this session is nearly full. Start a{" "}
              <button onClick={() => update((s) => startSession(s, remoteNames))} className="underline">new session</button>, or
              export, then clear.
            </p>
          )}

          <div className="flex flex-wrap gap-2 print:hidden">
            <button
              onClick={copyBrief}
              className="text-xs bg-surface-2 border border-edge rounded px-2.5 py-1 hover:border-link/50 hover:text-accent-hover"
            >
              {copied ? "✓ Copied" : "Copy as brief"}
            </button>
            <button
              onClick={() => downloadMarkdown(current.name, current.items)}
              className="text-xs bg-surface-2 border border-edge rounded px-2.5 py-1 hover:border-link/50 hover:text-accent-hover"
            >
              Export .md
            </button>
            {current.remoteId && !isPending(current) ? (
              <Link
                href={`/clippings/${current.remoteId}/brief`}
                className="text-xs bg-surface-2 border border-edge rounded px-2.5 py-1 hover:border-link/50 hover:text-accent-hover"
              >
                ⎙ Brief / PDF
              </Link>
            ) : (
              <button
                onClick={() => window.print()}
                className="text-xs bg-surface-2 border border-edge rounded px-2.5 py-1 hover:border-link/50 hover:text-accent-hover"
                title="Your browser's print dialog — choose 'Save as PDF'"
              >
                ⎙ Brief / PDF
              </button>
            )}
          </div>

          {/* the print rendering of this page is the brief document */}
          <div className="hidden print:block">
            <BriefDocument name={current.name} items={current.items} startedAt={current.startedAt} origin={window.location.origin} />
          </div>

          <ol className="flex flex-col gap-3 list-none m-0 p-0 print:hidden">
            {current.items.map((c, i) => (
              <li key={c.id} className="bg-surface border border-edge rounded-lg px-4 py-3 min-w-0">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-medium min-w-0">
                    <span className="text-ink-3 tabular-nums mr-1.5">{i + 1}.</span>
                    <Link href={c.href} className="hover:text-accent-hover">
                      {c.title}
                    </Link>
                  </span>
                  <span className="flex gap-2 shrink-0">
                    <button
                      onClick={() => update((s) => editCurrent(s, (items) => moveItem(items, i, -1)))}
                      disabled={i === 0}
                      aria-label="Move up"
                      className="text-ink-3 hover:text-accent-hover disabled:opacity-30"
                    >
                      ↑
                    </button>
                    <button
                      onClick={() => update((s) => editCurrent(s, (items) => moveItem(items, i, 1)))}
                      disabled={i === current.items.length - 1}
                      aria-label="Move down"
                      className="text-ink-3 hover:text-accent-hover disabled:opacity-30"
                    >
                      ↓
                    </button>
                    <button
                      onClick={() => update((s) => editCurrent(s, (items) => items.filter((x) => x.id !== c.id)))}
                      aria-label="Remove clipping"
                      className="text-ink-3 hover:text-critical"
                    >
                      ✕
                    </button>
                  </span>
                </div>
                <div className="text-2xs text-ink-3 mt-1 flex flex-wrap gap-x-3 gap-y-0.5">
                  {c.asOf && <span>data as of {c.asOf}</span>}
                  <span>clipped {fmtDay(c.clippedAt)}</span>
                  {c.source && (
                    <a href={c.source} target="_blank" rel="noopener noreferrer" className="text-link hover:text-accent-hover underline break-all">
                      {c.source}
                    </a>
                  )}
                </div>
                <textarea
                  key={`${current.key}:${c.id}`}
                  defaultValue={c.note ?? ""}
                  placeholder="Your note (saved as you type)…"
                  aria-label={`Your note on ${c.title}`}
                  rows={1}
                  onChange={(e) => {
                    const note = e.target.value.slice(0, NOTE_MAX);
                    update((s) => editCurrent(s, (items) => items.map((x) => (x.id === c.id ? { ...x, note: note || undefined } : x))));
                  }}
                  className="mt-2 w-full bg-surface-2 border border-edge rounded px-2 py-1.5 text-xs text-ink placeholder:text-ink-3"
                />
              </li>
            ))}
          </ol>

          <p className="text-2xs text-ink-3 print:hidden">
            Clipped text is never rewritten; if the underlying data changes, the live page is
            the current record — your clip keeps its dateline.
          </p>
        </>
      )}

      {/* per-session destructive acts, with the escape hatch inside the confirm */}
      <div className="flex flex-wrap gap-4 justify-end print:hidden">
        {current.items.length > 0 && (
          <button onClick={() => setClearing(true)} className="text-2xs text-ink-3 hover:text-critical underline">
            Clear this session
          </button>
        )}
        <button onClick={() => setConfirmDelete(true)} className="text-2xs text-ink-3 hover:text-critical underline">
          Delete this session
        </button>
      </div>

      {(confirmDelete || clearing) && (
        <div role="alertdialog" aria-label="Confirm" className="bg-surface border border-critical/40 rounded-lg px-4 py-3 text-sm text-ink-2 print:hidden">
          <p>
            {confirmDelete
              ? `Delete “${current.name}” and its ${current.items.length} clipping${current.items.length === 1 ? "" : "s"}? This removes them from ${signedIn ? "your account and " : ""}this device. Export first if you want a copy.`
              : `Clear all ${current.items.length} clippings from “${current.name}”? The empty session stays. Export first if you want a copy.`}
          </p>
          <div className="flex gap-2 mt-2">
            <button
              onClick={() => downloadMarkdown(current.name, current.items)}
              disabled={current.items.length === 0}
              className="text-xs bg-surface-2 border border-edge rounded px-2.5 py-1 hover:border-link/50 disabled:opacity-50"
            >
              Export .md
            </button>
            <button
              onClick={() => {
                if (confirmDelete) update((s) => deleteSession(s, current.key));
                else update((s) => editCurrent(s, () => []));
                setConfirmDelete(false);
                setClearing(false);
              }}
              className="text-xs bg-critical text-page rounded px-2.5 py-1"
            >
              {confirmDelete ? "Delete session" : "Clear session"}
            </button>
            <button
              onClick={() => {
                setConfirmDelete(false);
                setClearing(false);
              }}
              className="text-xs text-ink-3 underline"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Clippings() {
  return (
    <Suspense fallback={<Retrieving label="Loading your clippings…" rows={3} />}>
      <ClippingsBody />
    </Suspense>
  );
}

function moveItem<T>(arr: T[], i: number, delta: number): T[] {
  const j = i + delta;
  if (j < 0 || j >= arr.length) return arr;
  const next = [...arr];
  [next[i], next[j]] = [next[j], next[i]];
  return next;
}
