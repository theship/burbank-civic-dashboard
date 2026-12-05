/**
 * HeroTime — design prototype for the "Civic Orbit" hero (see ../hero-time-viz.md).
 *
 * Self-contained: imports nothing but React. Sample data below mirrors the real
 * shapes in src/data/timeline.ts, src/data/finances.ts, src/data/calendar.ts and
 * src/data/outcomes.ts; in production the component takes those modules plus
 * todayPacificYmd() and renders on the server (no hooks, no state).
 *
 * Light-theme tokens assumed (GitHub-Primer-like): --color-s1..s4, --color-ink,
 * --color-ink-2/3, --color-edge, --color-serious, --color-good.
 */
import * as React from "react";

/* ---------------------------------------------------------------- sample data */

type Lane = "election" | "money" | "plans" | "accountability";

const LANES: Record<Lane, { label: string; color: string }> = {
  election: { label: "Elections", color: "var(--color-s1)" },
  money: { label: "Money", color: "var(--color-s4)" },
  plans: { label: "Plans", color: "var(--color-s3)" },
  accountability: { label: "Accountability", color: "var(--color-s2)" },
};

type TimelineEvent = {
  date: string; // ISO; approx dates use the 1st + approx: true
  approx?: boolean;
  lane: Lane;
  title: string;
  detail?: string;
  src?: string;
  key?: boolean;
};

const TIMELINE: TimelineEvent[] = [
  { date: "2026-10-13", lane: "plans", title: "New airport terminal opens (~$1.2–1.3B)", src: "https://airlinegeeks.com/2026/10/14/hollywood-burbank-opens-new-1-3b-terminal/" },
  { date: "2026-11-03", lane: "election", title: "Election: Perez, Van Gorder, Southerland win; C ✓ CC ✓ CD ✕", src: "https://results.lavote.gov/text-results/4348" },
  { date: "2026-11-27", lane: "election", title: "County certifies the final election results", src: "https://content.lavote.gov/docs/rrcc/documents/22-20261127_certified-results.pdf" },
  { date: "2026-12-08", lane: "election", title: "Council meeting expected to accept the certified results", key: true, src: "https://burbank.granicus.com/ViewPublisher.php?view_id=6" },
  { date: "2026-12-14", lane: "election", title: "New council sworn in; mayor & vice mayor chosen", key: true, src: "https://www.burbankca.gov/web/city-council-office/meetings" },
  { date: "2027-01-01", lane: "money", title: "Hotel tax to 12%; electric +9.9% and water +14% rate steps", key: true, src: "https://www.burbankca.gov/tot-measure" },
  { date: "2027-03-01", approx: true, lane: "plans", title: "Rent-cap ordinance expected back before the new council" },
  { date: "2027-04-30", lane: "money", title: "FY 2027-28 proposed budget released (~Apr 30)", src: "https://www.burbankca.gov/web/financial-services" },
  { date: "2027-06-01", approx: true, lane: "plans", title: "Specific-plan adoption votes expected (Downtown TOD, Media District…)", src: "https://ceqanet.lci.ca.gov/2021050436" },
  // beyond the 9-month runway → FURTHER OUT + dashed rim markers
  { date: "2027-10-13", lane: "plans", title: "Old airport terminal demolition deadline", src: "https://airlinegeeks.com/2026/10/14/hollywood-burbank-opens-new-1-3b-terminal/" },
  { date: "2028-11-07", approx: true, lane: "election", title: "Next council election (Anthony and Rizzotti seats)", key: true, src: "https://www.burbankca.gov/Elections" },
];

/** matches DEFICIT_ARC in src/data/finances.ts */
const DEFICIT_ARC = [
  { label: "FY 25-26", value: 0.5, note: "at adoption" },
  { label: "FY 26-27", value: -2.7, note: "adopted" },
  { label: "FY 28-29", value: -3.2, note: "city projection" },
];

/** matches the RHNA entry in src/data/outcomes.ts RISK_TILES */
const RHNA = {
  deliveredPct: 20.6,
  cycleElapsedPct: 64,
  src: "https://data.ca.gov/dataset/rhna-progress-report",
};

/** recurring anchors distilled from YEAR_CYCLE (src/data/calendar.ts) — always drawn */
const RHYTHM: { md: string; label: string }[] = [
  { md: "01-01", label: "New BWP rates take effect; council goal-setting" },
  { md: "02-15", label: "Mid-year budget review" },
  { md: "04-30", label: "Proposed budget released (~Apr 30)" },
  { md: "06-02", label: "Budget public hearing & adoption" },
  { md: "07-01", label: "Fiscal year starts" },
  { md: "08-10", label: "Candidate filing closes (election years)" },
  { md: "11-03", label: "Election Day (even years)" },
  { md: "12-14", label: "Council reorganization (mid-Dec)" },
];

/** frozen for the prototype; production uses todayPacificYmd() */
const TODAY = "2026-12-05";

/* ---------------------------------------------------------------- geometry */

const SIZE = 440;
const C = SIZE / 2;
const R_RING = 196; // month ring
const R_RIM = 205; // further-out markers
const LANE_R: Record<Lane, number> = { election: 170, money: 148, plans: 126, accountability: 104 };
const WAKE_DAYS = 90; // past window
const AHEAD_DAYS = 275; // future runway (90 + 275 ≈ one unambiguous year)

const DAY = 86400000;
const parse = (ymd: string) => Date.parse(`${ymd}T12:00:00Z`);
const daysFromToday = (ymd: string) => Math.round((parse(ymd) - parse(TODAY)) / DAY);

function angleFor(ymd: string): number {
  const d = new Date(parse(ymd));
  const start = Date.UTC(d.getUTCFullYear(), 0, 1);
  const doy = Math.floor((parse(ymd) - start) / DAY); // 0-based
  return (doy / 365) * 360; // Jan 1 at 12 o'clock, clockwise
}
const pt = (r: number, deg: number): [number, number] => {
  const a = (deg * Math.PI) / 180;
  return [C + r * Math.sin(a), C - r * Math.cos(a)];
};
/** annular sector from a0 to a1 (clockwise), for the 90-day wake */
function sectorPath(rOut: number, rIn: number, a0: number, a1: number): string {
  const sweep = (a1 - a0 + 360) % 360;
  const large = sweep > 180 ? 1 : 0;
  const [x0, y0] = pt(rOut, a0);
  const [x1, y1] = pt(rOut, a1);
  const [x2, y2] = pt(rIn, a1);
  const [x3, y3] = pt(rIn, a0);
  return `M${x0} ${y0} A${rOut} ${rOut} 0 ${large} 1 ${x1} ${y1} L${x2} ${y2} A${rIn} ${rIn} 0 ${large} 0 ${x3} ${y3} Z`;
}

const fmt = (ymd: string, approx?: boolean) => {
  const [y, m, d] = ymd.split("-").map(Number);
  const mon = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1];
  return approx ? `~${mon} ${y}` : `${mon} ${d}, ${y}`;
};
const chip = (days: number, approx?: boolean) =>
  days === 0 ? "today" : days > 0 ? `in ${approx ? "~" : ""}${days} days` : `${-days} days ago`;

/* ---------------------------------------------------------------- component */

export default function HeroTime() {
  const events = [...TIMELINE].sort((a, b) => a.date.localeCompare(b.date));
  const windowed = events.filter((e) => {
    const d = daysFromToday(e.date);
    return d >= -WAKE_DAYS && d <= AHEAD_DAYS;
  });
  const past = windowed.filter((e) => daysFromToday(e.date) < 0);
  const next = windowed.filter((e) => daysFromToday(e.date) >= 0);
  const furtherOut = events.filter((e) => daysFromToday(e.date) > AHEAD_DAYS);
  const target = next.find((e) => e.key) ?? next[0];
  const todayAngle = angleFor(TODAY);
  const wakeStart = angleFor(new Date(parse(TODAY) - WAKE_DAYS * DAY).toISOString().slice(0, 10));
  const balanceNow = DEFICIT_ARC[1]; // current FY
  const arcMax = Math.max(...DEFICIT_ARC.map((p) => Math.abs(p.value)));
  const [hx, hy] = pt(R_RING, todayAngle);

  return (
    <section className="bg-surface border border-edge rounded-lg p-4 flex flex-col gap-3">
      <style>{`
        @keyframes ht-sweep { from { transform: rotate(-30deg); } to { transform: rotate(0deg); } }
        @keyframes ht-halo { 0% { opacity:.5; transform: scale(1);} 100% { opacity:0; transform: scale(1.4);} }
        .ht-hand { transform-origin: ${C}px ${C}px; animation: ht-sweep .8s cubic-bezier(.2,.8,.2,1) both; }
        .ht-halo { transform-box: fill-box; transform-origin: center; animation: ht-halo 2.8s ease-out infinite; }
        .ht-dot { transition: r .12s ease; }
        .ht-row:hover + * {} /* reserved */
        @media (prefers-reduced-motion: reduce) {
          .ht-hand { animation: none; }
          .ht-halo { animation: none; opacity:.25; transform:none; }
        }
      `}</style>

      <header className="flex items-baseline justify-between gap-3">
        <div>
          <div className="text-[10px] uppercase tracking-[0.15em] text-ink-3">
            Past 90 days · next 9 months · every mark cited
          </div>
          <h2 className="text-[15px] font-semibold tracking-tight">The civic year</h2>
        </div>
        <span className="text-[10px] uppercase tracking-wider text-ink-3">as of {fmt(TODAY)}</span>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(320px,440px)_1fr] items-start">
        {/* ------------------------------------------------ wheel (decorative; rail is the text equivalent) */}
        <div className="relative mx-auto w-full max-w-[440px]">
          <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="w-full h-auto block" aria-hidden="true">
            {/* wake: the past 90 days */}
            <path d={sectorPath(R_RING, 92, wakeStart, todayAngle)} fill="var(--color-s1)" opacity={0.07} />
            {/* month ring + lane tracks */}
            <circle cx={C} cy={C} r={R_RING} fill="none" stroke="var(--color-edge)" />
            {(Object.keys(LANE_R) as Lane[]).map((l) => (
              <circle key={l} cx={C} cy={C} r={LANE_R[l]} fill="none" stroke="var(--color-edge)" strokeDasharray="1 3" opacity={0.8} />
            ))}
            {/* month ticks + letters */}
            {Array.from({ length: 12 }, (_, m) => {
              const a = (m / 12) * 360;
              const [x0, y0] = pt(R_RING - 4, a);
              const [x1, y1] = pt(R_RING, a);
              const [lx, ly] = pt(R_RING + 13, a + 15);
              return (
                <g key={m}>
                  <line x1={x0} y1={y0} x2={x1} y2={y1} stroke="var(--color-ink-3)" strokeWidth={1} opacity={0.6} />
                  <text x={lx} y={ly} fontSize={10} fill="var(--color-ink-3)" textAnchor="middle" dominantBaseline="central">
                    {"JFMAMJJASOND"[m]}
                  </text>
                </g>
              );
            })}
            {/* rhythm ticks (recurring anchors — the wheel is never empty) */}
            {RHYTHM.map((r) => {
              const a = angleFor(`2026-${r.md}`);
              const [x0, y0] = pt(R_RING - 7, a);
              const [x1, y1] = pt(R_RING + 1, a);
              return (
                <line key={r.md} x1={x0} y1={y0} x2={x1} y2={y1} stroke="var(--color-ink-2)" strokeWidth={1.5} opacity={0.5}>
                  <title>{`recurring: ${r.label}`}</title>
                </line>
              );
            })}
            {/* further-out rim markers (beyond the 9-month runway) */}
            {furtherOut.map((e) => {
              const [x, y] = pt(R_RIM, angleFor(e.date));
              return (
                <circle key={e.date + e.title} cx={x} cy={y} r={3.5} fill="none" stroke={LANES[e.lane].color} strokeDasharray="2 2" strokeWidth={1.2}>
                  <title>{`${fmt(e.date, e.approx)} — ${e.title} · ${LANES[e.lane].label} (beyond the 9-month window)`}</title>
                </circle>
              );
            })}
            {/* event dots on lane tracks */}
            {windowed.map((e) => {
              const d = daysFromToday(e.date);
              const a = angleFor(e.date);
              const [x, y] = pt(LANE_R[e.lane], a);
              return (
                <g key={e.date + e.title} data-date={e.date} opacity={d < 0 ? 0.45 : 1}>
                  {e.key && d >= 0 && (
                    <circle className="ht-halo" cx={x} cy={y} r={9} fill="none" stroke={LANES[e.lane].color} strokeWidth={1.5} />
                  )}
                  <circle
                    className="ht-dot"
                    cx={x}
                    cy={y}
                    r={4.5}
                    fill={LANES[e.lane].color}
                    stroke="var(--color-surface, #fff)"
                    strokeWidth={1}
                    strokeDasharray={e.approx ? "2 2" : undefined}
                  >
                    <title>{`${fmt(e.date, e.approx)} — ${e.title} · ${LANES[e.lane].label} · ${chip(d, e.approx)}`}</title>
                  </circle>
                </g>
              );
            })}
            {/* now-hand */}
            <g className="ht-hand">
              <line x1={C} y1={C} x2={hx} y2={hy} stroke="var(--color-ink)" strokeWidth={1.5} />
              <circle cx={hx} cy={hy} r={3} fill="var(--color-ink)" />
            </g>
            <circle cx={C} cy={C} r={88} fill="var(--color-surface, #fff)" stroke="var(--color-edge)" />
          </svg>

          {/* hub overlay (HTML for typography) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
            <div className="text-center w-[150px]">
              <div className="text-[10px] uppercase tracking-wider text-ink-3">{fmt(TODAY)}</div>
              {target && (
                <>
                  <div className="text-[26px] leading-none font-bold tracking-tight text-ink mt-0.5">
                    {target.approx ? "~" : ""}
                    {daysFromToday(target.date)}
                    <span className="text-[12px] font-medium text-ink-2"> days</span>
                  </div>
                  <div className="text-[10.5px] text-ink-2 leading-tight mt-0.5">
                    to {target.title.length > 44 ? target.title.slice(0, 42) + "…" : target.title}
                  </div>
                </>
              )}
              <div className={`text-[11px] font-semibold tabular-nums mt-1.5 ${balanceNow.value < 0 ? "text-serious" : "text-ink"}`}>
                recurring balance {balanceNow.value > 0 ? "+" : "−"}${Math.abs(balanceNow.value).toFixed(1)}M
              </div>
            </div>
          </div>

          {/* legend — never color alone */}
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-2">
            {(Object.keys(LANES) as Lane[]).map((l) => (
              <span key={l} className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-ink-3">
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: LANES[l].color }} aria-hidden />
                {LANES[l].label}
              </span>
            ))}
            <span className="text-[10px] uppercase tracking-wider text-ink-3">· dashed = approximate</span>
          </div>
        </div>

        {/* ------------------------------------------------ rail: the accessible text equivalent */}
        <div className="flex flex-col gap-4 min-w-0">
          <p className="sr-only">
            Today is {fmt(TODAY)}. {target ? `${daysFromToday(target.date)} days to ${target.title} (${fmt(target.date, target.approx)}).` : ""}{" "}
            The city&apos;s recurring budget balance is {balanceNow.value < 0 ? "a deficit of" : "a surplus of"} ${Math.abs(balanceNow.value).toFixed(1)} million.
          </p>

          <div>
            <div className="text-[11px] uppercase tracking-wider text-ink-3 mb-1.5">Next — the decisions ahead</div>
            <ol className="list-none m-0 p-0 flex flex-col">
              {next.map((e) => (
                <li key={e.date + e.title} className="ht-row flex items-baseline gap-2 border-b border-edge/60 py-1.5 text-[12.5px]" data-date={e.date}>
                  <span className="w-1.5 h-1.5 rounded-full shrink-0 translate-y-[-1px]" style={{ background: LANES[e.lane].color }} aria-hidden />
                  <span className="text-ink-3 tabular-nums shrink-0 w-[4.6rem]">{fmt(e.date, e.approx).replace(`, ${e.date.slice(0, 4)}`, "")}</span>
                  <span className="min-w-0">
                    <span className={e.key ? "font-medium text-ink" : "text-ink-2"}>{e.title}</span>{" "}
                    <span className="text-[10px] uppercase tracking-wider text-ink-3">{LANES[e.lane].label}</span>{" "}
                    <span className="text-[11px] text-ink-3 whitespace-nowrap">· {chip(daysFromToday(e.date), e.approx)} — {fmt(e.date, e.approx)}</span>{" "}
                    {e.src && (
                      <a href={e.src} target="_blank" rel="noopener noreferrer" className="text-[10px] uppercase tracking-wider text-ink-3 hover:text-s1 whitespace-nowrap">
                        source ↗
                      </a>
                    )}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <div className="text-[11px] uppercase tracking-wider text-ink-3 mb-1.5">Just happened — the 90-day wake</div>
            <ol className="list-none m-0 p-0 flex flex-col">
              {[...past].reverse().map((e) => (
                <li key={e.date + e.title} className="flex items-baseline gap-2 border-b border-edge/60 py-1.5 text-[12.5px] opacity-80" data-date={e.date}>
                  <span className="w-1.5 h-1.5 rounded-full shrink-0 translate-y-[-1px]" style={{ background: LANES[e.lane].color }} aria-hidden />
                  <span className="text-ink-3 tabular-nums shrink-0 w-[4.6rem]">{fmt(e.date, e.approx).replace(`, ${e.date.slice(0, 4)}`, "")}</span>
                  <span className="min-w-0 text-ink-2">
                    {e.title}{" "}
                    <span className="text-[10px] uppercase tracking-wider text-ink-3">{LANES[e.lane].label}</span>{" "}
                    {e.src && (
                      <a href={e.src} target="_blank" rel="noopener noreferrer" className="text-[10px] uppercase tracking-wider text-ink-3 hover:text-s1 whitespace-nowrap">
                        source ↗
                      </a>
                    )}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* instruments: the linear stories, deliberately off the wheel */}
          <div className="grid sm:grid-cols-2 gap-4 border-t border-edge pt-3">
            <div>
              <div className="text-[11px] uppercase tracking-wider text-ink-3 mb-1.5">Recurring balance · $M</div>
              <div className="flex items-end gap-3 h-[64px]">
                {DEFICIT_ARC.map((p) => (
                  <div key={p.label} className="flex flex-col items-center gap-1 flex-1">
                    <span className={`text-[11px] font-semibold tabular-nums ${p.value < 0 ? "text-serious" : "text-ink"}`}>
                      {p.value > 0 ? "+" : "−"}{Math.abs(p.value).toFixed(1)}
                    </span>
                    <div
                      className="w-full max-w-[44px] rounded-[2px]"
                      style={{
                        height: `${(Math.abs(p.value) / arcMax) * 34 + 3}px`,
                        background: p.value < 0 ? "var(--color-serious)" : "var(--color-good)",
                        opacity: 0.85,
                      }}
                      aria-hidden
                    />
                    <span className="text-[10px] text-ink-3 leading-none">{p.label}</span>
                  </div>
                ))}
              </div>
              <p className="text-[10.5px] text-ink-3 mt-1.5 leading-snug">
                Surplus at FY 25-26 adoption → deficits adopted and projected; the city says the gap persists &ldquo;through at least 2031.&rdquo;
              </p>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-ink-3 mb-1.5">RHNA housing pace · % of 8,772 units</div>
              {[
                { label: "delivered", v: RHNA.deliveredPct, color: "var(--color-s1)" },
                { label: "cycle elapsed", v: RHNA.cycleElapsedPct, color: "var(--color-ink-3)" },
              ].map((b) => (
                <div key={b.label} className="mb-1.5">
                  <div className="flex justify-between text-[10.5px] text-ink-2">
                    <span>{b.label}</span>
                    <span className="tabular-nums">{b.v.toFixed(1)}%</span>
                  </div>
                  <div className="h-[6px] rounded-[2px] bg-edge/60 overflow-hidden">
                    <div className="h-full rounded-[2px]" style={{ width: `${b.v}%`, background: b.color }} aria-hidden />
                  </div>
                </div>
              ))}
              <p className="text-[10.5px] text-ink-3 leading-snug">
                Permits are running ~43 points behind the clock.{" "}
                <a href={RHNA.src} target="_blank" rel="noopener noreferrer" className="uppercase tracking-wider text-[10px] hover:text-s1">source ↗</a>
              </p>
            </div>
          </div>

          <div className="text-[11.5px] text-ink-3 border-t border-edge pt-2">
            <span className="uppercase tracking-wider text-[10px]">Further out:</span>{" "}
            {furtherOut.map((e, i) => (
              <span key={e.date + e.title}>
                {i > 0 && " · "}
                {fmt(e.date, e.approx)} — {e.title} <span className="uppercase text-[10px] tracking-wider">({LANES[e.lane].label})</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
