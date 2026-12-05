import type { Metadata } from "next";
import Link from "next/link";
import { pillFor } from "@/lib/temporal";
import { EXEC_TEAM } from "@/data/government";
import {
  GF_REVENUES,
  GF_REVENUES_TOTAL,
  GF_SPENDING,
  GF_SPENDING_TOTAL,
  TOT_PEERS,
  RATINGS,
  FIN_SRC,
} from "@/data/finances";
import { UNIQUE, PLANS, WATCHLIST } from "@/data/plans";
import { PERF_EVIDENCE, PERF_HOLES, PERF_ANALYSIS_NOTE, CITIZEN_CHECKS } from "@/data/performance";
import { DEMO_TILES, RENTER_PEERS, DEMO_NOTES, DEMO_SRC } from "@/data/demographics";
import { EMPLOYERS, ECON_TILES, ECON_NOTES, ECON_CAVEAT, ECON_SRC } from "@/data/economy";
import { MP_TILES, CANDIDATE_MONEY, MP_NOTES, MP_CAVEAT, MP_SRC } from "@/data/money-politics";
import { PEER_ROWS, PEER_FOOTNOTES, BM_EXTRAS, BM_SRC } from "@/data/benchmarks";
import { VIOLENT_CRIME, PROPERTY_CRIME, CRIME_NOTES, RISK_TILES, RISK_NOTES, OUT_SRC } from "@/data/outcomes";
import { YEAR_CYCLE, STANDING } from "@/data/calendar";
import { Panel, Tile, Bars, StatusChip, Src, FreshPill } from "@/components/ui";

export const metadata: Metadata = {
  title: "The Numbers — Burbank Civic Dashboard",
  description:
    "The reference layer: revenues, spending, peers, demographics, economy, crime, risk, performance — every figure cited.",
};

export const revalidate = 3600;

const SECTIONS = [
  { href: "#budget", label: "Budget detail" },
  { href: "#politics-money", label: "Money in politics" },
  { href: "#people", label: "Who lives here" },
  { href: "#economy", label: "Economic power" },
  { href: "#plans", label: "Plans in motion" },
  { href: "#performance", label: "Performance" },
  { href: "#outcomes", label: "Outcomes & risk" },
  { href: "#peers", label: "Peer cities" },
  { href: "#departments", label: "Departments" },
  { href: "#cycle", label: "The annual cycle" },
];

export default function Numbers() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">The Numbers</h1>
        <p className="text-lede text-ink-2 max-w-3xl mt-2 leading-relaxed">
          The reference layer behind the Desk: budget detail, demographics, the
          economy, crime and risk, performance — the historical and comparative
          figures, every one cited in place.
        </p>
        <nav aria-label="Sections" className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-sm">
          {SECTIONS.map((s) => (
            <a key={s.href} href={s.href} className="text-link hover:text-accent-hover underline decoration-link/30 underline-offset-2">
              {s.label}
            </a>
          ))}
        </nav>
      </div>

      {/* ---- budget detail ---- */}
      <Panel id="budget" title="The budget, line by line" kicker="FY 2026-27 General Fund" right={<FreshPill f={pillFor("finances")} />}>
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="min-w-0">
            <div className="flex items-baseline justify-between mb-2 gap-2">
              <span className="text-2xs uppercase tracking-wider text-ink-3">
                General Fund revenues · $M · FY 26-27
              </span>
              <Src href={FIN_SRC.matrix} label="budget matrix" />
            </div>
            <Bars data={GF_REVENUES} valueFmt={(v) => v.toFixed(1)} />
            <div className="text-2xs text-ink-3 mt-1.5">
              Total recurring: <span className="text-ink-2 font-medium">${GF_REVENUES_TOTAL.value}M</span> (revised FY 25-26: ${GF_REVENUES_TOTAL.prev}M — the hairline tick on each bar).
              Mid-year, FY 25-26 sales tax was revised down ~$3.4M — the budget&apos;s quiet bad news.
            </div>
          </div>
          <div className="min-w-0">
            <div className="flex items-baseline justify-between mb-2 gap-2">
              <span className="text-2xs uppercase tracking-wider text-ink-3">
                General Fund recurring spending · $M · FY 26-27
              </span>
              <Src href={FIN_SRC.matrix} label="budget matrix" />
            </div>
            <Bars data={GF_SPENDING} accent="var(--color-s3)" valueFmt={(v) => v.toFixed(1)} />
            <div className="text-2xs text-ink-3 mt-1.5">
              Total recurring: <span className="text-ink-2 font-medium">${GF_SPENDING_TOTAL}M</span>.
              Police + Fire ≈ 49% of recurring spending; per the city&apos;s Budget at a Glance, ~73% of the recurring budget is salaries &amp; benefits (not independently verified).
            </div>
          </div>
        </div>
        <div className="grid lg:grid-cols-2 gap-6 mt-2 border-t border-grid pt-3">
          <div className="min-w-0">
            <div className="text-2xs uppercase tracking-wider text-ink-3 mb-2">
              Hotel tax (TOT) after Measure C, vs neighbors · %
            </div>
            <Bars
              data={TOT_PEERS}
              unit="%"
              accent="var(--color-s4)"
              valueFmt={(v) => v.toFixed(v % 1 ? 2 : 0)}
            />
            <p className="text-2xs text-ink-3 mt-1.5">
              12% is mid-pack: Measure C (79% yes) moves Burbank level with Glendale, below LA and Santa Monica.{" "}
              <Src href={FIN_SRC.resolution} label="Resolution 26-29,718" />
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="text-2xs uppercase tracking-wider text-ink-3">Pressure gauges</div>
            {RATINGS.map((r) => (
              <div key={r.item} className="text-xs flex items-baseline justify-between gap-2 border-b border-grid/60 pb-1 min-w-0">
                <span className="min-w-0"><span className="font-medium">{r.item}:</span> <span className="text-ink-2">{r.rating}</span></span>
                <Src href={r.src} />
              </div>
            ))}
            <p className="text-2xs text-ink-3 mt-1">
              Scale, per resident (2020 pop. 107,337): GF spending ≈ $2,628; pension UAL ≈ $4,091; the deficit ≈ $25.
            </p>
          </div>
        </div>
      </Panel>

      {/* ---- money in politics ---- */}
      <Panel id="politics-money" title="Who funded the election" kicker="Money in politics · 2026 cycle" right={<FreshPill f={pillFor("money-politics")} />}>
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="min-w-0">
            <div className="grid grid-cols-2 gap-2 mb-3">
              {MP_TILES.map((t) => (
                <Tile key={t.label} {...t} />
              ))}
            </div>
            <div className="flex items-baseline justify-between mb-2 gap-2">
              <span className="text-2xs uppercase tracking-wider text-ink-3">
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
            <ul className="text-sm text-ink-2 space-y-2">
              {MP_NOTES.map((n) => (
                <li key={n.src + n.text.slice(0, 20)} className="leading-snug">
                  {n.text} <Src href={n.src} />
                </li>
              ))}
            </ul>
            <p className="text-2xs text-ink-3 mt-3">
              {MP_CAVEAT}{" "}
              <a href={MP_SRC.efile} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent-hover">Original filings: city eFile portal</a>
              {" · "}
              <Link href="/research/money-politics" className="underline hover:text-accent-hover">full doc →</Link>
            </p>
          </div>
        </div>
      </Panel>

      {/* ---- who lives here + economic power ---- */}
      <div className="grid lg:grid-cols-2 gap-4">
        <Panel id="people" title="Who lives here" kicker="The base layer" right={<FreshPill f={pillFor("demographics")} />}>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {DEMO_TILES.map((t) => (
              <Tile key={t.label} {...t} />
            ))}
          </div>
          <div className="mt-1 min-w-0">
            <div className="text-2xs uppercase tracking-wider text-ink-3 mb-2">
              Renter share vs neighbors · % of households (ACS 2020-24)
            </div>
            <Bars data={RENTER_PEERS} unit="%" valueFmt={(v) => v.toFixed(1)} />
          </div>
          <ul className="text-2xs text-ink-3 list-disc pl-4 space-y-0.5">
            {DEMO_NOTES.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <div className="flex gap-3 flex-wrap">
            <Src href={DEMO_SRC.tenure} label="Census ACS tables" />
            <Src href={DEMO_SRC.pitLahsa} label="homeless counts" />
            <Link href="/research/demographics" className="text-2xs uppercase tracking-wider text-ink-3 hover:text-accent-hover">full doc →</Link>
          </div>
        </Panel>

        <Panel id="economy" title="Who holds economic power" kicker="Employers, land & money" right={<FreshPill f={pillFor("economy")} />}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {ECON_TILES.map((t) => (
              <Tile key={t.label} {...t} />
            ))}
          </div>
          <div className="mt-1 min-w-0">
            <div className="flex items-baseline justify-between mb-2 gap-2">
              <span className="text-2xs uppercase tracking-wider text-ink-3">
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
          <ul className="text-2xs text-ink-3 list-disc pl-4 space-y-0.5">
            {ECON_NOTES.map((n) => (
              <li key={n.text}>
                {n.text} <Src href={n.src} />
              </li>
            ))}
          </ul>
          <p className="text-2xs text-ink-3">
            {ECON_CAVEAT}{" "}
            <Link href="/research/economic-power" className="underline hover:text-accent-hover">full doc →</Link>
          </p>
        </Panel>
      </div>

      {/* ---- unique + plans ---- */}
      <div className="grid lg:grid-cols-5 gap-4">
        <Panel title="What makes Burbank unusual" kicker="The self-sufficient city" className="lg:col-span-2">
          <div className="flex flex-col gap-2">
            {UNIQUE.map((u) => (
              <div key={u.title} className="border-b border-grid/60 pb-2 min-w-0">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-medium text-sm">{u.title}</span>
                  <Src href={u.src} />
                </div>
                <p className="text-xs text-ink-2 leading-snug mt-0.5">{u.body}</p>
              </div>
            ))}
          </div>
        </Panel>

        <Panel id="plans" title="Current & future plans" kicker="Projects and policy in motion" right={<FreshPill f={pillFor("plans")} />} className="lg:col-span-3">
          <div className="flex flex-col gap-2">
            {PLANS.map((p) => (
              <div key={p.name} className="bg-surface-2 border border-edge rounded-md px-3 py-2 min-w-0">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <span className="font-medium text-sm">{p.name}</span>
                  <span className="flex items-center gap-3">
                    <StatusChip status={p.status} label={p.statusLabel} />
                    <Src href={p.src} />
                  </span>
                </div>
                <p className="text-xs text-ink-2 leading-snug mt-0.5">{p.body}</p>
              </div>
            ))}
          </div>
          <div className="border-t border-grid pt-2">
            <div className="text-2xs uppercase tracking-wider text-ink-3 mb-1">Watchlist · 2027–28</div>
            <ul className="text-xs text-ink-2 list-disc pl-4 space-y-0.5">
              {WATCHLIST.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
        </Panel>
      </div>

      {/* ---- performance ---- */}
      <Panel id="performance" title="How well is it run — and how well is that tracked?" kicker="Performance & accountability" right={<FreshPill f={pillFor("performance")} />}>
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2">
          {PERF_EVIDENCE.map((e) => (
            <Tile key={e.label} label={e.label} value={e.value} note={e.note} src={e.src} />
          ))}
        </div>
        <div className="grid lg:grid-cols-2 gap-6 mt-2 border-t border-grid pt-3">
          <div>
            <div className="text-base font-semibold mb-1.5">
              The holes <span className="text-2xs font-normal text-ink-3">· research analysis, labeled as such</span>
            </div>
            <div className="flex flex-col gap-1.5">
              {PERF_HOLES.map((h) => (
                <div key={h.title} className="text-sm">
                  <span className="text-serious font-medium">⚠ {h.title}.</span>{" "}
                  <span className="text-ink-2">{h.body}</span>
                </div>
              ))}
            </div>
            <p className="text-2xs text-ink-3 mt-2">{PERF_ANALYSIS_NOTE} <Link href="/research/performance" className="underline hover:text-accent-hover">Full analysis →</Link></p>
          </div>
          <div>
            <div className="text-base font-semibold mb-1.5">Check the government&apos;s work yourself</div>
            <div className="flex flex-col gap-1.5">
              {CITIZEN_CHECKS.map((c) => (
                <div key={c.label} className="text-sm flex items-baseline justify-between gap-2 border-b border-grid/60 pb-1 min-w-0">
                  <span className="min-w-0">
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className="font-medium text-link hover:underline">{c.label}</a>{" "}
                    <span className="text-ink-3">{c.note}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Panel>

      {/* ---- outcomes & risk ---- */}
      <Panel id="outcomes" title="Outcomes & risk — the measured city" kicker="Crime · housing · hazards" right={<FreshPill f={pillFor("outcomes")} />}>
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="min-w-0">
            <div className="flex items-baseline justify-between mb-2 gap-2">
              <span className="text-2xs uppercase tracking-wider text-ink-3">
                Violent crimes · per year (FBI NIBRS)
              </span>
              <Src href={OUT_SRC.cdeAgency} label="FBI crime data explorer" />
            </div>
            <Bars data={VIOLENT_CRIME} unit="" labelWidth="4rem" valueFmt={(v) => v.toLocaleString()} />
            <div className="text-2xs uppercase tracking-wider text-ink-3 mb-2 mt-4">
              Property crimes · per year
            </div>
            <Bars data={PROPERTY_CRIME} unit="" accent="var(--color-s3)" labelWidth="4rem" valueFmt={(v) => v.toLocaleString()} />
            <ul className="text-2xs text-ink-3 list-disc pl-4 space-y-0.5 mt-2">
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
            <ul className="text-2xs text-ink-3 list-disc pl-4 space-y-0.5 mt-3">
              {RISK_NOTES.map((n) => (
                <li key={n.text}>
                  {n.text} <Src href={n.src} />
                </li>
              ))}
            </ul>
            <p className="text-2xs text-ink-3 mt-2">
              <Link href="/research/outcomes-risk" className="underline hover:text-accent-hover">Full outcomes &amp; risk doc →</Link>
            </p>
          </div>
        </div>
      </Panel>

      {/* ---- peers ---- */}
      <Panel id="peers" title="Burbank vs its peers" kicker="FY 2024-25 actuals, per resident" right={<FreshPill f={pillFor("benchmarks")} />}>
        <div className="flex items-baseline justify-between mb-2 gap-2">
          <span className="text-2xs uppercase tracking-wider text-ink-3">
            State Controller city data · Glendale · Pasadena · Santa Monica · Torrance
          </span>
          <Src href={BM_SRC.sco} label="state controller data" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs tabular-nums border-collapse min-w-[560px]">
            <thead>
              <tr className="text-left text-2xs uppercase tracking-wider text-ink-3">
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
        <ul className="text-2xs text-ink-3 mt-2 space-y-0.5">
          {PEER_FOOTNOTES.map((f) => (
            <li key={f}>{f}</li>
          ))}
          {BM_EXTRAS.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </Panel>

      {/* ---- departments ---- */}
      <Panel id="departments" title="Who's responsible for what" kicker="Departments & executive team" right={<FreshPill f={pillFor("government")} />}>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-1.5">
          {EXEC_TEAM.map((d) => (
            <div key={d.dept} className="flex items-start gap-2 text-xs py-1 border-b border-grid/60 min-w-0">
              <div className="min-w-0">
                <span className="font-medium">{d.dept}</span>
                <span className="text-link"> · {d.head}</span>
                <div className="text-ink-3 leading-snug">{d.remit}</div>
              </div>
              <span className="ml-auto shrink-0"><Src href={d.src} /></span>
            </div>
          ))}
        </div>
      </Panel>

      {/* ---- annual cycle ---- */}
      <Panel id="cycle" title="The annual cycle of Burbank government" kicker="The recurring rhythm — when to show up" right={<FreshPill f={pillFor("calendar")} />}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {YEAR_CYCLE.map((m) => (
            <div key={m.month} className="bg-surface-2 border border-edge rounded-md px-3 py-2 min-w-0">
              <div className="text-xs font-semibold text-link mb-1">{m.month}</div>
              <ul className="text-2xs text-ink-2 space-y-0.5">
                {m.civic.map((c) => (
                  <li key={c}>· {c}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-grid pt-3 mt-1">
          <div className="text-2xs uppercase tracking-wider text-ink-3 mb-1.5">Standing rhythms</div>
          <div className="grid md:grid-cols-2 gap-x-6 gap-y-1">
            {STANDING.map((s) => (
              <div key={s.what} className="text-xs flex items-baseline justify-between gap-2 border-b border-grid/60 pb-1 min-w-0">
                <span className="min-w-0">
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

      {/* ---- data pointer ---- */}
      <div className="text-2xs text-ink-3 bg-surface border border-edge rounded-lg px-4 py-3">
        Download this page&apos;s data as JSON:{" "}
        {["finances", "plans", "performance", "demographics", "economy", "money-politics", "benchmarks", "outcomes", "calendar", "government"].map((n, i) => (
          <span key={n}>
            {i > 0 && " · "}
            <a href={`/data/${n}`} className="underline hover:text-accent-hover">{n}</a>
          </span>
        ))}
      </div>
    </div>
  );
}
