import { promises as fs } from "fs";
import path from "path";

export type DocMeta = {
  slug: string;
  file: string;
  title: string;
  blurb: string;
};

/** The public repository; research docs link their own commit history here. */
export const REPO = "https://github.com/theship/burbank-civic-dashboard";

/** The research library (files live in /research at the repo root). */
export const DOCS: DocMeta[] = [
  {
    slug: "history",
    file: "history.md",
    title: "History of Burbank",
    blurb:
      "Tongva homeland and ranchos, Dr. David Burbank, the 1887 boom, the 1913 municipal utility, Warner Bros./Disney/NBC, Lockheed and the Skunk Works, the sundown-town record and 2020 apology, the airport fight — and the personalities behind it all.",
  },
  {
    slug: "government",
    file: "government.md",
    title: "Who Runs Burbank and How",
    blurb:
      "The charter, the council (including the certified Nov 2026 results and the Dec 14 transition), every department head, the boards and commissions, what's unique, and exactly how decisions get made.",
  },
  {
    slug: "finances",
    file: "finances.md",
    title: "City Finances",
    blurb:
      "The ~$1B budget, the $2.7M structural deficit, Measure C (hotel tax to 12%), reserves, pensions, bond ratings, BWP's rate hikes, and where every money document lives.",
  },
  {
    slug: "plans-elections",
    file: "plans-elections.md",
    title: "Plans & Elections",
    blurb:
      "Burbank2035, the Housing Element and four specific plans, the new airport terminal, Metro BRT litigation, BWP's 2040 zero-carbon target — plus full November 2026 election results and the winners' agendas.",
  },
  {
    slug: "performance",
    file: "performance.md",
    title: "Performance & Accountability",
    blurb:
      "How well the city is doing, how it's tracked, and where the holes are: clean audits and strong services, but no KPI dashboard, no independent auditor, and decade-apart surveys.",
  },
  {
    slug: "civic-ecosystem",
    file: "civic-ecosystem.md",
    title: "The Civic Ecosystem",
    blurb:
      "Who participates and how: the Burbank Tenants Union, DSA-LA, Indivisible CA27, the Chamber, service clubs, the local media map, online spaces, and a newcomer's 90-day tune-in plan.",
  },
  {
    slug: "community-life",
    file: "community-life.md",
    title: "Community Life & Third Spaces",
    blurb:
      "The real event calendar, the Halloween yard-haunt streets, farmers market, community gardens, a very active library system, lodges, theatres, congregations, queer community anchors, and the parks.",
  },
  {
    slug: "demographics",
    file: "demographics.md",
    title: "Who Lives Here",
    blurb:
      "The base layer: population flat since 2020, a 56.7% renter city, median rent ~$2,100 with 59% of renters rent-burdened, $97k median income — the demographics underneath the tenant politics — plus the homeless-count series and its measurement discrepancy.",
  },
  {
    slug: "economic-power",
    file: "economic-power.md",
    title: "Who Holds Economic Power",
    blurb:
      "The principal employers table (WBD 8,230 jobs; Disney; the airport; Providence Saint Joseph), top property-tax producers, the Worthe and Cusumano real-estate positions, office vacancy ~21%, the WBD→Paramount Skydance close, and the 2026-28 mega-events exposure.",
  },
  {
    slug: "busd",
    file: "busd.md",
    title: "BUSD: The Schools Crisis",
    blurb:
      "A separate government in fiscal distress: FCMAT 'high risk', LACOE going-concern designation, $6M ongoing cuts, enrollment down to ~13,800 and falling, the Tabet felony case, and the Nov 2026 board election.",
  },
  {
    slug: "outcomes-risk",
    file: "outcomes-risk.md",
    title: "Outcomes & Risk",
    blurb:
      "Quantified: crime time series 2019-2025 (violent peaked 2024, property now below 2019), RHNA delivery at 20.6% of target, Very High Fire Hazard Severity Zone acreage, the soft-story retrofit ordinance, and FAIR Plan insurance growth +236%.",
  },
  {
    slug: "records-texture",
    file: "records-texture.md",
    title: "The Adversarial Record & Civic Texture",
    blurb:
      "What oversight documents and the community's own voice say: audit finding 2024-001 read in full (~$9M grant misbooking), the litigation docket, the biggest public-comment nights, r/Burbank's real themes, ANCA-Burbank and Armenian civic life, Burbank Housing Corporation, and the no-neighborhood-associations finding.",
  },
  {
    slug: "money-politics",
    file: "money-politics.md",
    title: "Money in Politics",
    blurb:
      "Who funded the 2026 election, from the actual filings: the $500 local limit, the landlord committee's $163.6k, union independent expenditures that all backed losers, the DSA winners' ~$1.10-per-vote campaigns, self-loans, and the 2024 record $630k PAC cycle.",
  },
  {
    slug: "benchmarks",
    file: "benchmarks.md",
    title: "Burbank vs Its Peers",
    blurb:
      "Per-capita benchmarking against Glendale, Pasadena, Santa Monica, and Torrance from State Controller data: spending, police, debt (Burbank has $0 governmental bonded debt), pension funding ~75%, staffing ratios, turnout, and every tax rate — with the arithmetic shown.",
  },
  {
    slug: "civic-actors",
    file: "civic-actors.md",
    title: "Civic Actors",
    blurb:
      "The organized voices and collective life of Burbank — who's organized on each side of housing, transit, and schools, the clubs and aid networks residents act through, and each group's public join path; judged against the published who-gets-named standard.",
  },
  {
    slug: "operations",
    file: "operations.md",
    title: "How This Site Updates Itself",
    blurb:
      "The whole pipeline, inspectable: the three data stores, the nightly automated run and its two tiers, the judge and adversarial reviewer that gate changes to named people, what never changes silently, and the end-to-end audit trail.",
  },
  {
    slug: "changelog",
    file: "changelog.md",
    title: "Changelog",
    blurb:
      "One dated entry per run that changed the research, newest first — what was added, re-verified, corrected, or proposed, with links to the detail.",
  },
  {
    slug: "data-feeds",
    file: "data-feeds.md",
    title: "Live Data Feed Inventory",
    blurb:
      "Engineering reference: every machine-readable feed about Burbank government, HTTP-tested, with citizen-access paths for everything that blocks bots.",
  },
];

export async function readDoc(slug: string): Promise<string | null> {
  const meta = DOCS.find((d) => d.slug === slug);
  if (!meta) return null;
  try {
    return await fs.readFile(
      path.join(process.cwd(), "research", meta.file),
      "utf-8",
    );
  } catch {
    return null;
  }
}
