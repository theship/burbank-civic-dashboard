"use client";

/** ⬇ Download as PDF — the browser's own print dialog (⌘P is the no-JS path). */
export function PrintButton() {
  return (
    <span className="inline-flex flex-wrap items-baseline gap-2 print:hidden">
      <button
        onClick={() => window.print()}
        className="text-xs bg-link text-page rounded px-2.5 py-1 hover:bg-accent-hover"
      >
        ⬇ Download as PDF
      </button>
      <span className="text-2xs text-ink-3">Your browser&apos;s print dialog — choose “Save as PDF.”</span>
    </span>
  );
}
