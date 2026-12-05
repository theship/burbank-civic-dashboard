# Hero time visualization — design spec

**Commission.** The top of the dashboard "should give a sense of time, with a summary view of
current state, where things were, where they're going. Like a moving circle or something."
The site should stop feeling static and read as an analytical instrument, not prose panels.

**Scope note.** A separate workstream is designing a "daily brief / city desk" module that may
sit beside this hero. This spec designs the time visualization on its own merits, and §3
reserves compositional room at the "today" position so that module can dock later without
rework. Nothing here depends on it.

**Why a circle is honest here, not decorative.** Burbank's civic year genuinely repeats:
budget release every ~Apr 30, adoption early June, fiscal year July 1, election every even
November, certification + reorganization every December, rate steps every Jan 1
(`src/data/calendar.ts` encodes exactly this). A radial mapping of month → angle states a true
fact about the data — which is probably why the owner reached for "a moving circle." The
linear, non-repeating story (deficit arc FY25-26 → FY28-29, RHNA cycle, the 2026→2028
election horizon) is handled by linear instruments inside the same hero — we never pretend
trend data is cyclical.

---

## Three concepts

### Concept A — "Civic Orbit" (radial year-clock) — RECOMMENDED

A 12-month wheel. Dated events from `timeline.ts` orbit on four lane tracks (elections /
money / plans / accountability); a now-hand points at today with a 90-day fading "wake"
behind it (where things were), the months ahead carry the bright future dots (where they're
going), and recurring anchors from `calendar.ts` render as permanent rhythm ticks so the
wheel is never empty. The hub states the current state in numbers: countdown to the next key
decision, and the recurring balance. A compact rail summarizes the same facts as text —
next / just happened / instruments — and doubles as the accessible equivalent.

### Concept B — "The Approach" (linear horizon strip)

A horizontal 42-month band (Jun 2025 → Nov 2028), four stacked lanes, a fixed TODAY rule at
~40% width: past dimmed to the left, future bright to the right, key events flagged with
countdown chips. The deficit arc draws as a step-line sharing the same time axis — the only
concept where "where the money was → where it's going" reads as one continuous spatial line.
Weaknesses: it restates the existing vertical timeline panel in horizontal form; at 320px it
must rotate back into a vertical list (losing the hero's identity); it encodes the annual
rhythm not at all — Feb 2027 is just empty track; and its only motion, a slow leftward creep,
is imperceptible.

### Concept C — "Pulse Ledger" (kinetic now-column, no spatial time axis)

Three columns — JUST HAPPENED / TODAY / COMING UP — with countdown counters, source links,
and pace gauges (RHNA 20.6% delivered vs 64% of cycle elapsed; balance +0.5 → −2.7 → −3.2).
Cheapest build, very "current state." Weaknesses: no birdseye — time is implied by sorting,
not shown by geometry; past and future read as labels, not as a view; and it overlaps the
parallel daily-brief workstream almost entirely, so it risks shipping twice.

**Recommendation: Concept A.** It is the only concept where past, present, and future are
*positions in one picture* rather than labeled boxes; it matches the owner's "moving circle"
instinct with a mapping the data actually earns; and it is the most defensible radial chart
this project could ship — the angle axis is a real recurring calendar, not a pie. It also
degrades honestly (an SVG that scales to 288px plus a text rail), and it leaves a clean
docking edge for the daily-brief module at the "today" position.

---

## Concept A — full specification

### 1. Anatomy

```
┌────────────────────────────────────────────┬──────────────────────────────┐
│  THE CIVIC YEAR          (SVG wheel)       │  (rail · compact)            │
│                                            │  NEXT — countdown rows       │
│        months ring + rhythm ticks          │  JUST HAPPENED — 90d rows    │
│        4 lane tracks with event dots       │  INSTRUMENTS                 │
│        90-day wake · now-hand              │    balance arc · RHNA pace   │
│        hub: countdown + balance            │  FURTHER OUT — one line      │
│                                            │                              │
│  legend: ● Elections ● Money ● Plans ●Acct │  ◄ docking slot (see §3)     │
└────────────────────────────────────────────┴──────────────────────────────┘
```

One `<Panel>`-style section, title "The civic year", kicker
"Past 90 days · next 9 months · every mark cited".

### 2. Data mapping (exact fields)

| Visual element | Source | Mapping |
|---|---|---|
| Angle on wheel | `TimelineEvent.date` (`src/data/timeline.ts`) | day-of-year / 365 × 360°, Jan 1 at 12 o'clock, clockwise. `approx: true` → dashed halo and "~" prefix everywhere. |
| Lane track (radius) | `TimelineEvent.lane` | elections r=170 · money r=148 · plans r=126 · accountability r=104 (outer→inner by how often users ask "when"). Color per `LANES[lane].color` (s1/s4/s3/s2) — never color alone: the lane *name* appears in every tooltip, rail row, and the legend. |
| Window | `date` vs today | plot −90 d … +275 d (12 months total, so every angle is unambiguous: short past wake + long future runway). Past dots at 45% opacity inside the wake; future dots full. |
| Key-event halo | `TimelineEvent.key` | pulsing halo ring on the wheel + a countdown row in NEXT + hub target. |
| Rhythm ticks | `YEAR_CYCLE` (`src/data/calendar.ts`) | fixed anchors on the outer ring, rendered every year regardless of events: Jan 1 rates, ~Feb mid-year review, Apr 30 proposed budget, early-Jun adoption, Jul 1 FY start, mid-Aug filing close (election yrs), Nov election (even yrs), mid-Dec reorganization. The wheel is never empty. Hover text comes from the month's `civic[]` entries. |
| Now-hand + wake | `todayPacificYmd()` | hand at today's angle with date label; wake = annular sector covering the past 90 days at 6–8% s1. |
| Hub, line 1 | next `key: true` future event | "N days — to <title> · <MMM D>"; `approx` → "~N days · expected". |
| Hub, line 2 | `DEFICIT_ARC` (`src/data/finances.ts`) | current FY value: "recurring balance −$2.7M" (serious ink when < 0, sign always written). |
| Instrument: balance | `DEFICIT_ARC[]` | 3-point slope glyph, labels FY25-26 +0.5 / FY26-27 −2.7 / FY28-29 −3.2 ($M), footnote "persists 'through at least 2031'". Linear, deliberately *off* the wheel. |
| Instrument: RHNA pace | `RISK_TILES` RHNA entry (`src/data/outcomes.ts`) | two thin bars on one 0–100% scale: delivered 20.6% vs cycle elapsed 64% — the gap is the message, stated in text too. |
| Rail · NEXT | future `TIMELINE` events ≤ 90 d (key events first) | rows: lane dot + name, date, title, countdown chip ("in 9 days — Dec 14, 2026"), `Src` link. |
| Rail · JUST HAPPENED | past `TIMELINE` events ≥ −90 d | same rows, dimmed, ✓ on completed key events. |
| Rail · FURTHER OUT | `TIMELINE` events beyond +275 d | one-line list (Oct 2027 terminal demolition · late-2027 BRT · Nov 2028 election); on the wheel, dashed markers just outside the month ring at their angle — angle stays meaningful even when the orbit count isn't drawn. |
| Citations | every `src` field | each rail row and tooltip ends in the existing `Src` link; the wheel asserts nothing without a dated, sourced record behind it. |

### 3. Layout — and the reserved "today" slot

- **Desktop ≥1024px:** `grid-cols-[minmax(380px,460px)_1fr]`. Wheel (440×440 viewBox) left;
  rail right. The rail is intentionally *narrow and column-shaped*: if the daily-brief module
  lands, it takes the rail's grid cell (or a third column at ≥1280px) and this hero's rail
  collapses to INSTRUMENTS + FURTHER OUT only — NEXT/JUST HAPPENED facts are the brief's
  natural opening section, and the wheel pairs with it via `data-date` attributes on dots
  (hover a dated row anywhere in the cell → its dot enlarges; CSS-only contract, no JS API).
  The now-hand points toward the rail side (today, in December, aims right-ish) — the
  composition literally hands off to whatever sits at the today position.
- **Tablet 768–1023px:** wheel ~340px left, rail right in one column; instruments move below
  the wheel.
- **Mobile 320–344px (Galaxy Fold cover):** single column, wheel first at full width
  (288–320px): month labels collapse to single letters, lane tracks compress (r 118/102/86/70
  in a 300 viewBox), hub shows only the countdown number + unit + target, rhythm-tick hover
  text drops (facts remain in the rail below). Rail then instruments stack under it. No
  horizontal scrolling; all type ≥10px.

### 4. Motion (subtle, CSS only)

| What | Spec | prefers-reduced-motion |
|---|---|---|
| Mount sweep | hand rotates from (today −30°) to today, 800ms `cubic-bezier(.2,.8,.2,1)`, once, `forwards` | none; hand static |
| Key-event halo | 2.8s loop: halo scales 1→1.4 as opacity .5→0 | static faint halo |
| Wake | static gradient with a 6s ±2% opacity "breath" — barely alive | static |
| Hover | dot r 4.5→6 in 120ms; paired rail row background lifts | transitions ok |
| Live aim | countdowns are in days; the server re-renders every 15 min (`revalidate = 900`), so the hand and chips stay honest with zero client JS. Optional ~2kB client island re-renders at local midnight. | n/a |

Nothing loops visibly except the halo pulse; the hero should feel *set* — an instrument that
is clearly running, not an animation.

### 5. Hover / focus

- Wheel dots carry native `<title>` plus a CSS tooltip (date · title · LANE NAME · source);
  dots are **not** tabbable — their facts live in the rail rows, which are real links.
- Hovering/focusing a rail row highlights its dot and draws a hairline leader
  (data-attribute pairing, CSS `:has()`; no JS).
- Rhythm ticks: hover shows the `YEAR_CYCLE` entry ("April — proposed budget released ~Apr 30").

### 6. State storyboards (it must stay interesting all year)

**Today — Fri Dec 5, 2026.** Hub: "9 days — to new council sworn in · Dec 14"; balance
−$2.7M. Wake covers Sep–Dec: the Oct 13 terminal opening, Nov 3 election, Nov 27
certification trail behind the hand — "where things were" is literally behind the now-hand.
Ahead: Dec 8 and Dec 14 halos pulsing, Jan 1 money dot, ~Mar dashed rent-cap dot, Apr 30 and
~Jun dots. NEXT lists four countdown rows.

**The morning after — Tue Dec 15, 2026.** The Dec 14 dot slides into the wake (dims, halo
off); JUST HAPPENED gains "✓ New council sworn in; mayor chosen — Dec 14". The hub retargets
automatically to the next `key` event: "17 days — to hotel tax 12% + utility rate steps ·
Jan 1". Nothing empties; the instrument has simply rotated.

**A quiet month — Feb 2027.** No dated events nearby, and the hero still earns its place:
the hub counts down to the ~Mar rent-cap ordinance ("~2–4 weeks · expected", dashed), the
Feb rhythm tick reads "mid-year budget review this month" from `YEAR_CYCLE`, and the spring
ahead is visibly loaded (Apr 30 budget, ~Jun adoption dots approaching the hand). The
instruments (balance arc, RHNA pace) are date-independent and always carry analytical
weight. A quiet month *looks like* a quiet month on a wheel where spring is visibly coming —
that is itself information.

**Nothing in the window at all** (hypothetical): rhythm ticks and instruments guarantee a
floor — the wheel always shows the cycle's standing anchors, and the hub falls back to the
nearest rhythm anchor ("~N days — to proposed budget release · ~Apr 30").

### 7. Accessibility

- The SVG wheel is `aria-hidden="true"`; the rail + instruments are the complete, ordered
  text equivalent — every dot, tick, hub figure, and gauge appears there as text with its
  date, lane *name*, value, and source link. Reading order: h2 → hub summary sentence →
  NEXT list → JUST HAPPENED list → instruments (labeled value lists) → FURTHER OUT.
- Lists are real `<ol>/<ul>`; countdown chips include full dates ("in 9 days — Dec 14, 2026").
- Never color alone: lane dots always sit beside lane names; past/future is wake + opacity
  *and* list section; negative values get sign + word ("deficit"), not just serious color.
- Contrast on white: ink #1f2328, ink-2 #59636e (≥7:1); lane colors ≥3:1 for dots ≥4.5px with
  a 1px white stroke; no text set in lane colors unless it meets 4.5:1.
- Reduced motion honored (§4); nothing conveys meaning through motion alone.

### 8. Implementation notes

- One server component (`HeroTime`) — geometry is arithmetic on `todayPacificYmd()`, and the
  page's `revalidate = 900` already re-aims the hand every 15 min. Optional tiny client
  island for midnight re-render only. No libraries; inline SVG + Tailwind + existing tokens
  (`--color-s1..s4`, `--color-ink/-2/-3`, `--color-edge`, `--color-serious`, `--color-good`).
- Pure helpers: `angleFor(ymd)`, `windowOf(events, todayYmd)` — unit-testable without DOM.
- The existing countdown tile in the live strip dissolves into the hub; the vertical
  `Timeline` panel stays further down as the full scrollable record (the wheel windows it).

### 9. Data I wished existed (for the owner to consider gathering)

1. **A dated civic-calendar table** — `YEAR_CYCLE` is prose-per-month; the wheel wants
   `{ month, day?, label, src }` anchors (even approximate days) for rhythm ticks.
2. **The rent-cap ordinance hearing date** once noticed — the most-watched 2027 item is
   currently "~Mar".
3. **Recurring-balance history** (FY22-23 → FY24-25 actuals) to extend the 3-point arc into
   a real 6-point trajectory — "where things were" for the money story.
4. **Monthly receipts** (sales tax / TOT from HdL quarterly reports) — would let the wake
   carry a live revenue-pace line against budget.
5. **RHNA permits by year** (HCD APR tables) — turns the pace gauge into a slope.
6. **BUSD key dates** (separate agency, labeled as such) — e.g. the Dec 15 first-interim
   test — as a visually distinct fifth lane or rail-only source.
7. **Next-election milestones** (nomination window opens, ballot deadlines for 2028) so the
   far horizon has more than one dot.
