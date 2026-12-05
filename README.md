# Burbank Civic Dashboard

An independent, citation-first dashboard on the City of Burbank, California:
who's in charge, the money, the plans, how well it's all tracked — and how a
person gets involved. Not affiliated with the City of Burbank.

Built research-first: everything on the site derives from the fifteen deeply
cited documents in [`/research`](research/README.md) (researched December 4,
2026, primary sources preferred, unverifiable claims flagged in place; the
corpus was adversarially reviewed Dec 4, 2026 and corrections are dated in
place).

## The app

Next.js (App Router) + Tailwind, deployable to Vercel.

- **/** — State of the Government: live tiles (next public meetings via the
  Granicus agenda RSS, BWP outage JSON, NWS weather, AQI, local news RSS,
  council video RSS, seasonal LA County election JSON) over a cited snapshot:
  council & transition, departments, the certified Nov 2026 election, who
  funded it (campaign-finance filings), the budget, the structural deficit and
  a five-city peer table, who lives here (demographics), who holds economic
  power (employers/land), what makes Burbank unusual, plans in motion,
  performance and its measurement holes, measured outcomes & risk
  (crime/housing/hazards), an accountability status board, a timeline of where
  power is moving, and the annual civic cycle.
- **/who** — a tag-filterable index of the recurring people and organizations
  in Burbank civic life; shared tags are the relationship map.
- **/data/{name}** — every snapshot dataset as JSON (the same typed records the
  pages render), for researchers.
- **/get-involved** — the engagement ladder (tune in → show up → plug into your
  issue → take a seat), the community calendar, third spaces, business
  on-ramps, the local media map, and a citizen-access guide for platforms that
  block automated tools.
- **/history** — the History of Burbank reference document.
- **/research** — the full research library, rendered.

Every live fetcher fails soft: if a feed is down, the UI links to the official
source instead. Feed inventory and etiquette: [`research/data-feeds.md`](research/data-feeds.md).

## Develop

```bash
npm install
npm run dev
```

## Refresh the snapshot

Static facts live in `src/data/*.ts`, each item carrying its source URL and the
as-of date. To refresh: re-verify against the cited sources (election
certification, the Dec 14, 2026 council reorganization, budget cycles) and
update the data files; `research/README.md` lists the known watch items.
