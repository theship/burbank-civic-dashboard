/**
 * The Civic Orbit — the Desk's hero (design/hero-time-viz.md, concept A).
 * A 12-month year-clock: timeline events orbit on four lane tracks, the
 * now-hand sweeps with a 90-day wake, recurring civic anchors are
 * permanent rhythm ticks, and the text rail is the accessible equivalent.
 * Server component; CSS-only motion with prefers-reduced-motion fallbacks.
 */
import { TIMELINE, LANES, type TimelineEvent } from "@/data/timeline";
import { DEFICIT_ARC } from "@/data/finances";
import { RHNA } from "@/data/outcomes";
import { RHYTHM } from "@/data/calendar";

type Lane = keyof typeof LANES;

const SIZE = 440;
const C = SIZE / 2;
const R_RING = 196;
const R_RIM = 205;
const LANE_R: Record<string, number> = { election: 170, money: 148, plans: 126, accountability: 104 };
const WAKE_DAYS = 90;
const AHEAD_DAYS = 275;

const DAY = 86400000;
const parse = (ymd: string) => Date.parse(`${ymd}T12:00:00Z`);

function angleFor(ymd: string): number {
  const d = new Date(parse(ymd));
  const start = Date.UTC(d.getUTCFullYear(), 0, 1);
  const doy = Math.floor((parse(ymd) - start) / DAY);
  return (doy / 365) * 360;
}
const pt = (r: number, deg: number): [number, number] => {
  const a = (deg * Math.PI) / 180;
  return [C + r * Math.sin(a), C - r * Math.cos(a)];
};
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
const fmtShort = (ymd: string, approx?: boolean) => {
  const [, m, d] = ymd.split("-").map(Number);
  const mon = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1];
  return approx ? `~${mon}` : `${mon} ${d}`;
};
const chip = (days: number, approx?: boolean) =>
  days === 0 ? "today" : days > 0 ? `in ${approx ? "~" : ""}${days} days` : `${-days} days ago`;

function EventRow({ e, days, past }: { e: TimelineEvent; days: number; past?: boolean }) {
  const lane = LANES[e.lane];
  return (
    <li
      className={`flex items-baseline gap-2 border-b border-grid/70 py-1.5 text-sm min-w-0 ${past ? "opacity-80" : ""}`}
      data-date={e.date}
    >
      <span className="w-1.5 h-1.5 rounded-full shrink-0 translate-y-[-1px]" style={{ background: lane.color }} aria-hidden />
      <span className="text-ink-3 tabular-nums shrink-0 w-[3.8rem]">{fmtShort(e.date, e.approx)}</span>
      <span className="min-w-0">
        <span className={!past && e.key ? "font-medium text-ink" : "text-ink-2"}>{e.title}</span>{" "}
        <span className="text-2xs uppercase tracking-wider text-ink-3">{lane.label}</span>{" "}
        {!past && <span className="text-2xs text-ink-3 whitespace-nowrap">· {chip(days, e.approx)}</span>}{" "}
        {e.src && (
          <a href={e.src} target="_blank" rel="noopener noreferrer" className="text-2xs uppercase tracking-wider text-link/80 hover:text-accent-hover whitespace-nowrap">
            source ↗
          </a>
        )}
      </span>
    </li>
  );
}

export function CivicOrbit({ todayYmd }: { todayYmd: string }) {
  const daysFromToday = (ymd: string) => Math.round((parse(ymd) - parse(todayYmd)) / DAY);
  const events = [...TIMELINE].sort((a, b) => a.date.localeCompare(b.date));
  const windowed = events.filter((e) => {
    const d = daysFromToday(e.date);
    return d >= -WAKE_DAYS && d <= AHEAD_DAYS;
  });
  const past = windowed.filter((e) => daysFromToday(e.date) < 0);
  const next = windowed.filter((e) => daysFromToday(e.date) >= 0);
  const furtherOut = events.filter((e) => daysFromToday(e.date) > AHEAD_DAYS);
  const target = next.find((e) => e.key) ?? next[0];
  const todayAngle = angleFor(todayYmd);
  const wakeStart = angleFor(new Date(parse(todayYmd) - WAKE_DAYS * DAY).toISOString().slice(0, 10));
  const balanceNow = DEFICIT_ARC[1];
  const arcMax = Math.max(...DEFICIT_ARC.map((p) => Math.abs(p.value)));
  const [hx, hy] = pt(R_RING, todayAngle);
  const year = todayYmd.slice(0, 4);

  return (
    <div className="flex flex-col gap-3 min-w-0">
      <style>{`
        @keyframes ht-sweep { from { transform: rotate(-30deg); } to { transform: rotate(0deg); } }
        @keyframes ht-halo { 0% { opacity:.5; transform: scale(1);} 100% { opacity:0; transform: scale(1.4);} }
        .ht-hand { transform-origin: ${C}px ${C}px; animation: ht-sweep .8s cubic-bezier(.2,.8,.2,1) both; }
        .ht-halo { transform-box: fill-box; transform-origin: center; animation: ht-halo 2.8s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .ht-hand { animation: none; }
          .ht-halo { animation: none; opacity:.25; transform:none; }
        }
      `}</style>

      <div className="grid gap-6 lg:grid-cols-[minmax(300px,440px)_1fr] items-start">
        {/* wheel (decorative; the rail is the text equivalent) */}
        <div className="relative mx-auto w-full max-w-[440px] min-w-0">
          <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="w-full h-auto block" aria-hidden="true">
            <path d={sectorPath(R_RING, 92, wakeStart, todayAngle)} fill="var(--color-s1)" opacity={0.07} />
            <circle cx={C} cy={C} r={R_RING} fill="none" stroke="var(--color-edge)" />
            {(Object.keys(LANE_R) as Lane[]).map((l) => (
              <circle key={l} cx={C} cy={C} r={LANE_R[l]} fill="none" stroke="var(--color-edge)" strokeDasharray="1 3" opacity={0.8} />
            ))}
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
            {RHYTHM.map((r) => {
              const a = angleFor(`${year}-${r.md}`);
              const [x0, y0] = pt(R_RING - 7, a);
              const [x1, y1] = pt(R_RING + 1, a);
              return (
                <line key={r.md} x1={x0} y1={y0} x2={x1} y2={y1} stroke="var(--color-ink-2)" strokeWidth={1.5} opacity={0.5}>
                  <title>{`recurring: ${r.label}`}</title>
                </line>
              );
            })}
            {furtherOut.map((e) => {
              const [x, y] = pt(R_RIM, angleFor(e.date));
              return (
                <circle key={e.date + e.title} cx={x} cy={y} r={3.5} fill="none" stroke={LANES[e.lane].color} strokeDasharray="2 2" strokeWidth={1.2}>
                  <title>{`${fmt(e.date, e.approx)} — ${e.title} · ${LANES[e.lane].label} (beyond the window)`}</title>
                </circle>
              );
            })}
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
                    cx={x}
                    cy={y}
                    r={4.5}
                    fill={LANES[e.lane].color}
                    stroke="var(--color-surface)"
                    strokeWidth={1}
                    strokeDasharray={e.approx ? "2 2" : undefined}
                  >
                    <title>{`${fmt(e.date, e.approx)} — ${e.title} · ${LANES[e.lane].label} · ${chip(d, e.approx)}`}</title>
                  </circle>
                </g>
              );
            })}
            <g className="ht-hand">
              <line x1={C} y1={C} x2={hx} y2={hy} stroke="var(--color-ink)" strokeWidth={1.5} />
              <circle cx={hx} cy={hy} r={3} fill="var(--color-ink)" />
            </g>
            <circle cx={C} cy={C} r={88} fill="var(--color-surface)" stroke="var(--color-edge)" />
          </svg>

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
            <div className="text-center w-[150px]">
              <div className="text-2xs uppercase tracking-wider text-ink-3">{fmt(todayYmd)}</div>
              {target && (
                <>
                  <div className="text-[26px] leading-none font-bold tracking-tight text-ink mt-0.5 tabular-nums">
                    {target.approx ? "~" : ""}
                    {daysFromToday(target.date)}
                    <span className="text-xs font-medium text-ink-2"> days</span>
                  </div>
                  <div className="text-2xs text-ink-2 leading-tight mt-0.5">
                    to {target.title.length > 44 ? target.title.slice(0, 42) + "…" : target.title}
                  </div>
                </>
              )}
              <div className={`text-2xs font-semibold tabular-nums mt-1.5 ${balanceNow.value < 0 ? "text-serious" : "text-ink"}`}>
                recurring balance {balanceNow.value > 0 ? "+" : "−"}${Math.abs(balanceNow.value).toFixed(1)}M
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-2">
            {(Object.keys(LANES) as Lane[]).map((l) => (
              <span key={l} className="inline-flex items-center gap-1.5 text-2xs uppercase tracking-wider text-ink-3">
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: LANES[l].color }} aria-hidden />
                {LANES[l].label}
              </span>
            ))}
            <span className="text-2xs uppercase tracking-wider text-ink-3">· dashed = approximate</span>
          </div>
        </div>

        {/* rail: the accessible text equivalent */}
        <div className="flex flex-col gap-4 min-w-0">
          <p className="sr-only">
            Today is {fmt(todayYmd)}. {target ? `${daysFromToday(target.date)} days to ${target.title} (${fmt(target.date, target.approx)}).` : ""}{" "}
            The city&apos;s recurring budget balance is {balanceNow.value < 0 ? "a deficit of" : "a surplus of"} ${Math.abs(balanceNow.value).toFixed(1)} million.
          </p>

          <div>
            <div className="text-xs uppercase tracking-wider text-ink-3 mb-1.5">Next — the decisions ahead</div>
            <ol className="list-none m-0 p-0 flex flex-col">
              {next.map((e) => (
                <EventRow key={e.date + e.title} e={e} days={daysFromToday(e.date)} />
              ))}
            </ol>
          </div>

          <div>
            <div className="text-xs uppercase tracking-wider text-ink-3 mb-1.5">Just happened — the 90-day wake</div>
            <ol className="list-none m-0 p-0 flex flex-col">
              {[...past].reverse().map((e) => (
                <EventRow key={e.date + e.title} e={e} days={daysFromToday(e.date)} past />
              ))}
            </ol>
          </div>

          {/* instruments: linear stories, deliberately off the wheel */}
          <div className="grid sm:grid-cols-2 gap-4 border-t border-grid pt-3">
            <div>
              <div className="text-xs uppercase tracking-wider text-ink-3 mb-1.5">Recurring balance · $M</div>
              <div className="flex items-end gap-3 h-[64px]">
                {DEFICIT_ARC.map((p) => (
                  <div key={p.label} className="flex flex-col items-center gap-1 flex-1 min-w-0">
                    <span className={`text-2xs font-semibold tabular-nums ${p.value < 0 ? "text-serious" : "text-ink"}`}>
                      {p.value > 0 ? "+" : "−"}{Math.abs(p.value).toFixed(1)}
                    </span>
                    <div
                      className="w-full max-w-[44px] rounded-[2px]"
                      style={{
                        height: `${(Math.abs(p.value) / arcMax) * 34 + 3}px`,
                        background: p.value < 0 ? "var(--color-serious)" : "var(--color-good-fill)",
                        opacity: 0.85,
                      }}
                      aria-hidden
                    />
                    <span className="text-2xs text-ink-3 leading-none whitespace-nowrap">{p.label}</span>
                  </div>
                ))}
              </div>
              <p className="text-2xs text-ink-3 mt-1.5 leading-snug">
                Surplus at FY 25-26 adoption → deficits adopted and projected; the city says the gap persists &ldquo;through at least 2031.&rdquo;
              </p>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-ink-3 mb-1.5">RHNA housing pace · % of {RHNA.target.toLocaleString()} units</div>
              {[
                { label: "delivered", v: RHNA.deliveredPct, color: "var(--color-s1)" },
                { label: "cycle elapsed", v: RHNA.cycleElapsedPct, color: "var(--color-dim)" },
              ].map((b) => (
                <div key={b.label} className="mb-1.5">
                  <div className="flex justify-between text-2xs text-ink-2">
                    <span>{b.label}</span>
                    <span className="tabular-nums">{b.v.toFixed(1)}%</span>
                  </div>
                  <div className="h-[6px] rounded-[2px] bg-grid overflow-hidden">
                    <div className="h-full rounded-[2px]" style={{ width: `${b.v}%`, background: b.color }} aria-hidden />
                  </div>
                </div>
              ))}
              <p className="text-2xs text-ink-3 leading-snug">
                Permits are running ~43 points behind the clock.{" "}
                <a href={RHNA.src} target="_blank" rel="noopener noreferrer" className="uppercase tracking-wider hover:text-accent-hover">source ↗</a>
              </p>
            </div>
          </div>

          {furtherOut.length > 0 && (
            <div className="text-xs text-ink-3 border-t border-grid pt-2">
              <span className="uppercase tracking-wider text-2xs">Further out:</span>{" "}
              {furtherOut.map((e, i) => (
                <span key={e.date + e.title}>
                  {i > 0 && " · "}
                  {fmt(e.date, e.approx)} — {e.title}{" "}
                  <span className="uppercase text-2xs tracking-wider">({LANES[e.lane].label})</span>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
