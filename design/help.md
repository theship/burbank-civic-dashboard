# Addendum — The Help page (/help)

*Owner, verbatim: "Have a 'Help' section that explains where to Get Started, the different views, and runs through 1 scenario from 'Today's docket' in desk-brief, to contacting responsible party." Companion to [tooltips.md](tooltips.md) (the symbol glossary lives under Trust; Help links to it, not the reverse — Help teaches the flow, the glossary defines the vocabulary). Voice: honesty-token register throughout — plain words, no marketing, the page admits what the site can't do.*

## 0. Where it grounds

`/help` is meta-navigation, not civic content, so it does **not** join the five confirmed groups. It lives in the **sidebar foot** (`? Help`, beside `⟨ collapse · Clippings`), in the ☰ sheet's foot on mobile, and in the per-page footer nav. First-visit affordance: none beyond its presence — no popups (per tooltips.md, no tours). Page is one server-rendered document, three sections with anchor TOC, reading typography (same renderer discipline as research docs), works no-JS at 344px, large-print friendly by construction.

## 1. Get started (the 60-second orientation)

Target length: ~150 words + one annotated screenshot (a real Desk capture, redrawn as a labeled figure — not a stock illustration). Draft copy:

> **This site is a desk, not a feed.** It watches Burbank's government so you can check in daily or monthly and still be current.
>
> **Start on Today** (the front page). The top brief tells you three things: what's on the docket today, what moved since yesterday, and where the year stands. It's composed automatically from public feeds and cited records — no editor, no opinions, and quiet days say so.
>
> **Every fact shows its receipts.** The small chips tell you when a number was last verified (■), whether it's live (●), or waiting on a known event (◔). Tap any claim's **§ Read** to see the research behind it, **☏ Who** to see who's responsible, **＋ Clip** to collect it for export.
>
> **You're the principal here.** Everything is built to end in an action: a meeting to attend, an office to contact, a document to cite.

Follows: three links — "Walk one scenario ↓ §3 · What the symbols mean ↗ (Trust) · What this site is not ↗" (the last anchors to a short honesty block: unofficial, snapshot-dated, solo-maintained, no comments, no accounts).

## 2. The views (plain words, one line each)

Rendered as a two-column definition list mirroring the sidebar's order and exact vocabulary — reading this section *is* reading the sidebar:

| View | What it's for |
|---|---|
| **The Desk → Today** | The daily brief, the year at a glance, and the scoreboard: is the city on track by its own targets? |
| **The Files → Numbers** | The reference shelf: budget detail, peer-city comparisons, demographics, crime series. Slow-moving, fully cited. |
| **The Files → Research** | The 15 long reports everything else is built from. Each claim on the site points back into these. |
| **The Files → History** | How Burbank got like this, 1887 to now. |
| **People & Power → Who's who** | Every recurring public actor — officials, organizers, owners, media — each with a dossier: connections, money, record. |
| **Act → Get involved** | Where to show up this month, how to speak at meetings, who to call about what. |
| **Trust → Freshness ledger** | What's current, what's stale, and when each dataset should change next. We flag our own staleness. |
| **Trust → Data & exports** | Every dataset behind the site, downloadable as JSON or CSV. |
| **Trust → Method & sources** | How the brief is composed, what the symbols mean, how claims are cited, what we couldn't verify. |
| **Search (⌘K or ⌕)** | Finds people, committees, claims, research sections, and datasets — not the open web. |
| **Clippings** | Your private collection of clipped claims, kept in named research sessions; exports with citations, including as a PDF brief. Private to your account — saved on this device first, then synced to your session. |

## 3. One scenario, walked (and the build's acceptance test)

*Framing line on the page: "Ten steps, about three minutes. Everything below is real UI — if a step doesn't work as written, that's a bug, and we'd rather you knew our standard."*

**Scenario: It's Saturday, Dec 5, 2026. You want to weigh in before the council accepts the election results on Monday.**

1. **Open Today.** The masthead reads *"Friday, Dec 5 — transition season; new council seated in 9 days."* The year wheel shows the same moment graphically.
2. **Scan ① Today's docket.** Top line: `Dec 8 · in 3 days · [Elections] City Council + Housing Authority — accepts certified election results · agenda ↗ · ☏ Who · ＋ Clip`.
3. **Tap the line** → the large-print card (`/panel/...`): what this meeting decides in one plain sentence, when and where it happens, the same chips at ≥16px type.
4. **Check the receipt.** The card's claim — "the county certified the results Nov 27" — carries the chain: **§ Read** → research/plans-elections §election-results → **original ↗** (the county's certification PDF) → **archived ⧉** copy. You open the original; it loads; the number matches.
5. **Tap ☏ Who.** The popover names the responsible parties, from data, not guesswork:
   > **Responsible:** City Council — citycouncil@burbankca.gov · (818) 238-5750 · 275 E. Olive Ave.
   > **Speak:** this item, Dec 8 meeting, 6:00 pm — comment in person, or in writing via the agenda's eComment link ↗ *(the agenda states its own submission cutoff; we link, we don't guess deadlines)*
   > **Staff owner:** City Clerk's office
   > more ways in → Get involved
6. **Choose your channel.** Tapping the email opens `mailto:` with an empty body — **the site never writes your words for you**; tapping the agenda link lands on the official Granicus page where eComment lives.
7. **Clip the evidence.** `＋ Clip` on the certification claim; Clippings badge ticks to (1).
8. **Prepare your comment.** In Clippings → `Copy as brief`: your clipped claim with citation and access date, ready to paste under your own words.
9. **Verify you're aiming right.** The ☏ popover's *Responsible* line named the council, not (say) the county — and a BUSD item in the same docket would have carried the `SEPARATE AGENCY` flag with a different podium. You are, verifiably, talking to the body that decides.
10. **Done.** You arrived knowing nothing about Monday's agenda; you leave with the meeting time, the deciding body's contact, a citable fact, and the official comment channel — in under five taps of depth from the front page.

### Acceptance criteria (ship-gate for the features this walks)

The scenario is the test script. It passes only when, on a 344px viewport **and** desktop, with JS disabled (steps 1–6, 9–10) and enabled (all steps):

| Step | Must be literally true | Feature |
|---|---|---|
| 1 | Masthead date/season/countdown render from calendar+timeline data | 0.3 |
| 2 | Dec 8 meeting appears in docket from the Granicus feed with lane, date, chips | 0.3 |
| 3 | Line opens a shareable large-print route at ≥16px with identical chips | 0.9 |
| 4 | Claim exposes doc-§ anchor + original URL + archived capture, all resolving | 0.8 |
| 5 | ☏ popover shows council email/phone/address + meeting datetime + agenda link, rule-routed | 0.4 |
| 6 | mailto is user-composed (no prefilled body); agenda link is the official page | 0.4 |
| 7–8 | Clip + "Copy as brief" produce a cited, dated artifact; localStorage only | 1.1 |
| 9 | Separate-agency flag renders on BUSD items in the same list | 0.4 |
| — | Every symbol used above has its toggletip/glossary entry | 0.14 |
| §4 ex. | Scoreboard tile → large-print card → § → HCD original resolves end-to-end | 0.11+0.9+0.8 |
| §4 ex. | ❝ Cite and Clippings exports lead with the primary source URL + access date + archive link (the site itself is the pointer, never the citation) | 0.8+1.1 |
| view | Clippings view reachable from the sidebar foot and legible at 344px (/clippings); every row shows its as-of + clipped-at dateline pair | 1.1 |
| view | A clipping whose underlying data changed shows ◔ "updated since you clipped" with a link to current — the clipped copy itself never rewritten | 1.1 |
| view | The Clippings drawer/page shows the session header (name + switcher); any past session resumes from the switcher with its order and notes intact, on a second device too | 1.9 |
| view | ＋ Clip succeeds instantly with the network off or the user signed out; the row shows the amber "on this device — not yet synced" state and syncs on reconnect/sign-in without loss; the privacy subtitle reads "Private to your account — saved on this device first, then synced to your session." | 1.9 |
| view | `/clippings/[session]/brief` prints via the browser's Save-as-PDF with title, compile date, items in session order with notes, full citations (primary URL first, archive, as-of + clipped-at + access dates) and the unofficial-compilation line; citation URLs survive on paper | 1.10 |
| view | Every surface that fetches after first paint shows the Retrieving line (skeleton in the content's shape + labeled status, aria-live polite, no flicker under 150ms); on failure it resolves to the fail-soft "unavailable — official page ↗" link-out, never a blank or spinner-forever | 0.16 |

If any row fails, the feature it names isn't done — the Help page may not describe a flow the build can't deliver, and the build may not ship a flow Help can't honestly describe. When data shifts (post-Dec 8), the maintainer swaps the scenario's docket item for the next real one (Dec 14 swearing-in, then Jan goal-setting) — the ten steps and the criteria table don't change, only the named item. The scenario text lives beside the composition rules so both update in one place.

## 4. How students can use this site

*Placement: fourth section of /help, after the scenario, with its own TOC anchor. Kept short — three audiences, one worked example, the guardrails. BUSD students are local to the data: their own district's fiscal crisis is one of the site's deepest-covered stories.*

Draft copy:

> **Civics assignment (middle/high school).** Start on **Today** and answer three questions from one screen: who governs Burbank, what are they deciding this month, and where does the money come from? The scoreboard gives you a thesis in one tap — the city measured against its own targets. If your assignment is about your own school district: **Who's who → BUSD** and the schools research doc cover the board, the budget crisis, and the Dec 15 fiscal test — and the `SEPARATE AGENCY` flag will teach you the single most-missed fact in local civics: the school district is not the city.
>
> **Research paper (college).** The export tools are built for you. Clip claims as you read (**＋ Clip**), then export your Clippings — every item carries its source link, an archived copy, and the date you accessed it. Charts and tables export as CSV with source and as-of columns. The 15 research docs' "Sources & method" sections show the arithmetic, so you can check it — and should.
>
> **Journalism student.** This site is an exercise in the thing you're learning: every claim has a chain — **§ Read** (the research section) → **original ↗** (the primary record) → **archived ⧉** (the capture that can't rot). Practice tracing five claims to their filings. Then read the Freshness ledger and the brief's composition rules: how a publication stays honest with no staff is a story in itself.
>
> **Worked example — "Is Burbank building enough housing?"**
> 1. **Today → scoreboard:** Housing (RHNA) reads **20.6% · ◼ off track** against the city's own certified target of 8,772 homes by 2029.
> 2. Tap the tile → the large-print card states the claim plainly; **§ Read** opens research/plans-elections (the Housing Element section) and research/outcomes-risk (delivery by income tier).
> 3. Follow **original ↗** to the primary records: the HCD Annual Progress Report and the certified Housing Element. These are what you cite.
> 4. **＋ Clip** the claims you'll use; add the peer-city context from **Numbers** (and note each figure's as-of date).
> 5. Export Clippings as Markdown — your bibliography's raw material, with URLs, archives, and access dates attached.
>
> **The guardrails (read this part).**
> - **Cite the primary sources this site links — not this site.** We're an unofficial compilation; the HCD report, the ACFR, the county results page are the citable records. Use our ❝ Cite output as the pointer to them.
> - **Check the dateline.** Every figure here carries an as-of chip; a ⚠ chip means the event moved past our snapshot. Your paper's date matters — so does ours.
> - **(unverified) means unverified.** Amber-flagged claims are labeled because we couldn't confirm them. Don't launder them into fact by citing us.
> - If a teacher asks "how do you know this is true?", the honest answer this site enables: "here's the original document, and here's the archived copy."

## 5. Feature-spec registration

Added as **P0 0.15 — Help page** (S: one content page + foot links; copy drafted here). Depends on nothing to *render*, but its §3 is the acceptance gate for 0.3/0.4/0.8/0.9/0.14/0.16 and 1.1/1.9/1.10 — build it early, pass it last.
