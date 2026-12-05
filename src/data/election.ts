/**
 * Snapshot: November 3, 2026 General Municipal Election.
 * County semi-final count (Nov 27, 2026 update); certification was due ~Dec 8.
 * Source: https://results.lavote.gov/text-results/4348 (see research/plans-elections.md)
 */

export const ELECTION_SRC = "https://results.lavote.gov/text-results/4348";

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
    result: "PASSED · 79.0% yes (31,072–8,256)",
    passed: true,
    detail:
      "First TOT change since 1983; ~$3M/year to the General Fund, effective Jan 1, 2027. The council's answer to the structural deficit.",
    src: "https://www.burbankca.gov/tot-measure",
  },
  {
    id: "CC",
    name: "Measure CC — election-method charter amendment",
    result: "PASSED · 52.7% yes",
    passed: true,
    detail:
      "Removes the charter's at-large requirement; the council (or voters) can now change the election method by ordinance. Born of a Feb 2026 CVRA lawsuit settlement.",
    src: "https://www.burbankca.gov/election-measures",
  },
  {
    id: "CD",
    name: "Measure CD — switch to district elections (Map 130)",
    result: "FAILED · 78.6% no",
    passed: false,
    detail:
      "Would have created five single-member districts starting 2028. Voters kept at-large elections.",
    src: "https://www.burbankca.gov/election-measures",
  },
];

export const ELECTION_NOTES = [
  "Figures are the LA County Registrar's Nov 27, 2026 semi-final update; certification was due ~Dec 8, 2026.",
  "City Clerk Kimberley Clark and City Treasurer Krystle Palmer were re-elected unopposed.",
  "Next council election: November 2028 (seats held by Anthony and Rizzotti).",
];
