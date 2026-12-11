import type { ReactNode } from "react";
import Link from "next/link";
import { AS_OF } from "@/data/government";
import { ClipButton } from "@/components/clip";

/* ------------------------------------------------------------------ */
/* Citation link — every sourced fact gets one.                        */
/* ------------------------------------------------------------------ */
/** Plain text with any http(s) URL rendered as a clickable link. */
export function LinkifyText({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s]+)/g);
  return (
    <>
      {parts.map((part, i) =>
        /^https?:\/\//.test(part) ? (
          <a
            key={i}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link underline break-all hover:text-accent-hover"
          >
            {part.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
          </a>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function Src({ href, label = "source" }: { href: string; label?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-2xs uppercase tracking-wider text-link/80 hover:text-accent-hover underline decoration-link/30 hover:decoration-accent-hover underline-offset-2 whitespace-nowrap"
    >
      {label} ↗
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Freshness vocabulary (design-system addendum §4): one labeled pill  */
/* per panel header — glyph + word + dateline, never color alone.      */
/* ------------------------------------------------------------------ */
export type Freshness =
  | { state: "live"; detail: string } // "county feed"
  | { state: "auto"; detail: string } // "15 min"
  | { state: "snapshot"; asOf?: string }
  | { state: "awaiting"; detail: string } // "Dec 14 reorganization"
  | { state: "check"; detail?: string }
  | { state: "off"; detail: string }; // feed down — linking out

export function FreshPill({ f }: { f: Freshness }) {
  const base =
    "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-2xs uppercase tracking-wider whitespace-nowrap";
  switch (f.state) {
    case "live":
      return (
        <span className={`${base} bg-good-muted text-good`} title="Fetched from the source feed on every view (cached ≤15 min).">
          <span className="w-1.5 h-1.5 rounded-full bg-good-fill" aria-hidden />
          live · {f.detail}
        </span>
      );
    case "auto":
      return (
        <span className={`${base} bg-accent-muted text-accent-hover`} title="Refreshed automatically on a schedule.">
          <span aria-hidden>↻</span> auto · {f.detail}
        </span>
      );
    case "snapshot":
      return (
        <span className={`${base} bg-surface-2 text-ink-2`} title="Researched by hand and dated; changes only when re-verified.">
          snapshot · {f.asOf ?? AS_OF}
        </span>
      );
    case "awaiting":
      return (
        <span className={`${base} bg-warning-muted text-warning`} title="Correct today; a known upcoming event will change it.">
          <span className="glyph" aria-hidden>◔</span> awaiting · {f.detail}
        </span>
      );
    case "check":
      return (
        <span className={`${base} bg-warning-muted text-warning border border-dashed border-warning-edge`} title="Could not be verified against a primary source yet.">
          <span className="glyph" aria-hidden>⚠</span> needs check{f.detail ? ` · ${f.detail}` : ""}
        </span>
      );
    case "off":
      return (
        <span className={`${base} bg-surface-2 text-ink-3`} title="The live feed is unreachable right now; links go to the official source.">
          offline · {f.detail}
        </span>
      );
  }
}

/** The legend strip that teaches the pills (rendered on the Desk + footer). */
export function FreshnessLegend() {
  const items: { f: Freshness; what: string }[] = [
    { f: { state: "live", detail: "feed" }, what: "pulled from the source on view" },
    { f: { state: "auto", detail: "hourly" }, what: "refreshed on a schedule" },
    { f: { state: "snapshot" }, what: "hand-researched, dated in place" },
    { f: { state: "awaiting", detail: "a known date" }, what: "will change on a known date" },
    { f: { state: "check" }, what: "not yet verified at a primary source" },
  ];
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
      {items.map((i, n) => (
        <span key={n} className="inline-flex items-center gap-1.5 text-2xs text-ink-3">
          <FreshPill f={i.f} /> {i.what}
        </span>
      ))}
    </div>
  );
}

/* Back-compat shims (old call sites migrate during the page rework). */
export function LiveBadge({ ok = true }: { ok?: boolean }) {
  return <FreshPill f={ok ? { state: "live", detail: "feed" } : { state: "off", detail: "linking out" }} />;
}
export function SnapshotBadge({ asOf = AS_OF }: { asOf?: string }) {
  return <FreshPill f={{ state: "snapshot", asOf }} />;
}

/* ------------------------------------------------------------------ */
/* Panel — r2 spacing (20px padding), 18px titles, anchorable.         */
/* ------------------------------------------------------------------ */
/** Panel ids with a large-print route at /panel/[id]. */
const LARGE_PANELS = new Set([
  "brief",
  "orbit",
  "scoreboard",
  "in-charge",
  "election",
  "money",
  "accountability",
  "timeline",
]);

export function Panel({
  id,
  title,
  kicker,
  right,
  children,
  className = "",
}: {
  id?: string;
  title: string;
  kicker?: string;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`bg-surface border border-edge rounded-lg p-5 flex flex-col gap-4 shadow-[var(--shadow-card)] min-w-0 ${className}`}
    >
      <header className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1.5">
        <div className="min-w-0">
          {kicker && (
            <div className="text-xs uppercase tracking-[0.15em] text-ink-3">{kicker}</div>
          )}
          <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        </div>
        <span className="flex items-center gap-2.5">
          {right}
          {id && <ClipButton title={title} fragment={id} compact />}
          {id && LARGE_PANELS.has(id) && (
            <Link
              href={`/panel/${id}`}
              className="text-2xs uppercase tracking-wider text-ink-3 hover:text-accent-hover whitespace-nowrap"
              title="Open this panel as a large-print card"
            >
              ⤢ large
            </Link>
          )}
        </span>
      </header>
      {children}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Tile — 21px values; values never truncate (step down via CSS).      */
/* ------------------------------------------------------------------ */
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
    <div className="bg-surface-2 border border-edge rounded-md px-3 py-2.5 flex flex-col gap-1 min-w-0">
      <div className="text-xs text-ink-2 leading-tight">{label}</div>
      <div
        className={`text-xl max-2xs:text-lg font-semibold tracking-tight tabular-nums ${bad ? "text-serious" : "text-ink"}`}
      >
        {value}
      </div>
      {note && <div className="text-2xs text-ink-3 leading-snug">{note}</div>}
      {src && <Src href={src} />}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Bars — containment-safe: grid [label] minmax(0,1fr) max-content;    */
/* notes move UNDER the row (metadata line), never widen the value     */
/* cell; dim = solid gray fill (--color-dim), label ink-3; stacks      */
/* label-over-track below sm.                                          */
/* ------------------------------------------------------------------ */
export type BarRow = {
  label: string;
  value: number;
  /** prior-period value: hairline tick on the track */
  prev?: number;
  /** de-emphasize (non-winners — "the status quo is gray") */
  dim?: boolean;
  /** emphasize (the entity the chart is about) */
  mark?: boolean;
  /** annotation, rendered under the row as metadata */
  note?: string;
};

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
    <ul className="flex flex-col gap-2 list-none m-0 p-0">
      {data.map((d, i) => (
        <li key={d.label} className="m-0 p-0 min-w-0">
          <div
            className="sm:grid flex flex-col items-start sm:items-center gap-x-2 gap-y-0.5 group"
            style={{ gridTemplateColumns: `${labelWidth} minmax(0,1fr) max-content` }}
            title={`${d.label}: ${valueFmt(d.value)}${unit}${d.prev !== undefined ? ` (prior: ${valueFmt(d.prev)}${unit})` : ""}`}
          >
            <div
              className={`text-sm sm:text-right leading-tight min-w-0 ${d.dim ? "text-ink-3" : d.mark ? "text-ink font-medium" : "text-ink-2"}`}
            >
              {d.label}
            </div>
            <div className="h-[14px] border-l border-axis relative w-full self-stretch sm:self-auto">
              <div
                className="h-full rounded-r-[4px] transition-opacity opacity-90 group-hover:opacity-100"
                style={{
                  width: `${Math.max((d.value / max) * 100, 1.5)}%`,
                  background: d.dim ? "var(--color-dim)" : accent,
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
            <div className={`text-xs tabular-nums whitespace-nowrap ${d.dim ? "text-ink-3" : "text-ink-2"}`}>
              {valueFmt(d.value)}
              <span className="text-ink-3">{unit}</span>
            </div>
          </div>
          {d.note && (
            <div
              className="sm:grid hidden"
              style={{ gridTemplateColumns: `${labelWidth} minmax(0,1fr)` }}
            >
              <span />
              <span className="text-2xs text-ink-3">{d.note}</span>
            </div>
          )}
          {d.note && <div className="sm:hidden text-2xs text-ink-3">{d.note}</div>}
          {ruleAfter === i + 1 && (
            <div
              className="sm:grid flex items-center gap-2 mt-2"
              style={{ gridTemplateColumns: `${labelWidth} minmax(0,1fr) max-content` }}
            >
              <span className="hidden sm:block" />
              <div className="border-t border-dashed border-axis relative w-full pt-0.5">
                <span className="text-2xs uppercase tracking-wider text-ink-3 bg-transparent">
                  {ruleLabel}
                </span>
              </div>
              <span className="hidden sm:block" />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* MeasureBar — yes/no against the 50% line; neutral encoding.         */
/* ------------------------------------------------------------------ */
export function MeasureBar({ yesPct }: { yesPct: number }) {
  return (
    <div className="mt-1.5">
      <div className="relative h-[10px] rounded-[3px] overflow-hidden bg-grid">
        <div
          className="absolute inset-y-0 left-0 rounded-l-[3px]"
          style={{ width: `${yesPct}%`, background: "var(--color-s1)" }}
        />
        <div className="absolute inset-y-0 left-1/2 w-px bg-ink/50" aria-hidden />
      </div>
      <div className="flex justify-between text-2xs text-ink-3 mt-0.5">
        <span>yes {yesPct.toFixed(1)}%</span>
        <span aria-hidden>50%</span>
        <span>no {(100 - yesPct).toFixed(1)}%</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Timeline — merged vertical timeline, four lanes, today rule.        */
/* ------------------------------------------------------------------ */
import { TIMELINE, LANES, type TimelineEvent } from "@/data/timeline";

function fmtTimelineDate(e: TimelineEvent): string {
  const [y, m, d] = e.date.split("-").map(Number);
  const mon = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1];
  return e.approx ? `~${mon} ${y}` : `${mon} ${d}, ${y}`;
}

export function Timeline({ todayYmd }: { todayYmd: string }) {
  const events = [...TIMELINE].sort((a, b) => a.date.localeCompare(b.date));
  const firstFuture = events.findIndex((e) => e.date >= todayYmd);
  const nextKeys = events.filter((e) => e.date >= todayYmd && e.key).slice(0, 3);
  const daysUntil = (ymd: string) => {
    const ms = Date.parse(`${ymd}T12:00:00-08:00`) - Date.parse(`${todayYmd}T12:00:00-08:00`);
    return Math.round(ms / 86400000);
  };
  return (
    <div className="min-w-0">
      <div className="flex flex-wrap gap-2 mb-3">
        {nextKeys.map((e) => (
          <span
            key={e.date + e.title}
            className="inline-flex items-center gap-1.5 text-xs bg-surface-2 border border-edge rounded px-2 py-1 min-w-0"
          >
            <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: LANES[e.lane].color }} aria-hidden />
            <span className="font-medium whitespace-nowrap">{e.approx ? "~" : ""}{daysUntil(e.date)} days</span>
            <span className="text-ink-2 min-w-0">· {e.title}</span>
          </span>
        ))}
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 mb-2">
        {Object.values(LANES).map((l) => (
          <span key={l.label} className="inline-flex items-center gap-1.5 text-2xs uppercase tracking-wider text-ink-3">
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
                <span className="text-2xs uppercase tracking-[0.15em] text-ink font-semibold">today</span>
                <span className="flex-1 h-px bg-ink/30" aria-hidden />
              </div>
            )}
            <div className="relative pl-4 pb-3">
              <span
                className="absolute left-[-3.5px] top-[5px] w-[7px] h-[7px] rounded-full"
                style={{ background: LANES[e.lane].color }}
                aria-hidden
              />
              <div className="text-sm leading-snug">
                <span className="text-ink-3 tabular-nums">{fmtTimelineDate(e)}</span>{" "}
                <span className={e.date >= todayYmd ? "font-medium" : ""}>{e.title}</span>{" "}
                <span className="text-2xs uppercase tracking-wider text-ink-3">{LANES[e.lane].label}</span>{" "}
                {e.src && <Src href={e.src} />}
              </div>
              {e.detail && <div className="text-xs text-ink-3 leading-snug">{e.detail}</div>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Status chips — reserved status colors, icon + label always.         */
/* ------------------------------------------------------------------ */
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
      className="inline-flex items-center gap-1 text-xs font-medium whitespace-nowrap"
      style={{ color: s.color }}
    >
      <span aria-hidden>{s.icon}</span>
      {label}
    </span>
  );
}

/** "Separate agency" — a muted chip, not a series-color fill (AA fix). */
export function SeparateAgency() {
  return (
    <span
      className="inline-flex items-center rounded px-1.5 py-0.5 text-2xs uppercase tracking-wider bg-serious-muted align-middle"
      style={{ color: "var(--color-serious-text)" }}
      title="A different government with its own elected board — not the City of Burbank."
    >
      separate agency
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Retrieving state — skeleton in the shape of content + status line.  */
/* (The honesty voice: says what it is doing; fails soft to links.)    */
/* ------------------------------------------------------------------ */
export function Retrieving({ label, rows = 3 }: { label: string; rows?: number }) {
  return (
    <div aria-live="polite" className="flex flex-col gap-2">
      <span className="pending text-xs">
        <span className="glyph" aria-hidden>⋯</span> {label}
      </span>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-3.5 rounded bg-surface-2 animate-pulse" style={{ width: `${88 - i * 14}%` }} aria-hidden />
      ))}
    </div>
  );
}
