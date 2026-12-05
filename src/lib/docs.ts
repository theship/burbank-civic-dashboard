import { promises as fs } from "fs";
import path from "path";

export type DocMeta = {
  slug: string;
  file: string;
  title: string;
  blurb: string;
};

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
      "The charter, the council (including the Nov 2026 results and the Dec 14 transition), every department head, all 23 boards and commissions, what's unique, and exactly how decisions get made.",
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
