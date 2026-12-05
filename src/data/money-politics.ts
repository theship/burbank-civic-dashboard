/**
 * Snapshot: who funded the 2026 election.
 * Source: research/money-politics.md — city eFile campaign filings (Form 460/496/497),
 * read via the Civic Tracker aggregator with links to the original PDFs; through Nov 6, 2026.
 */

export const MP_SRC = {
  race: "https://burbank.civictracker.app/elections/2026/races/city-council/",
  efile: "https://efile.burbankca.gov/public/search",
  dontLA: "https://burbank.civictracker.app/elections/committees/csi_12ab899b51cd3fd5/",
  fire: "https://burbank.civictracker.app/elections/committees/csi_0ac7b142b3ebdc62/",
  bpoa: "https://burbank.civictracker.app/elections/committees/csi_84bb05abdffb1c52/",
  guide:
    "http://web.archive.org/web/20260617071341/https://www.burbankca.gov/documents/d/city-clerks-office/11-03-2026-city-of-burbank-how-to-run-for-city-office",
  leader2024:
    "https://outlooknewspapers.com/burbankleader/news/pacs-raise-630-000-to-influence-burbanks-election-boost-wilke-and-rizzotti/article_e46cae4e-87f2-11ef-89af-37329fd22810.html",
};

export const MP_TILES = [
  { label: "Contribution limit", value: "$500", note: "per source, per election (BMC §2-3-207) — pushes big money into PACs and self-loans", src: MP_SRC.guide },
  { label: "All 12 candidates raised", value: "≈$271k", note: "spent ≈$248k (filings through Nov 6)", src: MP_SRC.race },
  { label: "Largest single gift", value: "$10,000", note: "California Apartment Assn PAC → the landlord committee 'Don't L.A. My Burbank'", src: MP_SRC.dontLA },
  { label: "Measure campaigns", value: "none", note: "no committee raised a dollar for or against C, CC, or CD — C passed ~79% uncampaigned", src: MP_SRC.efile },
];

/** Dollars raised, top candidates (eFile via Civic Tracker, through Nov 6). dim = lost. */
export const CANDIDATE_MONEY = [
  { label: "Perez", value: 53326, mark: true, note: "won" },
  { label: "Donahue", value: 53272, dim: true },
  { label: "Wick", value: 43548, dim: true },
  { label: "Van Gorder", value: 21380, mark: true, note: "won" },
  { label: "Southerland", value: 19731, mark: true, note: "won" },
];

export const MP_NOTES = [
  {
    text: "The DSA-backed newcomers won on ~$1.09–$1.21 per vote; Donahue spent ~$4.08 per vote and lost. Candidate self-loans (Waltman $60k, Tonoyan $54.5k, Polon $25k, Donahue $20k) all backed losing runs.",
    src: "https://burbank.civictracker.app/elections/2026/races/city-council/",
  },
  {
    text: "The landlord committee 'Don't L.A. My Burbank' (the renamed Burbank Fair Housing PAC, co-founded by candidate David Donahue per the Burbank Leader) took in ≈$163.6k and spent $68.7k — the cycle's biggest war chest.",
    src: "https://burbank.civictracker.app/elections/committees/csi_12ab899b51cd3fd5/",
  },
  {
    text: "City employee unions spent real money and lost: Fire Local 778 ~$31k of independent expenditures (Donahue, Takahashi, Perez), the police association ~$20k (Wick, Donahue). Every disclosed IE supported a candidate; none opposed anyone; no IE backed either winning newcomer.",
    src: "https://burbank.civictracker.app/elections/committees/csi_0ac7b142b3ebdc62/",
  },
  {
    text: "2024 was the record outside-money cycle — PACs spent $630k+ (IBEW 18 ~$300k; CAA $56.8k via BizFed; Realtors ~$94k opposing Anthony). 2026's outside money was a fraction of that, and it still lost.",
    src: MP_SRC.leader2024,
  },
];

export const MP_CAVEAT =
  "Figures are candidate/committee filings through Nov 6, 2026 (post-election supplements land in Jan 2027). Totals read from the city's eFile portal via the Civic Tracker aggregator, which links each original PDF; spot-checked but not independently re-added.";
