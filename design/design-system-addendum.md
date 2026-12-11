# Addendum — the pilot theme reconciliation ("warm paper" variant)

**Status:** design addendum, v1 · December 5, 2026 · extends
`design/design-system.md` (the base spec). the pilot theme turned out to be the
owner's own local project; its stylesheet DNA was relayed: warm paper page
`#faf7f0`, white cards with soft shadows, warm inks (`#26251f` / `#6f6b60`),
line `#e5e0d4`, green-as-verified (`#2e8a57` / dark `#256e46` / wash
`#e6f2ea`), amber-as-pending-never-alarm (`#9a5b06` / wash `#fdf3d7` / border
`#e5c568`), link blue `#1d4ed8` reserved for verified source links, status-quo
series gray `#8a8f98`, and a three-state **honesty token** system
(pending / verified / failed). Hand-drawn display faces are its playful
register and are **not adopted** (agreed — wrong register for a civic
instrument).

Everything structural in the base spec survives unchanged: the validated
series order, type scale + large-print mode, spacing/radius, freshness
vocabulary anatomy, focus states, responsive rules. This addendum changes
*surfaces, inks, and the semantic layer*. `design/tokens-warm.css` is the
drop-in.

---

## 1. Final surfaces & inks (all contrasts computed)

| Token | Warm value | Replaces | Contrast |
|---|---|---|---|
| `--color-page` | `#faf7f0` | `#f6f8fa` | the pilot theme paper, verbatim |
| `--color-surface` | `#ffffff` | same | white card on paper |
| `--color-surface-2` | `#f7f3ea` | `#f6f8fa` | paper-tinted well on the white card |
| `--color-ink` | `#26251f` | `#1f2328` | 15.4 white / 14.4 cream |
| `--color-ink-2` | `#4f4d44` | `#424a53` | 8.5 white / 7.9 cream |
| `--color-ink-3` | `#6a665b` | `#59636e` | 5.7 white / **5.4 cream** / ≥4.9 on every wash — the pilot theme's own `#6f6b60` passes cream at only 4.97 and dips to 4.5 on washes, so the step is nudged darker; no regression of the 4.5:1 floor |
| `--color-edge` | `rgba(38,37,31,0.14)` | cool edge | ≈ `#e5e0d4` over white |
| `--color-grid` | `#e9e4d9` | `#e3e8ee` | warm hairline |
| `--color-axis` | `#94908a` | `#8c959f` | 3.2:1 on the white chart surface (charts live on cards, never bare paper) |

Shadow softens and warms: `--shadow-card: 0 1px 3px rgba(38,37,31,0.08)`.

## 2. Semantic layer — where I take the pilot theme, and where I push back

**Adopted.** Amber family verbatim: `--color-warning #9a5b06` (5.1 cream, 4.9
on its own wash), `--color-warning-muted #fdf3d7`, new
`--color-warning-edge #e5c568`. Amber is contractually *"pending/estimate —
never an alarm"*: it may never appear with ⚠ or urgent copy; that register
belongs to serious/critical only. Verified green: `--color-good #256e46`
(the pilot theme's dark step — 6.2 white / 5.8 cream), wash `#e6f2ea`; the lighter
`#2e8a57` is **glyph/fill only** (4.0:1 — passes graphical, fails text).
Status-quo series gray `#8a8f98` replaces my `#afbcc9` for dim/non-winner
bars (3.25:1 on white — a nicer, named idea: "the status quo is gray").

**Pushback 1 — green stays semantic, not interactive.** the pilot theme uses green
as its primary accent. Here green is the reserved *verified/good* color of
the dataviz discipline; promoting it to buttons/links would make every
control read as a verdict and collide with status encoding. The interactive
accent stays blue `#0969da` (4.85:1 on cream ✓).

**Pushback 2 — one blue, not two.** the pilot theme's `#1d4ed8` link blue next to
series-1 `#0969da` would be two near-identical blues carrying different
meanings — exactly the ambiguity the freshness redesign is removing. Links
stay `#0969da`; its *reserved-for-verified-sources* ethos is adopted as a
rule instead: **blue underlined text appears only on citation/source links
and nav — never decoration.** On tinted washes, accent text steps to
`--color-accent-hover #0a5bb5` (the wash costs ~0.4 contrast; `#0969da`
lands at 4.43 on the blue wash, just under floor).

**Status trio:** good `#256e46` · warning `#9a5b06` · serious `#bc4c00`
(4.7 cream ✓) · critical `#d1242f` (4.9 cream ✓) · delta-good `#256e46`.

## 3. Series palette — unchanged, re-validated on both surfaces

Charts render on white cards; tiles/wells are paper-tinted, so the validator
ran against **both**. Order `#0969da, #e05d0e, #009178, #d99000`:

```
node .../validate_palette.js "#0969da,#e05d0e,#009178,#d99000" --mode light            (card #ffffff)
  [PASS] Lightness band · [PASS] Chroma floor
  [PASS] CVD separation      worst adjacent #009178↔#e05d0e ΔE 11.4 (protan) · tritan 26.8
  [PASS] Normal-vision floor worst adjacent #d99000↔#009178 ΔE 23.9
  [WARN] Contrast vs surface [["#d99000",2.64]]  → ALL CHECKS PASS

node .../validate_palette.js "#0969da,#e05d0e,#009178,#d99000" --mode light --surface "#faf7f0"
  [PASS] Lightness band · [PASS] Chroma floor
  [PASS] CVD separation      worst adjacent #009178↔#e05d0e ΔE 11.4 (protan) · tritan 26.8
  [PASS] Normal-vision floor worst adjacent #d99000↔#009178 ΔE 23.9
  [WARN] Contrast vs surface [["#d99000",2.47]]  → ALL CHECKS PASS
```

Same single WARN on both: s4 ochre carries the relief rule (direct labels —
already an invariant of `Bars`). No re-stepping needed.

## 4. Honesty tokens → freshness & claim vocabulary

the pilot theme's three states map onto this dashboard in two layers — *freshness*
(how the data arrives, base spec §5) and *claim status* (whether a fact is
confirmed), which is exactly the ethos of the existing "(unverified)" flags:

- **Verified — the only authoritative look.** Full-weight ink, green ✓
  `#256e46`, blue source link. LIVE and SNAPSHOT content is "verified as of
  its dateline"; every cited fact renders this way. Nothing else on the page
  may look authoritative.
- **Pending — recessive, patient, amber.** Italic `ink-3` text + amber glyph
  (◆ or ~), amber-wash chip (`#fdf3d7` / border `#e5c568` / text `#9a5b06`).
  Covers the CHECK pill (needs verification *awaits a source* — it is a
  pending state, not a failure; this resolves a seam in the relayed read),
  uncertified results, and estimates. The glyph may pulse opacity 1↔0.6 over
  2s, ease-in-out; **the glyph only**, and only when
  `prefers-reduced-motion: no-preference`.
- **Failed — faded but present.** Offline feeds, dead sources, contradicted
  claims stay visible: container and fills drop to 0.55 opacity, but **text
  stays `ink-3` at full opacity** (fading the words below 4.5:1 would make
  the honesty system itself inaccessible). The word carries the state:
  `OFFLINE · linking out`, `WITHDRAWN · see note`.

Pill restyles in the warm variant: LIVE → `#e6f2ea`/`#256e46`; AUTO →
`#e9edf8`/`#0a5bb5`; SNAPSHOT → `#f7f3ea`/edge/`#6a665b`; CHECK →
`#fdf3d7`/`#e5c568`/`#9a5b06`. Anatomy (glyph + word + dateline, legend
strip, borders-mean-nothing) unchanged.

## 5. Restrained echo of the playful register (optional)

Skip Architects Daughter / Varela Round and post-it artifacts. Two quiet
echoes that keep the pilot theme's hand without the cosplay: (1) the honesty glyph
set (✓ ~ ◆) plus italic-for-pending *is* the hand-annotated voice — lean on
it; (2) research-analysis asides that are opinionated by design ("The holes",
caveat paragraphs) may set their lead-in italic with the amber glyph, reading
as the researcher's pencil note in the margin of an otherwise instrument-grade
page. Nothing else tilts, rotates, or hand-draws.
