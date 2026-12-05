/**
 * Snapshot: Burbank city finances, FY 2026-27 adopted budget and FY 2024-25 ACFR.
 * All figures from documents read during research (see research/finances.md).
 */

export const FIN_SRC = {
  budget: "https://www.burbankca.gov/documents/d/guest/staff-report-budget-public-hearing-fy-2026-27-final",
  matrix: "https://www.burbankca.gov/documents/d/guest/attachment-6-gf-budget-matrix-public-hearing-fy-2026-27",
  acfr: "https://www.burbankca.gov/documents/d/financial-services/acfr-2025",
  measureC: "https://www.burbankca.gov/tot-measure",
  opengov: "https://burbankca.opengov.com/",
  // May 6, 2025 budget presentation (Granicus) — the source for the UAL/funded-status figures.
  pension: "https://burbank.granicus.com/MetaViewer.php?view_id=44&clip_id=10859&meta_id=444670",
  // S&P research update (via Alacra): AA- affirmed with negative outlook, May 2025.
  spElectric: "https://www.alacrastore.com/s-and-p-credit-research/Research-Update-Burbank-CA-Electric-System-Revenue-Bond-Rating-Affirmed-At-AA-3376086",
  resolution: "https://www.burbankca.gov/documents/d/city-clerks-office/26-29-718",
};

export const FIN_TILES = [
  { label: "All-funds budget FY 26-27", value: "$1.015B", note: "BWP is $456.6M of it", src: FIN_SRC.budget },
  { label: "General Fund FY 26-27", value: "$282.1M", note: "adopted June 2026", src: FIN_SRC.budget },
  { label: "Recurring deficit", value: "−$2.70M", note: "projected through at least 2031", src: FIN_SRC.matrix, bad: true },
  { label: "Audited GF balance", value: "$178.8M", note: "$127.1M unassigned = 54% of expenditures", src: FIN_SRC.acfr },
  { label: "Pension UAL (CalPERS)", value: "$439M", note: "actuarial basis, ~75–77% funded depending on valuation year, ~$40.7M/yr payments (≈14% of GF); ACFR's GASB-basis figure is $373.1M", src: FIN_SRC.pension, bad: true },
  { label: "Governmental bonded debt", value: "$0", note: "utility revenue bonds only ($233M)", src: FIN_SRC.acfr },
];

/** value = FY 26-27 budget, prev = revised FY 25-26 (both $M, Attachment 6). */
export const GF_REVENUES = [
  { label: "Property tax", value: 85.9, prev: 82.6 },
  { label: "Sales tax", value: 60.9, prev: 60.0 },
  { label: "Service charges", value: 30.0, prev: 29.0 },
  { label: "Utility Users Tax", value: 22.4, prev: 20.8 },
  { label: "Intra-city charges", value: 19.3, prev: 17.6 },
  { label: "Hotel tax (TOT)", value: 14.6, prev: 14.2 },
  { label: "BWP in-lieu transfer", value: 11.8, prev: 10.7 },
  { label: "Building permits", value: 7.5, prev: 7.1 },
  { label: "Parking tax", value: 5.3, prev: 4.9 },
  { label: "Everything else", value: 14.5, prev: 13.8 },
];
export const GF_REVENUES_TOTAL = { value: 272.2, prev: 260.7 };

export const GF_SPENDING = [
  { label: "Police", value: 77.7 },
  { label: "Fire", value: 56.7 },
  { label: "Parks & Recreation", value: 39.9 },
  { label: "Public Works", value: 22.7 },
  { label: "Community Development", value: 21.4 },
  { label: "Library Services", value: 11.8 },
  { label: "Non-departmental", value: 9.2 },
  { label: "Management Services", value: 8.8 },
  { label: "Financial Services", value: 8.8 },
  { label: "City Attorney", value: 7.2 },
  { label: "Everything else", value: 10.6 },
];
export const GF_SPENDING_TOTAL = 274.8;

/**
 * The recurring balance's arc, from the city's own documents: FY 25-26 adopted
 * with a ~+$0.5M recurring surplus; FY 26-27 adopted at −$2,697,119; city says
 * the gap grows to ~−$3.2M by FY 28-29 and persists "through at least 2031."
 */
export const DEFICIT_ARC = [
  { label: "FY 25-26", value: 0.5, note: "at adoption" },
  { label: "FY 26-27", value: -2.7, note: "adopted" },
  { label: "FY 28-29", value: -3.2, note: "city projection" },
];
export const DEFICIT_CONTEXT =
  "−$2.7M is ≈1% of recurring revenues ($272.2M) — a flow problem, not a stock problem: reserves are full and governmental debt is $0.";

/** Peer TOT rates, from Resolution 26-29,718 (the Measure C ballot resolution). */
export const TOT_PEERS = [
  { label: "Glendale", value: 12 },
  { label: "Burbank (Jan 2027)", value: 12, mark: true },
  { label: "Pasadena", value: 12.11 },
  { label: "West Hollywood", value: 12.25 },
  { label: "Los Angeles", value: 14 },
  { label: "Santa Monica", value: 15 },
];

export const SHORTFALL_STORY = {
  headline: "The shortfall, in one paragraph",
  body: "Burbank's budget balances only with one-time money: the FY 2026-27 budget carries a recurring deficit of exactly $2,697,119, projected to grow to ~$3.2M by FY 2028-29 and to persist 'through at least 2031' per the city's own ballot resolution. Causes the city cites: rising pension and public-safety costs (CalPERS UAL payments ~$40.7M/yr and climbing), unfunded mandates, shrinking state/federal support — plus visible sales-tax softness (FY 25-26 revised down ~$3.4M). The response so far: one-time funds, $25M+ of extra pension prepayments, deferred requests, no broad layoffs or service cuts, reserves kept full — and Measure C, the hotel-tax increase voters approved 79–21 in November 2026 (~$3M/yr from Jan 1, 2027).",
  srcs: [
    { label: "FY 26-27 budget staff report", url: FIN_SRC.budget },
    { label: "Resolution 26-29,718 (Measure C)", url: "https://www.burbankca.gov/documents/d/city-clerks-office/26-29-718" },
    { label: "City Measure C page", url: FIN_SRC.measureC },
  ],
};

export const RATINGS = [
  { item: "Electric revenue bonds", rating: "S&P AA− (negative outlook, 2025) / Moody's Aa3", src: FIN_SRC.spElectric },
  { item: "Water revenue bonds", rating: "S&P AA+ (downgraded from AAA, May 2025)", src: FIN_SRC.acfr },
  { item: "BWP rates", rating: "Electric +9.9%/yr and water +14%/yr in 2026 and 2027", src: "https://burbankwaterandpower.com/approved-rates" },
  { item: "Street backlog", rating: "$51.7M deferred maintenance · PCI 73 (alleys: 44)", src: "https://www.burbankca.gov/documents/d/public-works/2025-pavement-management-program-update" },
];
