# Type-scale revision r2 — "comfortable over compact"

**Status:** revision, December 5, 2026 · amends base spec §2 and the
addendum; applies to **both** token variants (`tokens.css` and
`tokens-warm.css` are updated in place). Owner feedback, verbatim: *"Type is
still too small by default. Default p is fine, but subheadings and ledes
should be bigger with more white space … OK if everything doesn't fit above
the fold."*

Principle adopted: **density above the fold is deprioritized.** The page may
get taller; vertical scroll plus anchor links is the accepted trade. Micro
type survives only as genuine metadata.

## 1. Scale changes (body untouched)

| Token | Was | Now | Role |
|---|---|---|---|
| `--text-2xs` | 11px | 11px | **metadata only** — datelines, source chips, freshness pills, axis/tick labels, legend captions. Hard rule: nothing that *carries meaning* may use it |
| `--text-xs` | 12px | 12px | kickers (moved up from 11px), footnotes, bar value columns, status chips |
| `--text-sm` | 13px / 1.5 | 13px / **1.55** | body / `p` — unchanged size per owner; breathes a little more |
| `--text-base` | 14px | 14px | emphasized body, names |
| `--text-md` | 15px | **16px** | section heads inside panels (was 13px semibold!), chart block titles |
| `--text-lede` | — | **17px / 1.65** (new) | ledes & intro paragraphs (page intro, panel standfirsts), max-measure 62ch |
| `--text-lg` | 17px | **18px** | panel titles (up from 15px) |
| `--text-xl` | 20px | **21px** | tile values |
| `--text-2xl` | 24px | **28px / 1.2** | page H1 |

Role reassignments (no new tokens needed): kickers 11 → 12px (keep the
0.15em tracking — they are navigational, not metadata); in-panel uppercase
chart labels ("GENERAL FUND REVENUES · $M") 11 → 12px; `Bars` row labels
12 → 13px (`sm` — they carry meaning); inline section heads 13 → 16px
(`md`); StatusChip 11 → 12px. Src citation links stay 11px — they are
metadata by definition (the *fact* is sized for reading; its chip is not).

## 2. Spacing rhythm (white space opens one step everywhere)

- Panel padding 16 → **20px** (12px below 375px, unchanged).
- Gap between page sections / panel grids 16 → **24px**.
- Panel header → content margin 12 → **16px**; kicker → title gap 2 → 4px.
- H1 block: margin below the intro lede **24px** before the first panel.
- Inside panels, between sub-blocks (chart → footnote → next block):
  12 → **16px**; hairline-separated sub-sections gain 12px top padding.
- Headings: every `md` section head gets 20px above / 8px below — space
  belongs *above* a heading, binding it to what follows.

## 3. The accepted trade — navigation instead of density

With the fold no longer a constraint, add the compensating affordance: a
slim **anchor strip** under the sticky header (12px `xs` links: Election ·
Money · Plans · Performance · Outcomes · Accountability · Timeline),
horizontally scrollable below 768px, `scroll-margin-top` set on every panel
so anchors land clear of the sticky header. This was implicitly accepted by
the owner ("vertical scroll + anchor links").

## 4. Large-print remap (still composes)

`[data-print="lg"]` updated in both token files; ratios hold (~1.25–1.4×,
metadata grows most since it starts smallest):

| Token | Default | Large print |
|---|---|---|
| 2xs | 11 | 15 |
| xs | 12 | 16 |
| sm | 13 | 18 |
| base | 14 | 19 |
| md | 16 | 21 |
| lede | 17 | 22 |
| lg | 18 | 23 |
| xl | 21 | 27 |
| 2xl | 28 | 34 |

Line-heights in large print stay 1.55–1.65. The modal spec (base §2) is
unchanged except body text now enters at 18px by construction.
