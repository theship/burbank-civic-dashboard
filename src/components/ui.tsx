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

import { AS_OF } from "@/data/government";

export function SnapshotBadge({ asOf = AS_OF }: { asOf?: string }) {
  return (
    <span className="text-[10px] uppercase tracking-wider text-ink-3">
      snapshot · {asOf}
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

export type BarRow = {
  label: string;
  value: number;
  /** prior-period value: drawn as a hairline tick on the track */
  prev?: number;
  /** de-emphasize (e.g. non-elected candidates) */
  dim?: boolean;
  /** emphasize (e.g. the entity the chart is about) */
  mark?: boolean;
  /** small annotation after the value */
  note?: string;
};

/**
 * Single-series horizontal bar list (magnitude → bars, one hue, direct labels).
 * Thin marks, rounded data-end, hairline baseline, value labels in text ink.
 * Plain text semantics (a list of labeled values) so screen readers get
 * every row; `ruleAfter` draws a labeled hairline cutoff below row N (1-based).
 */
export function Bars({
  data,
  unit = "$M",
  accent = "var(--color-s1)",
  ruleAfter,
  ruleLabel,
  labelWidth = "9rem",
  valueFmt = (v: number) => v.toLocaleString(),
}: {
  data: BarRow[];
  unit?: string;
  accent?: string;
  ruleAfter?: number;
  ruleLabel?: string;
  labelWidth?: string;
  valueFmt?: (v: number) => string;
}) {
  const max = Math.max(1, ...data.map((d) => Math.max(d.value, d.prev ?? 0)));
  return (
    <ul className="flex flex-col gap-1.5 list-none m-0 p-0">
      {data.map((d, i) => (
        <li key={d.label} className="m-0 p-0">
          <div
            className="grid items-center gap-2 group"
            style={{ gridTemplateColumns: `${labelWidth} 1fr 4.5rem` }}
            title={`${d.label}: ${valueFmt(d.value)}${unit}${d.prev !== undefined ? ` (prior: ${valueFmt(d.prev)}${unit})` : ""}`}
          >
            <div
              className={`text-[12px] text-right leading-tight ${d.dim ? "text-ink-3" : d.mark ? "text-ink font-medium" : "text-ink-2"}`}
            >
              {d.label}
            </div>
            <div className="h-[14px] border-l border-axis relative">
              <div
                className={`h-full rounded-r-[4px] transition-opacity ${d.dim ? "opacity-40" : "opacity-90 group-hover:opacity-100"}`}
                style={{
                  width: `${Math.max((d.value / max) * 100, 1.5)}%`,
                  background: accent,
                }}
              />
              {d.prev !== undefined && (
                <div
                  aria-hidden
                  className="absolute top-[-2px] h-[18px] w-px bg-ink-2"
                  style={{ left: `${(d.prev / max) * 100}%` }}
                />
              )}
            </div>
            <div className={`text-[11px] tabular-nums ${d.dim ? "text-ink-3" : "text-ink-2"}`}>
              {valueFmt(d.value)}
              <span className="text-ink-3">{unit}</span>
              {d.note && <span className="text-ink-3"> {d.note}</span>}
            </div>
          </div>
          {ruleAfter === i + 1 && (
            <div
              className="grid items-center gap-2 mt-1.5"
              style={{ gridTemplateColumns: `${labelWidth} 1fr 4.5rem` }}
            >
              <span />
              <div className="border-t border-dashed border-axis relative">
                <span className="absolute -top-[0.05rem] left-1 -translate-y-full text-[9.5px] uppercase tracking-wider text-ink-3 bg-transparent">
                  {ruleLabel}
                </span>
              </div>
              <span />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

/**
 * A 100% yes/no bar for a ballot measure, against a 50% gridline.
 * Outcome is data, not a hazard: neutral encoding (yes = series blue,
 * no = axis gray), pass/fail stated in text.
 */
export function MeasureBar({ yesPct }: { yesPct: number }) {
  return (
    <div className="mt-1.5">
      <div className="relative h-[10px] rounded-[3px] overflow-hidden bg-axis/60">
        <div
          className="absolute inset-y-0 left-0 rounded-l-[3px]"
          style={{ width: `${yesPct}%`, background: "var(--color-s1)" }}
        />
        <div className="absolute inset-y-0 left-1/2 w-px bg-ink/70" aria-hidden />
      </div>
      <div className="flex justify-between text-[10px] text-ink-3 mt-0.5">
        <span>yes {yesPct.toFixed(1)}%</span>
        <span aria-hidden>50%</span>
        <span>no {(100 - yesPct).toFixed(1)}%</span>
      </div>
    </div>
  );
}

import { TIMELINE, LANES, type TimelineEvent } from "@/data/timeline";

function fmtTimelineDate(e: TimelineEvent): string {
  const [y, m, d] = e.date.split("-").map(Number);
  const mon = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1];
  return e.approx ? `~${mon} ${y}` : `${mon} ${d}, ${y}`;
}

/**
 * Merged vertical timeline: past above the "today" rule, future below,
 * four lanes encoded by a colored dot + text label (never color alone).
 */
export function Timeline({ todayYmd }: { todayYmd: string }) {
  const events = [...TIMELINE].sort((a, b) => a.date.localeCompare(b.date));
  const firstFuture = events.findIndex((e) => e.date >= todayYmd);
  const nextKeys = events.filter((e) => e.date >= todayYmd && e.key).slice(0, 3);
  const daysUntil = (ymd: string) => {
    const ms = Date.parse(`${ymd}T12:00:00-08:00`) - Date.parse(`${todayYmd}T12:00:00-08:00`);
    return Math.round(ms / 86400000);
  };
  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-3">
        {nextKeys.map((e) => (
          <span
            key={e.date + e.title}
            className="inline-flex items-center gap-1.5 text-[11px] bg-surface-2 border border-edge rounded px-2 py-1"
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: LANES[e.lane].color }} aria-hidden />
            <span className="font-medium">{e.approx ? "~" : ""}{daysUntil(e.date)} days</span>
            <span className="text-ink-2">· {e.title}</span>
          </span>
        ))}
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 mb-2">
        {Object.values(LANES).map((l) => (
          <span key={l.label} className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-ink-3">
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: l.color }} aria-hidden />
            {l.label}
          </span>
        ))}
      </div>
      <ol className="list-none m-0 p-0 border-l border-grid ml-1.5">
        {events.map((e, i) => (
          <li key={e.date + e.title} className="m-0 p-0">
            {i === (firstFuture === -1 ? events.length : firstFuture) && (
              <div className="flex items-center gap-2 my-2 -ml-1.5">
                <span className="w-3 h-px bg-ink" aria-hidden />
                <span className="text-[10px] uppercase tracking-[0.15em] text-ink font-semibold">today</span>
                <span className="flex-1 h-px bg-ink/40" aria-hidden />
              </div>
            )}
            <div className="relative pl-4 pb-2.5">
              <span
                className="absolute left-[-3.5px] top-[5px] w-[7px] h-[7px] rounded-full"
                style={{ background: LANES[e.lane].color }}
                aria-hidden
              />
              <div className="text-[12.5px] leading-snug">
                <span className="text-ink-3 tabular-nums">{fmtTimelineDate(e)}</span>{" "}
                <span className={e.date >= todayYmd ? "font-medium" : ""}>{e.title}</span>{" "}
                <span className="text-[10px] uppercase tracking-wider text-ink-3">{LANES[e.lane].label}</span>{" "}
                {e.src && <Src href={e.src} />}
              </div>
              {e.detail && <div className="text-[11.5px] text-ink-3 leading-snug">{e.detail}</div>}
            </div>
          </li>
        ))}
      </ol>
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
