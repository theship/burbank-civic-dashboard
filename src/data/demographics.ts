/**
 * Snapshot: who actually lives in Burbank — the base layer under the politics.
 * Source: research/demographics.md (ACS 2020-24 5-year unless noted; cited inline).
 */

export const DEMO_SRC = {
  tenure: "https://data.census.gov/table/ACSDT5Y2024.B25003?g=160XX00US0608954",
  income: "https://data.census.gov/table/ACSST5Y2024.S1901?g=160XX00US0608954",
  tenureIncome: "https://data.census.gov/table/ACSDT5Y2024.B25119?g=160XX00US0608954",
  rent: "https://data.census.gov/table/ACSDT5Y2024.B25064?g=160XX00US0608954",
  burden: "https://data.census.gov/table/ACSDT5Y2024.B25070?g=160XX00US0608954",
  poverty: "https://data.census.gov/table/ACSST5Y2024.S1701?g=160XX00US0608954",
  homeValue: "https://data.census.gov/table/ACSDT5Y2024.B25077?g=160XX00US0608954",
  age: "https://data.census.gov/table/ACSST5Y2024.S0101?g=160XX00US0608954",
  race: "https://data.census.gov/table/ACSDT5Y2024.B03002?g=160XX00US0608954",
  dofE4: "https://dof.ca.gov/forecasting/demographics/estimates-e4/",
  pitCity: "https://myburbank.com/burbanks-homeless-count-declines-by-17-within-the-last-year/",
  pitLahsa: "https://www.laalmanac.com/social/so14b.php",
};

export const DEMO_TILES = [
  { label: "Population (Jan 2026 est.)", value: "106,229", note: "107,337 at the 2020 Census — flat-to-down since", src: DEMO_SRC.dofE4 },
  { label: "Renter households", value: "56.7%", note: "24,397 renter vs 18,598 owner households", src: DEMO_SRC.tenure },
  { label: "Median household income", value: "$97,082", note: "owners $140,213 vs renters $71,150 — a 2:1 split", src: DEMO_SRC.tenureIncome },
  { label: "Median gross rent", value: "$2,192", note: "market median ≈ $2,053 and falling slightly (Dec 2026)", src: DEMO_SRC.rent },
  { label: "Renters paying 30%+", value: "59.4%", note: "rent-burdened; 33.2% pay half their income or more", src: DEMO_SRC.burden },
  { label: "Median home value", value: "$1.09M", note: "owner-occupied, ACS; poverty rate 10.7%", src: DEMO_SRC.homeValue },
];

/** Renter share vs neighbors (ACS 2020-24, table B25003 per geography). */
export const RENTER_PEERS = [
  { label: "Glendale", value: 64.8 },
  { label: "Pasadena", value: 57.5 },
  { label: "Burbank", value: 56.7, mark: true },
  { label: "LA County", value: 54.1 },
];

export const DEMO_NOTES = [
  "A 54.1% non-Hispanic-white, 23.9% Latino, 11.5% Asian city where 29.9% of residents are foreign-born — including the third-largest Armenian community in California (~12,300 people).",
  "Median age 40.1; households average 2.41 people; 19.1% are children.",
  "Homeless point-in-time counts disagree by basis: the city's release said 258 (2024); the LAHSA/Almanac series runs 123 (2024) → 110 (2025) → 143 (2026, unverified against a primary release). Any trend claim must name its basis.",
];
