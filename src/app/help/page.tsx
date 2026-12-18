import type { Metadata } from "next";
import Link from "next/link";
import { Panel } from "@/components/ui";

export const metadata: Metadata = {
  title: "Help — Burbank Civic Dashboard",
  description:
    "Where to get started, what each view is for, one scenario walked end to end, and how students can use this site.",
};

const VIEWS: { view: string; what: string; href: string }[] = [
  { view: "The Desk → Today", what: "The daily brief, the year at a glance, and the scoreboard: is the city on track by its own targets?", href: "/" },
  { view: "The Files → Numbers", what: "The reference shelf: budget detail, peer-city comparisons, demographics, crime series. Slow-moving, fully cited.", href: "/numbers" },
  { view: "The Files → Research", what: "The 15 long reports everything else is built from. Each claim on the site points back into these.", href: "/research" },
  { view: "The Files → History", what: "How Burbank got like this, 1887 to now.", href: "/history" },
  { view: "People & Power → Who's who", what: "Every recurring public actor — officials, organizers, owners, media — each with a dossier: connections and record.", href: "/who" },
  { view: "Act → Get involved", what: "Where to show up this month, how to speak at meetings, who to call about what.", href: "/get-involved" },
  { view: "Trust → Data & method", what: "What's current, what's stale, when each dataset changes next, and every dataset as JSON. We flag our own staleness.", href: "/trust" },
  { view: "Search (⌕)", what: "Finds people, committees, claims, and datasets — not the open web.", href: "/search" },
  { view: "Your clippings", what: "Your private collection of clipped claims; exports with citations, kept in named research sessions, including a PDF brief. Saved on this device first, then synced to your account when you're signed in.", href: "/clippings" },
];

const SCENARIO: { step: string; detail: React.ReactNode }[] = [
  {
    step: "Open Today.",
    detail: (
      <>The masthead gives the dateline; the <Link href="/#orbit" className="text-link underline">year wheel</Link> shows
      the same moment graphically, with a countdown to the next decision.</>
    ),
  },
  {
    step: "Scan Today's docket.",
    detail: (
      <>In the <Link href="/#brief" className="text-link underline">daily brief</Link>, find the line{" "}
      <em>City Council Meeting — Joint with the Housing Authority · Tue, Dec 8</em> — the meeting expected to
      accept the certified election results.</>
    ),
  },
  {
    step: "Open it large.",
    detail: (
      <>The panel&apos;s <span className="uppercase text-2xs tracking-wider">⤢ large</span> link opens the{" "}
      <Link href="/panel/brief" className="text-link underline">large-print card</Link> — the same records, a type step up,
      a shareable address.</>
    ),
  },
  {
    step: "Check the receipt.",
    detail: (
      <>The docket line links the agenda itself on Granicus; the claim that the county certified the results on
      Nov 27 carries its own <span className="uppercase text-2xs tracking-wider text-link">source ↗</span> link
      to the county&apos;s certification document. Open the original; the number should match. If a source link
      ever doesn&apos;t resolve or match — that&apos;s a bug; tell us.</>
    ),
  },
  {
    step: "Tap ☎ Who.",
    detail: (
      <>Every docket line names its responsible parties from data, not guesswork: for a council item, the whole
      council (citycouncil@burbankca.gov · (818) 238-5750 · 275 E. Olive Ave.) and the eComment path with the
      yellow-card alternative. A BUSD item in the same docket carries the{" "}
      <span className="uppercase text-2xs tracking-wider">separate agency</span> flag — a different podium.</>
    ),
  },
  {
    step: "Choose your channel.",
    detail: (
      <>The email link opens a blank message — <strong>the site never writes your words for you</strong>. The
      agenda link lands on the official Granicus page, where eComment lives (comment by 3 p.m. on meeting day,
      or in person).</>
    ),
  },
  {
    step: "Clip the evidence.",
    detail: (
      <>＋ Clip on the docket line saves it — on this device, instantly, no account needed.</>
    ),
  },
  {
    step: "Prepare your comment.",
    detail: (
      <>In <Link href="/clippings" className="text-link underline">Your clippings</Link> → <em>Copy as brief</em>:
      your clipped claims with citations and dates, ready to paste under your own words.</>
    ),
  },
  {
    step: "Verify you're aiming right.",
    detail: (
      <>The responsible line named the City Council — not the county, not the school district. You are,
      verifiably, talking to the body that decides.</>
    ),
  },
  {
    step: "Done.",
    detail: (
      <>You arrived knowing nothing about Monday&apos;s agenda; you leave with the meeting time, the deciding
      body&apos;s contact, a citable fact, and the official comment channel.</>
    ),
  },
];

export default function Help() {
  return (
    <div className="flex flex-col gap-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Help</h1>
        <p className="text-lede text-ink-2 mt-2 leading-relaxed max-w-3xl">
          Where to start, what each view is for, one scenario walked end to
          end — and how students can use this site.
        </p>
        <nav aria-label="Sections" className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-sm">
          <a href="#start" className="text-link underline decoration-link/30 underline-offset-2 hover:text-accent-hover">Get started</a>
          <a href="#views" className="text-link underline decoration-link/30 underline-offset-2 hover:text-accent-hover">The views</a>
          <a href="#scenario" className="text-link underline decoration-link/30 underline-offset-2 hover:text-accent-hover">One scenario, walked</a>
          <a href="#students" className="text-link underline decoration-link/30 underline-offset-2 hover:text-accent-hover">For students</a>
        </nav>
      </div>

      <Panel id="start" title="Get started" kicker="The 60-second orientation">
        <div className="text-base text-ink-2 leading-relaxed flex flex-col gap-3 max-w-3xl">
          <p>
            <strong className="text-ink">This site is a desk, not a feed.</strong> It watches Burbank&apos;s
            government so you can check in daily or monthly and still be current.
          </p>
          <p>
            <strong className="text-ink">Start on Today</strong> (the front page). The top brief tells you three
            things: what&apos;s on the docket, what moved since yesterday, and where the year stands. It&apos;s
            composed automatically from public feeds and cited records — no editor, no opinions, and quiet days
            say so.
          </p>
          <p>
            <strong className="text-ink">Every fact shows its receipts.</strong> The labeled pill on each panel
            says whether its data is live, a dated snapshot, or awaiting a known event (the{" "}
            <Link href="/trust" className="text-link underline">Data &amp; method</Link> page defines each one).
            Every claim carries a <span className="uppercase text-2xs tracking-wider text-link">source ↗</span>{" "}
            link to the document it came from, and ＋ Clip collects it for export.
          </p>
          <p>
            <strong className="text-ink">The data stays fresh on its own.</strong> Live feeds (meetings, news,
            outages) refresh every few minutes, and the curated research is usually updated nightly, with
            every change dated and cited.
          </p>
          <p>
            <strong className="text-ink">Your data is yours.</strong> Reading needs no account and is never
            tracked — no analytics, no third-party scripts. Clippings are saved on your device first; an account,
            which is invitation-only, exists solely to carry your research sessions across devices. The policy in full — what this site
            collects, what it never does, and the controls you hold — is{" "}
            <Link href="/trust/your-data" className="text-link underline">your data, explained</Link>.
          </p>
          <p>
            <strong className="text-ink">You&apos;re the principal here.</strong> Everything is built to end in an
            action: a meeting to attend, an office to contact, a document to cite.
          </p>
          <p className="text-sm text-ink-3">
            What this site is not: it&apos;s unofficial, snapshot-dated, solo-maintained; no comments, no
            tracking, and your clippings stay private to you.
          </p>
        </div>
      </Panel>

      <Panel id="views" title="The views" kicker="Plain words, one line each — this list mirrors the sidebar">
        <div className="flex flex-col">
          {VIEWS.map((v) => (
            <div key={v.view} className="grid sm:grid-cols-[14rem_minmax(0,1fr)] gap-x-4 gap-y-0.5 border-b border-grid/60 py-2">
              <Link href={v.href} className="text-sm font-semibold text-ink hover:text-accent-hover">
                {v.view}
              </Link>
              <p className="text-sm text-ink-2 leading-snug">{v.what}</p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel
        id="scenario"
        title="One scenario, walked"
        kicker="It's Saturday, Dec 5, 2026. You want to weigh in before the council accepts the election results on Monday."
      >
        <p className="text-sm text-ink-3 -mt-1">
          Ten steps, about three minutes. Everything below is real UI — if a step doesn&apos;t work as written,
          that&apos;s a bug, and we&apos;d rather you knew our standard. (When this docket item passes, the
          scenario swaps to the next real one — Dec 14&apos;s swearing-in, then January&apos;s goal-setting.)
        </p>
        <ol className="flex flex-col gap-3 list-none m-0 p-0">
          {SCENARIO.map((s, i) => (
            <li key={s.step} className="flex gap-3 min-w-0">
              <span className="shrink-0 w-6 h-6 rounded-full bg-surface-2 border border-edge text-xs font-semibold flex items-center justify-center tabular-nums">
                {i + 1}
              </span>
              <p className="text-sm text-ink-2 leading-relaxed min-w-0">
                <strong className="text-ink">{s.step}</strong> {s.detail}
              </p>
            </li>
          ))}
        </ol>
      </Panel>

      <Panel id="students" title="How students can use this site" kicker="Three audiences, one worked example, the guardrails">
        <div className="text-sm text-ink-2 leading-relaxed flex flex-col gap-3 max-w-3xl">
          <p>
            <strong className="text-ink">Civics assignment (middle/high school).</strong> Start on{" "}
            <Link href="/" className="text-link underline">Today</Link> and answer three questions from one
            screen: who governs Burbank, what are they deciding this month, and where does the money come from?
            The scoreboard gives you a thesis in one tap — the city measured against its own targets. If your
            assignment is about your own school district:{" "}
            <Link href="/who?tag=Schools" className="text-link underline">Who&apos;s who → Schools</Link> and the
            schools research doc cover the board, the budget crisis, and the Dec 15 fiscal test — and the{" "}
            <span className="uppercase text-2xs tracking-wider">separate agency</span> flag will teach you the
            single most-missed fact in local civics: the school district is not the city.
          </p>
          <p>
            <strong className="text-ink">Research paper (college).</strong> The export tools are built for you.
            Clip claims as you read (＋ Clip), then export your clippings — every item carries its source link
            and the date you accessed it. Every dataset also downloads as JSON from{" "}
            <Link href="/trust" className="text-link underline">Data &amp; method</Link>. The research docs&apos;
            sources-and-method sections show the arithmetic, so you can check it — and should.
          </p>
          <p>
            <strong className="text-ink">Journalism student.</strong> This site is an exercise in the thing
            you&apos;re learning: every claim has a chain — the research section, then the primary record it
            cites. Practice tracing five claims to their filings. Then read the freshness ledger and the
            brief&apos;s composition rules: how a publication stays honest with no staff is a story in itself.
          </p>
          <div className="bg-surface-2 border border-edge rounded-md px-4 py-3">
            <div className="text-sm font-semibold text-ink mb-1.5">
              Worked example — &ldquo;Is Burbank building enough housing?&rdquo;
            </div>
            <ol className="list-decimal pl-5 space-y-1 text-sm">
              <li><Link href="/#scoreboard" className="text-link underline">Today → scoreboard</Link>: RHNA housing reads 20.6% permitted with ~64% of the cycle elapsed — ◔ behind, against the city&apos;s own certified target of 8,772 homes by 2029.</li>
              <li>The row&apos;s <span className="uppercase text-2xs tracking-wider text-link">source ↗</span> goes to the state HCD progress-report dataset — the primary record. That is what you cite.</li>
              <li>＋ Clip the claims you&apos;ll use; add peer-city context from <Link href="/numbers" className="text-link underline">Numbers</Link> (note each figure&apos;s as-of date).</li>
              <li>In <Link href="/clippings" className="text-link underline">Your clippings</Link>, Copy as brief — your bibliography&apos;s raw material, with URLs and access dates attached.</li>
            </ol>
          </div>
          <div>
            <div className="text-sm font-semibold text-ink mb-1">The guardrails (read this part).</div>
            <ul className="list-disc pl-5 space-y-1 text-sm">
              <li><strong className="text-ink">Cite the primary sources this site links — not this site.</strong> We&apos;re an unofficial compilation; the HCD report, the ACFR, the county results page are the citable records.</li>
              <li><strong className="text-ink">Check the dateline.</strong> Every figure carries an as-of date; the freshness pill says when it changes next. Your paper&apos;s date matters — so does ours.</li>
              <li><strong className="text-ink">Unverified means unverified.</strong> Claims we couldn&apos;t confirm are labeled in the sentence. Don&apos;t launder them into fact by citing us.</li>
              <li>If a teacher asks &ldquo;how do you know this is true?&rdquo;, the honest answer this site enables: &ldquo;here&apos;s the original document.&rdquo;</li>
            </ul>
          </div>
        </div>
      </Panel>
    </div>
  );
}
