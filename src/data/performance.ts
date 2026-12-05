/**
 * Snapshot: how well the government is doing, how that's tracked, and the holes.
 * Sources: research/performance.md (findings cited; "holes" are labeled analysis).
 */

export const PERF_EVIDENCE = [
  { label: "External audits", value: "Clean, one blemish", note: "FY23-24: ~$9M of grant revenue misbooked (finding 2024-001 — the report calls it both 'significant deficiency' and 'material weakness'); fixed, FY24-25 letter clean", good: true, src: "https://www.burbankca.gov/documents/d/financial-services/city-of-burbank-report-on-ic-gas-final-01-13-25" },
  { label: "Fire department", value: "ISO Class 1", note: "Standards of Cover 2025 + annual reports", good: true, src: "https://www.burbankca.gov/documents/d/fire-department/2025-annual-report" },
  { label: "Streets (PCI)", value: "73 · good", note: "2025 PMP report; alleys rate 44 ('poor'); $51.7M backlog", good: true, src: "https://www.burbankca.gov/documents/d/public-works/2025-pavement-management-program-update" },
  { label: "Grid reliability", value: "99.997%", note: "self-reported by BWP (its ACFR narrative says 99.9%); APPA RP3 top-tier; rates rising 9.9%/yr", good: true, src: "https://burbankwaterandpower.com/electric/power-delivery/electric-reliability" },
  { label: "Resident satisfaction", value: "~9 in 10", note: "rate Burbank excellent/good — but that survey was 2022", good: true, src: "https://www.burbankca.gov/2022-community-survey" },
  { label: "Police oversight", value: "OIR Group", note: "independent outside reviews of BPD (2025 report) + Police Commission", good: true, src: "https://www.burbankca.gov/documents/d/police-department/oir-group-2025-review-of-burbank-pd" },
];

export const PERF_HOLES = [
  { title: "No public KPI dashboard", body: "Performance measures exist only inside a 400+-page budget PDF. Santa Monica publishes 71 metrics; Burbank publishes none as a dashboard." },
  { title: "No independent auditor", body: "Only an external CPA firm and a low-profile council Audit Committee. Nothing routinely asks 'is this program working?' — only 'is the money accounted for?'" },
  { title: "Surveys once a decade", body: "Citywide surveys ran in 2001, 2010, and 2022 (registered voters only). Trends are unknowable at that cadence." },
  { title: "311 data is a black box", body: "Our Burbank 311 publishes no aggregate stats — volumes, closure rates, and response times stay internal." },
  { title: "Stale response-time reporting", body: "Police response times were last prominently published circa 2018–2020." },
  { title: "Accountability came from outside", body: "HCD housing enforcement, the CVRA lawsuit (→ Measures CC/CD), and Metro's litigation did the checking 2020–2026 — not internal monitoring." },
];

export const PERF_ANALYSIS_NOTE =
  "Short version from the research: Burbank performs well but proves it poorly. 'Holes' are the research's labeled analysis, not city statements.";

export const CITIZEN_CHECKS = [
  { label: "Public records (CPRA)", url: "https://burbankca.gov/web/city-clerks-office/public-records-portal", note: "self-serve portal; 10-day determination window" },
  { label: "Meeting agendas, minutes & video", url: "https://burbank.granicus.com/ViewPublisher.php?view_id=6", note: "Granicus portal + YouTube @TheBurbankChannel" },
  { label: "Campaign finance (Form 460s)", url: "https://efile.burbankca.gov/public/search", note: "plus myBurbank's Civic Tracker for 2026 money" },
  { label: "Budget & ACFR library", url: "https://www.burbankca.gov/web/financial-services", note: "with an OpenGov explorer at burbankca.opengov.com" },
  { label: "Crime statistics", url: "https://www.burbankpd.org/crime-information/crime-statistics", note: "NIBRS monthly since 2022; map at crimemapping.com" },
];
