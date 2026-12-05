# Burbank Civic Dashboard v0.2 — Experience Storyboard

*Design doc · Dec 5, 2026 · scope: design only. Companion: [feature-spec.md](feature-spec.md), wireframes in [wireframes/](wireframes/).*

The owner's verdict on v0.1: "very much a static experience… I'm not seeing the surprising relationships… entities, timelines, comparisons, and data export, not just prose panels." Mid-design, the owner supplied the organizing metaphor, and it is the right one:

> "I want the design to feel like I have a birdseye view of the gov/community cycle with a daily brief of what everyone's up to today, like a city desk editor."
>
> "This is the sort of thing that is actionable! As if the user is the CEO of the government."

So: **the reader is not an audience — they are the principal.** The site is their desk. Everything below follows from that.

---

## 1 · Design principles

1. **The Desk, not the archive.** The front page is an editor's desk that re-composes itself every morning from rules — today's docket, what moved, where we are in the civic year. The reference library (deep series, demographics, benchmarks) moves one click away. The archive still exists; it just stops being the lobby.
2. **Every claim is actionable — the four-verb contract.** Every brief line, claim, tile and panel carries an *action rail* answering "what would I do about this?": **Contact** (☏ who to call), **Attend** (📍 next dated opportunity to show up), **Read** (§ research-doc anchor → original → archive), **Take** (❝ cite / ⬇ CSV / ＋ tray). A fact without an action rail is a bug.
3. **Honest without daily maintenance.** No human editor exists. The brief is composed by legible, versioned rules; quiet days look quiet; data that outlives its event flags *itself* (⚠ NEEDS UPDATE). The system's honesty must not depend on the maintainer's weekend.
4. **Citation-first, unchanged.** v0.1's provenance discipline is the asset; v0.2 makes the chain *navigable* (claim → doc § → original → archived capture) instead of a bare "source ↗".
5. **Server-first, island-sparing.** Everything reads as plain HTML with JS off. Exactly three small client islands are permitted: ⌘K palette, evidence tray, panel-dialog enhancement. No new frameworks, no force-graph libraries, no search service.
6. **Public-safe.** Entities are public-role people only (people.ts inclusion standard, restated on every dossier). Contacts are office contacts only. The tray lives in localStorage; no accounts, no tracking, no stored queries.
7. **344px is a first-class citizen.** The Desk is a single-column, line-based instrument by construction — the mobile design *is* the design.

---

## 2 · Information architecture

**One paragraph:** The site becomes two tiers joined by an entity layer. Tier 1 is **the Desk** (`/`): masthead + machine-composed daily brief, the hero cycle visualization (other agent; the brief and viz read as one instrument), the "Is Burbank on track?" scoreboard, compact who's-in-charge and accountability boards, live civic pulse, and the 4-lane timeline. Tier 2 is **the Files**: `/numbers` (the reference-grade panels lifted off today's long dashboard — finances deep-dive, demographics, economy, benchmarks, crime/risk series, performance), `/research` + `/research/[slug]` (restyled reports), `/history`, `/who` (index) and `/get-involved`. Connecting them: **`/who/[slug]`** — 36 build-time entity dossiers (24 people + 12 orgs) that aggregate relationships, money, timeline and every cited claim about an entity; **`/search`** — a server-rendered query page over entities, claims, research sections, events and datasets (⌘K palette as enhancement); **`/panel/[id]`** — the shareable large-print view of any panel; **`/freshness`** — the honesty ledger; and `/data/[name]` grows `.csv` siblings. Every page links down to sources and sideways to dossiers; every dossier links back to the panels and docs it was built from.

```
/                 THE DESK  (brief ① docket ② moved ③ cycle · hero viz · scoreboard ·
                  who's in charge · accountability · civic pulse · timeline · data health)
/numbers          THE CITY IN NUMBERS (reference panels moved off the front page:
                  money deep-dive · peers · demographics · economy · outcomes/risk · performance)
/who              entity index (tag filter, as today) ──┐
/who/[slug]       ENTITY DOSSIER ×36  ◄── search, brief lines, panel names, doc mentions
/search?q=        server-rendered search (⌘K overlay = same index)
/research         library index (richer cards: dek, counts, freshness)
/research/[slug]  RESEARCH REPORT (restyled renderer; §-anchors are the citation targets)
/history          as today, gains the report treatment
/get-involved     gains "this month" view + the who-to-call directory section
/panel/[id]       large-print card for any panel/tile (no-JS modal target)
/freshness        honesty ledger: every dataset × {asOf, next change, state}
/data/[name]      JSON (exists) + /data/[name].csv (new) + flat claims.csv
```

**Navigation:** header = Desk · Numbers · Who · Research · Get involved + search box (⌘K) + tray. The owner's "maybe move detailed components to another page" is taken as a yes: it is what makes the Desk readable in 30 seconds and the 344px page finite. Each moved panel leaves a one-line lede + key stat on the Desk linking to `/numbers#anchor`, so nothing becomes less discoverable, only less obligatory.

---

## 3 · The Desk: daily brief model

*Wireframe: [wireframes/desk-brief.svg](wireframes/desk-brief.svg) — owner has confirmed the ①/② structure.*

The Desk's top band is a **masthead + three fixed sections**, composed at render (ISR, `revalidate 900`) by deterministic rules from feeds and dated data. No generated prose — every line is a dated record rendered through a fixed template. Same inputs → same brief; the rules are versioned in the repo and linked from the byline ("Composed automatically at 06:00 PT · no human editor · how this works ↗").

**Masthead.** `todayPacificYmd()` + current season derived from `calendar.ts YEAR_CYCLE` + countdown to the nearest `key` TIMELINE event. E.g. *"Friday, December 5, 2026 — transition season; new council seated in 9 days."* The hero cycle viz draws its today-marker and season shading from the same two modules — **one clock, two renderings** (bird's-eye above, brief below; clicking a tick in the viz scrolls to the brief line).

**① Today's docket** (cap 7 lines; today pinned first; order by date then lane):
1. `getUpcomingMeetings()` (Granicus RSS) where date ≤ 7 days
2. `TIMELINE` events in [today, +14d], `key: true` first
3. `MATTERS` rows whose `next` field parses to a date in [today, +14d] *(design asks: make `next` a typed date + label instead of prose)*
4. `STANDING` rhythms matching today's weekday/week-of-month (e.g. "1st/3rd Thu: BUSD board — separate agency")

**② What moved since yesterday** (cap 6; stateless — derived from item timestamps, no stored "yesterday"):
1. News items with pubDate ≤ 48h, myBurbank ranked first
2. New meeting videos ≤ 72h (YouTube feed)
3. BWP outages: any count > 0 always earns a line
4. AQI > 100 or NWS alert earns a line; omitted otherwise
5. Snapshot updates: any dataset whose `AS_OF` is ≤ 7 days old gets an "updated: money-politics (Jan filings added)" line — maintainer edits surface automatically

**③ The cycle** — a compact year rail (vertical on desktop, horizontal season strip at 344px) from `YEAR_CYCLE` + future TIMELINE events; mirrors the hero. On narrow screens where the hero degrades, this rail *is* the bird's-eye.

**Line anatomy:** `[Dec 8 · in 3 days] [lane] headline [src ↗] [☏ who] [＋ tray]` — absolute date always printed (cached HTML makes "tomorrow" a lie at 11:59pm); entity names link to dossiers.

**Quiet day:** "Nothing on the docket today. Next dated item: council meeting in 4 days." + standing rhythms + a *Meanwhile* slot — one evergreen pointer chosen by `hash(dateYmd) % curatedList` over ~20 curated research sections and scoreboard metrics ("Sunday reading: the sundown-town history and the 2020 apology →"). Deterministic rotation, zero fabricated urgency.

**Failure:** any feed outage renders "feed offline — official page ↗" in place, never silence (pattern exists in v0.1; keep it).

### Who to call (owner-requested, confirmed)

Every brief line, claim and panel carries **☏ Who** — a popover (no-JS fallback: anchor into `/get-involved#contacts`) naming the responsible human/body, the channel, and the next chance to speak:

> **Responsible:** City Council — citycouncil@burbankca.gov · (818) 238-5750
> **Speak:** public comment, Dec 8 council meeting, 18:00 · 275 E. Olive · eComment ↗
> **Staff owner:** City Clerk — more ways in → /get-involved

Routing is a **rule table, not per-item curation** (solo-maintainable): meeting → its body + clerk + comment window (`calendar.ts`); outage → BWP line + GM dossier; budget/money claim → Financial Services head + council (match `EXEC_TEAM.remit`); schools → BUSD board, flagged *separate agency — not the city council*; plans/housing → Community Development; fallback → City Manager's office. Sources: `government.ts` (council emails, exec team remits), `involve.ts`, `calendar.ts`. Office contacts only — never personal (public-safe). The same chip appears on dossiers ("Reach this office") and scoreboard tiles ("off track → who owns this metric"): complaint energy always gets a correct address.

---

## 4 · User journeys

### Journey 1 — The morning scan (the desk editor / the returning resident)
*"Bird's-eye of the cycle, daily brief of what everyone's up to."*

1. **Entry:** opens `/` over coffee, Tuesday. Masthead orients instantly: date, "transition season," 9-day countdown — and the hero viz shows the same moment on the year at a glance.
2. **① Docket:** two lines — tonight's council + Housing Authority meeting (accepting certified results), BUSD board Thursday. Taps ☏ on the council line: public-comment window, eComment link, clerk contact.
3. **② Moved:** myBurbank headline from 7h ago; a new Planning Board video; BWP 1 active outage (☏ → outage line + map).
4. **Scroll one screen:** the scoreboard — RHNA ◼ off track, budget ◼ with the fix passed, grid ◻ on. Nothing changed since yesterday; chips confirm "snapshot · Dec 4."
5. **Leaves with** (in ~40 seconds): what's happening today, what changed, where the year stands — and two tap-depth actions if anything angered them. On a quiet Saturday, leaves with "nothing today; next item Tuesday" + one *Meanwhile* read. Trust compounds precisely because the desk never cries wolf.

### Journey 2 — "Is my city OK, and what's changing for me?" (first-time resident, on a phone)

1. **Entry:** a neighbor's link, 344px screen. Masthead + docket in first viewport; "Is Burbank on track?" one thumb-scroll down.
2. Sees ◼ **Housing 20.6% of target** — taps the tile → **large-print card**: 48px figure, plain-language sentence, "off track vs the city's own certified Housing Element," as-of + what-changes-it, § read more, ☏ who owns this.
3. Renter (like 56.7% of households): follows the § chip into demographics on `/numbers` — rent burden, renter-vs-owner income gap, each with source chips.
4. "What's changing for me?" is answered by event-bound chips she keeps meeting: TOT 12% Jan 1 · utility rates +9.9%/+14% · rent-cap ordinance "awaiting new council" ◔.
5. **Leaves with:** a verdict in three honest states (on / off / unmeasured — "the city doesn't publish a target" stated plainly), two concrete changes with dates, and the Dec 14 countdown; maybe one tile shared — the large-print card doubles as the share unit.

### Journey 3 — The journalist building a dossier (entity → evidence → export)

1. **Entry:** types `don't la my burbank` into `/search`. Top result is a dossier card (type ORG, role line, two key figures), then claims, doc §§, one event, one dataset ([wireframes/search.svg](wireframes/search.svg)).
2. **Dossier `/who/dont-la-my-burbank`** ([wireframes/dossier.svg](wireframes/dossier.svg)): header (≈$163.6k in / $68.7k out, "renamed from Burbank Fair Housing PAC"), freshness ■ filings through Nov 6 + **next: Jan 2027 Form 460s** — she now knows when to come back. Connections via shared tags: AAGLA, CAA PAC, candidate Donahue (co-founder, per the Leader). Money flow strip: CAA PAC ─$10k→ committee ─IEs→ losing slate; every edge clicks through to the filing PDF via Civic Tracker/eFile.
3. **The record:** every cited claim mentioning the committee, each row: sentence → doc § → original ↗ → ❝ cite → ＋ tray. Toggles "primary sources only." Pins 6 claims; hops to `/who/nolan-southerland` via a shared-tag chip to contrast ($1.10/vote), pins 2 more.
4. **Export:** tray drawer → reorder, one-line annotations → `evidence.md` (claims + full citations incl. archived captures + access date), plus the committee's rows as CSV. Nothing left the device; no account existed.
5. **Leaves with:** a cited, archive-backed evidence file assembled in ~10 minutes, a return date (Jan filings), and dossier URLs that drop straight into a story draft.

### Journey 4 — The activist deciding where to show up this month

1. **Entry:** `/get-involved`, mid-January 2027. New **"This month"** view fuses the docket pipeline (meetings + MATTERS next-dates + STANDING rhythms) with `involve.ts` channels.
2. Cares about rent stabilization: the accountability board shows *rent-cap ordinance — awaiting new council* ◔; its 📍 Attend chip names the next council meeting where it could move, ☏ gives the comment channel and the three DSA members' office emails; § links the BTU dossier and research sections.
3. Filters the month by lane (housing/schools/budget). BUSD rows carry the *separate agency* flag with their own board dates — energy aimed at the right podium.
4. Pins three dates; "copy as brief" produces a markdown memo of the month's targets with citations, pasted into the tenants-union group chat.
5. **Leaves with:** a dated, sourced show-up list, correct addressees for each item, and the standing rhythm (1st/3rd Tue council, 1st/3rd Thu BUSD) internalized via the cycle rail.

---

## 5 · Screen-by-screen storyboards

### 5.1 The Desk (`/`) — [wireframes/dashboard.svg](wireframes/dashboard.svg), [desk-brief.svg](wireframes/desk-brief.svg)

Top to bottom: **header** (nav, search, tray) → **masthead** → **hero cycle viz + daily brief as one instrument**. The hero (per [hero-time-viz.md](hero-time-viz.md)) is a year wheel + rail that reserves a docking slot: **the daily brief is what docks there** — wheel left, brief in/beside the rail at ≥1024px; the brief stands alone if the hero is absent (fallback: next-3-countdowns strip, which exists today) → **live status strip** (meeting / outages / reorg countdown / weather, all chipped) → **scoreboard** (§5.6) → **who's in charge** (compact, time-aware roster; names → dossiers) + **election result lede** → **money-in-politics lede** (flow strip + 2 tiles → `/numbers#money` and dossiers) → **accountability status board** (kept on the Desk: it is "what everyone's up to") → **civic pulse** (meetings/news/video, as today) → **timeline** (filterable by lane/entity) → **data-health footer** (live-feed status, snapshot age, ⚠ list → `/freshness`, export links).

Panel header contract (every panel, sitewide): `kicker · title · freshness chip · ☏ · ⤢ larger`. Footer contract for chart/table panels: `⧉ copy CSV · ⬇ CSV · { } JSON · ❝ cite · ＋ tray`.

What left the Desk for `/numbers`: budget detail bars, peer table, demographics, economy/employers, crime series, performance evidence grid, "what makes Burbank unusual." Each leaves a lede line + key stat. The Desk goes from ~14 heavy panels to ~8 light ones; target: a returning reader is done in 30–60s, a new reader reaches the scoreboard in one scroll. Above-the-fold density is explicitly *not* required (owner: "OK if everything doesn't fit above the fold, just use links to components further down the page") — the Desk breathes vertically, and the sidebar's on-page anchor rail (see [experience-storyboard-addendum-nav.md](experience-storyboard-addendum-nav.md) §4) is the jump map to everything below.

### 5.2 Search (`/search`, ⌘K) — [wireframes/search.svg](wireframes/search.svg)

Invocation: header box, `⌘K` / `/`, or plain GET form — results are server-rendered HTML with query-param filters (shareable URLs, works no-JS at 344px). Index built at build time (~100–300KB JSON): entities, **claims** (the typed records in `src/data/*` are already citable sentences), research sections split by heading (slug+anchor+text), timeline events, datasets, panels. Not indexed: live feed items (they're on the Desk), bare numbers without their sentence. Ranking: type weight (entity > claim > doc §) × proximity; exact name match first. Result anatomy per type; claim results carry the full provenance chain + action rail inline. The ⌘K palette is a small island lazy-loading the same index — same anatomy in a dialog, "see all" lands on `/search`. No stored recent queries.

### 5.3 Entity dossier (`/who/[slug]`) — [wireframes/dossier.svg](wireframes/dossier.svg)

All 36 pages generated at build from existing data; no new content authored. Sections: **header** (type, role, tags, freshness + role-flip chip, export row, inclusion-standard footnote) → **Connections** (edges = shared tags + explicit money/endorsement records, *never inferred beyond the data*; grouped list is primary — "via DSA-LA (3): Anthony, Van Gorder, DSA-LA"; optional small static ego-map SVG as garnish, never the only rendering) → **Money** (money-politics records filtered to the entity; flow strip with click-through to filings; honest empty state: "no campaign-finance records involve this entity — appointed role") → **Entity timeline** (master timeline + matters filtered by a build-time name/alias mention index) → **The record** (every cited claim mentioning the entity, grouped by theme, sortable by date, "primary sources only" toggle, counts shown) → **Where you'd encounter them + ☏ reach this office** → **dossier provenance** (which modules/docs fed it, next expected change). The mention index (name + aliases → claims, doc §§, timeline events) is the one new build artifact; search, dossiers and doc-page "entities in this doc" rails all share it.

### 5.4 Research report (`/research/[slug]`) — [wireframes/research-doc.svg](wireframes/research-doc.svg)

The .md files remain the single source of truth; the redesign is a smarter renderer. Masthead (type chip, title, **hand-written one-line dek** — 15 total, the only new editorial writing — freshness + next-change chips, cite/dataset/print, section+citation counts) → **key-numbers strip** auto-pulled from the doc's sibling data module → **sticky TOC rail** (≥1024; "Contents ▾" disclosure on mobile) with an **"entities in this doc"** block from the mention index → body at reading typography (16px/1.7, ~68ch), numbered citations expanding to live + archived links, ¶-anchors on every paragraph (the targets of claim chips sitewide), **auto-figures** where a curated mapping table (slug+anchor → existing chart component) says so, pull-stats from bold/blockquote markers, historical-image slots (public-domain/city archives only, caption+license required; no image → no slot, never stock) and **(unverified)/superseded flags rendered as visible amber margin notes** → footer: chain of custody (research date, wayback-table link), related dataset + dossiers, prev/next.

### 5.5 The Desk at 344px — [wireframes/mobile-344.svg](wireframes/mobile-344.svg)

Single column: header (⌕ ☰ tray) → masthead → the hero's own 344px form (per hero-time-viz.md the wheel renders full-width at 288–320px; if the hero is absent, a horizontal season strip — the only horizontal-scroll element, labeled) → docket (3 lines + "more this week (4) ▾" disclosure — counts stay honest) → moved (3 lines) → scoreboard as 2×2 mini-tiles → compact rosters → ledes to `/numbers`. Tables >2 data columns become per-city cards with Burbank pinned and a "compare ▾" single-peer picker. Bars component already stacks; label column drops to 5.5rem. Font floor 14px body. Every row ≥44px tap target. No sticky bottom nav (vertical space is the scarcest resource at 344×600); plain footer nav. Tapping anything opens the **large-print card** (`/panel/[id]`): ≥16px text, ≥48px key figure, the full action rail, same citations — the elder-accessibility mode (owner req #11) and the share unit are the same artifact, implemented as a route (works no-JS) and enhanced into a focus-trapped `<dialog>`.

### 5.6 The scoreboard — "on track by its own metrics"

Six to eight cards, each: metric · value · **the city's own adopted target** (bullet-bar with target tick) · verdict ◻ on / ◼ off / ◇ **no published target** · as-of + what-changes-it · § + ☏. Launch set: RHNA 20.6% vs 8,772 (off); recurring balance −$2.7M vs balanced, "fix passed: Measure C, effective Jan 1" (off→watch); grid 99.997% (on); PCI 73 vs "good ≥70" (on); violent crime vs '24 peak (◇ — no city target); BWP 2040 zero-carbon (◇ — interim milestones unpublished); pension funded ratio vs CalPERS-typical (watch). ◇ is a *finding*, not a gap in the UI: performance.md's "performs well, proves it poorly" thesis becomes a visible state. Each card expands (large-print) to the series view on `/numbers` with peer + time toggles.

---

## 6 · The freshness / temporal model

*Diagrammed in [wireframes/provenance.svg](wireframes/provenance.svg) (bottom band).*

One type, declared by every dataset and panel, rendered as the **freshness chip** (word + glyph, never color alone — this replaces v0.1's unexplained colored outlines):

```ts
type Freshness = {
  basis: "live" | "snapshot" | "event-bound";
  asOf: string;                       // "2026-12-04" or "render-time · 15-min revalidate"
  nextChange?: { date?: string; event?: string; label: string };
  trigger: string;                    // human sentence: "county certifies", "Jan 31 Form 460 deadline"
};
```

**Chip states:** `● LIVE · 15 MIN` (shows last-fetch; on failure "offline · linking out" + official link) → `■ SNAPSHOT · Dec 4 2026` → `◔ AWAITING EVENT · Dec 14` → `⚠ NEEDS UPDATE` (automatic when `asOf < nextChange.date < today`). Chip click/tap → popover (no-JS: footnote) with the full contract: *"As of Nov 6 filings · changes when post-election Form 460s land (due Jan 31, 2027) · updated by maintainer."*

**What happens on Dec 14 with no human intervention.** Records gain effective dating (`effectiveFrom`/`effectiveTo` on roster entries — `COUNCIL_NOW`/`COUNCIL_INCOMING` already encode this implicitly), compared against `todayPacificYmd()` at render:
- **Roster:** incoming members merge into the seated roster labeled "seated Dec 14, 2026"; Takahashi and Mullins drop to a "recently departed" line. The mayor slot renders *"Mayor: chosen Dec 14 — not yet recorded here"* with `⚠ NEEDS UPDATE`. The page tells the truth about its own ignorance instead of showing a stale mayor.
- **Masthead/brief:** countdown line retires itself; docket stops listing the event; "what moved" will surface the maintainer's eventual edit via the AS_OF rule.
- **Status strip:** countdown tile flips to "done — Dec 14, 2026" (already built) and then retires after 7 days.
- **Transition banner:** swaps to a post-event variant: "New council seated. Recorded here so far: ✓ members · ⚠ mayor/vice-mayor pending update."
- **Timeline:** today-rule has already moved (built).
- **`/freshness` ledger:** `government` and `election`-adjacent datasets show ⚠ with exactly what's missing — the maintainer's to-do list and the public's honesty ledger are the same page. The Desk's data-health footer surfaces the ⚠ count.

**Staleness policy, generalized:** every snapshot either names its next expected change (date or event) or says "no scheduled change." Nothing is ever silently old; `⚠` is computed, not curated. Known upcoming triggers already in the corpus: Dec 8 acceptance, Dec 14 reorg, Dec 15 BUSD first interim, Jan 1 TOT 12%, Jan 2027 goal-setting + Form 460s, ~Apr HCD APR + proposed budget, June adoption.

---

## 7 · The provenance model

*Diagram: [wireframes/provenance.svg](wireframes/provenance.svg).*

**Chain:** claim (typed record / panel sentence) → **research doc §** (stable heading anchor; ¶-anchors for sentences) → **original document URL** (what a citizen should open) → **archived capture** (the Wayback snapshot actually read — README table becomes data, surfaced because burbankca.gov 403s bots). The bare "source ↗" chip is retired; its replacement opens the chain. Where a claim is data-module-only, step 2 links the module's doc sibling.

**Export affordances:**
- **❝ Copy citation** — per claim, three formats (plain with access date + archive; markdown; CSV row).
- **⧉/⬇ CSV per chart and table** — the rows as rendered, with `asOf` and `src` columns. Plus `/data/[name].csv` siblings for whole datasets and one flat `claims.csv` (every claim across modules: text, value, asOf, docAnchor, originalUrl, archiveUrl) — the dataset a spreadsheet journalist actually wants.
- **＋ Clip → Clippings** (renamed from "evidence tray"; naming + teaching copy in [tooltips.md](tooltips.md) §3) — localStorage island; clip claims/panels/entities, annotate, reorder; export `.md` / `.csv` / `.json`, "copy as brief" memo format. Client-side only; no-JS users still have per-item copy-cite.
- **⎙ Print stylesheet** on dossiers and research reports (a printed dossier is an export format, and the cheapest one).

---

## 8 · Comparison affordances

1. **Vs its own target** — the scoreboard framing (§5.6): target tick on every bullet-bar, ◻/◼/◇ verdicts. This is the default comparison everywhere a target exists, because "on track by its own metrics" is the owner's actual question.
2. **Vs peers** — the four-city set (Glendale, Pasadena, Santa Monica, Torrance) becomes a reusable toggle on `/numbers` metrics: `[per-capita ▾ | absolute]` × `[+ peers]` overlays hollow peer ticks on Burbank's bar (server-rendered variants via query param, enhanced client-side). At 344px: per-city cards, Burbank pinned, single-peer picker. Footnote discipline (SCO actuals, FY alignment) carries over from benchmarks.ts.
3. **Vs itself over time** — series toggles: crime `[2019 baseline ⇄ 2022–25]`, budget `[FY25-26 revised ⇄ FY26-27]` (the hairline prev-tick in Bars already does this quietly; make it a labeled control), homeless count with the city-vs-LAHSA measurement note pinned to the toggle.
4. **Vs the claim's own caveat** — comparisons never shed their footnotes: the benchmark corrections (11.00% sales rate superseding finances.md) render as the amber margin-note style wherever the number appears.

---

## 9 · Explicitly out of scope (design opinions, enforced in feature-spec)

No accounts or server-side dossiers; no force-directed graph library (grouped lists + static ego SVGs); no external search service; no LLM-generated prose anywhere near claims; no scraping of bot-blocked city sites (link out + archive instead); no notifications/email digests in v0.2 (the Desk *is* the digest); no new client framework. Rationale and P-levels in [feature-spec.md](feature-spec.md).
