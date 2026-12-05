/**
 * Snapshot: measured outcomes and risk exposure.
 * Source: research/outcomes-risk.md (FBI CDE, HCD, OSFM, CFP; cited inline).
 */

export const OUT_SRC = {
  cde: "https://cde.ucr.cjis.gov/LATEST/webapp/#/pages/explorer/crime/crime-trend",
  cdeAgency:
    "https://cde.ucr.cjis.gov/LATEST/summarized/agency/CA0191200/violent-crime?from=01-2022&to=12-2025&type=counts",
  rhna: "https://data.ca.gov/dataset/rhna-progress-report",
  fhsz: "https://osfm.fire.ca.gov/what-we-do/community-wildfire-preparedness-and-mitigation/fire-hazard-severity-zones",
  fairPlan: "https://www.cfpnet.com/wp-content/uploads/2026/10/CFP-5-yr-PIF-Zip-FY26-DWE-261020.pdf",
  softStory: "https://burbankca.gov/web/community-development/soft-story",
  grid: "https://www.burbankwaterandpower.com/harden-the-grid",
  verdugo: "https://local.scedc.caltech.edu/earthquake/verdugo.html",
};

/** FBI CDE, agency CA0191200, NIBRS era (2021-12 onward — not comparable to pre-2021). */
export const VIOLENT_CRIME = [
  { label: "2022", value: 317 },
  { label: "2023", value: 371 },
  { label: "2024", value: 409, note: "peak" },
  { label: "2025", value: 350 },
];

export const PROPERTY_CRIME = [
  { label: "2022", value: 2850 },
  { label: "2023", value: 3297, note: "peak" },
  { label: "2024", value: 3110 },
  { label: "2025", value: 2521 },
];

export const CRIME_NOTES = [
  "Rates, 2025: violent 341/100k (California 435, US 330); property 2,455/100k — above both California (1,823) and the US (1,552). A retail/jobs hub's daytime population inflates per-resident property rates.",
  "2025 clearance ratios were series highs: ~72% of violent crimes, ~38% of property crimes (same-year approximation).",
  "BPD switched to NIBRS reporting in Dec 2021, so these counts don't compare to the older series (violent crimes: 189 in 2019).",
];

/** RHNA pace, used by the Civic Orbit instruments and the scoreboard. */
export const RHNA = {
  deliveredPct: 20.6,
  cycleElapsedPct: 64,
  target: 8772,
  permitted: 1806,
  src: "https://data.ca.gov/dataset/rhna-progress-report",
};

export const RISK_TILES = [
  {
    label: "Very High fire zone",
    value: "3,565 acres",
    note: "city hillsides (2025 state map, up from 3,493 in 2011); annual brush inspections from June 1",
    src: "https://osfm.fire.ca.gov/what-we-do/community-wildfire-preparedness-and-mitigation/fire-hazard-severity-zones",
  },
  {
    label: "FAIR Plan policies",
    value: "+236%",
    note: "last-resort fire insurance across Burbank ZIPs, 384 → 1,291 (Sept 2022 → Sept 2026); hillside 91504 +368%",
    src: "https://www.cfpnet.com/wp-content/uploads/2026/10/CFP-5-yr-PIF-Zip-FY26-DWE-261020.pdf",
  },
  {
    label: "Soft-story retrofit",
    value: "~675 bldgs",
    note: "pre-1978 wood-frame; ordinance Dec 2024, plans due Jan 11, 2027, retrofits by 2030",
    src: "https://burbankca.gov/web/community-development/soft-story",
  },
  {
    label: "RHNA housing target",
    value: "20.6%",
    note: "1,806 of 8,772 units permitted, ~64% of cycle elapsed; very-low-income at 10.8%",
    src: "https://data.ca.gov/dataset/rhna-progress-report",
  },
];

export const RISK_NOTES = [
  { text: "The Verdugo fault runs ~21 km under the city's north side — probable magnitude 6.0–6.8. Burbank's 53 unreinforced-masonry buildings were all retrofitted (100%); soft-story is the remaining stock.", src: "https://local.scedc.caltech.edu/earthquake/verdugo.html" },
  { text: "~25 miles of BWP's distribution sit in the state's elevated fire-threat district, ~44% still overhead; S&P cut BWP water bonds AAA→AA+ in 2025 citing drought and climate exposure, and flagged wildfire inverse-condemnation liability for LA-area munis.", src: "https://www.burbankwaterandpower.com/harden-the-grid" },
];
