# Feature Spec — Burbank Civic Dashboard v0.2

*Derived from [experience-storyboard.md](experience-storyboard.md). Sizes: S ≈ a focused session, M ≈ a weekend, L ≈ a week of evenings — for one maintainer. Journeys: J1 morning scan · J2 resident verdict · J3 journalist dossier · J4 activist.*

Ordering logic: P0 is the set that changes the *felt* experience (alive, actionable, honest) and that later features depend on (the temporal contract, the mention index). P1 is leverage on the same rails. P2 is garnish. Anything not listed under "Do not build" but absent here was considered and cut.

## P0 — the new spine

| # | Feature | What it is | Why / journeys | Size | Depends on |
|---|---|---|---|---|---|
| 0.1 | **Temporal contract + freshness chips** | `Freshness` type on every dataset/panel; chip states ● LIVE / ■ SNAPSHOT / ◔ AWAITING EVENT / ⚠ NEEDS UPDATE (computed); chip popover with as-of / next change / trigger. Retires the unexplained colored outlines. | Owner symptoms #2 and #10; honesty-without-maintenance; everything else renders it. All journeys. | M | — (do first) |
| 0.2 | **Dec 14 effective-dating** | `effectiveFrom/To` on roster + event-bound records; roster/banner/masthead flip themselves at render; unknown facts (mayor) state their own ignorance with ⚠. | The owner's litmus test ("what happens after Dec 14?"). J1, J2. | S | 0.1 |
| 0.3 | **The Desk: daily brief** | Masthead + ① docket ② moved ③ cycle rail, composed by the deterministic rules in storyboard §3; quiet-day state; methodology link; integrity rules (no generated prose). | The owner's organizing metaphor, verbatim; makes the page alive daily with zero editors. J1 is this feature. | M | 0.1 (chips); feeds exist |
| 0.4 | **Who-to-call rail (☏)** | Rule-table routing from any item → responsible body/person + channel + next comment window; popover with no-JS anchor fallback; office contacts only. On brief lines, panels, tiles, dossiers. | Owner-requested, confirmed ("should have a 'who to call'"); the Contact verb of the action contract. J1, J4. | S–M | government/involve/calendar data (exists) |
| 0.5 | **Front-page split: Desk + `/numbers`** | Move reference panels (budget detail, peers, demographics, economy, crime series, performance grid) to `/numbers` with anchors; leave lede + key stat on the Desk. | Owner's "maybe detailed components on another page" — prerequisite for 30-second Desk and finite 344px page. J1, J2. | S (panels are components already) | 0.3 |
| 0.6 | **Entity dossiers `/who/[slug]` + mention index** | 36 build-time pages: connections via shared tags + money records, filtered timeline, claims ledger, export row, inclusion footnote. The build-time name/alias mention index is the shared artifact (search + doc rails reuse it). | Owner symptom #1 ("entities… surprising relationships", "dossier building"). J3; names everywhere become links. | L | mention index; 0.1 |
| 0.7 | **Server-rendered `/search`** | GET form + results page over entities/claims/doc §§/events/datasets; type filters as query params; claim results carry provenance + action rail. | Owner symptom #1 ("no search"). J3 entry; J2/J4 wayfinding. | M | build-time index; 0.6's anchors |
| 0.8 | **Provenance chain + per-chart export** | Claim chip → doc § anchor → original → archived capture (README table becomes data); stable heading + ¶ anchors in research renderer; ❝ copy-cite (3 formats); ⧉/⬇ CSV on every chart/table; `/data/[name].csv` + flat `claims.csv`. | Owner symptom #12 + "data export"; the Read/Take verbs. J3; credibility for all. | M | anchors; 0.1 for asOf columns |
| 0.9 | **Large-print card `/panel/[id]`** | Shareable per-panel route, ≥16px/48px type, full action rail, same citations; enhanced to `<dialog>`; ⤢ on every panel header. | Owner req #11 (older residents); doubles as mobile detail + share unit. J2. | M | 0.1, 0.4 |
| 0.10 | **344px pass** | Desk-first single column, disclosure caps, tables→cards with Burbank pinned, 44px targets, no horizontal scroll except labeled season strip, font floor. Acceptance test: Fold cover screen, JS off. | Owner req #9; civic engagement happens on phones. All journeys. | M | 0.3, 0.5 |
| 0.11 | **Scoreboard ("on track vs its own targets")** | 6–8 cards: value, target tick, ◻/◼/◇ verdict (◇ = "no published target" as a finding), as-of, §, ☏. | Owner symptom #4, in the city's-own-metrics framing; J2's core answer. | M | 0.1, 0.4; data exists |
| 0.12 | **Hero integration contract** | The brief docks into the hero's reserved rail slot (per hero-time-viz.md §3); shared masthead/today-marker data (calendar + timeline — one clock); fallback when hero absent = next-3-countdowns strip; hero supplies its own freshness chip; at 344px hero renders its own full-width form, brief follows. | Owner symptom #5; keeps two agents' work one instrument. J1. | S (contract only) | 0.3 |
| 0.13 | **Nav sidebar** | Persistent left sidebar ≥1024 (replaces desktop top header): five IA groups (Desk / Files / People & Power / Act / Trust), today-line, docket + ⚠ badges, route-aware second level + current-page marker; icon rail at 768–1023; ☰ full-screen sheet ≤767; no-JS fallbacks throughout. Spec: [experience-storyboard-addendum-nav.md](experience-storyboard-addendum-nav.md). | Owner-requested ("grounding and move from pages themselves"); makes the two-tier IA legible. All journeys. | S–M | badges want 0.1 + 0.3 (ships without) |
| 0.14 | **Explanation ladder: labels, toggletips, glossary** | Owner-requested ("needs some tooltips"). Verbs always glyph+word (never icon-only); toggletips (hover+tap+focus, no bare `title=`) for glyph-chips; "What the symbols mean" glossary section under Trust as the no-JS/SR floor; one shared copy source feeds tooltips, glossary and aria text. Full policy + final copy: [tooltips.md](tooltips.md). | Nothing on the instrument may be mystery meat; prerequisite for every chip/verb above landing with first-time readers. All journeys. | S | ships with 0.1/0.4/0.8 copy |
| 0.15 | **Help page (/help)** | Owner-requested. Four parts: 60-second Get Started, the views in plain words (mirrors the five sidebar groups verbatim), one ten-step worked scenario (Desk docket → Dec 8 council item → large-print card → provenance chain → ☏ who-to-call → composing the contact) whose criteria table is the ship-gate for 0.3/0.4/0.8/0.9/0.14/1.1, and "How students can use this site" (three audiences, RHNA worked example, cite-the-primary-sources guardrails; adds two acceptance rows). Grounds in the sidebar foot (`? Help`), not the five groups. Copy drafted in [help.md](help.md). | First-time users get a map and a rehearsal; the build gets a literal acceptance test. All journeys. | S | renders alone; gates the features it walks |
| 0.16 | **Retrieving line (standard loading state)** | Owner-requested ("a standard 'loading' or 'retrieving info' component, so user sees that work is being done"). Skeleton-in-the-shape-of-content + labeled status line in the honesty voice ("Retrieving county feed…", "Loading your clippings…", "Saving to your session…"); aria-live polite; 150ms delay-in / ≥400ms minimum display against flicker; on failure resolves into the existing fail-soft "unavailable — official page ↗" link-out (feeds.ts pattern), never a blank. Appears on live tiles (streamed), clippings sync, search/palette, dossier loads. Spec: [research-sessions.md](research-sessions.md) §4. | Real waiting made legible; the feeds' fail-soft pattern gets an opening act. All journeys. | S | fail-soft pattern exists; consumed by 0.3, 1.1/1.9, 1.2 |

## P1 — leverage on the new rails

| # | Feature | What / why | Size | Depends on |
|---|---|---|---|---|
| 1.1 | **Clippings (＋ Clip) + collection view + export** | localStorage island; clip claims/panels/entities, annotate, reorder; collection view = desktop drawer expanding to /clippings (the route IS the view at ≤767); row anatomy with carried provenance + as-of/clipped-at dateline pair; ◔ updated-since-clipped / ∅ no-longer-published honesty badges (clipped copy never rewritten); 200-item cap with warning; export .md/.csv/.json + "copy as brief." Spec: [tooltips.md](tooltips.md) §3–4, wireframe [wireframes/clippings.svg](wireframes/clippings.svg). J3/J4's take-away artifact. P1 not P0: per-item ❝ cite already covers the core need; clippings are batch convenience. **Extended by 1.9 (account-backed sessions): storage becomes local-first + synced, and the "private to this device" copy is superseded — see [research-sessions.md](research-sessions.md).** | M | 0.8 |
| 1.9 | **Research sessions + account sync** | Owner-mandated ("Supabase needs to retain user's research. Each user research session should be designated as such and retrievable"). Every visit works inside a named session (dateline auto-named, rename/delete, switcher to resume any past session); clipping stays local-first and **never waits on the network** — Supabase (`research_sessions` + `clippings`, RLS) syncs in the background with pending/offline honesty states; explicit merge offers for orphan/legacy device-local clippings; new privacy promise "Private to your account — saved on this device first, then synced to your session." (owner-confirmed stem); no-JS improves: /clippings renders sessions read-only server-side. Full spec: [research-sessions.md](research-sessions.md) §1–2. | The reader's research survives devices and cleared browsers; J3/J4's artifact becomes durable. | M | 1.1, auth gate (exists), 0.16 |
| 1.10 | **Session brief → PDF** | The "Copy as brief" memo as a real document: print-designed server-rendered route `/clippings/[session]/brief` (title, compile date, items in the user's order with notes, full citations — primary URL first, archive, as-of/clipped-at/access dates, the unofficial-compilation line), delivered via print stylesheet → the browser's Save-as-PDF; no server PDF rendering. Sharing v1 = the exported file. Spec: [research-sessions.md](research-sessions.md) §3. | Owner-mandated ("downloadable/sharable as a PDF"); graduates 2.2's print discipline to a named deliverable. J3, J4. | S–M | 1.9 |
| 1.2 | **⌘K palette** | Client island over the same search index; `/` focus, lazy-loaded. Power-user speed; `/search` already serves everyone. | S | 0.7 |
| 1.3 | **Research report renderer** | Masthead + dek (15 hand-written one-liners), key-numbers strip from sibling module, TOC rail, entities-in-this-doc, citation popovers (live + archive), pull-stats, curated auto-figure mapping, amber (unverified)/superseded margin notes, historical-image slots (PD/city archives only). Owner symptom #6. J2/J3 depth. | L | 0.6 index, 0.8 anchors |
| 1.4 | **`/freshness` honesty ledger** | Every dataset × {asOf, next change, state}; ⚠ count surfaces in Desk footer. The maintainer's to-do list as public honesty. | S | 0.1 |
| 1.5 | **Comparison toggles** | Peer overlay ticks + per-capita/absolute on `/numbers`; time toggles on crime/budget series; caveats pinned to toggles. Owner "comparisons." J2. | M | 0.5 |
| 1.6 | **Get-involved "this month"** | Docket pipeline × involve.ts channels, lane filters, separate-agency flags, 📍 Attend chips everywhere. J4's home. | M | 0.3, 0.4 |
| 1.7 | **Typed `MATTERS.next` dates** | Convert prose next-steps to `{date?, label}` so the docket, Attend chips and ⚠ states can read them. Small data refactor with outsized reach. | S | — |
| 1.8 | **Money flow strips** | Static donor→committee→candidate SVG strips on dossiers + `/numbers#money`, every edge → filing. J3. (Full Sankey stays P2.) | M | 0.6 |

## P2 — garnish, only after the above earns it

| # | Feature | Note | Size |
|---|---|---|---|
| 2.1 | Ego-map mini graphs on dossiers | Static SVG, grouped list stays primary; pure garnish | S |
| 2.2 | Print stylesheets (dossier/report) | Cheapest export format | S |
| 2.3 | *Meanwhile* curated rotation beyond 20 items; "on this day" from history.md | Desk texture | S |
| 2.4 | Full money Sankey for the 2024 $630k cycle | Only if 1.8 proves insufficient | M |
| 2.5 | Historical-image sourcing pass for history.md | Content labor, not code; licenses required | M |
| 2.6 | Dataset diff view ("what changed in this snapshot since last commit") | Nice honesty flourish; git log can fake it meanwhile | M |
| 2.7 | Tokened public session link | Frozen snapshot of a session's brief at an unguessable `/shared/[token]` URL — opt-in per session, notes included (said plainly in the confirm), noindex, never listed, revocable (revoke deletes the copy). Live-updating shares rejected on citation ethics. Privacy decision stated in [research-sessions.md](research-sessions.md) §3.3. | M |

## Do not build (opinionated)

- **Accounts as a social product.** *(Amended Dec 2026 — owner reversal, in part: the site now sits behind an invite-only Supabase login, and accounts carry the reader's research — sessions + clippings sync, per 1.9 and [research-sessions.md](research-sessions.md).)* What stays not-built: accounts as *product* — no public profiles, no followers, no activity feeds, no comments, no self-serve signup (invite-only remains the cost gate), and no server-side data beyond what the reader explicitly clips (no reading history, no stored queries). The privacy surface accounts create is carried by the RLS model and the honest "private to your account" copy, not ignored.
- **Force-directed graph visualization.** 36 entities with tag edges is a grouped list, not a hairball; d3-force adds a client dependency to produce less legible output. Revisit only if entities triple.
- **External or hosted search (Algolia etc.).** The whole corpus indexes to a few hundred KB at build time; a service adds keys, bills, and a failure mode.
- **LLM-anything in the data path** (summaries, Q&A, generated briefs). The product's entire moat is "every sentence is citable"; generated prose poisons it. The brief stays template-rendered records.
- **Scraping bot-blocked city properties** (burbankca.gov, BPD, NetFile…). Link out + archived captures; data-feeds.md already documents citizen paths. Honesty over fragile automation.
- **Push notifications / email digest.** The Desk is the digest; delivery infrastructure is a second product. An RSS feed of the daily brief is the acceptable future compromise (unlisted P2 at most).
- **Real-time anything beyond 15-min ISR.** No websockets, no streaming; civic time moves in agendas, not ticks.
- **A CMS or moving research out of markdown.** The .md corpus + typed modules is the CMS. The renderer gets smarter; the source of truth doesn't move.
- **Comments / public annotation.** Public-safe posture; r/Burbank exists.

## Dependency sketch

```
0.1 freshness ─┬─ 0.2 Dec 14 ── (ships before Dec 14 or the litmus test is failed)
               ├─ 0.3 brief ─┬─ 0.4 who-to-call ── 1.6 this-month
               │             ├─ 0.5 split ── 0.10 mobile ── 0.11 scoreboard ── 1.5 compare
               │             └─ 0.12 hero slot
mention index ─┴─ 0.6 dossiers ─┬─ 0.7 search ── 1.2 palette
                                ├─ 0.8 provenance/export ── 1.1 clippings ── 1.9 sessions/sync ── 1.10 PDF brief ── 2.7 share link
                                └─ 1.3 report renderer · 1.8 flow strips
0.16 retrieving line ── consumed by 0.3 tiles · 1.1/1.9 clippings · 1.2 palette
```

Sequencing note: 0.1 + 0.2 + 0.3 are the week-one build — 0.2 has a hard real-world deadline (Dec 14), and the brief makes the site feel different the first morning it ships.
