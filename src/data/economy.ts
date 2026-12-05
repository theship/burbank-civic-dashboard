/**
 * Snapshot: who holds economic power in Burbank.
 * Source: research/economic-power.md (ACFR FY24-25 Table 15 + cited press).
 */

export const ECON_SRC = {
  acfr: "https://www.burbankca.gov/documents/d/financial-services/acfr-2025",
  pafr: "https://www.burbankca.gov/documents/d/financial-services/fy-24-25-pafr",
  magnolia: "https://econdevburbank.com/magnolia-park/",
  skydance: "https://www.cnbc.com/2026/10/06/paramount-wbd-deal-timeline.html",
  worthe: "https://therealdeal.com/la/2024/07/15/worthe-buys-burbank-studios-back-from-warner-bros-for-375m",
  airport: "https://ktla.com/news/local-news/hollywood-burbank-airport-new-terminal-opens/",
  la28: "https://www.burbankca.gov/newsroom/-/newsdetail/20124/warner-bros.-studios-the-ranch-lot-in-burbank-to-house-international-broadcast-center-for-la28-games",
  soundstage: "https://variety.com/2026/film/news/soundstage-occupancy-filmla-report-vacant-1236691657/",
};

/** Principal employers, FY 24-25 ACFR Table 15 (jobs). */
export const EMPLOYERS = [
  { label: "Warner Bros. Discovery", value: 8230, note: "→ Paramount Skydance" },
  { label: "Walt Disney Co.", value: 6284 },
  { label: "Hollywood Burbank Airport", value: 3106 },
  { label: "Providence Saint Joseph", value: 2542 },
  { label: "City of Burbank", value: 1409 },
  { label: "Burbank Unified", value: 1200 },
];

export const ECON_TILES = [
  { label: "Total jobs in Burbank", value: "165,000", note: "reported employment, 2025 (ACFR)", src: ECON_SRC.acfr },
  { label: "Assessed valuation", value: "$33.4B", note: "June 30, 2025; property tax is the GF's largest revenue ($85.9M budgeted)", src: ECON_SRC.acfr },
  { label: "Office vacancy", value: "21.9%", note: "June 2025 (city PAFR); was 9.2% in 2021. Magnolia Park retail: 0.48%", src: ECON_SRC.pafr },
  { label: "Airport passengers 2025", value: "6.22M", note: "−5.1% YoY; $1.3B replacement terminal opened Oct 13, 2026", src: ECON_SRC.airport },
];

export const ECON_NOTES = [
  { text: "Paramount Skydance closed its ~$110B acquisition of Warner Bros. Discovery on Oct 6, 2026 — Burbank's largest employer changed hands this fall.", src: ECON_SRC.skydance },
  { text: "LA soundstages ran 62% occupied in H1 2025 (vs ~90% in 2022); WBD's Burbank stages ran 91% — the local lots are the exception, not immune.", src: ECON_SRC.soundstage },
  { text: "Worthe/QuadReal/Stockbridge bought The Burbank Studios back for ~$375M (July 2024); Worthe's Ranch Lot will house the LA28 Games' International Broadcast Center.", src: ECON_SRC.la28 },
];

export const ECON_CAVEAT =
  "Employer counts are the city's own ACFR table (self-reported to the city); vacancy figures mix the city's PAFR and brokerage reports. Full ownership map and caveats: the research doc.";
