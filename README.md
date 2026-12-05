# Burbank Civic Dashboard

An independent, citation-first dashboard on the City of Burbank, California:
who's in charge, the money, the plans, how well it's all tracked — and how a
person gets involved. Not affiliated with the City of Burbank.

Built research-first: everything on the site derives from the eight deeply
cited documents in [`/research`](research/README.md) (researched December 4,
2026, primary sources preferred, unverifiable claims flagged in place).

## The app

Next.js (App Router) + Tailwind, deployable to Vercel.

- **/** — State of the Government: live tiles (next public meetings via the
  Granicus agenda RSS, BWP outage JSON, NWS weather, AQI, local news RSS,
  council video RSS, seasonal LA County election JSON) over a cited snapshot:
  council & transition, departments, the Nov 2026 election, the budget and the
  structural deficit, what makes Burbank unusual, plans in motion, performance
  and its measurement holes, and the annual civic cycle.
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
