# Addendum — Navigation sidebar

*Extends [experience-storyboard.md](experience-storyboard.md) §2 (IA). Owner direction, verbatim: "Should have a nav sidebar so user can get grounding and move from pages themselves." Wireframe: [wireframes/sidebar.svg](wireframes/sidebar.svg). Surfaces per [design-system-addendum.md](design-system-addendum.md): the sidebar sits on warm paper (`--color-page #faf7f0`); content cards stay white — the chrome reads as the desk surface the cards lie on.*

## 1. What it is

A persistent left sidebar at ≥1024px that **replaces the top header on desktop** (one chrome, not two): wordmark, a today-line, the site nav in five groups, search, and the tray move into it. Below 1024px it degrades in two steps (rail → sheet) without regrouping anything, so the mental map survives every breakpoint.

## 2. Contents and grouping — the IA made visible

The five groups *are* the two-tier IA plus its connective layers, so reading the sidebar once teaches the site's shape:

```
Burbank Civic
Fri, Dec 5 · transition season        ← today-line: same masthead data (one clock)

THE DESK
  ● Today            [2 on docket]    ← the only badge-bearing item
THE FILES
  Numbers · Research · History
PEOPLE & POWER
  Who's who                           ← dossiers ground under here
ACT
  Get involved       [☏ who to call]
TRUST
  Freshness ledger   [⚠ 2]
  Data & exports
  Method & sources

⌕ Search… ⌘K

YOUR WORK                              ← paper-tinted well, visually set off from the five groups
  Your clippings (3)                   ← count when non-empty; empty: "Your clippings — start by ＋ Clip"
⟨ collapse · ? Help
```

*(“Clippings” is the renamed evidence tray — see [tooltips.md](tooltips.md) §3–4; wireframes drawn earlier may still say “tray”.)*

**Ownership language (owner-delegated decision):** the possessive marks what the *reader* built, never the corpus. The 15-doc layer stays **Research** — "Your Research" would blur whose claims those are, which the honesty voice can't afford (the corpus is the maintainer's, cited; the clippings are yours, private). So the reader's accumulating material gets a visually distinct **YOUR WORK** cluster at the sidebar foot — always present, count badge as it grows, "Your clippings" as the display title in the drawer/page — while the five confirmed content groups stay exactly as named. City-desk framing, stated in the Help page: the site is the wire service; what you build from it is yours.

The five group names — **The Desk / The Files / People & Power / Act / Trust** — are owner-confirmed verbatim ("Love 'The desk' 'the files' 'people & power' 'act' and 'trust'"); treat them as fixed vocabulary across nav, sheet, and footer.

Rules: group labels are structure, not links; items are `ink-2`, hover underlines in link blue (the design-system addendum explicitly reserves blue for "citation/source links and nav"); **TRUST is a top-level group on purpose** — the honesty ledger and exports are navigation-worthy product surface, not footer shame. `/search`, `/panel/[id]` and `/data/[name]` don't get nav items; they ground under their invoking context (§4).

## 3. Today-awareness — what earns its place

Exactly three dynamic elements, all computed already by the layout's existing data (no new fetches, nothing decorative):

1. **Today-line** under the wordmark: date + season from the masthead's clock (`calendar.ts` + `timeline.ts`). Grounding in *time*, matching the Desk's masthead verbatim.
2. **Docket count** on *Today* (`[2 on docket]`) — from the brief's composed docket; quiet day shows no badge (never `[0]` — absence, not zero-noise).
3. **⚠ count** on *Freshness ledger* — the computed NEEDS-UPDATE tally. This is the one place staleness follows the reader to every page, which is the point.

Rejected: live outage/news badges in nav (urgency doesn't belong in chrome; it belongs on the Desk), unread-style dots (nothing here is a feed you fall behind on).

## 4. "Where am I" grounding

- **Current page:** 3px ink marker bar + filled ● + bold label, `aria-current="page"`. Marker and the content header's breadcrumb always agree.
- **Contextual second level, server-rendered from the route:** the active section expands in place — on `/research/[slug]`, *Research* opens to the 15 docs with the current one marked; on `/numbers`, its anchor sections; on `/who/[slug]`, *Who's who* shows "← all entities" plus the current name. One level deep, never more; the research doc's own TOC rail stays in the content column (**sidebar = site, TOC = page**).
- **On the Desk (`/`), the second level is the page's own anchor map:** Brief · Scoreboard · Who's in charge · Money · Accountability · Civic pulse · Timeline · Data health — each an in-page `#anchor` link, the current section marked on scroll (enhancement; plain anchors no-JS). The owner has waived above-the-fold density ("OK if everything doesn't fit above the fold, just use links to components further down the page"): the Desk breathes vertically and this rail is the jump map. On ≤767, the same anchor row appears under *Today* in the ☰ sheet, and as a one-line "On this page ▾" disclosure under the masthead.
- **Breadcrumb** in the content header for third-level pages: `Research › money-politics`, `Who's who › Nolan Southerland`, `Today › panel: RHNA`.

## 5. Behavior by breakpoint

| Width | Form | Notes |
|---|---|---|
| ≥1024 | **Persistent sidebar, 232px**, collapsible to a 56px icon rail via ⟨ ; choice remembered (localStorage). | Collapse is a JS enhancement; **no-JS = always expanded**. Rail icons carry tooltips + aria-labels; group boundaries become dividers; ⚠ badge survives as a dot with glyph in tooltip (never color-only). |
| 768–1023 | **Icon rail by default**; ⟩ opens the full sidebar as an overlay drawer (scrim, focus-trapped, Esc closes). | The overlay is the exact desktop sidebar — nothing to relearn. No-JS: ⟩ is an anchor to the footer nav list. |
| ≤767 (incl. 344) | **No sidebar.** Slim top bar: wordmark · ⌕ · tray · ☰. ☰ opens a full-screen nav sheet with the same five groups + today-line. | Replaces the current top-header links. The sheet scrolls, never squeezes; targets ≥44px. No-JS: ☰ anchors to the per-page footer nav (exists today — it is the sheet's no-JS twin). This supersedes mobile-344.svg's "plain footer nav only" note: the footer list stays, the ☰ sheet is the primary path. |

Skip link ("skip to content") precedes the nav landmark on every page. The sidebar never scrolls content under itself; at ≥1024 it is `position: sticky`, full-height, with its own overflow if the viewport is short.

## 6. What it replaces / costs

Replaces the desktop top header entirely and the mobile header's inline nav links; the Desk masthead keeps the *big* date (the sidebar's today-line is set small — they are the same data, different volume). Build size: S–M (layout refactor + one small island for collapse/drawer state). Slots into the feature spec as **P0 0.13** (depends on 0.3 for the docket badge and 0.1 for the ⚠ count; ships degraded-but-fine without either — badges simply absent).
