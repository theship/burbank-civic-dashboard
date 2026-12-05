import Link from "next/link";
import {
  getUpcomingMeetings,
  getLatestVideos,
  getNews,
  getOutages,
  getWeather,
  getLiveElection,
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
import { COUNCIL_RESULTS, MEASURES, ELECTION_NOTES, ELECTION_SRC } from "@/data/election";
import { FIN_TILES, GF_REVENUES, GF_SPENDING, SHORTFALL_STORY, RATINGS } from "@/data/finances";
import { UNIQUE, PLANS, WATCHLIST } from "@/data/plans";
import { PERF_EVIDENCE, PERF_HOLES, PERF_ANALYSIS_NOTE, CITIZEN_CHECKS } from "@/data/performance";
import { YEAR_CYCLE, STANDING } from "@/data/calendar";
import { Panel, Tile, Bars, StatusChip, Src, LiveBadge, SnapshotBadge } from "@/components/ui";

export const revalidate = 900;

function fmtDate(d: Date | null): string {
  if (!d) return "";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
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
  const liveCouncil =
    liveElection?.find((c) => c.rows.length >= 8 && c.title.toUpperCase().includes("COUNCIL")) ?? null;

  return (
    <div className="flex flex-col gap-4">
      {/* ---- page head ---- */}
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            State of the Government
          </h1>
          <p className="text-[13px] text-ink-2 max-w-3xl mt-1">
            Burbank, California — pop. ~105,000, a charter city that owns its own
            utility, airport stake, police, fire, transit, and libraries. Live
            tiles pull public feeds; everything else is a cited snapshot as of{" "}
            {AS_OF}.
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
        <div className="bg-surface border border-edge rounded-md px-3 py-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-ink-2">Weather · KBUR</span>
            <LiveBadge ok={weather !== null} />
          </div>
          {weather ? (
            <div className="mt-1">
              <span className="text-xl font-semibold">{weather.tempF !== null ? `${weather.tempF}°F` : "—"}</span>
              <div className="text-[11px] text-ink-3 leading-snug">{weather.forecast ?? ""}</div>
            </div>
          ) : (
            <a href="https://forecast.weather.gov/zipcity.php?inputstring=Burbank,CA" className="block mt-1 text-sm text-s1 underline">NWS forecast →</a>
          )}
        </div>
        <div className="bg-surface border border-edge rounded-md px-3 py-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-ink-2">Air quality (US AQI)</span>
            <LiveBadge ok={weather?.aqi != null} />
          </div>
          {weather?.aqi != null ? (
            <div className="mt-1">
              <span className={`text-xl font-semibold ${weather.aqi <= 50 ? "text-delta-good" : weather.aqi <= 100 ? "text-warning" : "text-serious"}`}>
                {weather.aqi}
              </span>
              <span className="text-[12px] text-ink-2 ml-2">
                {weather.aqi <= 50 ? "good" : weather.aqi <= 100 ? "moderate" : "unhealthy+"}
              </span>
            </div>
          ) : (
            <a href="https://www.airnow.gov/?city=Burbank&state=CA&country=USA" className="block mt-1 text-sm text-s1 underline">AirNow →</a>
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
          kicker="Election"
          right={liveCouncil ? <LiveBadge ok /> : <span className="text-[10px] uppercase tracking-wider text-ink-3">county count · Nov 27</span>}
          className="lg:col-span-3"
        >
          {liveCouncil ? (
            <div className="capitalize">
              <Bars
                unit=""
                data={liveCouncil.rows.map((r) => ({
                  label: r.name.toLowerCase(),
                  value: r.votes,
                }))}
              />
            </div>
          ) : (
            <Bars
              unit=""
              data={COUNCIL_RESULTS.rows.map((r) => ({
                label: r.winner ? `✓ ${r.name}` : r.name,
                value: r.votes,
              }))}
            />
          )}
          <div className="text-[12px] text-ink-2">
            <span className="text-delta-good font-medium">✓ Elected:</span> Perez (incumbent), Van Gorder, Southerland — terms to Dec 2030, sworn in Dec 14, 2026.
          </div>
          <ul className="text-[11.5px] text-ink-3 list-disc pl-4 space-y-0.5">
            {ELECTION_NOTES.map((n) => (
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
                  <Src href={m.src} />
                </div>
                <div className={`text-[12px] font-semibold mt-0.5 ${m.passed ? "text-delta-good" : "text-serious"}`}>
                  {m.passed ? "✓ " : "✕ "}{m.result}
                </div>
                <p className="text-[12px] text-ink-2 mt-1 leading-snug">{m.detail}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* ---- money ---- */}
      <Panel title="The money" kicker="FY 2026-27 budget · FY 2024-25 audit" right={<SnapshotBadge />}>
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2">
          {FIN_TILES.map((t) => (
            <Tile key={t.label} {...t} />
          ))}
        </div>
        <div className="grid lg:grid-cols-2 gap-6 mt-2">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-ink-3 mb-2">
              General Fund revenues · $M
            </div>
            <Bars data={GF_REVENUES} />
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wider text-ink-3 mb-2">
              General Fund recurring spending · $M
            </div>
            <Bars data={GF_SPENDING} accent="var(--color-s3)" />
            <div className="text-[11px] text-ink-3 mt-1.5">
              Police + Fire ≈ 49% of recurring spending; ~73% of the budget is salaries & benefits.
            </div>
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
      </Panel>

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

      {/* ---- annual cycle ---- */}
      <Panel title="The annual cycle of Burbank government" kicker="When to show up" right={<SnapshotBadge />}>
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
      <div className="text-[12.5px] text-ink-2 bg-surface border border-edge rounded-lg px-4 py-3 flex flex-wrap gap-x-6 gap-y-1">
        <span>
          Go deeper: <Link href="/history" className="text-s1 underline">History of Burbank</Link> ·{" "}
          <Link href="/research" className="text-s1 underline">the full research library</Link> (8 cited documents) ·{" "}
          <Link href="/get-involved" className="text-s1 underline">get involved</Link>.
        </span>
      </div>
    </div>
  );
}
