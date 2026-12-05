import Link from "next/link";
import {
  getUpcomingMeetings,
  getLatestVideos,
  getNews,
  getOutages,
  getWeather,
  getLiveElection,
  todayPacificYmd,
} from "@/lib/feeds";
import {
  AS_OF,
  COUNCIL_NOW,
  COUNCIL_INCOMING,
  OTHER_ELECTED,
  EXEC_TEAM,
  STRUCTURE,
  TRANSITION_NOTE,
  REPS,
} from "@/data/government";
import {
  COUNCIL_RESULTS,
  MEASURES,
  MEASURE_EXPLAINERS,
  ELECTION_NOTES,
  ELECTION_SRC,
  TURNOUT_NOTE,
} from "@/data/election";
import {
  FIN_TILES,
  GF_REVENUES,
  GF_REVENUES_TOTAL,
  GF_SPENDING,
  GF_SPENDING_TOTAL,
  DEFICIT_ARC,
  DEFICIT_CONTEXT,
  TOT_PEERS,
  SHORTFALL_STORY,
  RATINGS,
  FIN_SRC,
} from "@/data/finances";
import { UNIQUE, PLANS, WATCHLIST } from "@/data/plans";
import { PERF_EVIDENCE, PERF_HOLES, PERF_ANALYSIS_NOTE, CITIZEN_CHECKS } from "@/data/performance";
import { DEMO_TILES, RENTER_PEERS, DEMO_NOTES, DEMO_SRC } from "@/data/demographics";
import { EMPLOYERS, ECON_TILES, ECON_NOTES, ECON_CAVEAT, ECON_SRC } from "@/data/economy";
import { MATTERS, MATTERS_NOTE } from "@/data/accountability";
import { MP_TILES, CANDIDATE_MONEY, MP_NOTES, MP_CAVEAT, MP_SRC } from "@/data/money-politics";
import { PEER_ROWS, PEER_FOOTNOTES, BM_EXTRAS, BM_SRC } from "@/data/benchmarks";
import { VIOLENT_CRIME, PROPERTY_CRIME, CRIME_NOTES, RISK_TILES, RISK_NOTES, OUT_SRC } from "@/data/outcomes";
import { YEAR_CYCLE, STANDING } from "@/data/calendar";
import { Panel, Tile, Bars, StatusChip, Src, LiveBadge, SnapshotBadge, MeasureBar, Timeline } from "@/components/ui";

export const revalidate = 900;

function fmtDate(d: Date | null): string {
  if (!d) return "";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

/** Match "NIKKI PEREZ" / 'Hovanes "Hov" Tonoyan' etc. across sources. */
function normName(s: string): string {
  return s
    .toUpperCase()
    .replace(/[^A-Z ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export default async function Dashboard() {
  const [meetings, videos, news, outages, weather, liveElection] =
    await Promise.all([
      getUpcomingMeetings(),
      getLatestVideos(),
      getNews(),
      getOutages(),
      getWeather(),
      getLiveElection(),
    ]);

  const nextMeeting = meetings?.[0] ?? null;
  const todayYmd = todayPacificYmd();
  const daysToReorg = Math.round(
    (Date.parse("2026-12-14T12:00:00-08:00") - Date.parse(`${todayYmd}T12:00:00-08:00`)) / 86400000,
  );

  // Live county rows are merged INTO the curated snapshot by name, so winner
  // marks, notes, and name casing survive; if the names don't line up, the
  // snapshot wins. Live data never silently replaces curated data wholesale.
  const liveCouncil =
    liveElection?.find((c) => c.rows.length >= 8 && c.title.toUpperCase().includes("COUNCIL")) ?? null;
  let councilRows = COUNCIL_RESULTS.rows;
  let electionIsLive = false;
  if (liveCouncil) {
    const byName = new Map(liveCouncil.rows.map((r) => [normName(r.name), r]));
    const matched = COUNCIL_RESULTS.rows.filter((r) => byName.has(normName(r.name)));
    if (matched.length >= 10) {
      const total = liveCouncil.rows.reduce((s, r) => s + r.votes, 0);
      councilRows = COUNCIL_RESULTS.rows
        .map((r) => {
          const lv = byName.get(normName(r.name));
          if (!lv) return r;
          const pct =
            typeof lv.pct === "number" && lv.pct > 0
              ? lv.pct
              : total > 0
                ? (lv.votes / total) * 100
                : r.pct;
          return { ...r, votes: lv.votes, pct: Math.round(pct * 100) / 100 };
        })
        .sort((a, b) => b.votes - a.votes);
      electionIsLive = true;
    }
  }
  const thirdSeatMargin = councilRows.length > 3 ? councilRows[2].votes - councilRows[3].votes : null;

  return (
    <div className="flex flex-col gap-4">
      {/* ---- page head ---- */}
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            State of the Government
          </h1>
          <p className="text-[13px] text-ink-2 max-w-3xl mt-1">
            An independent, unofficial dashboard on Burbank, California — pop.
            107,337 (2020 Census), a charter city that owns its own utility,
            airport stake, police, fire, transit, and libraries. Live tiles pull
            public feeds; everything else is a cited snapshot as of {AS_OF}.
          </p>
        </div>
        <Link
          href="/get-involved"
          className="text-[13px] font-medium text-page bg-s1 hover:bg-seq-450 rounded px-3 py-1.5"
        >
          How to get involved →
        </Link>
      </div>

      {/* ---- live status strip ---- */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        <div className="bg-surface border border-edge rounded-md px-3 py-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-ink-2">Next public meeting</span>
            <LiveBadge ok={!!nextMeeting} />
          </div>
          {nextMeeting ? (
            <a href={nextMeeting.link} target="_blank" rel="noopener noreferrer" className="block mt-1 hover:text-s1">
              <div className="text-sm font-semibold leading-tight">{nextMeeting.body}</div>
              <div className="text-[12px] text-ink-2">{fmtDate(nextMeeting.date)}</div>
            </a>
          ) : (
            <a href="https://burbank.granicus.com/ViewPublisher.php?view_id=6" className="block mt-1 text-sm text-s1 underline">
              View agendas on Granicus →
            </a>
          )}
        </div>
        <div className="bg-surface border border-edge rounded-md px-3 py-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-ink-2">BWP electric outages</span>
            <LiveBadge ok={outages !== null} />
          </div>
          {outages !== null ? (
            <div className="mt-1">
              <span className={`text-xl font-semibold ${outages.count === 0 ? "text-delta-good" : "text-serious"}`}>
                {outages.count === 0 ? "✓ 0 active" : `⚠ ${outages.count} active`}
              </span>
              <div className="text-[11px] text-ink-3">
                city-owned grid · <a className="underline hover:text-ink-2" href="https://www.burbankwaterandpower.com/power-outage-page" target="_blank" rel="noopener noreferrer">outage map</a>
              </div>
            </div>
          ) : (
            <a href="https://www.burbankwaterandpower.com/power-outage-page" className="block mt-1 text-sm text-s1 underline">BWP outage map →</a>
          )}
        </div>
        <div className="bg-surface border border-s1/40 rounded-md px-3 py-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-ink-2">Council reorganization</span>
            <span className="text-[10px] uppercase tracking-wider text-ink-3">Dec 14</span>
          </div>
          {daysToReorg >= 0 ? (
            <div className="mt-1">
              <span className="text-xl font-semibold text-s1">{daysToReorg === 0 ? "today" : `in ${daysToReorg} days`}</span>
              <div className="text-[11px] text-ink-3 leading-snug">new council sworn in; mayor chosen</div>
            </div>
          ) : (
            <div className="mt-1">
              <span className="text-sm font-semibold">done — Dec 14, 2026</span>
              <div className="text-[11px] text-ink-3 leading-snug">new council seated</div>
            </div>
          )}
        </div>
        <div className="bg-surface border border-edge rounded-md px-3 py-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-ink-2">Weather · AQI</span>
            <LiveBadge ok={weather !== null} />
          </div>
          {weather ? (
            <div className="mt-1">
              <span className="text-xl font-semibold">{weather.tempF !== null ? `${weather.tempF}°F` : "—"}</span>
              {weather.aqi != null && (
                <span className="text-[12px] text-ink-2 ml-2">
                  AQI {weather.aqi} ({weather.aqi <= 50 ? "good" : weather.aqi <= 100 ? "moderate" : "unhealthy+"})
                </span>
              )}
              <div className="text-[11px] text-ink-3 leading-snug">{weather.forecast ?? ""}</div>
            </div>
          ) : (
            <a href="https://forecast.weather.gov/zipcity.php?inputstring=Burbank,CA" className="block mt-1 text-sm text-s1 underline">NWS forecast →</a>
          )}
        </div>
      </div>

      {/* ---- transition banner ---- */}
      <div className="border border-s1/40 bg-s1/10 rounded-lg px-4 py-3">
        <div className="text-[11px] uppercase tracking-[0.15em] text-s1 font-semibold mb-1">
          {TRANSITION_NOTE.headline}
        </div>
        <p className="text-[13px] text-ink leading-relaxed max-w-5xl">
          {TRANSITION_NOTE.body} <Src href={TRANSITION_NOTE.src} />
        </p>
      </div>

      {/* ---- who's in charge ---- */}
      <div className="grid lg:grid-cols-3 gap-4">
        <Panel title="Who's in charge" kicker="City Council" right={<SnapshotBadge />} className="lg:col-span-2">
          <div className="grid sm:grid-cols-2 gap-2">
            {COUNCIL_NOW.map((p) => (
              <div key={p.name} className="bg-surface-2 border border-edge rounded-md px-3 py-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold text-[14px]">{p.name}</span>
                  <Src href={p.src} label="bio" />
                </div>
                <div className="text-[11px] text-s1 font-medium">{p.role}</div>
                <p className="text-[12px] text-ink-2 mt-1 leading-snug">{p.detail}</p>
                {p.email && (
                  <a href={`mailto:${p.email}`} className="text-[11px] text-ink-3 hover:text-s1">{p.email}</a>
                )}
              </div>
            ))}
            {COUNCIL_INCOMING.map((p) => (
              <div key={p.name} className="bg-surface-2 border border-s3/40 rounded-md px-3 py-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold text-[14px]">{p.name}</span>
                  <Src href={p.src} label="statement" />
                </div>
                <div className="text-[11px] text-s3 font-medium">{p.role}</div>
                <p className="text-[12px] text-ink-2 mt-1 leading-snug">{p.detail}</p>
              </div>
            ))}
          </div>
          <div className="text-[12px] text-ink-3">
            Reach the whole council: <a href="mailto:citycouncil@burbankca.gov" className="text-ink-2 hover:text-s1 underline">citycouncil@burbankca.gov</a> · (818) 238-5750 · 275 E. Olive Ave.
          </div>
        </Panel>

        <Panel title="How power works here" kicker="Structure">
          <p className="text-[13px] text-ink-2 leading-relaxed">{STRUCTURE.summary}</p>
          <Src href={STRUCTURE.src} label="city: form of government" />
          <div className="border-t border-grid pt-2 mt-1 flex flex-col gap-1.5">
            {OTHER_ELECTED.map((p) => (
              <div key={p.name} className="text-[13px]">
                <span className="font-medium">{p.name}</span>{" "}
                <span className="text-ink-2">— {p.role}.</span>{" "}
                <span className="text-ink-3 text-[12px]">{p.detail}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-grid pt-2 flex flex-col gap-1">
            <div className="text-[11px] uppercase tracking-wider text-ink-3">Represents Burbank elsewhere</div>
            {REPS.map((r) => (
              <div key={r.name} className="text-[12px] flex items-baseline justify-between gap-2">
                <span><span className="font-medium">{r.name}</span> <span className="text-ink-2">· {r.role}</span></span>
                <Src href={r.src} />
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* ---- departments ---- */}
      <Panel title="Who's responsible for what" kicker="Departments & executive team" right={<SnapshotBadge />}>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-1.5">
          {EXEC_TEAM.map((d) => (
            <div key={d.dept} className="flex items-start gap-2 text-[12.5px] py-1 border-b border-grid/60">
              <div className="min-w-0">
                <span className="font-medium">{d.dept}</span>
                <span className="text-s1"> · {d.head}</span>
                <div className="text-ink-3 leading-snug">{d.remit}</div>
              </div>
              <span className="ml-auto shrink-0"><Src href={d.src} /></span>
            </div>
          ))}
        </div>
      </Panel>

      {/* ---- election ---- */}
      <div className="grid lg:grid-cols-5 gap-4">
        <Panel
          title="November 3, 2026 — who just got elected"
          kicker="Election · vote for three"
          right={
            electionIsLive ? (
              <span className="inline-flex items-center gap-2">
                <LiveBadge ok />
                <span className="text-[10px] uppercase tracking-wider text-ink-3">county feed · hourly</span>
              </span>
            ) : (
              <span className="text-[10px] uppercase tracking-wider text-ink-3">certified · Nov 27, 2026</span>
            )
          }
          className="lg:col-span-3"
        >
          <Bars
            unit="%"
            labelWidth="11rem"
            ruleAfter={3}
            ruleLabel="elected above this line"
            valueFmt={(v) => v.toFixed(1)}
            data={councilRows.map((r) => ({
              label: r.note ? `${r.name} · ${r.note}` : r.name,
              value: r.pct,
              dim: !r.winner,
            }))}
          />
          <div className="text-[12px] text-ink-2">
            {thirdSeatMargin !== null && (
              <>The third seat: {councilRows[2]?.name.split(" ").pop()} beat {councilRows[3]?.name.split(" ").pop()} by{" "}
              <span className="font-medium text-ink">{thirdSeatMargin.toLocaleString()} votes</span>. </>
            )}
            Winners take office Dec 14, 2026, with terms to Dec 2030.
          </div>
          <ul className="text-[11.5px] text-ink-3 list-disc pl-4 space-y-0.5">
            <li>{TURNOUT_NOTE}</li>
            {(electionIsLive
              ? ELECTION_NOTES.map((n) =>
                  n.startsWith("Figures are")
                    ? "Bars show the county's live results feed (refreshed hourly) merged into the curated candidate list; the county certified the election Nov 27, 2026."
                    : n,
                )
              : ELECTION_NOTES
            ).map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <Src href={ELECTION_SRC} label="LA County official results" />
        </Panel>

        <Panel title="The three ballot measures" kicker="Election" className="lg:col-span-2">
          <div className="flex flex-col gap-2">
            {MEASURES.map((m) => (
              <div key={m.id} className="bg-surface-2 border border-edge rounded-md px-3 py-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-medium text-[13px]">{m.name}</span>
                  <span className="flex items-center gap-2 shrink-0">
                    <Src href={m.src} label="results" />
                    <Src
                      href={MEASURE_EXPLAINERS.find((e) => e.id === m.id)?.url ?? m.src}
                      label="what it was"
                    />
                  </span>
                </div>
                <div className="text-[12px] font-semibold mt-0.5 text-ink">{m.result}</div>
                <MeasureBar yesPct={m.yesPct} />
                <p className="text-[12px] text-ink-2 mt-1 leading-snug">{m.detail}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* ---- money in politics ---- */}
      <Panel title="Who funded the election" kicker="Money in politics · 2026 cycle" right={<SnapshotBadge />}>
        <div className="grid lg:grid-cols-2 gap-6">
          <div>
            <div className="grid grid-cols-2 gap-2 mb-3">
              {MP_TILES.map((t) => (
                <Tile key={t.label} {...t} />
              ))}
            </div>
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-[11px] uppercase tracking-wider text-ink-3">
                Raised by candidate · $ (filings through Nov 6)
              </span>
              <Src href={MP_SRC.race} label="filings via civic tracker" />
            </div>
            <Bars
              data={CANDIDATE_MONEY}
              unit=""
              labelWidth="7rem"
              valueFmt={(v) => `$${(v / 1000).toFixed(1)}k`}
            />
          </div>
          <div>
            <ul className="text-[12.5px] text-ink-2 space-y-2">
              {MP_NOTES.map((n) => (
                <li key={n.src + n.text.slice(0, 20)} className="leading-snug">
                  {n.text} <Src href={n.src} />
                </li>
              ))}
            </ul>
            <p className="text-[11px] text-ink-3 mt-3">
              {MP_CAVEAT}{" "}
              <a href={MP_SRC.efile} target="_blank" rel="noopener noreferrer" className="underline hover:text-s1">Original filings: city eFile portal</a>
              {" · "}
              <Link href="/research/money-politics" className="underline hover:text-s1">full doc →</Link>
            </p>
          </div>
        </div>
      </Panel>

      {/* ---- money ---- */}
      <Panel title="The money" kicker="FY 2026-27 budget · FY 2024-25 audit" right={<SnapshotBadge />}>
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2">
          {FIN_TILES.map((t) => (
            <Tile key={t.label} {...t} />
          ))}
        </div>
        <div className="grid lg:grid-cols-2 gap-6 mt-2">
          <div>
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-[11px] uppercase tracking-wider text-ink-3">
                General Fund revenues · $M · FY 26-27
              </span>
              <Src href={FIN_SRC.matrix} label="budget matrix" />
            </div>
            <Bars data={GF_REVENUES} valueFmt={(v) => v.toFixed(1)} />
            <div className="text-[11px] text-ink-3 mt-1.5">
              Total recurring: <span className="text-ink-2 font-medium">${GF_REVENUES_TOTAL.value}M</span> (revised FY 25-26: ${GF_REVENUES_TOTAL.prev}M — the hairline tick on each bar).
              Mid-year, FY 25-26 sales tax was revised down ~$3.4M — the budget&apos;s quiet bad news.
            </div>
          </div>
          <div>
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-[11px] uppercase tracking-wider text-ink-3">
                General Fund recurring spending · $M · FY 26-27
              </span>
              <Src href={FIN_SRC.matrix} label="budget matrix" />
            </div>
            <Bars data={GF_SPENDING} accent="var(--color-s3)" valueFmt={(v) => v.toFixed(1)} />
            <div className="text-[11px] text-ink-3 mt-1.5">
              Total recurring: <span className="text-ink-2 font-medium">${GF_SPENDING_TOTAL}M</span> (the $282.1M tile is total appropriations, one-time items included).
              Police + Fire ≈ 49% of recurring spending; per the city&apos;s Budget at a Glance, ~73% of the recurring budget is salaries &amp; benefits (not independently verified).
            </div>
          </div>
        </div>
        <div className="grid lg:grid-cols-2 gap-6 mt-2 border-t border-grid pt-3">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-ink-3 mb-2">
              The recurring balance, over time
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {DEFICIT_ARC.map((p, i) => (
                <span key={p.label} className="inline-flex items-center gap-2">
                  {i > 0 && <span className="text-ink-3" aria-hidden>→</span>}
                  <span className="bg-surface-2 border border-edge rounded px-2 py-1 text-[12px]">
                    <span className="text-ink-3">{p.label}</span>{" "}
                    <span className={`font-semibold tabular-nums ${p.value < 0 ? "text-serious" : "text-ink"}`}>
                      {p.value > 0 ? "+" : "−"}${Math.abs(p.value).toFixed(1)}M
                    </span>{" "}
                    <span className="text-ink-3">{p.note}</span>
                  </span>
                </span>
              ))}
              <span className="text-[12px] text-ink-3">…persists &ldquo;through at least 2031&rdquo;</span>
            </div>
            <p className="text-[11.5px] text-ink-3 mt-2">{DEFICIT_CONTEXT}</p>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wider text-ink-3 mb-2">
              Hotel tax (TOT) after Measure C, vs neighbors · %
            </div>
            <Bars
              data={TOT_PEERS}
              unit="%"
              accent="var(--color-s4)"
              valueFmt={(v) => v.toFixed(v % 1 ? 2 : 0)}
            />
            <p className="text-[11.5px] text-ink-3 mt-1.5">
              12% is mid-pack: Measure C (79% yes) moves Burbank level with Glendale, below LA and Santa Monica.{" "}
              <Src href={FIN_SRC.resolution} label="Resolution 26-29,718" />
            </p>
          </div>
        </div>
        <div className="grid lg:grid-cols-3 gap-4 mt-2 border-t border-grid pt-3">
          <div className="lg:col-span-2">
            <div className="text-[13px] font-semibold mb-1">{SHORTFALL_STORY.headline}</div>
            <p className="text-[12.5px] text-ink-2 leading-relaxed">{SHORTFALL_STORY.body}</p>
            <div className="flex gap-3 mt-2 flex-wrap">
              {SHORTFALL_STORY.srcs.map((s) => (
                <Src key={s.url} href={s.url} label={s.label} />
              ))}
            </div>
            <p className="text-[11px] text-ink-3 mt-2">
              Scale, per resident (2020 pop. 107,337): GF spending ≈ $2,628; pension UAL ≈ $4,091; the deficit ≈ $25.
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="text-[11px] uppercase tracking-wider text-ink-3">Pressure gauges</div>
            {RATINGS.map((r) => (
              <div key={r.item} className="text-[12px] flex items-baseline justify-between gap-2 border-b border-grid/60 pb-1">
                <span><span className="font-medium">{r.item}:</span> <span className="text-ink-2">{r.rating}</span></span>
                <Src href={r.src} />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-2 border-t border-grid pt-3">
          <div className="flex items-baseline justify-between mb-2">
            <span className="text-[11px] uppercase tracking-wider text-ink-3">
              Burbank vs its peers · FY 2024-25 actuals, per resident
            </span>
            <Src href={BM_SRC.sco} label="state controller data" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-[12px] tabular-nums border-collapse min-w-[560px]">
              <thead>
                <tr className="text-left text-[10.5px] uppercase tracking-wider text-ink-3">
                  <th className="font-normal py-1 pr-3">Metric</th>
                  <th className="font-semibold py-1 pr-3 text-ink">Burbank</th>
                  <th className="font-normal py-1 pr-3">Glendale</th>
                  <th className="font-normal py-1 pr-3">Pasadena</th>
                  <th className="font-normal py-1 pr-3">Santa Monica</th>
                  <th className="font-normal py-1">Torrance</th>
                </tr>
              </thead>
              <tbody>
                {PEER_ROWS.map((r) => (
                  <tr key={r.metric} className="border-t border-grid/60">
                    <td className="py-1 pr-3 text-ink-2">{r.metric}</td>
                    <td className="py-1 pr-3 font-medium">{r.burbank}</td>
                    <td className="py-1 pr-3 text-ink-2">{r.glendale}</td>
                    <td className="py-1 pr-3 text-ink-2">{r.pasadena}</td>
                    <td className="py-1 pr-3 text-ink-2">{r.santaMonica}</td>
                    <td className="py-1 text-ink-2">{r.torrance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="text-[11px] text-ink-3 mt-2 space-y-0.5">
            {PEER_FOOTNOTES.map((f) => (
              <li key={f}>{f}</li>
            ))}
            {BM_EXTRAS.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </Panel>

      {/* ---- who lives here + economic power ---- */}
      <div className="grid lg:grid-cols-2 gap-4">
        <Panel title="Who lives here" kicker="The base layer" right={<SnapshotBadge />}>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {DEMO_TILES.map((t) => (
              <Tile key={t.label} {...t} />
            ))}
          </div>
          <div className="mt-1">
            <div className="text-[11px] uppercase tracking-wider text-ink-3 mb-2">
              Renter share vs neighbors · % of households (ACS 2020-24)
            </div>
            <Bars data={RENTER_PEERS} unit="%" valueFmt={(v) => v.toFixed(1)} />
          </div>
          <ul className="text-[11.5px] text-ink-3 list-disc pl-4 space-y-0.5">
            {DEMO_NOTES.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <div className="flex gap-3 flex-wrap">
            <Src href={DEMO_SRC.tenure} label="Census ACS tables" />
            <Src href={DEMO_SRC.pitLahsa} label="homeless counts" />
            <Link href="/research/demographics" className="text-[10px] uppercase tracking-wider text-ink-3 hover:text-s1">full doc →</Link>
          </div>
        </Panel>

        <Panel title="Who holds economic power" kicker="Employers, land & money" right={<SnapshotBadge />}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {ECON_TILES.map((t) => (
              <Tile key={t.label} {...t} />
            ))}
          </div>
          <div className="mt-1">
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-[11px] uppercase tracking-wider text-ink-3">
                Principal employers · jobs (city ACFR, 2025)
              </span>
              <Src href={ECON_SRC.acfr} label="ACFR table 15" />
            </div>
            <Bars
              data={EMPLOYERS}
              unit=""
              accent="var(--color-s4)"
              labelWidth="11rem"
              valueFmt={(v) => v.toLocaleString()}
            />
          </div>
          <ul className="text-[11.5px] text-ink-3 list-disc pl-4 space-y-0.5">
            {ECON_NOTES.map((n) => (
              <li key={n.text}>
                {n.text} <Src href={n.src} />
              </li>
            ))}
          </ul>
          <p className="text-[11px] text-ink-3">
            {ECON_CAVEAT}{" "}
            <Link href="/research/economic-power" className="underline hover:text-s1">full doc →</Link>
          </p>
        </Panel>
      </div>

      {/* ---- unique + plans ---- */}
      <div className="grid lg:grid-cols-5 gap-4">
        <Panel title="What makes Burbank unusual" kicker="The self-sufficient city" className="lg:col-span-2">
          <div className="flex flex-col gap-2">
            {UNIQUE.map((u) => (
              <div key={u.title} className="border-b border-grid/60 pb-2">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-medium text-[13.5px]">{u.title}</span>
                  <Src href={u.src} />
                </div>
                <p className="text-[12px] text-ink-2 leading-snug mt-0.5">{u.body}</p>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Current & future plans" kicker="Projects and policy in motion" right={<SnapshotBadge />} className="lg:col-span-3">
          <div className="flex flex-col gap-2">
            {PLANS.map((p) => (
              <div key={p.name} className="bg-surface-2 border border-edge rounded-md px-3 py-2">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <span className="font-medium text-[13px]">{p.name}</span>
                  <span className="flex items-center gap-3">
                    <StatusChip status={p.status} label={p.statusLabel} />
                    <Src href={p.src} />
                  </span>
                </div>
                <p className="text-[12px] text-ink-2 leading-snug mt-0.5">{p.body}</p>
              </div>
            ))}
          </div>
          <div className="border-t border-grid pt-2">
            <div className="text-[11px] uppercase tracking-wider text-ink-3 mb-1">Watchlist · 2027–28</div>
            <ul className="text-[12px] text-ink-2 list-disc pl-4 space-y-0.5">
              {WATCHLIST.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
        </Panel>
      </div>

      {/* ---- performance ---- */}
      <Panel title="How well is it run — and how well is that tracked?" kicker="Performance & accountability" right={<SnapshotBadge />}>
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2">
          {PERF_EVIDENCE.map((e) => (
            <Tile key={e.label} label={e.label} value={e.value} note={e.note} src={e.src} />
          ))}
        </div>
        <div className="grid lg:grid-cols-2 gap-6 mt-2 border-t border-grid pt-3">
          <div>
            <div className="text-[13px] font-semibold mb-1.5">
              The holes <span className="text-[11px] font-normal text-ink-3">· research analysis, labeled as such</span>
            </div>
            <div className="flex flex-col gap-1.5">
              {PERF_HOLES.map((h) => (
                <div key={h.title} className="text-[12.5px]">
                  <span className="text-serious font-medium">⚠ {h.title}.</span>{" "}
                  <span className="text-ink-2">{h.body}</span>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-ink-3 mt-2">{PERF_ANALYSIS_NOTE} <Link href="/research/performance" className="underline hover:text-s1">Full analysis →</Link></p>
          </div>
          <div>
            <div className="text-[13px] font-semibold mb-1.5">Check the government&apos;s work yourself</div>
            <div className="flex flex-col gap-1.5">
              {CITIZEN_CHECKS.map((c) => (
                <div key={c.label} className="text-[12.5px] flex items-baseline justify-between gap-2 border-b border-grid/60 pb-1">
                  <span>
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className="font-medium text-s1 hover:underline">{c.label}</a>{" "}
                    <span className="text-ink-3">{c.note}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Panel>

      {/* ---- outcomes & risk ---- */}
      <Panel title="Outcomes & risk — the measured city" kicker="Crime · housing · hazards" right={<SnapshotBadge />}>
        <div className="grid lg:grid-cols-2 gap-6">
          <div>
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-[11px] uppercase tracking-wider text-ink-3">
                Violent crimes · per year (FBI NIBRS)
              </span>
              <Src href={OUT_SRC.cdeAgency} label="FBI crime data explorer" />
            </div>
            <Bars data={VIOLENT_CRIME} unit="" labelWidth="4rem" valueFmt={(v) => v.toLocaleString()} />
            <div className="text-[11px] uppercase tracking-wider text-ink-3 mb-2 mt-4">
              Property crimes · per year
            </div>
            <Bars data={PROPERTY_CRIME} unit="" accent="var(--color-s3)" labelWidth="4rem" valueFmt={(v) => v.toLocaleString()} />
            <ul className="text-[11.5px] text-ink-3 list-disc pl-4 space-y-0.5 mt-2">
              {CRIME_NOTES.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="grid grid-cols-2 gap-2">
              {RISK_TILES.map((t) => (
                <Tile key={t.label} {...t} />
              ))}
            </div>
            <ul className="text-[11.5px] text-ink-3 list-disc pl-4 space-y-0.5 mt-3">
              {RISK_NOTES.map((n) => (
                <li key={n.text}>
                  {n.text} <Src href={n.src} />
                </li>
              ))}
            </ul>
            <p className="text-[11px] text-ink-3 mt-2">
              <Link href="/research/outcomes-risk" className="underline hover:text-s1">Full outcomes &amp; risk doc →</Link>
            </p>
          </div>
        </div>
      </Panel>

      {/* ---- accountability & open conflicts ---- */}
      <Panel title="Accountability & open conflicts" kicker="Who is checking the government — status board" right={<SnapshotBadge />}>
        <div className="flex flex-col">
          {MATTERS.map((m) => (
            <div key={m.matter} className="grid md:grid-cols-[13rem_1fr_auto] gap-x-4 gap-y-1 items-start border-b border-grid/60 py-2">
              <div>
                <div className="font-medium text-[13px]">
                  {m.matter}
                  {m.separateAgency && (
                    <span className="ml-1.5 text-[9.5px] uppercase tracking-wider text-page bg-s2 rounded px-1 py-0.5 align-middle">
                      separate agency
                    </span>
                  )}
                </div>
                <div className="text-[11.5px] text-ink-3">{m.counterparty}</div>
                <div className="mt-0.5"><StatusChip status={m.status} label={m.statusLabel} /></div>
              </div>
              <p className="text-[12.5px] text-ink-2 leading-snug">{m.detail}</p>
              <div className="flex md:flex-col items-baseline md:items-end gap-2 md:gap-1 shrink-0">
                <span className="text-[11px] text-ink-2 tabular-nums md:text-right">{m.next}</span>
                <Src href={m.src} />
              </div>
            </div>
          ))}
        </div>
        <p className="text-[11.5px] text-ink-3">{MATTERS_NOTE}{" "}
          <Link href="/research/records-texture" className="underline hover:text-s1">Full adversarial-record doc →</Link>
        </p>
      </Panel>

      {/* ---- civic pulse: live feeds ---- */}
      <div className="grid lg:grid-cols-3 gap-4">
        <Panel title="Upcoming public meetings" kicker="Civic pulse" right={<LiveBadge ok={!!meetings} />}>
          {meetings ? (
            <div className="flex flex-col gap-1.5">
              {meetings.map((m) => (
                <a key={m.title + m.link} href={m.link} target="_blank" rel="noopener noreferrer" className="flex items-baseline justify-between gap-2 text-[12.5px] border-b border-grid/60 pb-1 hover:text-s1">
                  <span className="truncate">{m.body}</span>
                  <span className="text-ink-3 tabular-nums shrink-0">{fmtDate(m.date)}</span>
                </a>
              ))}
            </div>
          ) : (
            <p className="text-[12.5px] text-ink-2">
              Feed unavailable — agendas live on{" "}
              <a className="text-s1 underline" href="https://burbank.granicus.com/ViewPublisher.php?view_id=6">the Granicus portal</a>.
            </p>
          )}
          <Src href="https://burbank.granicus.com/ViewPublisher.php?view_id=6" label="Granicus agendas (official)" />
        </Panel>

        <Panel title="Local news" kicker="Civic pulse" right={<LiveBadge ok={!!news} />}>
          {news ? (
            <div className="flex flex-col gap-1.5">
              {news.map((n) => (
                <a key={n.link} href={n.link} target="_blank" rel="noopener noreferrer" className="text-[12.5px] border-b border-grid/60 pb-1 hover:text-s1 leading-snug">
                  {n.title}
                  <span className="text-ink-3"> · {n.source === "myBurbank" ? "myBurbank" : ""}{n.date ? ` ${fmtDate(n.date)}` : ""}</span>
                </a>
              ))}
            </div>
          ) : (
            <p className="text-[12.5px] text-ink-2">
              Feed unavailable — read{" "}
              <a className="text-s1 underline" href="https://myburbank.com/">myBurbank</a> and the{" "}
              <a className="text-s1 underline" href="https://burbankleader.outlooknewspapers.com/">Burbank Leader</a>.
            </p>
          )}
        </Panel>

        <Panel title="Latest meeting video" kicker="Civic pulse" right={<LiveBadge ok={!!videos} />}>
          {videos ? (
            <div className="flex flex-col gap-2">
              {videos.map((v) => (
                <a key={v.link} href={v.link} target="_blank" rel="noopener noreferrer" className="text-[12.5px] border-b border-grid/60 pb-1.5 hover:text-s1 leading-snug">
                  ▶ {v.title}
                </a>
              ))}
            </div>
          ) : (
            <p className="text-[12.5px] text-ink-2">
              Feed unavailable — watch on{" "}
              <a className="text-s1 underline" href="https://www.youtube.com/@TheBurbankChannel">YouTube @TheBurbankChannel</a>.
            </p>
          )}
          <p className="text-[11.5px] text-ink-3">
            Meetings stream live on the Burbank Channel (Spectrum 6) and YouTube; archives on Granicus.
          </p>
        </Panel>
      </div>

      {/* ---- timeline ---- */}
      <Panel
        title="Where power is moving — the timeline"
        kicker="Past 18 months · next 24"
        right={<SnapshotBadge />}
      >
        <Timeline todayYmd={todayYmd} />
      </Panel>

      {/* ---- annual cycle ---- */}
      <Panel title="The annual cycle of Burbank government" kicker="The recurring rhythm — when to show up" right={<SnapshotBadge />}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {YEAR_CYCLE.map((m) => (
            <div key={m.month} className="bg-surface-2 border border-edge rounded-md px-3 py-2">
              <div className="text-[12px] font-semibold text-s1 mb-1">{m.month}</div>
              <ul className="text-[11.5px] text-ink-2 space-y-0.5">
                {m.civic.map((c) => (
                  <li key={c}>· {c}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-grid pt-3 mt-1">
          <div className="text-[11px] uppercase tracking-wider text-ink-3 mb-1.5">Standing rhythms</div>
          <div className="grid md:grid-cols-2 gap-x-6 gap-y-1">
            {STANDING.map((s) => (
              <div key={s.what} className="text-[12px] flex items-baseline justify-between gap-2 border-b border-grid/60 pb-1">
                <span>
                  <span className="font-medium">{s.what}</span>
                  <span className="text-ink-2"> — {s.when}.</span>{" "}
                  <span className="text-ink-3">{s.how}</span>
                </span>
                <Src href={s.src} />
              </div>
            ))}
          </div>
        </div>
      </Panel>

      {/* ---- footer pointer ---- */}
      <div className="text-[12.5px] text-ink-2 bg-surface border border-edge rounded-lg px-4 py-3 flex flex-col gap-1.5">
        <span>
          Go deeper: <Link href="/history" className="text-s1 underline">History of Burbank</Link> ·{" "}
          <Link href="/research" className="text-s1 underline">the full research library</Link> ·{" "}
          <Link href="/get-involved" className="text-s1 underline">get involved</Link>.
        </span>
        <span className="text-[11.5px] text-ink-3">
          Download this page&apos;s data as JSON:{" "}
          {["government", "election", "finances", "plans", "performance", "timeline", "calendar", "involve", "demographics", "economy", "accountability", "outcomes", "people", "money-politics", "benchmarks"].map((n, i) => (
            <span key={n}>
              {i > 0 && " · "}
              <a href={`/data/${n}`} className="underline hover:text-s1">{n}</a>
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
