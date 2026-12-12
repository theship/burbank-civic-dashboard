# Civic Actors — feature requirements (for review)

**Status: draft for owner review — no build until the dev plan is agreed.**

## 1. The gap

Who's Who today is role-aware about *institutions*: council members, executives,
chamber figures, media. What it lacks is the other half of civic life —
**organized voices** (groups already organized around issues, on multiple
sides) and **collective/community actors** (the ways residents gather and act
together). Our previous civic-research pilots treated those two as required
coverage dimensions, *weighted equal to institutional contacts*; this
dashboard should too. A reader asking "who moves things in Burbank?" should meet the tenants'
union and the neighborhood association on the same page as the mayor.

## 2. The ontology we borrow (from our previous research and pilots)

Adapted from the civic-actor ontology our earlier pilot work settled on — the
rules as finally shipped, not the drafting history. We take the *semantics*,
not the pipeline: this stays a hand-compiled, cited data layer, not an
extraction system.

**Kinds** (what an entry IS — one each):

| kind | covers |
|---|---|
| `person` | a named individual |
| `org` | any collective: association, coalition, union, club, congregation, committee, board, business group |
| `gathering` | a recurring place/space where residents organize together — a town hall series, a public Facebook/Nextdoor/Discord group, a repair café. The named space, never the platform. Public groups only — never personal profiles. |

**Roles** (what an entry DOES here — multi-valued, each role evidence-backed):
`official` · `governmental` · `grassroots` · `advocacy` · `organizer` ·
`funder` · `media` · `public_actor` (a person acting in a named public
capacity). Existing entries get roles retrofitted; new collective entries
mostly wear `grassroots`/`advocacy`/`organizer`.

**Typed connections** (optional, alongside the shared-tag graph): a small
subset of the relation vocabulary from our earlier pilots, used only where a
tag can't say it —
`member_of`, `organizes`, `convenes`, `meets_at`, `supports`, `opposes`,
`funds`, `publishes`. Each typed edge carries a citation like any claim.

## 3. The admission rules (the heart of this)

**Rule P — people named.** The public-actor admission rule from our
previous research, kept nearly verbatim: a person is admitted **only when a cited source documents a
specific public civic act by that person** — the organizer on the flyer, the
speaker in the council minutes, the byline, the petition filer. A quotation
alone is not an act: even a spokesperson is admitted only on a documented
act, not on being quoted (owner decision, 2026-12-11). The test for "act" is the act-verb standard those pilots
settled on: spoke /
testified / voted / filed / petitioned / organized / convened / chaired /
elected / sponsored / introduced / published / presented / sued / led /
founded / campaigned / proposed / signed / objected / urged. What's
deliberately *not* an act: attended, lives, works, owns, was quoted
anonymously, was mentioned, was affected. **Never extracted: victims,
survivors, residents mentioned incidentally, bystanders, minors, personal
profiles, anyone whose only appearance is being acted upon.** A person who
fails the gate is simply left out — no "unverified" section, no name parked
anywhere (our earlier pilots dropped these without even naming a reason that
could carry the name, for privacy; we inherit that posture).

**Rule C — collectives.** The bar is deliberately lower, per the asymmetry
our previous research established: privacy protects private individuals, not
organizations, and
gating a neighborhood association behind an individual's act rule is exactly
the grassroots-suppressing failure the ontology exists to prevent. A
collective is admitted on **any cited civic activity** (a meeting held, a
position taken, a program run, public comment given as a group). Its head
noun decides it's a collective (association, coalition, union, league, club,
committee…), following the collective-noun convention from those pilots.

**Rule G — gatherings.** Admitted when a cited source shows residents
organize *together* there, and the entry must carry the public join path
(how a resident shows up — the collective-action standard from our previous
research). No join
path on record → it's not a gathering entry.

**Balance.** Organized voices are mapped **on multiple sides** of each
issue — tenants' groups *and* landlord/realtor groups, preservationists *and*
pro-housing groups. One-sided coverage fails review.

## 4. The research run

- **Scope**: Burbank-specific collectives and community actors across the
  live issue lanes (housing/rent, budget/money, development/plans, schools,
  safety, utilities). Sources: council/commission minutes and public-comment
  records (Granicus), local press (myBurbank, Leader), the groups' own
  published sites/pages, county/state registries where relevant. Primary
  sources preferred; every claim cited, consistent with the existing corpus.
- **Method**: scoped research subagents (project directory + read-only GET,
  per house rules), one lane each, each returning candidate entries *with the
  evidence quote and URL that satisfies Rule P/C/G*. A candidate without its
  evidence line is rejected, not "kept to check later."
- **Output**:
  1. `research/civic-actors.md` — corpus doc #16: the mapped landscape,
     cited, with the admission rule stated up front and a short "considered
     and excluded (rule, not name)" note for honesty.
  2. New/updated entries in `src/data/people.ts` (see §5).
- **Size expectation**: roughly 15–25 new entries; quality over coverage.

## 5. Data & UI changes

- `Entity` gains: `kind` (`person` | `org` | `gathering`), `roles: Role[]`,
  optional `join` (the public way in — parallel to `meet`), optional
  `relations: {type, to, src}[]`. Existing `PEOPLE`/`ORGS` fold into one
  actors list with kinds (ORGS are already `org`).
- **Who's Who page**: sectioned by role-awareness, not alphabet — *In
  office* · *Organized voices* · *Organizers & gatherings* · *Media* — with
  the existing tag filter working across all sections.
  Collective entries show the join path as a first-class line.
- **Dossiers**: new entries get `/who/[slug]` pages automatically (the
  mention index and connection graph already compute from data). Typed
  relations render on the dossier when present.
- **The standard ships as its own public page** (owner decision): the
  admission rules are a selling point, not internal policy. Draft copy is in
  `design/who-gets-named.md`; likely home is under Trust, linked prominently
  from Who's Who. Placement lands in the dev plan.
- **Daily brief**: `contactsFor` gains organized-voice contacts per lane
  (owner decision, 2026-12-11) — a rent item also offers the tenants' and
  apartment-owners' groups alongside the official channel. The exact routing
  lands in the dev plan.

## 6. Guardrails (hard — this project's rules plus our pilots' privacy standard)

1. Public-safe: nothing enters the data layer that isn't already public and
   cited; contact/join info only as the group itself publishes it.
2. No minors, no victims, no incidental residents — ever (Rule P).
3. A person's entry describes public acts, not biography; no home areas, no
   employers-as-identification unless that's the public capacity itself.
4. BUSD actors stay clearly BUSD (not LAUSD) — existing house rule.
5. Anything ambiguous is excluded and noted by rule (not by name) in the
   research doc.

## 7. Out of scope

Our earlier pilots' machinery: no extraction pipeline, no automated gating
code, no
quarantine flow, no coverage-gap loop. The rules above are editorial
standards applied by hand (and by the research subagents' briefs), enforced
at review time, not runtime. Also out of scope: scraping, any non-GET network
use, auto-updating actor data.

## 8. Open questions — owner decisions (2026-12-11)

1. **Gatherings as entries** — DECIDED: yes, online spaces are in for v1
   (public groups only, never personal profiles, join path required).
2. **Role vocabulary** — DECIDED: keep all eight roles.
3. **Who to call** — DECIDED: organized voices appear in the daily brief's
   contact routing (see §5).
4. **Section naming** — DECIDED: "Organizers & gatherings" (owner approved
   2026-12-11; "collaborators" rejected for vagueness and its bad second
   meaning in political writing).
5. **AI disclosure placement** — DECIDED (owner, 2026-12-11): the
   AI-experiment disclosure ships on every page as a quiet footer paragraph,
   plus a first-visit dismissible banner (dismissal in localStorage). Built
   ahead of this feature; the full statement lives in the who-gets-named
   page when it ships.
