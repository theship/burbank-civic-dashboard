"use client";

/**
 * Your clippings (design/research-sessions.md): the reader-built collection.
 * Local-first — everything here lives in this browser's localStorage and
 * works offline and signed out. The brief view prints via the browser's
 * Save-as-PDF. Account sync (Supabase) layers on when configured.
 */

import { useState } from "react";
import Link from "next/link";
import { useClippings, type Clipping } from "@/components/clip";
import { AccountSync } from "@/components/account-sync";
import { Retrieving } from "@/components/ui";

function fmtClippedAt(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    timeZone: "America/Los_Angeles",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function asBrief(session: string, items: Clipping[]): string {
  const today = new Date().toLocaleDateString("en-US", {
    timeZone: "America/Los_Angeles",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const lines = [
    `# Research brief — ${session}`,
    `Compiled ${today} · an unofficial compilation; cite the primary sources, not this site.`,
    "",
  ];
  items.forEach((c, i) => {
    lines.push(`${i + 1}. ${c.title}`);
    if (c.note) lines.push(`   Note: ${c.note}`);
    if (c.source) lines.push(`   Primary source: ${c.source}`);
    lines.push(`   Via: burbank-civic-dashboard ${c.href}${c.asOf ? ` (data as of ${c.asOf})` : ""}`);
    lines.push(`   Clipped: ${fmtClippedAt(c.clippedAt)}`);
    lines.push("");
  });
  return lines.join("\n");
}

export default function Clippings() {
  const { store, ready, update } = useClippings();
  const [copied, setCopied] = useState(false);
  const [renaming, setRenaming] = useState(false);

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(asBrief(store.session, store.items));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked — the print path still works */
    }
  };

  return (
    <div className="flex flex-col gap-5 max-w-3xl">
      <div className="print:hidden">
        <h1 className="text-2xl font-bold tracking-tight">Your clippings</h1>
        <p className="text-lede text-ink-2 mt-2 leading-relaxed">
          The claims you&apos;ve collected, in your order, with their citations —
          raw material for a public comment, a paper, or a letter.
        </p>
        <p className="text-xs text-ink-3 mt-1">
          Saved on this device first (your browser&apos;s local storage) — clipping
          never waits on a network. Export keeps everything portable.
        </p>
      </div>

      <AccountSync />

      {!ready ? (
        <Retrieving label="Loading your clippings…" rows={3} />
      ) : store.items.length === 0 ? (
        <div className="bg-surface border border-edge rounded-lg px-4 py-6 text-sm text-ink-2 print:hidden">
          <p>
            Nothing clipped yet. Look for <span className="text-ink-3 uppercase text-2xs tracking-wider border border-edge rounded px-1.5 py-0.5 bg-surface-2">＋ Clip</span>{" "}
            on any panel or docket line — start on{" "}
            <Link href="/" className="text-link underline">the Desk</Link>.
          </p>
          <p className="text-xs text-ink-3 mt-2">
            One worked example lives in <Link href="/help" className="underline hover:text-accent-hover">Help → one scenario, walked</Link>.
          </p>
        </div>
      ) : (
        <>
          {/* session header */}
          <div className="flex flex-wrap items-center justify-between gap-2 print:hidden">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-2xs uppercase tracking-wider text-ink-3">Session</span>
              {renaming ? (
                <input
                  autoFocus
                  defaultValue={store.session}
                  onBlur={(e) => {
                    const v = e.target.value.trim();
                    if (v) update((s) => ({ ...s, session: v.slice(0, 60) }));
                    setRenaming(false);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") (e.target as HTMLInputElement).blur();
                    if (e.key === "Escape") setRenaming(false);
                  }}
                  className="bg-surface border border-edge rounded px-2 py-0.5 text-sm font-semibold"
                />
              ) : (
                <button
                  onClick={() => setRenaming(true)}
                  className="text-sm font-semibold hover:text-accent-hover"
                  title="Rename this session"
                >
                  {store.session} ✎
                </button>
              )}
              <span className="text-2xs text-ink-3 tabular-nums">· {store.items.length} / 200</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={copyBrief}
                className="text-xs bg-surface-2 border border-edge rounded px-2.5 py-1 hover:border-link/50 hover:text-accent-hover"
              >
                {copied ? "✓ Copied" : "Copy as brief"}
              </button>
              <button
                onClick={() => window.print()}
                className="text-xs bg-surface-2 border border-edge rounded px-2.5 py-1 hover:border-link/50 hover:text-accent-hover"
                title="Use your browser's Save-as-PDF"
              >
                ⎙ Print / PDF
              </button>
            </div>
          </div>

          {/* print-only brief head */}
          <div className="hidden print:block">
            <h1 className="text-xl font-bold">Research brief — {store.session}</h1>
            <p className="text-xs text-ink-2">
              An unofficial compilation from the Burbank Civic Dashboard — cite the primary
              sources listed with each item, not this site.
            </p>
          </div>

          <ol className="flex flex-col gap-3 list-none m-0 p-0">
            {store.items.map((c, i) => (
              <li key={c.id} className="bg-surface border border-edge rounded-lg px-4 py-3 min-w-0 print:border-0 print:border-b print:rounded-none print:px-0">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-medium min-w-0">
                    <span className="text-ink-3 tabular-nums mr-1.5">{i + 1}.</span>
                    <Link href={c.href} className="hover:text-accent-hover print:no-underline">
                      {c.title}
                    </Link>
                  </span>
                  <span className="flex gap-2 shrink-0 print:hidden">
                    <button
                      onClick={() => update((s) => ({ ...s, items: moveItem(s.items, i, -1) }))}
                      disabled={i === 0}
                      aria-label="Move up"
                      className="text-ink-3 hover:text-accent-hover disabled:opacity-30"
                    >
                      ↑
                    </button>
                    <button
                      onClick={() => update((s) => ({ ...s, items: moveItem(s.items, i, 1) }))}
                      disabled={i === store.items.length - 1}
                      aria-label="Move down"
                      className="text-ink-3 hover:text-accent-hover disabled:opacity-30"
                    >
                      ↓
                    </button>
                    <button
                      onClick={() => update((s) => ({ ...s, items: s.items.filter((x) => x.id !== c.id) }))}
                      aria-label="Remove clipping"
                      className="text-ink-3 hover:text-critical"
                    >
                      ✕
                    </button>
                  </span>
                </div>
                <div className="text-2xs text-ink-3 mt-1 flex flex-wrap gap-x-3 gap-y-0.5">
                  {c.asOf && <span>data as of {c.asOf}</span>}
                  <span>clipped {fmtClippedAt(c.clippedAt)}</span>
                  {c.source && (
                    <a href={c.source} target="_blank" rel="noopener noreferrer" className="text-link hover:text-accent-hover underline break-all">
                      {c.source}
                    </a>
                  )}
                </div>
                <textarea
                  defaultValue={c.note ?? ""}
                  placeholder="Your note (saved as you type)…"
                  rows={1}
                  onChange={(e) => {
                    const note = e.target.value.slice(0, 1000);
                    update((s) => ({
                      ...s,
                      items: s.items.map((x) => (x.id === c.id ? { ...x, note } : x)),
                    }));
                  }}
                  className="mt-2 w-full bg-surface-2 border border-edge rounded px-2 py-1.5 text-xs text-ink placeholder:text-ink-3 print:hidden"
                />
                {c.note && <p className="hidden print:block text-xs mt-1">Note: {c.note}</p>}
              </li>
            ))}
          </ol>

          <div className="flex items-center justify-between print:hidden">
            <p className="text-2xs text-ink-3">
              Clipped text is never rewritten; if the underlying data changes, the live page is
              the current record — your clip keeps its dateline.
            </p>
            <button
              onClick={() => {
                if (window.confirm(`Delete all ${store.items.length} clippings? This cannot be undone — export first if you need them.`)) {
                  update((s) => ({ ...s, items: [] }));
                }
              }}
              className="text-2xs text-ink-3 hover:text-critical underline shrink-0 ml-4"
            >
              Clear all
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function moveItem<T>(arr: T[], i: number, delta: number): T[] {
  const j = i + delta;
  if (j < 0 || j >= arr.length) return arr;
  const next = [...arr];
  [next[i], next[j]] = [next[j], next[i]];
  return next;
}
