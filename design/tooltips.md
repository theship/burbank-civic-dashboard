# Addendum — Tooltips, labels, and the end of mystery meat

*Owner, verbatim: "Needs some tooltips, for example, what is +tray?" Correct on both counts: the instrument has grown a symbol vocabulary, and "tray" didn't land. This addendum defines (1) the explanation policy for the whole instrument and (2) the rename + teaching copy for the tray. Voice rules follow the honesty-token register from [design-system-addendum.md](design-system-addendum.md): plain words, state what it does and what it costs, never market.*

## 1. The explanation ladder (policy)

Rule zero: **a tooltip is the third-best solution.** Work down this ladder and stop at the first rung that fits:

- **Tier 0 — just write it.** If ≤3 words fit in the layout, print them; no symbol, no tooltip. This is why freshness chips already read `■ SNAPSHOT · DEC 4` rather than a bare dot. When a wireframe shows a bare glyph and the layout has room for a word, the word wins.
- **Tier 1 — glyph + visible label, tooltip for the second sentence.** Action verbs are **never icon-only**: the rail renders `＋ Clip`, `☏ Who`, `❝ Cite`, `⬇ CSV`, `§ Read`, `📍 Attend`, `⤢ Larger` — glyph and word together at all widths ≥344px (the words are short on purpose). The tooltip then carries the *consequence*, not the name.
- **Tier 2 — toggletip, for glyph-chips that can't carry a label** (collapsed nav rail icons, lane dots, ◻◼◇ verdict marks, the ⚠/◔ states inside dense rows). Behavior: opens on hover (~300ms) *and* on tap/click/focus — one pattern that works for mouse, touch, and keyboard; dismissible with Esc or tap-away; implemented as a `<button aria-expanded>` + described popover, **never bare `title=`** (invisible on touch, unreliable in screen readers). Popover text is also the element's `aria-label`/description, so SR users don't need the visual at all.
- **Tier 3 — the glossary is the floor.** Every tooltip ends with "more ↗" anchoring into **/trust → Method & sources → "What the symbols mean"**: one server-rendered section listing every glyph, chip state, and verb with its full copy. This is the no-JS fallback (toggletips degrade to plain anchors pointing there), the screen-reader-friendly long form, and the single file the maintainer edits.

Copy rules for all tooltip/toggletip text: ≤140 characters; say **what it does + where the data lives/goes + when it changes**, in that order of priority; no idioms, no cleverness; readable at the large-print type scale. One source file (`copy/symbols.ts` or equivalent) feeds tooltips, glossary, and aria text — copy is written once, never forked.

**First-use is not a tour.** No coach marks, no dismissible onboarding bubbles (maintenance + condescension). The design teaches by visible labels (Tier 1) and by empty states that explain themselves (§3). If an element needs a tour to be understood, the element is wrong.

## 2. The inventory — what gets which tier

| Element | Tier | Tooltip / inline copy (final draft) |
|---|---|---|
| `● LIVE · 15 MIN` | 0 + 2 | "Pulled from a public feed when this page was built, at most 15 minutes ago. If the feed is down, we say so and link to the official page. more ↗" |
| `■ SNAPSHOT · [date]` | 0 + 2 | "Checked by hand against the cited source on this date. Tap to see what would change it, and when we expect that." |
| `◔ AWAITING EVENT · [date]` | 0 + 2 | "Correct today, but a known event on [date] will change it. The page updates its own labels when that day comes." |
| `⚠ NEEDS UPDATE` | 0 + 2 | "The event has passed and this hasn't been re-checked yet. What's shown is the last verified state. Full list: freshness ledger ↗" |
| `＋ Clip` | 1 | "Save to your clippings — private to your account, in your current session. Export it later with full citations." *(updated per [research-sessions.md](research-sessions.md) §2)* |
| `☏ Who` | 1 | "Who's responsible for this, how to reach the office, and the next meeting where you can speak." |
| `📍 Attend` | 1 | "The next dated meeting or event where this gets decided or discussed." |
| `§ Read` | 1 | "The research section behind this claim, with links to the original document and an archived copy." |
| `❝ Cite` | 1 | "Copies this claim with its source links and today's date — paste it anywhere." |
| `⬇ CSV` / `{ } JSON` | 1 | "Downloads these rows as a spreadsheet file, with source and as-of columns included." |
| `⤢ Larger` | 1 | "Opens this in a full-screen, large-print view with the same sources." |
| ◻ / ◼ / ◇ verdicts | 2 | ◻ "On track against the city's own adopted target." · ◼ "Off track against the city's own adopted target." · ◇ "The city publishes no target for this — that absence is the finding." |
| Lane dots (timeline) | 0 | Already paired with text labels (kept from v0.1); dots never appear without the lane word nearby. No tooltip needed. |
| `SEPARATE AGENCY` flag | 2 | "Run by its own elected board (e.g. the school district) — not the City Council. Different podium, different ballot." |
| `(unverified)` margin note | 0 | Inline by design (amber margin note states it in words); glossary entry only. |
| Collapsed nav rail icons | 2 | Item name + badge meaning ("Freshness ledger — 2 datasets need re-checking"). |
| Brief byline "composed automatically" | 0 + 3 | Inline already; "how this works ↗" anchors to the methodology section. |

Anything added later that is not in this table defaults to Tier 0: write it out.

## 3. The specific case: "tray" → **Clippings**

"Tray" named the furniture, not the act — nobody clips a story to a tray. Rename, in the desk's own vocabulary:

- **Verb (on every claim/panel/entity):** `＋ Clip` — glyph + word, never ＋ alone.
- **Collection (sidebar foot, in the YOUR WORK cluster; drawer/page title):** `Your clippings (3)` — the possessive marks reader-built material (owner-delegated call; the corpus stays un-possessive "Research" so authorship never blurs). Count only when non-empty, like the docket badge; "Clippings" remains the short form in running text.
- Journalists clip stories; the word teaches itself inside the city-desk metaphor, and "Add to clippings" reads correctly the first time. (Considered: "Evidence" — accurate for J3 but accusatory in a resident's hands; "Collected"/"Saved" — generic, teaches nothing about export. "Pin" — collides with map language.)

**Tooltip on `＋ Clip`** (Tier 1, consequence not name): *"Save to your clippings — private to your account, in your current session. Export it later with full citations."*

**First-open / empty state** (the real teacher, since tooltips are skippable):

> **No clippings yet.**
> Tap **＋ Clip** on any claim, chart, or person to collect it here while you read.
> Your clippings save on this device first, sync privately to your account's session, and export as Markdown, CSV, PDF brief, or JSON with every source link and date attached.
> *What are clippings? ↗ (glossary)*

**Non-empty drawer microcopy:** header "Clippings — private to your account" with the session header beneath (name + switcher, per [research-sessions.md](research-sessions.md) §1.2); footer buttons `Export .md` / `.csv` / `.json` · `⎙ Brief / PDF` · `Copy as brief`; per-item one-line note field placeholder "Why this matters (optional, exports with the item)".

**Renames cascade:** wherever earlier docs and wireframes in this package say *tray* / *＋ TRAY* / *Evidence tray*, read **Clippings / ＋ Clip** — feature-spec 1.1 is updated; wireframes keep the old word until their next redraw (noted here so the implementer doesn't treat them as two features).

## 4. The Clippings view (owner: "Where's a view of all of the things user added?")

*Wireframe: [wireframes/clippings.svg](wireframes/clippings.svg) — drawer, 344px page, row anatomy, and the "copy as brief" output.*

**Form: a drawer that is also a route.** Desktop ≥1024: "Clippings (3)" in the sidebar foot opens a 420px right drawer (scrim, focus-trapped, Esc/✕ closes) with a ⤢ Full control expanding to `/clippings`. At ≤767 the control navigates straight to `/clippings` — the route *is* the view, one column, plain (non-sticky) export foot, reorder via ↑↓ buttons instead of drag. The drawer and page carry the **session header** (current session name + switcher) between title and order control — the session model, sync behavior, and local-first rules live in [research-sessions.md](research-sessions.md) §1. Data is **local-first, account-synced**: the drawer renders instantly from the device's mirror of the current session; Supabase follows in the background and clipping never waits on the network. Because sessions now live server-side, **no-JS improves**: `/clippings` and `/clippings/[session]` render the sessions read-only from the account; only clipping, notes, and reorder need the island — "Shown read-only from your account — JavaScript is off, so collecting is off too. Use ❝ Cite on any claim to copy it with sources."

**Row anatomy (every clipped type — claim, chart, person/org, doc §, docket item):** ⠿ drag handle · type chip · the title/text *as clipped* · its carried provenance (§ / original ↗ / archived ⧉ — or agenda ↗ / ☏ for docket items, dossier link for entities) · the **dateline pair: "as of [data's asOf] · clipped [date]"** · a one-line note field ("exports with the item") · ✕ remove with a 6-second undo toast.

**Ordering:** default **as clipped**, with manual ⠿ reorder — the order is the user's narrative and feeds export order verbatim. One sort control offers *as clipped · by type · by person/org* (grouping uses the mention index's entity refs). No search inside clippings; at ≤200 items, scanning beats another input.

**Staleness — the honesty rule:** a clipping stores a *copy* of the text and its asOf at clip time, keyed to the claim's stable id. On open, ids are compared against current data: if the live claim's asOf is newer, the row gains an amber `◔ UPDATED SINCE YOU CLIPPED — view current ↗` badge; if the id no longer exists, `∅ NO LONGER PUBLISHED — your copy retained`. **The clipped text is never silently rewritten and never auto-deleted — it is the user's record.** Exports state both datelines and, when stale, append "updated since clipped; current figure at [url]".

**Capacity:** hard cap 200 items **per session** (the cap's real rationale is that scanning beats searching — a per-view truth). From 180, a persistent well appears: "Clippings are getting heavy (180/200). Export or start a new session, then clear." At 200, ＋ Clip explains instead of failing silently. Nothing is ever dropped without the user's hand.

**Export (always visible at the foot):** `Export .md · .csv · .json · ⎙ Brief / PDF · Copy as brief`, then `Clear all` (confirm names the count; per-session). Every format carries, per item: clipped text · user note · **primary-source URL first** · archive link · research-§ link · as-of + clipped-at + access dates. **Copy as brief** composes a markdown memo: title + compile date + the unofficial-compilation/cite-primary-sources line, then items in drawer order with notes and full citations (see wireframe panel C). **⎙ Brief / PDF** opens the same memo as a print-designed document view (`/clippings/[session]/brief`) for the browser's Save-as-PDF — spec in [research-sessions.md](research-sessions.md) §3.

**Privacy statement placement:** the line **"Private to your account — saved on this device first, then synced to your session."** is the drawer/page *subtitle*, permanently visible — not a tooltip, not a footer whisper. (Replaces "Private to this device — nothing is sent anywhere," which account sync made untrue; the owner confirmed the stem. Full copy set — subtitle toggletip, glossary long form with the Supabase/RLS statement and its honest operator-access cost, signed-out and no-JS states — in [research-sessions.md](research-sessions.md) §2.)
