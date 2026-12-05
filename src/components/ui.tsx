import type { ReactNode } from "react";

/** Citation link — every sourced fact gets one. */
export function Src({ href, label = "source" }: { href: string; label?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-[10px] uppercase tracking-wider text-ink-3 hover:text-s1 whitespace-nowrap"
    >
      {label} ↗
    </a>
  );
}

export function Panel({
  title,
  kicker,
  right,
  children,
  className = "",
}: {
  title: string;
  kicker?: string;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`bg-surface border border-edge rounded-lg p-4 flex flex-col gap-3 ${className}`}
    >
      <header className="flex items-baseline justify-between gap-3">
        <div>
          {kicker && (
            <div className="text-[10px] uppercase tracking-[0.15em] text-ink-3">
              {kicker}
            </div>
          )}
          <h2 className="text-[15px] font-semibold tracking-tight">{title}</h2>
        </div>
        {right}
      </header>
      {children}
    </section>
  );
}

export function LiveBadge({ ok = true }: { ok?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-ink-2">
      <span
        className={`inline-block w-1.5 h-1.5 rounded-full ${ok ? "bg-good" : "bg-axis"}`}
        aria-hidden
      />
      {ok ? "live" : "offline · linking out"}
    </span>
  );
}

export function SnapshotBadge() {
  return (
    <span className="text-[10px] uppercase tracking-wider text-ink-3">
      snapshot · Dec 4, 2026
    </span>
  );
}

export function Tile({
  label,
  value,
  note,
  bad,
  src,
}: {
  label: string;
  value: string;
  note?: string;
  bad?: boolean;
  src?: string;
}) {
  return (
    <div className="bg-surface-2 border border-edge rounded-md px-3 py-2.5 flex flex-col gap-0.5 min-w-0">
      <div className="text-[11px] text-ink-2 leading-tight">{label}</div>
      <div
        className={`text-xl font-semibold tracking-tight ${bad ? "text-serious" : "text-ink"}`}
      >
        {value}
      </div>
      {note && <div className="text-[11px] text-ink-3 leading-snug">{note}</div>}
      {src && <Src href={src} />}
    </div>
  );
}

/**
 * Single-series horizontal bar list (magnitude → bars, one hue, direct labels).
 * Thin marks, rounded data-end, hairline baseline, value labels in text ink.
 */
export function Bars({
  data,
  unit = "$M",
  accent = "var(--color-s1)",
}: {
  data: { label: string; value: number; mark?: boolean }[];
  unit?: string;
  accent?: string;
}) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <div className="flex flex-col gap-1.5" role="img" aria-label="bar chart">
      {data.map((d) => (
        <div
          key={d.label}
          className="grid grid-cols-[9rem_1fr_3.5rem] items-center gap-2 group"
          title={`${d.label}: ${d.value}${unit}`}
        >
          <div className="text-[12px] text-ink-2 truncate text-right">
            {d.label}
          </div>
          <div className="h-[14px] border-l border-axis relative">
            <div
              className="h-full rounded-r-[4px] opacity-90 group-hover:opacity-100 transition-opacity"
              style={{
                width: `${Math.max((d.value / max) * 100, 1.5)}%`,
                background: accent,
              }}
            />
          </div>
          <div className="text-[11px] text-ink-2 tabular-nums">
            {d.value.toLocaleString()}
            <span className="text-ink-3">{unit}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

const STATUS_STYLES: Record<string, { color: string; icon: string }> = {
  done: { color: "var(--color-good)", icon: "✓" },
  active: { color: "var(--color-s1)", icon: "●" },
  draft: { color: "var(--color-warning)", icon: "◐" },
  contested: { color: "var(--color-serious)", icon: "⚠" },
};

export function StatusChip({ status, label }: { status: string; label: string }) {
  const s = STATUS_STYLES[status] ?? STATUS_STYLES.active;
  return (
    <span
      className="inline-flex items-center gap-1 text-[11px] font-medium whitespace-nowrap"
      style={{ color: s.color }}
    >
      <span aria-hidden>{s.icon}</span>
      {label}
    </span>
  );
}
