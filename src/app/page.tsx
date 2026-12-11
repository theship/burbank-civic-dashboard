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
import { composeBrief } from "@/lib/brief";
import { pillFor } from "@/lib/temporal";
import { AS_OF, councilFor, OTHER_ELECTED, STRUCTURE, REPS } from "@/data/government";
import {
  COUNCIL_RESULTS,
  MEASURES,
  MEASURE_EXPLAINERS,
  ELECTION_NOTES,
  ELECTION_SRC,
  TURNOUT_NOTE,
} from "@/data/election";
import { FIN_TILES, DEFICIT_ARC, DEFICIT_CONTEXT, SHORTFALL_STORY } from "@/data/finances";
import { MATTERS, MATTERS_NOTE } from "@/data/accountability";
import { SCOREBOARD, SCOREBOARD_NOTE, VERDICT_META } from "@/data/ontrack";
import { CivicOrbit } from "@/components/CivicOrbit";
import { ClipButton } from "@/components/clip";
import {
  Panel,
  Tile,
  Bars,
  StatusChip,
  Src,
  FreshPill,
  MeasureBar,
  Timeline,
  SeparateAgency,
} from "@/components/ui";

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

export default async function Desk() {
  const [meetings, videos, news, outages, weather, liveElection] =
    await Promise.all([
      getUpcomingMeetings(),
      getLatestVideos(),
      getNews(),
      getOutages(),
      getWeather(),
      getLiveElection(),
    ]);

  const todayYmd = todayPacificYmd();
  const brief = composeBrief({ todayYmd, meetings, news, videos, outages });
  const council = councilFor(todayYmd);

  // Live county rows merge INTO the curated snapshot by name; snapshot wins
  // if names don't line up. Live data never silently replaces curated data.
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
    <div className="flex flex-col gap-6">
      {/* ---- masthead ---- */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">The Desk</h1>
        <p className="text-lede text-ink-2 max-w-3xl mt-2 leading-relaxed">
          You run this city — here&apos;s today. An independent, unofficial desk
          on Burbank, California: what&apos;s on the docket, what moved, and
          whether the government is on track, every claim linked to its source.
        </p>
        <p className="text-xs text-ink-3 mt-2">
          Live tiles pull public feeds; everything else is a cited snapshot as of {AS_OF}.{" "}
          {weather && (
            <span className="tabular-nums">
              · {weather.tempF !== null ? `${weather.tempF}°F` : ""}
              {weather.aqi != null && ` · AQI ${weather.aqi} (${weather.aqi <= 50 ? "good" : weather.aqi <= 100 ? "moderate" : "unhealthy+"})`}
              {weather.forecast ? ` · ${weather.forecast}` : ""}
            </span>
          )}
        </p>
      </div>

      {/* ---- the daily brief ---- */}
      <Panel
        id="brief"
        title="The daily brief"
        kicker="City desk · composed from today's feeds and the dated record"
        right={<FreshPill f={{ state: "live", detail: "feeds" }} />}
      >
        <div className="grid lg:grid-cols-3 gap-6">
          {/* docket */}
          <div className="min-w-0">
            <div className="text-base font-semibold mb-2">Today&apos;s docket</div>
            {brief.docket.length > 0 ? (
              <div className="flex flex-col gap-3">
                {brief.docket.map((d) => (
                  <div key={d.ymd + d.title} className="border-b border-grid/70 pb-2.5 min-w-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-medium min-w-0">
                        {d.href ? (
                          <a href={d.href} target="_blank" rel="noopener noreferrer" className="hover:text-accent-hover">
                            {d.title}
                          </a>
                        ) : (
                          d.title
                        )}
                      </span>
                      <span className={`text-2xs shrink-0 tabular-nums ${d.when === "today" ? "font-semibold text-ink" : "text-ink-3"}`}>
                        {d.when}
                      </span>
                    </div>
                    {d.detail && <p className="text-xs text-ink-2 mt-0.5 leading-snug">{d.detail}</p>}
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 mt-1">
                      {d.contacts.map((c) => (
                        <a
                          key={c.href}
                          href={c.href}
                          target={c.href.startsWith("http") ? "_blank" : undefined}
                          rel="noopener noreferrer"
                          className="text-2xs uppercase tracking-wider text-link hover:text-accent-hover"
                          title={c.note}
                        >
                          {c.voice ? "◈" : "☎"} {c.label}
                          {c.voice && c.note && (
                            <span className="text-ink-3 normal-case tracking-normal"> · {c.note}</span>
                          )}
                        </a>
                      ))}
                      <ClipButton title={`${d.title} (${d.when})`} fragment="brief" source={d.href} compact />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-ink-2">
                A quiet day — nothing public is scheduled in the next week.{" "}
                {meetings === null && (
                  <>
                    (The agenda feed is unavailable; check{" "}
                    <a className="text-link underline" href="https://burbank.granicus.com/ViewPublisher.php?view_id=6">Granicus</a>.)
                  </>
                )}
              </p>
            )}
          </div>

          {/* what's moved */}
          <div className="min-w-0">
            <div className="text-base font-semibold mb-2">What&apos;s moved</div>
            {brief.moved.length > 0 ? (
              <div className="flex flex-col gap-2">
                {brief.moved.map((m) => (
                  <div key={m.kind + m.title} className="text-sm leading-snug border-b border-grid/70 pb-1.5 min-w-0">
                    {m.kind === "outage" && <span className="text-serious font-semibold">⚠ </span>}
                    {m.href ? (
                      <a href={m.href} target="_blank" rel="noopener noreferrer" className="hover:text-accent-hover">
                        {m.title}
                      </a>
                    ) : (
                      m.title
                    )}
                    {m.note && <span className="text-2xs text-ink-3"> · {m.note}</span>}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-ink-2">Nothing new in the last 48 hours — the feeds are quiet.</p>
            )}
          </div>

          {/* the cycle */}
          <div className="min-w-0">
            <div className="text-base font-semibold mb-2">Where we are in the cycle</div>
            {brief.cycle.entry && (
              <>
                <div className="text-2xs uppercase tracking-wider text-ink-3 mb-1">{brief.cycle.entry.month}</div>
                <ul className="text-sm text-ink-2 space-y-1">
                  {brief.cycle.entry.civic.map((c) => (
                    <li key={c}>· {c}</li>
                  ))}
                </ul>
              </>
            )}
            {brief.cycle.nextAnchor && (
              <p className="text-xs text-ink-3 mt-2 border-t border-grid pt-2">
                Next anchor: <span className="text-ink-2 font-medium">{brief.cycle.nextAnchor.label}</span>{" "}
                <span className="tabular-nums">{brief.cycle.nextAnchor.when}</span>
              </p>
            )}
            <p className="text-2xs text-ink-3 mt-2">
              From the <Link href="/numbers#cycle" className="underline hover:text-accent-hover">annual civic calendar</Link> — recurring, dates approximate.
            </p>
          </div>
        </div>
      </Panel>

      {/* ---- the civic orbit ---- */}
      <Panel
        id="orbit"
        title="The year, as one turning wheel"
        kicker="Elections · money · plans · accountability — the next 9 months and the 90-day wake"
        right={<FreshPill f={pillFor("timeline")} />}
      >
        <CivicOrbit todayYmd={todayYmd} />
        <p className="text-2xs text-ink-3">
          Dated events from the cited research record (<Link href="/research" className="underline hover:text-accent-hover">the files</Link>);
          dashed marks are approximate; the rim dots are beyond the nine-month window.{" "}
          <a href="/data/timeline" className="underline hover:text-accent-hover">data ↗</a>
        </p>
      </Panel>

      {/* ---- on track? ---- */}
      <Panel
        id="scoreboard"
        title="Is the government on track?"
        kicker="By its own targets where it publishes them — by general benchmarks where it doesn't"
        right={<FreshPill f={pillFor("outcomes")} />}
      >
        <div className="grid md:grid-cols-2 gap-x-6 gap-y-1">
          {SCOREBOARD.map((r) => {
            const v = VERDICT_META[r.verdict];
            return (
              <div key={r.metric} className="flex items-start gap-2.5 border-b border-grid/70 py-2 min-w-0">
                <span
                  className={`shrink-0 text-base leading-6 ${
                    r.verdict === "on" ? "text-good" : r.verdict === "off" ? "text-critical" : r.verdict === "behind" ? "text-warning" : "text-ink-3"
                  }`}
                  aria-hidden
                >
                  {v.glyph}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-sm font-semibold">{r.metric}</span>
                    <span
                      className={`text-2xs uppercase tracking-wider ${
                        r.verdict === "on" ? "text-good" : r.verdict === "off" ? "text-critical" : r.verdict === "behind" ? "text-warning" : "text-ink-3"
                      }`}
                    >
                      {v.label}
                    </span>
                    <span className="text-2xs text-ink-3">· {r.basis}</span>
                  </div>
                  <p className="text-xs text-ink-2 leading-snug mt-0.5">
                    {r.evidence} <Src href={r.src} />
                    {r.more && (
                      <>
                        {" "}
                        <Link href={r.more} className="text-2xs uppercase tracking-wider text-link hover:text-accent-hover">
                          more ↓
                        </Link>
                      </>
                    )}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        <p className="text-2xs text-ink-3">{SCOREBOARD_NOTE}</p>
      </Panel>

      {/* ---- transition note ---- */}
      <div className="border border-warning-edge bg-warning-muted rounded-lg px-4 py-3">
        <div className="text-2xs uppercase tracking-[0.15em] text-warning font-semibold mb-1">
          {council.note.headline}
        </div>
        <p className="text-sm text-ink leading-relaxed max-w-5xl">
          {council.note.body} <Src href={council.note.src} />
        </p>
      </div>

      {/* ---- who's in charge ---- */}
      <div className="grid lg:grid-cols-3 gap-4">
        <Panel
          id="in-charge"
          title="Who's in charge"
          kicker="City Council"
          right={<FreshPill f={pillFor("government")} />}
          className="lg:col-span-2"
        >
          <div className="grid sm:grid-cols-2 gap-2">
            {council.members.map((p) => (
              <div key={p.name} className="bg-surface-2 border border-edge rounded-md px-3 py-2.5 min-w-0">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold text-sm">{p.name}</span>
                  <Src href={p.src} label="bio" />
                </div>
                <div className="text-2xs text-link font-medium">{p.role}</div>
                <p className="text-xs text-ink-2 mt-1 leading-snug">{p.detail}</p>
                {p.email && (
                  <a href={`mailto:${p.email}`} className="text-2xs text-ink-3 hover:text-accent-hover break-all">{p.email}</a>
                )}
              </div>
            ))}
            {council.incoming.map((p) => (
              <div key={p.name} className="bg-surface-2 border border-warning-edge rounded-md px-3 py-2.5 min-w-0">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold text-sm">{p.name}</span>
                  <Src href={p.src} label="statement" />
                </div>
                <div className="text-2xs text-warning font-medium">{p.role}</div>
                <p className="text-xs text-ink-2 mt-1 leading-snug">{p.detail}</p>
              </div>
            ))}
          </div>
          {council.mayorUnverified && (
            <p className="text-xs text-ink-3 italic">
              Mayor and vice mayor: chosen at the Dec 14 reorganization — this desk marks them
              unknown until the meeting record confirms them.
            </p>
          )}
          <div className="text-xs text-ink-3">
            Reach the whole council:{" "}
            <a href="mailto:citycouncil@burbankca.gov" className="text-ink-2 hover:text-accent-hover underline">citycouncil@burbankca.gov</a>{" "}
            · (818) 238-5750 · 275 E. Olive Ave.{" "}
            <Link href="/who" className="underline hover:text-accent-hover">All people &amp; power →</Link>
          </div>
        </Panel>

        <Panel title="How power works here" kicker="Structure" right={<FreshPill f={pillFor("government")} />}>
          <p className="text-sm text-ink-2 leading-relaxed">{STRUCTURE.summary}</p>
          <Src href={STRUCTURE.src} label="city: form of government" />
          <div className="border-t border-grid pt-2 mt-1 flex flex-col gap-1.5">
            {OTHER_ELECTED.map((p) => (
              <div key={p.name} className="text-sm">
                <span className="font-medium">{p.name}</span>{" "}
                <span className="text-ink-2">— {p.role}.</span>{" "}
                <span className="text-ink-3 text-xs">{p.detail}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-grid pt-2 flex flex-col gap-1">
            <div className="text-2xs uppercase tracking-wider text-ink-3">Represents Burbank elsewhere</div>
            {REPS.map((r) => (
              <div key={r.name} className="text-xs flex items-baseline justify-between gap-2 min-w-0">
                <span className="min-w-0"><span className="font-medium">{r.name}</span> <span className="text-ink-2">· {r.role}</span></span>
                <Src href={r.src} />
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* ---- election ---- */}
      <div className="grid lg:grid-cols-5 gap-4">
        <Panel
          id="election"
          title="November 3, 2026 — who just got elected"
          kicker="Election · vote for three"
          right={<FreshPill f={electionIsLive ? { state: "live", detail: "county feed · hourly" } : pillFor("election")} />}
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
          <div className="text-xs text-ink-2">
            {thirdSeatMargin !== null && (
              <>The third seat: {councilRows[2]?.name.split(" ").pop()} beat {councilRows[3]?.name.split(" ").pop()} by{" "}
              <span className="font-medium text-ink">{thirdSeatMargin.toLocaleString()} votes</span>. </>
            )}
            Winners take office Dec 14, 2026, with terms to Dec 2030.
          </div>
          <ul className="text-2xs text-ink-3 list-disc pl-4 space-y-0.5">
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

        <Panel title="The three ballot measures" kicker="Election" right={<FreshPill f={pillFor("election")} />} className="lg:col-span-2">
          <div className="flex flex-col gap-2">
            {MEASURES.map((m) => (
              <div key={m.id} className="bg-surface-2 border border-edge rounded-md px-3 py-2.5 min-w-0">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-medium text-sm">{m.name}</span>
                  <span className="flex items-center gap-2 shrink-0">
                    <Src href={m.src} label="results" />
                    <Src
                      href={MEASURE_EXPLAINERS.find((e) => e.id === m.id)?.url ?? m.src}
                      label="what it was"
                    />
                  </span>
                </div>
                <div className="text-xs font-semibold mt-0.5 text-ink">{m.result}</div>
                <MeasureBar yesPct={m.yesPct} />
                <p className="text-xs text-ink-2 mt-1 leading-snug">{m.detail}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      {/* ---- the money, in brief ---- */}
      <Panel
        id="money"
        title="The money"
        kicker="FY 2026-27 budget · FY 2024-25 audit"
        right={<FreshPill f={pillFor("finances")} />}
      >
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2">
          {FIN_TILES.map((t) => (
            <Tile key={t.label} {...t} />
          ))}
        </div>
        <div className="grid lg:grid-cols-3 gap-6 mt-1 border-t border-grid pt-3">
          <div className="lg:col-span-2">
            <div className="text-base font-semibold mb-1">{SHORTFALL_STORY.headline}</div>
            <p className="text-sm text-ink-2 leading-relaxed">{SHORTFALL_STORY.body}</p>
            <div className="flex gap-3 mt-2 flex-wrap">
              {SHORTFALL_STORY.srcs.map((s) => (
                <Src key={s.url} href={s.url} label={s.label} />
              ))}
            </div>
          </div>
          <div>
            <div className="text-2xs uppercase tracking-wider text-ink-3 mb-2">
              The recurring balance, over time
            </div>
            <div className="flex flex-col gap-1.5">
              {DEFICIT_ARC.map((p) => (
                <div key={p.label} className="flex items-baseline justify-between text-sm border-b border-grid/60 pb-1">
                  <span className="text-ink-3">{p.label} <span className="text-2xs">· {p.note}</span></span>
                  <span className={`font-semibold tabular-nums ${p.value < 0 ? "text-serious" : "text-ink"}`}>
                    {p.value > 0 ? "+" : "−"}${Math.abs(p.value).toFixed(1)}M
                  </span>
                </div>
              ))}
            </div>
            <p className="text-2xs text-ink-3 mt-2">{DEFICIT_CONTEXT}</p>
            <p className="text-xs mt-2">
              <Link href="/numbers" className="text-link underline hover:text-accent-hover">
                All the numbers: revenues, spending, peers, demographics →
              </Link>
            </p>
          </div>
        </div>
      </Panel>

      {/* ---- accountability & open conflicts ---- */}
      <Panel
        id="accountability"
        title="Accountability & open conflicts"
        kicker="Who is checking the government — status board"
        right={<FreshPill f={pillFor("accountability")} />}
      >
        <div className="flex flex-col">
          {MATTERS.map((m) => (
            <div key={m.matter} className="grid md:grid-cols-[13rem_minmax(0,1fr)_auto] gap-x-4 gap-y-1 items-start border-b border-grid/60 py-2">
              <div className="min-w-0">
                <div className="font-medium text-sm">
                  {m.matter}
                  {m.separateAgency && <SeparateAgency />}
                </div>
                <div className="text-2xs text-ink-3">{m.counterparty}</div>
                <div className="mt-0.5"><StatusChip status={m.status} label={m.statusLabel} /></div>
              </div>
              <p className="text-xs text-ink-2 leading-snug">{m.detail}</p>
              <div className="flex md:flex-col items-baseline md:items-end gap-2 md:gap-1 shrink-0">
                <span className="text-2xs text-ink-2 tabular-nums md:text-right">{m.next}</span>
                <Src href={m.src} />
              </div>
            </div>
          ))}
        </div>
        <p className="text-2xs text-ink-3">{MATTERS_NOTE}{" "}
          <Link href="/research/records-texture" className="underline hover:text-accent-hover">Full adversarial-record doc →</Link>
        </p>
      </Panel>

      {/* ---- civic pulse: live feeds ---- */}
      <div id="pulse" className="grid lg:grid-cols-3 gap-4 scroll-mt-16">
        <Panel title="Upcoming public meetings" kicker="Civic pulse" right={<FreshPill f={meetings ? { state: "live", detail: "Granicus" } : { state: "off", detail: "feed down" }} />}>
          {meetings ? (
            <div className="flex flex-col gap-1.5">
              {meetings.map((m) => (
                <a key={m.title + m.link} href={m.link} target="_blank" rel="noopener noreferrer" className="flex items-baseline justify-between gap-2 text-sm border-b border-grid/60 pb-1 hover:text-accent-hover min-w-0">
                  <span className="truncate">{m.body}</span>
                  <span className="text-ink-3 tabular-nums shrink-0">{fmtDate(m.date)}</span>
                </a>
              ))}
            </div>
          ) : (
            <p className="text-sm text-ink-2">
              Feed unavailable — agendas live on{" "}
              <a className="text-link underline" href="https://burbank.granicus.com/ViewPublisher.php?view_id=6">the Granicus portal</a>.
            </p>
          )}
          <Src href="https://burbank.granicus.com/ViewPublisher.php?view_id=6" label="Granicus agendas (official)" />
        </Panel>

        <Panel title="Local news" kicker="Civic pulse" right={<FreshPill f={news ? { state: "live", detail: "RSS" } : { state: "off", detail: "feed down" }} />}>
          {news ? (
            <div className="flex flex-col gap-1.5">
              {news.map((n) => (
                <a key={n.link} href={n.link} target="_blank" rel="noopener noreferrer" className="text-sm border-b border-grid/60 pb-1 hover:text-accent-hover leading-snug">
                  {n.title}
                  <span className="text-ink-3"> · {n.source === "myBurbank" ? "myBurbank" : ""}{n.date ? ` ${fmtDate(n.date)}` : ""}</span>
                </a>
              ))}
            </div>
          ) : (
            <p className="text-sm text-ink-2">
              Feed unavailable — read{" "}
              <a className="text-link underline" href="https://myburbank.com/">myBurbank</a> and the{" "}
              <a className="text-link underline" href="https://burbankleader.outlooknewspapers.com/">Burbank Leader</a>.
            </p>
          )}
        </Panel>

        <Panel title="Latest meeting video" kicker="Civic pulse" right={<FreshPill f={videos ? { state: "live", detail: "YouTube" } : { state: "off", detail: "feed down" }} />}>
          {videos ? (
            <div className="flex flex-col gap-2">
              {videos.map((v) => (
                <a key={v.link} href={v.link} target="_blank" rel="noopener noreferrer" className="text-sm border-b border-grid/60 pb-1.5 hover:text-accent-hover leading-snug">
                  ▶ {v.title}
                </a>
              ))}
            </div>
          ) : (
            <p className="text-sm text-ink-2">
              Feed unavailable — watch on{" "}
              <a className="text-link underline" href="https://www.youtube.com/@TheBurbankChannel">YouTube @TheBurbankChannel</a>.
            </p>
          )}
          <p className="text-2xs text-ink-3">
            Meetings stream live on the Burbank Channel (Spectrum 6) and YouTube; archives on Granicus.
          </p>
        </Panel>
      </div>

      {/* ---- timeline ---- */}
      <Panel
        id="timeline"
        title="Where power is moving — the timeline"
        kicker="Past 18 months · next 24"
        right={<FreshPill f={pillFor("timeline")} />}
      >
        <Timeline todayYmd={todayYmd} />
      </Panel>

      {/* ---- footer pointer ---- */}
      <div className="text-sm text-ink-2 bg-surface border border-edge rounded-lg px-4 py-3 flex flex-col gap-1.5">
        <span>
          Go deeper: <Link href="/numbers" className="text-link underline">the numbers</Link> ·{" "}
          <Link href="/research" className="text-link underline">the research files</Link> ·{" "}
          <Link href="/who" className="text-link underline">people &amp; power</Link> ·{" "}
          <Link href="/get-involved" className="text-link underline">act</Link> ·{" "}
          <Link href="/trust" className="text-link underline">how this data works</Link>.
        </span>
        <span className="text-2xs text-ink-3">
          Download this page&apos;s data as JSON:{" "}
          {["government", "election", "finances", "timeline", "calendar", "accountability", "outcomes"].map((n, i) => (
            <span key={n}>
              {i > 0 && " · "}
              <a href={`/data/${n}`} className="underline hover:text-accent-hover">{n}</a>
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
