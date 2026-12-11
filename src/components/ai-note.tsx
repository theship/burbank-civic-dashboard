"use client";

/**
 * First-visit AI-experiment disclosure (owner decision 2026-12-13): every new
 * reader sees it once, deliberately; after dismissal the permanent footer
 * paragraph carries the same statement. Dismissal lives in localStorage, like
 * clippings — if storage is blocked we show nothing rather than nag on every
 * load.
 */
import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "bc:ai-note:v1";

export function AiNoteBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(KEY)) setShow(true);
    } catch {
      /* storage blocked — the footer still carries the disclosure */
    }
  }, []);

  if (!show) return null;

  const dismiss = () => {
    try {
      window.localStorage.setItem(KEY, new Date().toISOString());
    } catch {
      /* ignore: dismissal just won't persist */
    }
    setShow(false);
  };

  return (
    <div
      role="region"
      aria-label="About this experiment"
      className="print:hidden bg-surface-2 border-b border-edge"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-2 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs text-ink-2">
        <p className="min-w-0">
          This site is an experiment in using AI for social good. We fully
          intend to do no harm, and we can&apos;t guarantee that a frontier AI
          model will perform consistently according to our guidelines.{" "}
          <Link href="/trust" className="underline hover:text-accent-hover">
            Read how we work
          </Link>
          .
        </p>
        <button
          onClick={dismiss}
          className="ml-auto shrink-0 underline text-ink-3 hover:text-accent-hover"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}
