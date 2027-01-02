import type { Metadata } from "next";
import Link from "next/link";
import { CONTRACTS, pillFor } from "@/lib/temporal";
import { AS_OF } from "@/data/government";
import { Panel, FreshPill, FreshnessLegend, Src } from "@/components/ui";

export const metadata: Metadata = {
  title: "Data & Method — Burbank Civic Dashboard",
  description:
    "How this dashboard's data works: what's live, what's a dated snapshot, what changes next, and how to check every claim.",
};

const GLOSSARY: { term: string; def: string }[] = [
  {
    term: "Snapshot",
    def: "A hand-researched figure, verified against the cited source on the date shown. It does not change until it is re-verified — the date is part of the claim.",
  },
  {
    term: "Live",
    def: "Fetched from the named public feed when the page is viewed (cached up to 15 minutes). If the feed is down, the panel says so and links the official page instead of showing stale data.",
  },
  {
    term: "Awaiting",
    def: "A snapshot that a known, dated event is about to change — like the council roster before the Dec 14 reorganization. The pill names the event.",
  },
  {
    term: "Needs check",
    def: "A claim the research could not verify at a primary source. It is kept visible and labeled rather than silently dropped — absence of verification is information.",
  },
  {
    term: "Separate agency",
    def: "A different government with its own elected board — like Burbank Unified (the city's own school district, not LAUSD). The city council does not run it.",
  },
  {
    term: "No published target (◇)",
    def: "A scoreboard verdict meaning the government publishes no goal to measure itself against. That absence is treated as a finding, not a blank.",
  },
];

export default function Trust() {
  const names = Object.keys(CONTRACTS).sort();
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Data &amp; Method</h1>
        <p className="text-lede text-ink-2 max-w-3xl mt-2 leading-relaxed">
          This is an independent, unofficial research project — not affiliated
          with the City of Burbank or any government. Every number on the site
          is either pulled live from a named public feed or hand-verified
          against a cited source on a stated date. This page is the ledger.
        </p>
      </div>

      <Panel title="How to read the freshness pills" kicker="The vocabulary">
        <FreshnessLegend />
        <p className="text-sm text-ink-2 leading-relaxed max-w-3xl">
          Every panel carries one pill. A pill is a promise about <em>how the
          data got there and when it was last true</em> — never a judgment about
          whether the news is good. Pending or unverified items recede visually;
          failures fade the container but keep the words legible and link out to
          the official source.
        </p>
      </Panel>

      <Panel title="The temporal contract, dataset by dataset" kicker={`Every dataset's promise · snapshot dateline ${AS_OF}`}>
        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse min-w-[640px]">
            <thead>
              <tr className="text-left text-2xs uppercase tracking-wider text-ink-3">
                <th className="font-normal py-1.5 pr-3">Dataset</th>
                <th className="font-normal py-1.5 pr-3">State</th>
                <th className="font-normal py-1.5 pr-3">Next known change</th>
                <th className="font-normal py-1.5 pr-3">What updates it</th>
                <th className="font-normal py-1.5">JSON</th>
              </tr>
            </thead>
            <tbody>
              {names.map((n) => {
                const c = CONTRACTS[n];
                return (
                  <tr key={n} className="border-t border-grid/60 align-top">
                    <td className="py-2 pr-3 font-medium whitespace-nowrap">{n}</td>
                    <td className="py-2 pr-3"><FreshPill f={pillFor(n)} /></td>
                    <td className="py-2 pr-3 text-ink-2">{c.nextChange ?? "—"}</td>
                    <td className="py-2 pr-3 text-ink-2 max-w-[22rem]">{c.trigger}</td>
                    <td className="py-2">
                      {c.basis !== "live-feed" ? (
                        <a href={`/data/${n}`} className="text-link underline hover:text-accent-hover whitespace-nowrap">/data/{n}</a>
                      ) : (
                        <span className="text-ink-3">live</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-2xs text-ink-3">
          Each /data endpoint returns the exact typed records the pages render,
          with this contract attached — nothing is reformatted by hand.
        </p>
      </Panel>

      <Panel title="The method" kicker="How claims get onto this site">
        <ol className="list-decimal pl-5 text-sm text-ink-2 space-y-2 max-w-3xl leading-relaxed">
          <li>
            <span className="font-medium text-ink">Primary sources first.</span>{" "}
            City documents (budgets, ACFRs, staff reports, resolutions), county
            election results, state datasets (HCD, OSFM, State Controller), and
            federal data (FBI CDE, Census ACS). News coverage fills gaps and is
            labeled as such.
          </li>
          <li>
            <span className="font-medium text-ink">Every claim links its source in place.</span>{" "}
            The small <span className="uppercase text-2xs tracking-wider text-link">source ↗</span> links
            go to the document the number came from, not a homepage.
          </li>
          <li>
            <span className="font-medium text-ink">Unverified means labeled, not hidden.</span>{" "}
            Where the research could not confirm something at a primary source,
            the site says so in the sentence itself.
          </li>
          <li>
            <span className="font-medium text-ink">Analysis is labeled as analysis.</span>{" "}
            Scoreboard verdicts and &ldquo;the holes&rdquo; are this project&apos;s
            reading of the cited evidence — argue with the evidence; every row
            links it.
          </li>
          <li>
            <span className="font-medium text-ink">Corrections are welcome and dated in place.</span>{" "}
            Spot an error? Every fact links its source, so it can be checked —
            and fixed with a dateline.
          </li>
          <li>
            <span className="font-medium text-ink">The research is versioned.</span>{" "}
            Every research document ends with a dated Revisions section and
            links its own line-by-line commit history on GitHub, and each
            dataset&apos;s dateline above is bumped by the run that touches
            it. A nightly automated run re-verifies the oldest citations on
            rotation (every entry roughly quarterly) and records itself in
            the changelog; anything touching a named person or group waits
            for human review first — the pipeline is spelled out in the
            research library&apos;s &quot;How This Site Updates Itself.&quot;
          </li>
        </ol>
        <p className="text-sm text-ink-2 mt-1">
          The full research corpus — sixteen cited documents, plus the pipeline explainer and a dated changelog — is readable at{" "}
          <Link href="/research" className="text-link underline hover:text-accent-hover">The Files</Link>.
          Who appears on Who&apos;s Who is governed by its own published
          standard:{" "}
          <Link href="/trust/who-gets-named" className="text-link underline hover:text-accent-hover">
            who gets named here
          </Link>. What the site collects about you, and what it never
          does, is spelled out at{" "}
          <Link href="/trust/your-data" className="text-link underline hover:text-accent-hover">
            your data
          </Link>.
        </p>
      </Panel>

      <Panel title="Your data" kicker="What this site knows about you">
        <p className="text-sm text-ink-2 max-w-3xl">
          Reading this site requires no account and leaves no trail here:
          there are no analytics, no trackers, and no third-party scripts.
          Clippings you collect are saved on your device first. An account exists only
          to carry them across devices as research sessions, is invitation-only, and holds an email address and
          nothing else. The policy in full — what we collect, what we never
          do, and the controls you hold — is the single page{" "}
          <Link href="/trust/your-data" className="text-link underline hover:text-accent-hover">
            your data, explained
          </Link>.
        </p>
      </Panel>

      <Panel title="Glossary" kicker="Terms this site uses precisely">
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-3">
          {GLOSSARY.map((g) => (
            <div key={g.term} className="min-w-0">
              <div className="text-sm font-semibold">{g.term}</div>
              <p className="text-xs text-ink-2 leading-relaxed mt-0.5">{g.def}</p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="Primary feeds this site reads" kicker="Live sources · all public, none authenticated">
        <ul className="text-sm text-ink-2 space-y-1.5">
          <li>Meeting agendas — Granicus RSS <Src href="https://burbank.granicus.com/ViewPublisher.php?view_id=6" /></li>
          <li>Meeting video — the Burbank Channel on YouTube <Src href="https://www.youtube.com/@TheBurbankChannel" /></li>
          <li>Local news — myBurbank RSS + Google News <Src href="https://myburbank.com/" /></li>
          <li>Electric outages — BWP outage API <Src href="https://www.burbankwaterandpower.com/power-outage-page" /></li>
          <li>Weather — National Weather Service (KBUR) · air quality — Open-Meteo <Src href="https://forecast.weather.gov/zipcity.php?inputstring=Burbank,CA" /></li>
          <li>Election results — LA County RR/CC (sunsets Feb 2027, after certification) <Src href="https://results.lavote.gov/" /></li>
        </ul>
        <p className="text-2xs text-ink-3">
          Fetchers fail soft: when a feed is down the panel links the official
          page instead of rendering stale or empty data as if it were fresh.
        </p>
      </Panel>
    </div>
  );
}
