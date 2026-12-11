# Burbank Civic Dashboard — Light Visual System ("City Desk")

**Status:** design spec, v1 · December 5, 2026
**Scope:** replaces the dark "operations room" theme with a light, calm,
GitHub-Primer-adjacent system. Citation-first instrument: dense but legible,
trustworthy, not flashy. Primary accessibility constraint: older residents —
comfortable type, ≥4.5:1 text everywhere, a per-panel large-print reading mode.

**Grounding.** Palette anchors verified against `@primer/primitives` 11.10.0
light theme (`fgColor-default #1f2328`, `fgColor-muted #59636e`, canvas
`#ffffff`/`#f6f8fa`, `borderColor-default #d1d9e0`, accent `#0969da`, success
`#1a7f37`, attention `#9a6700`, danger `#d1242f`). **the pilot theme:** no public
reference findable (web search returns nothing by that name — likely a private
repo); proceeding Primer-first as instructed. If the owner can share a
the pilot theme screenshot, tokens below are structured so hue anchors can be swapped
and re-validated in one pass.

Series colors follow the project's dataviz discipline: fixed assignment order,
machine-validated (output in §3).

---

## 1. Palette

Page/card relationship inverts GitHub's default (gray page, white cards) —
this is Primer's "inset" pattern and reads calmer for a dense dashboard than
white-on-white.

| Token | Hex | Role | Contrast notes (WCAG) |
|---|---|---|---|
| `--color-page` | `#f6f8fa` | page plane (Primer canvas-subtle) | — |
| `--color-surface` | `#ffffff` | panel / chart surface | — |
| `--color-surface-2` | `#f6f8fa` | wells, tiles, chips on surface | — |
| `--color-ink` | `#1f2328` | primary ink (Primer fg-default) | 15.8:1 white · 14.8:1 page |
| `--color-ink-2` | `#424a53` | secondary ink | 9.0:1 white · 8.4:1 page |
| `--color-ink-3` | `#59636e` | tertiary / de-emphasized (Primer fg-muted) | **6.1:1 white · 5.7:1 page** — safely above the 4.5:1 floor the dark theme's ink-3 fix established; no regression |
| `--color-edge` | `rgba(31,35,40,0.14)` | hairline ring (≈ `#d1d9e0` on white) | — |
| `--color-grid` | `#e3e8ee` | chart gridline, row hairlines | recessive by design |
| `--color-axis` | `#8c959f` | baseline / axis / neutral marks | 3.0:1 white (graphical ≥3:1 ✓) |
| `--color-link` | `#0969da` | links & interactive accent (Primer accent) | 5.2:1 white · 4.9:1 page |

**Ink ramp rule.** All three inks pass 4.5:1 on *both* page and surface, so any
ink may appear on any background. `ink-3` is the floor — nothing lighter than
`#59636e` ever carries text.

### Categorical series (fixed order, never cycled)

| Slot | Hue | Hex | On-white contrast |
|---|---|---|---|
| `--color-s1` | blue | `#0969da` | 5.2:1 (doubles as the accent, as today) |
| `--color-s2` | orange | `#e05d0e` | 3.7:1 |
| `--color-s3` | teal | `#009178` | 3.3:1 |
| `--color-s4` | ochre | `#d99000` | 2.6:1 — **relief rule applies** (see §3) |
| `--color-s5…s8` | pink / green / violet / red | `#ee7fac` `#008a17` `#6a4ce2` `#ec4647` | reserved, unused in app today; 8-slot order also validates (§3) |

Sequential blue ramp (bars/heat, unchanged roles): `--color-seq-300 #6aabf1`,
`--color-seq-450 #257de0`, `--color-seq-600 #1757ac`.

### Status trio (+critical) — reserved, never series colors, always icon+label

| Token | Hex | On white / on page |
|---|---|---|
| `--color-good` | `#1a7f37` | 5.1 / 4.8 |
| `--color-warning` | `#9a6700` | 4.9 / 4.6 |
| `--color-serious` | `#bc4c00` | 5.0 / 4.7 |
| `--color-critical` | `#d1242f` | 5.2 / 4.9 |
| `--color-delta-good` | `#1a7f37` | success text = good in light mode |

Muted status washes (chips, banners — Primer muted backgrounds):
`--color-good-muted #dafbe1` · `--color-warning-muted #fff8c5` ·
`--color-serious-muted #fff1e5` · `--color-critical-muted #ffebe9` ·
`--color-accent-muted #ddf4ff`. Pairings that pass 4.5:1: good-on-good-muted
5.1, warning-on-warning-muted ≈4.5, `#953800`-on-serious-muted 6.7,
link-on-accent-muted 4.6.

New interaction tokens: `--color-accent-fg #ffffff` (text on accent fills,
5.2:1), `--color-accent-hover #0a5bb5` (white on it 6.6:1),
`--color-focus #0969da`.

---

## 2. Typography

**Stack (core, zero-cost):** keep `system-ui, -apple-system, "Segoe UI",
sans-serif` for all UI and data. **Numerals:** `font-variant-numeric:
tabular-nums` is mandatory wherever digits align or update — tile values, bar
value columns, timeline dates, countdowns, tables. (Hero/tile numbers may stay
proportional *only* if they never sit in a column.)

**Dates are first-class data.** One dateline format everywhere:
`Dec 4, 2026` (month-abbrev day, year), `tabular-nums`, `ink-3` when
metadata / `ink-2` when content. Every freshness pill (§5) carries one. Never
a bare "updated recently".

### Type scale (named tokens — migrate off `text-[11px]` literals)

| Token | Size / line | Replaces | Use |
|---|---|---|---|
| `--text-2xs` | 11px / 1.45 | 9.5–11px literals | pills, kickers, src links — **11px is the floor; nothing smaller** |
| `--text-xs` | 12px / 1.45 | 11.5–12px | notes, footnotes, bar value column |
| `--text-sm` | 13px / 1.5 | 12.5–13px | body, list items, bar labels |
| `--text-base` | 14px / 1.5 | 13–14px | emphasized body, names |
| `--text-md` | 15px / 1.45 | 15px | panel titles |
| `--text-lg` | 17px / 1.4 | — | modal titles, section leads |
| `--text-xl` | 20px / 1.3 | text-xl | tile values |
| `--text-2xl` | 24px / 1.25 | text-2xl | page H1 |

### Large-print reading mode (per-panel modal)

Mechanism: utilities consume the `--text-*` variables (Tailwind v4 emits
`var()` refs), so a wrapper attribute remaps the whole scale at runtime — no
per-component work once literals are migrated:

```
[data-print="lg"]  →  2xs 15px · xs 16px · sm 18px · base 19px · md 20px
                      lg 22px · xl 26px · 2xl 30px   (line-heights 1.5–1.6)
```

Modal spec: max-width 40rem, surface white, padding 24px, measure ≤ 65ch,
body 18px, charts re-render at full modal width (bar height 18px, value
column 15px), close button ≥ 44×44px hit area. Trigger: an "Aa" icon-button
in every `Panel` header (ink-3, hover ink), `aria-label="Larger print"`.

### Optional mood direction — "city desk" editorial register (not required)

The owner's city-desk framing can be carried almost entirely by the *core*
conventions above (datelines, tabular numerals, kicker-over-title anatomy that
`Panel` already has). If the experience designer wants the register more
explicit, one contained option: a serif display face on the masthead wordmark,
page H1s, and panel titles only — recommend self-hosted **Source Serif 4**
variable, latin subset, one file ≈ 45KB woff2, `font-display: swap`
(cost-justified: single file, ≥15px usage only), with zero-cost fallback stack
`"Iowan Old Style", "Palatino", Georgia, serif`. Kickers stay tracked
uppercase sans (classic desk anatomy: sans eyebrow, serif head). A "daily
brief" list item, if built: `[time/dateline · tabular, ink-3, 11px] [source
chip · surface-2 pill, 11px] [one-line item · 13px ink, truncating]` per row,
24px row height, hairline grid separators; quiet-day state = single row,
ink-3 italic "Quiet day at City Hall — next scheduled item: <dateline>" with
the auto-refresh pill. Everything in this paragraph is optional; skip it and
the system still holds.

---

## 3. Series-color validation (required method — final output)

Command:

```
node .../dataviz/scripts/validate_palette.js "#0969da,#e05d0e,#009178,#d99000" --mode light
```

```
Palette (light, surface #ffffff, categorical): 4 slots
  [PASS] Lightness band         all 4 inside L 0.43–0.78
  [PASS] Chroma floor           all 4 >= 0.1
  [PASS] CVD separation         worst adjacent #009178↔#e05d0e ΔE 11.4 (protan) · tritan 26.8
  [PASS] Normal-vision floor    worst adjacent #d99000↔#009178 ΔE 23.9 (normal)
  [WARN] Contrast vs surface    below 3:1 — relief required (visible labels or table view): [["#d99000",2.64]]

  → ALL CHECKS PASS
```

The WARN is the method's *relief rule*, not a failure: s4 (ochre) must never
appear without visible direct labels. `Bars` always renders row labels and a
text-ink value column, so every s4 use today satisfies relief; keep that
invariant. (Candidate `#0969da,#f47230,#00b894,#f2a600` also passed but left
three slots under 3:1; the chosen set deepens s2–s4 so only one slot needs
relief, worst adjacent CVD ΔE 11.4 ≥ 8 target.)

The full 8-slot order `#0969da,#e05d0e,#009178,#d99000,#ee7fac,#008a17,#6a4ce2,#ec4647`
also passes every hard gate (worst adjacent normal ΔE 18.7; relief on s4+s5),
so future series extend without re-ordering. Status colors stay reserved and
never serve as series fills; any same-hue proximity (s2 orange vs serious
`#bc4c00`) is disambiguated by icon+label, per the method.

---

## 4. Spacing, radius, borders, elevation, focus

- **Spacing:** 4px base. Panel padding 16px; tile padding 12×10px; grid gaps
  16px (panels) / 8px (tiles). Below 360px viewport: 12px page padding, panel
  padding 12px (see §7).
- **Radius:** panel 8px · tile/well/chip 6px · freshness pill 999px (full) ·
  bar data-end 4px. Nothing else rounded.
- **Borders:** 1px `--color-edge` on every raised thing; `--color-grid` for
  internal hairlines/dividers. **Colored borders no longer carry meaning**
  (see §5) — they are only ever emphasis-neutral.
- **Elevation:** light theme needs one quiet step:
  `--shadow-card: 0 1px 2px rgba(31,35,40,0.06)` on panels; sticky header gets
  `0 1px 2px rgba(31,35,40,0.08)` once scrolled. No other shadows.
- **Focus:** `:focus-visible { outline: 2px solid var(--color-focus);
  outline-offset: 2px; border-radius: inherit }` on every link, button, pill,
  and src citation. On accent-filled controls, outline color flips to
  `#ffffff` boxed by a 1px `#0969da` halo. Never remove outlines; never rely
  on color change alone.
- **Selection:** `::selection { background: #ddf4ff; color: #1f2328 }`
  (13.9:1).

---

## 5. Data-freshness vocabulary (the legend the owner asked for)

Problem named by the owner: "not sure what the blue and green outlines mean;
what's updated live vs by cron?" Root cause: today freshness is encoded three
inconsistent ways (green dot, tiny text badge, colored panel *borders*).
**Rule one: borders stop meaning anything.** Freshness lives in exactly one
place — a labeled pill in the panel/tile header — with four fixed terms:

| Term | Pill treatment | Glyph | Label pattern | Means |
|---|---|---|---|---|
| **Live** | bg `good-muted`, text `#1a7f37`, pill | ● solid dot | `LIVE · county feed` | fetched from the source on load; shows current state |
| **Auto** | bg `accent-muted`, text `#0969da`, pill | ↻ | `AUTO ↻ hourly · 3:05 PM` | refreshed on a schedule (cron/ISR); time = last run |
| **Snapshot** | bg `surface-2`, 1px edge, text `ink-3` | ▪ | `SNAPSHOT · Dec 4, 2026` | hand-researched, cited, fixed as-of date |
| **Check** | bg `warning-muted`, text `#9a6700` | ◆ | `NEEDS VERIFICATION` | claim the research could not confirm |

Invariants: glyph + WORD + dateline in every pill (never color alone — the
word carries it in grayscale); 11px uppercase, tracking 0.05em, tabular
dateline; one pill per panel, top-right where `LiveBadge`/`SnapshotBadge` sit
today. Offline fallback of Live renders as the Snapshot treatment with label
`OFFLINE · linking out`.

**Legend component (`FreshnessLegend`):** one hairline-topped strip, rendered
twice — under the page H1 and in the footer:
`How fresh is this? [● LIVE] on page load · [↻ AUTO] on a schedule ·
[▪ SNAPSHOT] researched, as-of date · [◆ CHECK] unverified` — each term shown
as its actual pill, so the legend teaches the exact visual.

Migrations: countdown card loses `border-s1/40`, gains an Auto pill
(`AUTO ↻ daily`); incoming-council cards lose `border-s3/40`, gain a kicker
word `INCOMING · sworn in Dec 14` (it was identity, not freshness); election
panel's "county feed · hourly" text becomes the Auto pill proper.

---

## 6. Component notes (before → after)

- **Panel** — before: dark card, `border-edge`. After: white surface, edge
  ring, `--shadow-card`, radius 8. Header unchanged (kicker 11px uppercase
  ink-3, title 15px/650). Add the "Aa" large-print trigger right of `right`.
- **Tile** — before: `surface-2` well on dark. After: `#f6f8fa` well, edge
  ring, radius 6; label 11px ink-2, value 20px semibold ink `tabular-nums`,
  note 11px ink-3. `bad` values: `--color-serious` + prefix glyph (▲/⚠) so the
  signal isn't color-alone. *Retint only.*
- **Bars** — before: accent fills at 90% opacity, left border axis, prev-tick
  `bg-ink-2`, dashed rule cutoffs. After: same anatomy (it's sound). Fills at
  100% opacity (opacity-blending series colors breaks the validated set on
  white — delete the `opacity-90/40` trick). `dim` rows: fill `#afbcc9`
  (neutral), label ink-3 — dimming by *different color*, not alpha. Prev-tick:
  `ink-2`, add to chart footnote "| = prior period" once per chart. Rule
  cutoff: dashed `axis`, label 11px (up from 9.5px). Track baseline `axis`.
  Hover: row wash `rgba(9,105,218,0.06)` instead of opacity change.
- **MeasureBar** — before: yes = s1 on `axis/60` track. After: yes `#0969da`,
  no-remainder `#d8dee4` solid (no alpha), 50% tick `ink-2`, labels 11px ink-3
  with tabular numerals. *Retint + de-alpha.*
- **Timeline** — before: lane dots colored, today-rule ink. After: dots keep
  s1–s4 lane colors (validated order; label always beside dot — already
  color+text), dot ⌀ 8px (up from 7), spine `grid`, today-rule: 2px `ink`
  with `TODAY` 11px; dates `tabular-nums` ink-3. *Retint + dot size.*
- **StatusChip** — text-color chips pass ≥4.5 with all four new status inks;
  keep icon+label. `active` uses s1 — fine (it *is* the accent, not a series
  here). *Retint only.*
- **LiveBadge / SnapshotBadge / countdown** — **redesign, not retint**: all
  three fold into the §5 freshness pills. The bare green dot and the
  meaning-bearing borders are the components that caused the owner's
  confusion.
- **"Separate agency" badge** — before: `text-page` on `bg-s2` (series color
  as UI chip = discipline violation, and near-white on orange fails AA).
  After: muted chip — bg `serious-muted #fff1e5`, text `#953800` (6.7:1),
  radius 6. **Redesign.**
- **Accent button ("How to get involved")** — `bg-s1` + `--color-accent-fg`
  white (5.2:1), hover `--color-accent-hover #0a5bb5` (white 6.6:1). Replace
  `hover:bg-seq-450` — on white that hover *lightens* and drops to 3.3:1.
- **Transition banner** — `bg-s1/10 border-s1/40` → bg `accent-muted #ddf4ff`,
  1px `rgba(9,105,218,0.3)` ring, headline `#0969da` (4.6:1 on the wash),
  body ink.
- **Src citation links** — 11px (up from 10), ink-3, hover `--color-link`
  underlined; underline always present in `.doc` prose (`#0969da` with 35%
  underline color, solid on hover).
- **Header/nav** — `bg-white/85` blur, edge bottom border, scrolled shadow.
  Wordmark: `BURBANK` ink + `/CIVIC` `#0969da`. Nav links ink-2, hover ink,
  active page ink + 2px `#0969da` underline offset to the header edge.
- **.doc prose** — hardcoded dark values (`#d6d6d6` text, dark selection)
  must move to tokens: body ink-2, strong ink, code on `surface-2`.

---

## 7. Responsive rules (owner saw broken margins on fold/mini devices)

| Width | Rules |
|---|---|
| **344px** (Fold cover, Z Flip) | Page padding 12px (`px-3`); panel padding 12px; every grid 1-col; tile grids `grid-cols-2` with `min-w-0` on cells and value size 18px; **Bars switches to stacked rows** — label above track (`grid-template-columns: 1fr` with label row), because `9–11rem` label columns leave a <10ch track at this width; peer table keeps `min-w-[560px]` *inside* `overflow-x-auto` but the wrapper needs `max-width: 100%` + `-webkit-overflow-scrolling: touch` + a right-edge fade cue — the current broken margin is the table's min-width propagating because the grid cell lacks `min-w-0`; audit every grid child for `min-w-0`. Status strip 1-col. No horizontal page scroll, ever: add `overflow-x: clip` on body as a tripwire during QA, then remove. |
| **375px** (iPhone mini/SE) | Page padding 16px; Bars inline layout returns with `labelWidth` capped at `7rem` and value column `4rem`; tiles 2-col; freshness pills may drop the dateline to a second line but never the word. |
| **768px** (tablet) | 2-col panel grids engage (`md:`); tiles 3-col; Bars `labelWidth` 9rem; legend strip single line. |
| **1280px** (desktop) | Full layout: `max-w-7xl` centered, `lg:` 3/5-col grids, `labelWidth` 11rem, peer table fits without scrolling. Line length guard: prose blocks ≤ `72ch`. |

Breakpoint note: implement the 344 rules at a `@media (max-width: 374px)`
custom variant (Tailwind v4 `--breakpoint-2xs`), not by nudging `sm:`.

---

## 8. Text containment & overflow (first-class rule)

**The invariant: no text ever paints outside its card, chip, or cell at any
viewport ≥320px.** Containment is a property of the component, not of the
copy — every component below declares what happens when its text is longer
than its box. Overflow found in QA is a component bug, never a content bug.

### The CSS idioms that guarantee it

```css
/* 1 — THE rule: grid/flex children default to min-width:auto, which lets a
   long child blow out its track. Every grid/flex child that holds text (or a
   text-bearing descendant, incl. an overflow-x table wrapper) gets min-w-0.
   Panel-scoped guard while migrating: */
.panel :is(.grid, .flex) > * { min-width: 0; }

/* 2 — long unbroken tokens (URLs, emails, slugs, filenames) may break
   anywhere; ordinary prose only at word boundaries: */
.prose, td, li { overflow-wrap: break-word; }
a[href], code, .token { overflow-wrap: anywhere; }

/* 3 — one-line truncation: only with the full text recoverable (title attr
   or visible elsewhere). Requires the min-w-0 chain above to work at all. */
.truncate-1 { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

/* 4 — wide artifacts (tables) scroll inside the card, never widen it: */
.table-wrap { overflow-x: auto; max-width: 100%; -webkit-overflow-scrolling: touch; }

/* 5 — QA tripwire during development (remove before ship): */
body { overflow-x: clip; } /* any horizontal page scroll = containment bug */
```

`white-space: nowrap` is allowed only inside a wrapping flex parent
(chips in a `flex-wrap` row) or on metadata with a declared truncation rule —
never on a bare grid cell.

### Per-component policy (wrap / truncate / move)

| Component | Policy when text exceeds the box |
|---|---|
| Panel title, kicker, section head | **Wrap**, never truncate — headings carry meaning. Container needs `min-w-0`. |
| Tile label / note | Wrap to 2 lines (`line-clamp-2` + `title` for the rest). Value: **never truncated or clipped** — at 344px the value font steps 21→18px (§7); a value that still can't fit is a data-format bug (abbreviate at the source: `$282.1M`, not `$282,100,000`). |
| **Bars value column** | **The current `4.5rem` fixed column is the known offender** — annotations like `$53.3k won` escape it. Fix in the spec: grid becomes `[labelWidth] minmax(0,1fr) max-content` — the value cell auto-sizes and is never clipped; the `note` annotation moves out of the value cell to an 11px metadata line under the bar row (spanning the track), so the value column holds only `value + unit`. Below 375px the stacked layout (§7) applies and the value joins the label line. |
| Bars row label | Wrap to 2 lines (`line-clamp-2` + full text in `title`, which the row already sets). |
| MeasureBar yes/50%/no labels | Fixed short strings; the three-cell row uses `justify-between` with `min-w-0`; numerals `tabular-nums` so width is predictable. |
| Timeline event title/detail | Wrap. Dateline stays `nowrap tabular-nums` — it is bounded by format (`Dec 14, 2026` = max 12ch). |
| Freshness pill / source chip / dateline | One line. The WORD is never truncated; the dateline/feed-name segment truncates first (`.truncate-1` + `title`). Pill gets `max-width: 100%`; in a flex header row the pill's cell, not the title's, yields first (`flex-shrink: 1` on the pill segment, `0` on the word). |
| StatusChip | `nowrap` permitted — always inside a wrapping flex row; label bounded (≤2 words). |
| Peer table | Never widens the page: `.table-wrap` idiom + `min-w-0` on every ancestor grid cell (the 344px broken margin traced to exactly this — a `min-w-[560px]` table propagating through a grid child with default `min-width:auto`). Right-edge fade cue signals scrollability. |
| `.doc` prose / citation URLs | `overflow-wrap: anywhere` on links and `code`; blockquotes and tables follow the rules above. |
| Accent button / nav links | Label wraps at 344px (button grows vertically; `min-height` not fixed `height`). |

### SVG mocks are not exempt

SVG `<text>` does not wrap or clip — it silently paints past boxes, which is
where several of the owner's "bleeding" sightings live. Rule for every mock
in `design/`: a string must be measured against its drawn box (~6.2px/char at
the 9px tracked caption size; ~5.3px/char at 10.5px) and either shortened,
rewrapped as multiple `<text>` lines, or its box widened. Audited and fixed
across `theme-mock.svg`, `hero-mock.svg`, and all eight `wireframes/*.svg` on
Dec 5, 2026 (see change log in the repo diff: dashboard chips, desk-brief
cycle rail, dossier export/caption/chip rows, mobile-344 captions + modal
card, provenance action rail, search doc-chip, sidebar notes).

## 9. What ships where

`design/tokens.css` is a drop-in draft of the `@theme` block for
`src/app/globals.css` — same token names, light values, plus the new tokens
(`link`, `accent-*`, `*-muted`, `focus`, text scale, large-print remap,
shadow). Three code changes it cannot make alone, flagged above: the button
hover class, `html { color-scheme }` + `::selection` + `.doc` hardcoded hexes,
and the freshness-pill/legend components (§5). `design/theme-mock.svg` shows
the target feel: tile row + bars + freshness pills + legend on the new light
surfaces.
