# Addendum — Research sessions, the new privacy promise, the PDF brief, and the Retrieving line

*Design addendum, v1 · December 5, 2026 · extends [experience-storyboard.md](experience-storyboard.md), [tooltips.md](tooltips.md) §3–4, and [wireframes/clippings.svg](wireframes/clippings.svg). Owner decisions, verbatim: "Supabase needs to retain user's research. Each user research session should be designated as such and retrievable by user… And it should be downloadable/sharable as a PDF. Also, should be a standard 'loading' or 'retrieving info' component, so user sees that work is being done for their research." And, confirming the privacy stem: "'private to your account' is good."*

**What this supersedes.** The site now sits behind an invite-only Supabase login (a cost gate), and the owner has reversed one standing design opinion: accounts now carry the reader's research. Accordingly, this addendum supersedes, in part: experience-storyboard.md §1 principle 6 ("the tray lives in localStorage; no accounts") and §9 ("no accounts or server-side dossiers"); feature-spec.md's "Do not build → Accounts" bullet (amended there); and every instance of the old promise "private to this device — nothing is sent anywhere" (tooltips.md §3–4 and clippings.svg are updated in place; wireframes drawn earlier keep stale wording until their next redraw, per the package's usual rule). **What does not change:** this is still not a social product — no profiles, no followers, no public activity, no comments; clippings remain the reader's private record; the clipped text is never silently rewritten and never auto-deleted; per-item ❝ Cite remains the no-account, no-JS twin of the whole feature.

**Backing model this design assumes** (so engineering and design argue about the same thing): two Supabase tables, `research_sessions` and `clippings`, with row-level security — each signed-in user reads and writes only their own rows. Nothing below requires more than that.

---

## 1. The session model

### 1.1 What a session is

**Every visit works inside a named research session.** A session is a named, ordered collection of clippings with a lifespan: it has a name, a started-date, a last-touched date, and the drawer order (the user's narrative). "Your clippings" stops being one undifferentiated pile and becomes *the current session's* clippings; past sessions are shelved notebooks, retrievable whole.

The city-desk metaphor extends cleanly: the reader was already the principal; now their desk has a drawer of dated notebooks. The vocabulary in UI is **session** (the owner's word) — "research session" in long copy, "session" in chrome.

Rules:

- There is always exactly one **current session** per account. Clipping requires no ceremony: ＋ Clip drops the item into the current session, and the clip toast names it — *"Clipped to Dec 5, 2026 session."* Designation is ambient, not a prompt.
- **Resume, don't fork.** A returning visit resumes the last-active session, however long the gap. New sessions are created only by the user's hand ("New session" in the switcher). A dashboard must never guess that your research is finished — a docket item clipped Tuesday and its outcome clipped after the Dec 8 meeting belong together unless *you* say otherwise.
- A session is never required to be "closed." There is no archive state, no status field — only the switcher's recency order. (Considered and rejected: auto-starting a new session per calendar day — it shreds multi-day research, which is the normal kind in civic time; agendas move in weeks.)

### 1.2 Session header and switcher

**In the drawer and on `/clippings`,** a session header sits between the title and the order control:

```
Your clippings (12)
Private to your account — saved on this device first, then synced to your session.
┌──────────────────────────────────────────────┐
│ SESSION · Dec 5, 2026 ▾        ✎ rename      │   ← header: current session + switcher
└──────────────────────────────────────────────┘
ORDER: AS CLIPPED ▾
```

The **switcher** (▾) opens a list of the account's sessions, most recently touched first. Each row: name · count · dateline span · sync glyph:

```
● Dec 5, 2026            12 clippings · Dec 5 – today        ← current
  Rent-cap research       7 clippings · Nov 12 – Nov 30
  Oct 28, 2026            3 clippings · Oct 28
  ─────────────────────
  ＋ New session
```

Picking a session makes it current — the drawer re-renders with its rows, and subsequent clips land there. The switcher is also the **retrievability** surface the owner asked for: every session the account ever made is one tap from the drawer, with enough dateline to recognize it. No search over sessions; at the volumes an invite-only civic site produces, recency + names suffice (same reasoning as "no search inside clippings").

At ≤767, the header and switcher render identically on the `/clippings` page (the route is the view, as before). Server routes: `/clippings` is the current session; `/clippings/[session]` addresses a specific one (server-rendered from the user's rows — see §2 for what this newly makes possible with JS off).

### 1.3 New, rename, delete — and auto-naming

- **New:** "＋ New session" in the switcher. It starts empty and becomes current. No modal, no required name — the dateline auto-name applies immediately.
- **Auto-naming is the dateline.** An unnamed session is named for the day it started: **"Dec 5, 2026"** (the house dateline format, tabular, already first-class data). A second session started the same day gets "Dec 5, 2026 (2)". No generated prose, no clever titles inferred from contents — the system never writes words the user didn't (same integrity rule as the brief). The dateline is honest, sortable, and recognizable in the switcher next to its span.
- **Rename:** inline ✎ on the header, anytime. A user-given name is never overwritten by the auto-namer.
- **Delete:** confirm names the count and the consequence in the honesty voice: *"Delete 'Rent-cap research' and its 7 clippings? This removes them from your account and this device. Export first if you want a copy."* — with an `Export .md` button inside the confirm. Delete removes the Supabase rows and the local mirror. "Clear all" from v0.2 becomes per-session and is the same act as deleting the session's contents (the empty session survives, still current).

### 1.4 Merge and carry-over — when a visit starts with orphan clippings

Three ways a device ends up holding clippings that belong to no session, all resolved by the same **one-time, explicit offer** (never a silent merge, never a silent discard):

1. **Pre-sign-in clips.** Auth can expire mid-visit; clipping keeps working (see §1.5). On next sign-in: *"3 clippings were saved on this device while you were signed out — add them to 'Dec 5, 2026'? [Add] [Keep out — export instead]"*
2. **Legacy device-local clippings** from before sessions shipped: same offer, once, at first signed-in visit: *"Found 12 clippings saved on this device from before sessions existed…"*
3. **A different account signs in on a shared device:** local orphans are offered only to the account whose visit created them (orphans carry an anonymous visit marker, not an identity); otherwise they stay local and the drawer shows them under a separated "On this device only" rule with the same offer pending.

**Merge rules:** merged rows keep their original clipped-at datelines and append after the session's existing order (arrival order is still the narrative). An exact duplicate (same claim id, same clipped text, no note) collapses to one row keeping the earlier clipped-at; **a row with a note is never dropped or collapsed** — notes are the user's writing.

### 1.5 Local-first: what survives sync, and the one inviolable rule

**Clipping must never wait on the network.** The interaction contract, in order:

1. **＋ Clip writes to localStorage synchronously** — toast fires, badge ticks, done. Same for notes, reorder, remove. The drawer always renders instantly from the local mirror of the current session.
2. **Sync is a background follower.** Rows queue and post to Supabase when the network allows. Sync state is shown, not blocking, via one glyph in the session header (and per-row only while pending):
   - synced — no glyph, no noise (the normal state earns silence)
   - **pending** — amber ~ `On this device — not yet synced` (amber is "pending, never an alarm", per the honesty tokens; the glyph may pulse per the reduced-motion rule)
   - **failed/offline** — the fail-soft register, words at full contrast: `Sync unreachable — your clippings are safe on this device and will sync when it returns.`
3. **Offline, the whole v0.2 feature survives intact:** clip, annotate, reorder, export — all device-local operations. Account sync adds durability and portability; it subtracts nothing. The only things that genuinely need the network are pulling a session onto a *new* device ("Loading your clippings…" — §4) and the stale-check against current data.
4. **Conflicts (two devices):** clipped text is immutable everywhere — there is nothing to merge. Notes and order are last-write-wins per row/per session by updated-at. Deletes sync; the 6-second undo is honored on the device that deleted. (A reader racing themselves across two devices is an edge we resolve predictably, not elaborately.)
5. **Capacity:** the 200-item cap becomes **per session** — the rationale was scanning beats searching, and that is a per-view truth, not a storage one. The 180/200 warning well is unchanged; the new pressure valve is "start a new session," which the warning now offers alongside "Export, then clear."

### 1.6 What the server knows (designer's note for the privacy copy)

Supabase holds: session names, clipped text + carried provenance, notes, order, datelines. It does not hold reading history, queries, or anything not explicitly clipped — **clipping is the only act that writes to the account.** Search stays stateless; no "recently viewed"; the mention index and all civic data remain public and account-free. This boundary is what lets the privacy promise below stay short.

---

## 2. The privacy promise, rewritten

"Private to this device — nothing is sent anywhere" is no longer true, and a false privacy line is the one lie this product cannot survive. The owner confirmed the stem: **"private to your account."** The full promise, where it appears, and what it admits:

### 2.1 The copy, verbatim

**Drawer/page subtitle (permanently visible — not a tooltip, not a footer whisper; placement unchanged):**

> **Private to your account — saved on this device first, then synced to your session.**

**Toggletip on the subtitle** (Tier 2; ≤140 chars; what it does + where the data lives + when it changes):

> "Clippings live in the site's database (Supabase), in rows only your sign-in can read. They sync so you can resume on any device. more ↗"

**Glossary long form** (Trust → Method & sources → "What the symbols mean", under *Clippings*; this is the no-JS floor and the honest-cost paragraph):

> Your clippings are yours, but no longer only on your device: they sync to the site's database (Supabase) so your research sessions follow you across devices and survive a cleared browser. Row-level security means the site serves your rows only to your sign-in; no other reader can ever see them. Like any hosted service, the database operator (the maintainer) could technically access stored rows — nothing you clip or write is ever published, and no feature is built on reading it. Clipping is the only act that writes to your account: the site stores no reading history and no searches. Deleting a session deletes its rows. If you want research that never leaves your hands: export the file, then delete the session.

**＋ Clip tooltip** (Tier 1, replaces the tooltips.md §2–3 copy; updated there in place):

> "Save to your clippings — private to your account, in your current session. Export it later with full citations."

**Clip toast:** *"Clipped to Dec 5, 2026 session."* — the designation the owner asked for, made ambient.

### 2.2 Signed-out and no-JS states

**Signed out** (auth expired mid-visit; the site is behind the login, but the session token can lapse while a page is open): clipping keeps working, device-local, and the drawer subtitle swaps to:

> **Signed out — clips keep saving on this device and will join your account when you sign back in.**

(That re-join is the §1.4 offer, not a silent merge.)

**No-JS** — *improved by this change, and say so:* the clippings data now lives server-side, so `/clippings` and `/clippings/[session]` are **server-rendered read-only with JS off** — the sessions, rows, provenance, datelines, and the brief view all render; only clipping, notes, and reorder need the island. The old no-JS apology shrinks to:

> Shown read-only from your account — JavaScript is off, so collecting is off too. Use **❝ Cite** on any claim to copy it with sources.

### 2.3 Cascade — every place the old promise appears

Updated in place with this addendum: tooltips.md §2 (＋ Clip row), §3 (tooltip, empty state, drawer microcopy), §4 (form/no-JS paragraph, capacity, privacy-placement line); help.md §2 Clippings row; wireframes/clippings.svg (subtitle, both panels, and its localStorage margin notes). Not edited (supersession recorded here instead): experience-storyboard.md §1.6/§7/§9, sidebar addendum §2's quote of the empty state — wireframes and older docs keep stale wording until their next redraw, per the package rule in tooltips.md §3.

---

## 3. The session brief as PDF

The owner: "downloadable/sharable as a PDF." The existing "Copy as brief" memo is already the right document — this makes it a *real* one.

### 3.1 The brief view

**Route:** `/clippings/[session]/brief` — a print-designed, server-rendered document view of one session (works no-JS; reachable from the export foot as **⎙ Brief / PDF** beside `Export .md`). Anatomy, top to bottom:

- **Title:** the session name, set as a document head (H1), with the kicker `RESEARCH BRIEF`.
- **Dateline block:** *"Compiled Dec 5, 2026 · 12 items · session started Dec 5, 2026"*.
- **The standing line, verbatim from the memo format:** *"Compiled from the Burbank Civic Dashboard (unofficial; cite the primary sources below)."*
- **Items in the user's drawer order** — the order is the narrative and feeds the document verbatim. Per item: title (H2) · clipped text, verbatim as clipped · the user's note, set as the annotation it is (italic lead-in, per the warm addendum's pencil-note register) · full citations as a list: **primary-source URL first**, archived capture, research-§ link, then the dateline triple *as-of · clipped-at · accessed*. A stale row prints its honesty line: *"updated since clipped; current figure at [url]"*. A ∅ row prints *"no longer published — this copy retained."*
- **Footer, every page:** *"Unofficial compilation — cite the primary sources above · burbank[domain] · compiled Dec 5, 2026"*.

### 3.2 Delivery: print stylesheet → the browser's own PDF

No server-side PDF rendering, no headless browser, no PDF library — the brief view ships a **print stylesheet** and a `⬇ Download as PDF` button that calls `window.print()`, with inline microcopy: *"Your browser's print dialog — choose 'Save as PDF.'"* (The button is enhancement; ⌘P on the route is the no-JS path.) This is feature-spec 2.2's print discipline graduated to a named deliverable; a printed brief and the PDF are the same artifact.

Print rules: chrome hidden (sidebar, buttons, switcher); black ink on white, body ≥11pt, measure ≤65ch; `a[href]::after { content: " (" attr(href) ")" }` on citation links so **URLs survive paper**; page-break avoidance inside an item; datelines tabular. The screen rendering of the same route uses the reading-typography discipline of the research renderer — it should look like a document *before* printing, which is also what makes it trustworthy as one.

### 3.3 Sharing

**v1: sharing is the exported file.** The PDF (or `.md`) is handed to whoever the reader chooses, by whatever channel they choose — the site plays no part, which is the privacy-cleanest possible sharing model and ships with zero new surface.

**P2 — tokened public session link** (registered as feature 2.7), with its privacy decision stated now so it isn't improvised later: sharing a session publishes a **frozen snapshot copy** of its brief view at an unguessable tokened URL (`/shared/[token]`) — opt-in per session, never listed, never indexed (`noindex`), revocable (revoke deletes the public copy; the session itself is untouched). The snapshot includes notes — the notes are the brief's value — so the share confirm says exactly that: *"This publishes a read-only copy of this brief, notes included, to anyone holding the link. It won't update as your session grows. You can revoke it here."* Live-updating shared sessions are explicitly rejected: a link that silently changes under its readers violates the citation ethos, and a frozen copy is what a journalist or council commenter actually needs.

---

## 4. The Retrieving line — the standard "work is being done" component

The owner: "a standard 'loading' or 'retrieving info' component, so user sees that work is being done for their research." One component, used everywhere the page is genuinely waiting; named the **Retrieving line** in this package.

### 4.1 Anatomy

Two parts, always together:

1. **A skeleton in the shape of the content** — neutral blocks (`surface-2` paper tint on the white card, radius matching the final element) laid out as the real rows/tiles/bars will be, so the page never reflows when data lands. Shimmer is a 2s opacity ease only under `prefers-reduced-motion: no-preference`; otherwise static. Skeletons never use status colors — waiting is not a verdict.
2. **A labeled status line** — ↻ glyph + a short sentence in the honesty voice, present tense, naming *what* is being fetched and *where from/to*: text `--text-xs`, `ink-3`, sentence case. **Deliberately not a pill:** pills are the freshness vocabulary (how data *arrives over time*); the Retrieving line is a transient state of *this request*. The two must never be confusable.

**The label set (fixed phrasings; additions follow the pattern "verb + the thing + its source/destination"):**

- `Retrieving county feed…` · `Retrieving agendas from Granicus…` (live tiles)
- `Loading your clippings…` (first open of a session on a device with no local mirror)
- `Saving to your session…` (sync in flight — appears in the drawer header slot, not as a blocking state; see §1.5)
- `Searching the record…` (⌘K palette index load / palette query)
- `Loading the dossier…` (entity-page streamed sections)

### 4.2 Timing — the anti-flicker contract

- **Appear only after 150ms** of waiting (a fast response shows nothing at all — no flash of skeleton).
- **Once shown, persist ≥400ms** even if data arrives sooner (minimum display time; a sub-frame skeleton reads as a glitch).
- **At 8s**, the status line appends the patience clause with the escape hatch early: `Still retrieving — official page ↗`.
- **On failure/timeout**, the skeleton collapses and the slot renders the existing fail-soft pattern — this component *ends in* the linking-out register, it does not invent a new error language:
  - feeds: `Feed unavailable — agendas live on [the official page] ↗` (exactly the pattern shipped in `src/app/page.tsx` / `src/lib/feeds.ts`: fetchers return null, the UI links out; the Retrieving line is that pattern's opening act)
  - clippings: `Couldn't reach your sessions — your clippings are safe on this device and will sync when it returns.`
  - search: `Search index didn't load — the server-rendered /search page works without it. ↗`

### 4.3 Accessibility

The status line lives in an `aria-live="polite"` region that announces **twice per operation**: once on appearance ("Retrieving county feed"), once on resolution ("County feed loaded" / the failure sentence) — never per animation frame, never per item. The skeleton blocks are `aria-hidden`; the status line is the accessible state. Focus is never moved by arrival of content.

### 4.4 Where it appears

| Surface | Trigger | Label |
|---|---|---|
| Live tiles (Desk status strip, civic pulse) | streamed server render (Suspense) — shell paints, tile streams | `Retrieving county feed…` etc. |
| Clippings drawer / `/clippings` | first load of a session with no local mirror; stale-check pass | `Loading your clippings…` |
| Session sync | background queue in flight | `Saving to your session…` (header slot) |
| ⌘K palette | lazy index load; query over it | `Searching the record…` |
| Dossier `/who/[slug]` | streamed claims-ledger/timeline sections on slow connections | `Loading the dossier…` |

Not used for: full server navigations (the browser's own loading UI owns those), anything that resolves under 150ms, and decorative delays — the component exists to make *real* waiting legible, never to perform effort. If nothing is being fetched, nothing retrieves.

---

## 5. Feature-spec registration (mirrored in [feature-spec.md](feature-spec.md))

| # | Feature | P | Size | Depends on |
|---|---|---|---|---|
| 0.16 | **Retrieving line** (skeleton + labeled status, timing contract, fail-soft ending) | P0 | S | pattern exists in feeds fail-soft; used by 0.3 tiles, 1.1/1.9, 1.2 |
| 1.9 | **Research sessions + account sync** (session model §1, privacy copy §2, Supabase `research_sessions`+`clippings` with RLS) | P1 | M | 1.1, auth gate (exists), 0.16 |
| 1.10 | **Session brief → PDF** (print-designed brief route, print stylesheet, browser Save-as-PDF) | P1 | S–M | 1.9; graduates 2.2's discipline |
| 2.7 | **Tokened public session link** (frozen snapshot, revocable, noindex; privacy decision in §3.3) | P2 | M | 1.10 |

Acceptance rows added to [help.md](help.md) §3's table (sessions resume, offline clip, PDF brief, Retrieving line). help.md §2's Clippings line and tooltips.md §2–4 updated in place per §2.3's cascade.
