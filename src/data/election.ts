/**
 * Snapshot: November 3, 2026 General Municipal Election.
 * CERTIFIED FINAL results — the LA County Registrar certified the election on
 * November 27, 2026 (news release: content.lavote.gov 22-20261127).
 * Source: https://results.lavote.gov/text-results/4348 (see research/plans-elections.md)
 */

export const ELECTION_SRC = "https://results.lavote.gov/text-results/4348";
export const CERT_SRC =
  "https://content.lavote.gov/docs/rrcc/documents/22-20261127_certified-results.pdf";

/** Count context for the chart footer. 39,328 = 31,072 + 8,256 Measure C votes. */
export const TURNOUT_NOTE =
  "≈39,300 ballots counted on Measure C; countywide turnout was 53.89% (certified).";

export const COUNCIL_RESULTS = {
  title: "City Council · vote for three · 13 candidates",
  rows: [
    { name: "Nikki Perez", votes: 22851, pct: 22.9, winner: true, note: "incumbent" },
    { name: "Mike Van Gorder", votes: 14701, pct: 14.73, winner: true, note: "" },
    { name: "Nolan Southerland", votes: 12830, pct: 12.86, winner: true, note: "" },
    { name: "David Phillip Donahue", votes: 10160, pct: 10.18, winner: false, note: "" },
    { name: "Tamala Takahashi", votes: 8928, pct: 8.95, winner: false, note: "sitting mayor" },
    { name: "Samantha Wick", votes: 8539, pct: 8.56, winner: false, note: "" },
    { name: "Jackie Waltman", votes: 5058, pct: 5.07, winner: false, note: "" },
    { name: "Eddy Polon", votes: 4696, pct: 4.71, winner: false, note: "" },
    { name: "Robbie Brody", votes: 3688, pct: 3.7, winner: false, note: "" },
    { name: "Jonathan Ontiveros", votes: 2785, pct: 2.79, winner: false, note: "" },
    { name: 'Hovanes "Hov" Tonoyan', votes: 2366, pct: 2.37, winner: false, note: "" },
    { name: "Chris Yoosefi", votes: 2100, pct: 2.1, winner: false, note: "" },
    { name: "JT Parr", votes: 1095, pct: 1.1, winner: false, note: "" },
  ],
};

export const MEASURES = [
  {
    id: "C",
    name: "Measure C — hotel tax (TOT) 10% → 12%",
    result: "Passed · 79.0% yes – 21.0% no (31,072–8,256)",
    yesPct: 79.01,
    passed: true,
    detail:
      "First TOT change since 1983; ~$3M/year to the General Fund, effective Jan 1, 2027. The council's answer to the structural deficit.",
    src: ELECTION_SRC,
  },
  {
    id: "CC",
    name: "Measure CC — election-method charter amendment",
    result: "Passed · 52.7% yes – 47.3% no",
    yesPct: 52.74,
    passed: true,
    detail:
      "Removes the charter's at-large requirement; the council (or voters) can now change the election method by ordinance. Stems from the Feb 2026 settlement of a 2023 CVRA lawsuit.",
    src: ELECTION_SRC,
  },
  {
    id: "CD",
    name: "Measure CD — switch to district elections (Map 130)",
    result: "Failed · 21.4% yes – 78.6% no",
    yesPct: 21.45,
    passed: false,
    detail:
      "Would have created five single-member districts starting 2028. Voters kept at-large elections.",
    src: ELECTION_SRC,
  },
];

/** City explainer pages (what each measure was), distinct from the results source. */
export const MEASURE_EXPLAINERS = [
  { id: "C", url: "https://www.burbankca.gov/tot-measure" },
  { id: "CC", url: "https://www.burbankca.gov/election-measures" },
  { id: "CD", url: "https://www.burbankca.gov/election-measures" },
];

export const ELECTION_NOTES = [
  "Figures are the county's certified final results (certified Nov 27, 2026); the City Council is expected to accept them at its Dec 8 meeting.",
  "City Clerk Kimberley Clark and City Treasurer Krystle Palmer were re-elected unopposed.",
  "Next council election: November 2028 (seats held by Anthony and Rizzotti).",
];
