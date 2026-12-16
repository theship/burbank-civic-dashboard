/**
 * Merged civic timeline: the last ~18 months and the next ~24, in four lanes.
 * Every event is from the cited research corpus (research/*.md); srcs are the
 * primary or best-available source for that event.
 */

export type Lane = "election" | "money" | "plans" | "accountability";

export const LANES: Record<Lane, { label: string; color: string }> = {
  election: { label: "Elections", color: "var(--color-s1)" },
  money: { label: "Money", color: "var(--color-s4)" },
  plans: { label: "Plans", color: "var(--color-s3)" },
  accountability: { label: "Accountability", color: "var(--color-s2)" },
};

export type TimelineEvent = {
  /** ISO date; approximate dates use the 1st and set approx: true */
  date: string;
  approx?: boolean;
  lane: Lane;
  title: string;
  detail?: string;
  src?: string;
  /** significant future decision point worth a countdown chip */
  key?: boolean;
};

export const TIMELINE: TimelineEvent[] = [
  {
    date: "2025-05-20",
    lane: "money",
    title: "Council approves two years of utility rate hikes",
    detail: "Electric +9.9%/yr, water +14%/yr for 2026 and 2027.",
    src: "https://burbankwaterandpower.com/approved-rates",
  },
  {
    date: "2025-06-03",
    lane: "money",
    title: "FY 2025-26 budget adopted — still balanced",
    detail: "≈ +$0.5M recurring surplus; five-year forecast flips negative the next year.",
    src: "https://www.burbankca.gov/documents/d/city-clerks-office/staff-report-budget-public-hearing-fy-2025-26-cco-edits-updated-final",
  },
  {
    date: "2025-08-01",
    approx: true,
    lane: "plans",
    title: "Safer Streets Burbank (Vision Zero) adopted",
    src: "https://www.burbankca.gov/web/community-development/safer-streets-burbank",
  },
  {
    date: "2025-10-01",
    approx: true,
    lane: "plans",
    title: "Council directs staff toward a ~4% rent cap (3–1)",
    detail: "Per coverage and AAGLA's opposition letter; ordinance not yet returned.",
    src: "https://aagla.org/",
  },
  {
    date: "2026-02-23",
    lane: "accountability",
    title: "City settles the 2023 CVRA at-large-elections lawsuit",
    detail: "The settlement produces Measures CC and CD on the November ballot.",
    src: "https://www.burbankca.gov/election-measures",
  },
  {
    date: "2026-05-01",
    approx: true,
    lane: "accountability",
    title: "Metro sues Burbank over BRT bus-lane permits",
    detail: "Injunction denied July 2026; case continues.",
    src: "https://www.burbankca.gov/newsroom/-/newsdetail/20124/city-of-burbank-provides-update-on-metro-bus-rapid-transit",
  },
  {
    date: "2026-06-02",
    lane: "money",
    title: "FY 2026-27 budget adopted with a −$2.70M recurring gap",
    detail: "Balanced with one-time funds; gap projected 'through at least 2031.'",
    src: "https://www.burbankca.gov/documents/d/guest/staff-report-budget-public-hearing-fy-2026-27-final",
  },
  {
    date: "2026-06-16",
    lane: "money",
    title: "Council places Measure C (TOT 10%→12%) on the ballot",
    src: "https://www.burbankca.gov/documents/d/city-clerks-office/26-29-718",
  },
  {
    date: "2026-10-13",
    lane: "plans",
    title: "New airport terminal opens (~$1.2–1.3B)",
    detail: "Old 1930 terminal must be demolished within 12 months.",
    src: "https://airlinegeeks.com/2026/10/14/hollywood-burbank-opens-new-1-3b-terminal/",
  },
  {
    date: "2026-11-03",
    lane: "election",
    title: "Election: Perez, Van Gorder, Southerland win; C ✓ CC ✓ CD ✕",
    detail: "A DSA-member council majority; hotel tax rises; at-large elections stay.",
    src: "https://results.lavote.gov/text-results/4348",
  },
  {
    date: "2026-11-27",
    lane: "election",
    title: "County certifies the final election results",
    detail: "Certified Nov 27, 2026 — the dashboard's figures are the certified finals.",
    src: "https://content.lavote.gov/docs/rrcc/documents/22-20261127_certified-results.pdf",
  },
  {
    date: "2026-12-08",
    lane: "election",
    title: "Council meeting expected to accept the certified results",
    detail: "Joint meeting with the Housing Authority; also triggers Measure C's effective path.",
    key: true,
    src: "https://burbank.granicus.com/ViewPublisher.php?view_id=6",
  },
  {
    date: "2026-12-14",
    lane: "election",
    title: "New council sworn in; mayor & vice mayor chosen",
    detail: "The reorganization sets the council's leadership and committee seats.",
    key: true,
    src: "https://www.burbankca.gov/web/city-council-office/meetings",
  },
  {
    date: "2026-12-14",
    lane: "election",
    title: "Council reorganizes: Konstantine Anthony elected mayor, Nikki Perez vice mayor",
    detail: "Elected by the council at its annual reorganization meeting.",
    src: "https://myburbank.com/city-council-elects-councilmember-konstantine-anthony-as-burbanks-new-mayor/",
  },
  {
    date: "2027-01-01",
    lane: "money",
    title: "Hotel tax goes to 12%; electric +9.9% and water +14% rate steps",
    key: true,
    src: "https://www.burbankca.gov/tot-measure",
  },
  {
    date: "2027-03-01",
    approx: true,
    lane: "plans",
    title: "Rent-cap ordinance expected back before the new council",
    detail: "Timing unconfirmed — the watch item of early 2027.",
  },
  {
    date: "2027-04-30",
    lane: "money",
    title: "FY 2027-28 proposed budget released (~Apr 30)",
    detail: "Study sessions in May; adoption in early June. The public's budget window.",
    src: "https://www.burbankca.gov/web/financial-services",
  },
  {
    date: "2027-06-01",
    approx: true,
    lane: "plans",
    title: "Specific-plan adoption votes expected (Downtown TOD, Media District…)",
    src: "https://ceqanet.lci.ca.gov/2021050436",
  },
  {
    date: "2027-10-13",
    lane: "plans",
    title: "Old airport terminal demolition deadline",
    src: "https://airlinegeeks.com/2026/10/14/hollywood-burbank-opens-new-1-3b-terminal/",
  },
  {
    date: "2027-12-01",
    approx: true,
    lane: "plans",
    title: "Metro NoHo–Pasadena BRT targeted opening (late 2027–28)",
    src: "https://www.metro.net/projects/noho-pasadena-corridor/",
  },
  {
    date: "2028-11-07",
    approx: true,
    lane: "election",
    title: "Next council election (Anthony and Rizzotti seats)",
    key: true,
    src: "https://www.burbankca.gov/Elections",
  },
];
