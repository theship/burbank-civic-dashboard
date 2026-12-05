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
};

export const FIN_TILES = [
  { label: "All-funds budget FY 26-27", value: "$1.015B", note: "BWP is $456.6M of it", src: FIN_SRC.budget },
  { label: "General Fund FY 26-27", value: "$282.1M", note: "adopted June 2026", src: FIN_SRC.budget },
  { label: "Recurring deficit", value: "−$2.70M", note: "projected through at least 2031", src: FIN_SRC.matrix, bad: true },
  { label: "Audited GF balance", value: "$178.8M", note: "$127.1M unassigned = 54% of expenditures", src: FIN_SRC.acfr },
  { label: "Pension UAL (CalPERS)", value: "$439M", note: "~77% funded; ~$40.7M/yr UAL payments", src: FIN_SRC.acfr, bad: true },
  { label: "Governmental bonded debt", value: "$0", note: "utility revenue bonds only ($233M)", src: FIN_SRC.acfr },
];

export const GF_REVENUES = [
  { label: "Property tax", value: 85.9 },
  { label: "Sales tax", value: 60.9 },
  { label: "Service charges", value: 30.0 },
  { label: "Utility Users Tax", value: 22.4 },
  { label: "Intra-city charges", value: 19.3 },
  { label: "Hotel tax (TOT)", value: 14.6 },
  { label: "BWP in-lieu transfer", value: 11.8 },
  { label: "Building permits", value: 7.5 },
  { label: "Parking tax", value: 5.3 },
];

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
];

export const SHORTFALL_STORY = {
  headline: "The shortfall, in one paragraph",
  body: "Burbank's budget balances only with one-time money: the FY 2026-27 budget carries a recurring deficit of exactly $2,697,119, projected to grow to ~$3.2M by FY 2028-29 and to persist 'through at least 2031' per the city's own ballot resolution. Causes the city cites: rising pension and public-safety costs (CalPERS UAL payments ~$40.7M/yr and climbing), unfunded mandates, shrinking state/federal support — plus visible sales-tax softness (FY 25-26 revised down ~$3.4M). The response so far: one-time funds, $25M+ of extra pension prepayments, deferred requests, no layoffs, reserves kept full — and Measure C, the hotel-tax increase voters approved 79–21 in November 2026 (~$3M/yr from Jan 1, 2027).",
  srcs: [
    { label: "FY 26-27 budget staff report", url: FIN_SRC.budget },
    { label: "Resolution 26-29,718 (Measure C)", url: "https://www.burbankca.gov/documents/d/city-clerks-office/26-29-718" },
    { label: "City Measure C page", url: FIN_SRC.measureC },
  ],
};

export const RATINGS = [
  { item: "Electric revenue bonds", rating: "S&P AA− (negative outlook, 2025) / Moody's Aa3", src: FIN_SRC.acfr },
  { item: "Water revenue bonds", rating: "S&P AA+ (downgraded from AAA, May 2025)", src: FIN_SRC.acfr },
  { item: "BWP rates", rating: "Electric +9.9%/yr and water +14%/yr in 2026 and 2027", src: "https://burbankwaterandpower.com/approved-rates" },
  { item: "Street backlog", rating: "$51.7M deferred maintenance · PCI 73 (alleys: 44)", src: "https://www.burbankca.gov/documents/d/public-works/2025-pavement-management-program-update" },
];
