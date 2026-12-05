/**
 * Snapshot: open accountability matters — who is checking the government, on what.
 * Sources: research/records-texture.md, busd.md, outcomes-risk.md (cited per row).
 * Status vocabulary matches StatusChip: done | active | draft | contested.
 */

export type Matter = {
  matter: string;
  counterparty: string;
  status: "done" | "active" | "draft" | "contested";
  statusLabel: string;
  next: string;
  detail: string;
  src: string;
  /** true = a different government, not the City of Burbank */
  separateAgency?: boolean;
};

export const MATTERS: Matter[] = [
  {
    matter: "BUSD fiscal crisis",
    counterparty: "FCMAT · LA County Office of Education",
    status: "contested",
    statusLabel: "High risk",
    next: "First interim report due Dec 15, 2026",
    detail:
      "Burbank Unified (BUSD) — Burbank's own school district, a separate government with its own elected board (not LAUSD) — is FCMAT-rated HIGH fiscal risk with a county 'lack of going concern' designation (Jan 2026) and a county-appointed fiscal expert. $6.0M of ongoing cuts adopted March 2026; the Dec 15 interim is the first test of whether the plan holds.",
    src: "https://www.fcmat.org/PublicationsReports/burbank-usd-fhra-final-report.pdf",
    separateAgency: true,
  },
  {
    matter: "LA Metro v. City of Burbank",
    counterparty: "LA Metro (LASC 26STCP01904)",
    status: "contested",
    statusLabel: "In court",
    next: "Ongoing — injunction denied Jul 17, 2026",
    detail:
      "Metro sued over Burbank's conditions on the North Hollywood–Pasadena bus rapid transit line; the court denied Metro's preliminary injunction in July 2026 and the case continues.",
    src: "https://www.burbankca.gov/documents/d/community-development/court-s-ruling-on-the-preliminary-injunction-1",
  },
  {
    matter: "Housing element delivery",
    counterparty: "State HCD (RHNA cycle to Oct 2029)",
    status: "draft",
    statusLabel: "Behind pace",
    next: "Annual progress report due Apr 2027",
    detail:
      "1,806 of 8,772 required units permitted (20.6%) with ~64% of the cycle elapsed; very-low-income delivery is 10.8% of its target. The state's enforcement levers (streamlining, builder's remedy) hang on these numbers.",
    src: "https://data.ca.gov/dataset/rhna-progress-report",
  },
  {
    matter: "Audit finding 2024-001",
    counterparty: "LSL CPAs (external auditor)",
    status: "done",
    statusLabel: "Resolved",
    next: "FY25-26 audit, winter 2027",
    detail:
      "FY23-24: ~$9M of grant revenue misbooked across two funds — called a 'significant deficiency' in the cover letter but a 'material weakness' in the findings schedule. Corrected; the FY24-25 audit letter was clean.",
    src: "https://web.archive.org/web/20250716103650/https://www.burbankca.gov/documents/d/financial-services/city-of-burbank-report-on-ic-gas-final-01-13-25",
  },
  {
    matter: "CVRA voting-rights case",
    counterparty: "Gutierrez v. Burbank",
    status: "done",
    statusLabel: "Settled",
    next: "Closed — Apr 7, 2026 settlement",
    detail:
      "Settled by putting district elections to the voters as Measures CC/CD; voters kept at-large elections (CD failed ~78% no). The at-large system survived its legal challenge by ballot.",
    src: "https://www.burbankca.gov/newsroom/-/newsdetail/20124/burbank-to-place-council-election-measures-on-november-2026-ballot-following-cvra-settlement",
  },
  {
    matter: "Liability claims",
    counterparty: "Claimants vs the city (self-insured)",
    status: "active",
    statusLabel: "Rising",
    next: "FY25-26 ACFR, winter 2027",
    detail:
      "Claims paid rose to $11.575M in FY24-25 (from $9.682M); accrued claims liability stood at $47.7M. The city self-insures to $1M (liability) / $2M (workers' comp), pooled above that to $65M.",
    src: "https://www.burbankca.gov/documents/d/financial-services/acfr-2025",
  },
];

export const MATTERS_NOTE =
  "No LA County Civil Grand Jury report has focused on Burbank in the past decade, and the city has no internal auditor — so most of the checking above came from outside: the state, the county, the courts, and a contracted CPA firm.";

export const MATTERS_SRC_NOTE_URL =
  "https://burbankca.gov/web/financial-services/accounting";
