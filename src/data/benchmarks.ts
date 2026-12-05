/**
 * Snapshot: Burbank vs peer cities, FY 2024-25 actuals.
 * Source: research/benchmarks.md — State Controller "By the Numbers" (Socrata API),
 * aggregation validated against SCO's own published totals; Burbank figures match the ACFR.
 */

export const BM_SRC = {
  sco: "https://bythenumbers.sco.ca.gov/",
  scoExp: "https://bythenumbers.sco.ca.gov/d/ju3w-4gxp",
  scoPension: "https://bythenumbers.sco.ca.gov/d/4mw7-e9iu",
  cdtfa: "https://www.cdtfa.ca.gov/taxes-and-fees/rates.aspx",
};

export type PeerRow = {
  metric: string;
  burbank: string;
  glendale: string;
  pasadena: string;
  santaMonica: string;
  torrance: string;
};

/** FY 2024-25 actuals (SCO); pensions on FY 23-24 CalPERS basis. */
export const PEER_ROWS: PeerRow[] = [
  { metric: "Spending / resident", burbank: "$6,642", glendale: "$5,311", pasadena: "$7,536", santaMonica: "$9,712", torrance: "$3,540" },
  { metric: "Police / resident", burbank: "$716", glendale: "$660", pasadena: "$797", santaMonica: "$1,371", torrance: "$679" },
  { metric: "Long-term debt / resident", burbank: "$2,198", glendale: "$2,936", pasadena: "$4,916", santaMonica: "$3,052", torrance: "$2,528" },
  { metric: "Pension UAL / resident", burbank: "$4,158", glendale: "$3,833", pasadena: "$4,504", santaMonica: "$6,151", torrance: "$1,863" },
  { metric: "CalPERS funded ratio", burbank: "75.4%", glendale: "70.3%", pasadena: "72.0%", santaMonica: "76.0%", torrance: "86.1%*" },
  { metric: "City staff / 1,000 residents", burbank: "14.7", glendale: "8.6†", pasadena: "16.9", santaMonica: "22.8", torrance: "10.9" },
  { metric: "Sales tax (Oct 2026)", burbank: "11.00%", glendale: "11.00%", pasadena: "11.00%", santaMonica: "11.25%", torrance: "10.75%" },
];

export const PEER_FOOTNOTES = [
  "Per-capita figures in this table use DOF Jan 2026 populations (Burbank 106,146), so Burbank's UAL reads $4,158 here vs $4,091 in the per-resident line above (2020 Census denominator).",
  "* Torrance's funded ratio is boosted by ~$350M of pension obligation bonds, which sit in its debt row instead. Burbank has $0 governmental bonded debt — lowest debt of the five.",
  "† Glendale counts authorized full-time positions only. Burbank, Glendale, and Pasadena totals include municipal electric utilities, which inflate their per-capita spending vs Torrance and Santa Monica.",
  "Burbank's pensions are ~75% funded — typical for CalPERS cities (the whole fund was 75% at mid-2024, 85% preliminary at mid-2026).",
];

export const BM_EXTRAS = [
  "Burbank keeps ~18.5¢ of each basic property-tax dollar — about $448 per resident per year.",
  "Nov 2026 turnout was at least 54.4% of registered voters (39,328 Measure C votes / 72,283 registered), up from 52.2% in 2022.",
];
