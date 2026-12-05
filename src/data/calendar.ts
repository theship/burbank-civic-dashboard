/**
 * Snapshot: the annual civic + community cycle.
 * Sources: research/finances.md §8, government.md §6/§9, community-life.md §2.
 * Signature events recur annually but dates shift — confirm with organizers.
 */

export type MonthEntry = {
  month: string;
  civic: string[];
  community: string[];
};

export const YEAR_CYCLE: MonthEntry[] = [
  {
    month: "January",
    civic: [
      "Council goal-setting meeting → annual Priority Action Plan",
      "New BWP rates take effect (Jan 1)",
    ],
    community: ["Rotary/VFW pancake breakfast", "PTA Reflections arts ceremony"],
  },
  {
    month: "February–March",
    civic: [
      "Mid-year budget review",
      "Infrastructure Oversight Board reviews the capital plan (public meetings)",
    ],
    community: ["Historical Society programs (Gordon R. Howard Museum)"],
  },
  {
    month: "April",
    civic: [
      "Proposed budget released (~April 30)",
      "Boards & commissions recruitment window (apply by ~June 1)",
    ],
    community: ["Earth Day at McCambridge Park", "BHS community car show"],
  },
  {
    month: "May",
    civic: ["Council budget study sessions (early + mid May)", "Utility-rate hearing"],
    community: ["Celebrate Burbank Parade & Street Fair (Magnolia Blvd)", "Downtown Arts Festival"],
  },
  {
    month: "June",
    civic: ["Budget public hearing & adoption (early June)", "Pride Month proclamation (issued 2023; recurrence unverified)"],
    community: ["Civitan Jamboree Day (George Izay Park)", "Road Kings car show", "The Big Run"],
  },
  {
    month: "July",
    civic: ["Fiscal year starts July 1", "Council interviews & appoints commissioners (~July)"],
    community: ["July 4 drone show + free concert", "Starlight Bowl season opens (through Aug)"],
  },
  {
    month: "August",
    civic: ["Candidate filing window in election years (mid-July–mid-Aug)"],
    community: ["Starlight Bowl season finale"],
  },
  {
    month: "September",
    civic: ["Council returns from summer schedule"],
    community: ["Autumn Arts Festival (Johnny Carson Park)", "Family Pride in the Park (recent years)"],
  },
  {
    month: "October",
    civic: ["Candidate forums (LWV; Chamber + Leadership Burbank) in election years", "Mayor's State of the City luncheon"],
    community: ["The Halloween yard-haunt streets (California St, N. Clybourn, N. Valley — plus the famous 702 N. Beachwood Dr.) — community Haunt Map, 125 stops in 2026", "City Halloween carnival"],
  },
  {
    month: "November",
    civic: ["Election Day (even years) — council seats & measures", "County canvass"],
    community: ["Holiday in the Park — a mile of Magnolia Blvd (Nov 20 in 2026)", "Winter Wine Walk downtown", "Coordinating Council Holiday Baskets sign-ups"],
  },
  {
    month: "December",
    civic: [
      "Results certified (~Dec 8); council reorganization — new members sworn in, mayor chosen (mid-Dec)",
    ],
    community: ["Mayor's Tree Lighting at City Hall", "Rose Parade float decorating week (volunteer drop-in)"],
  },
];

export const STANDING = [
  { what: "City Council meets", when: "Tuesdays ~6 p.m. (every other week; some dark)", how: "In person (yellow card), Zoom, or eComment by 3 p.m. meeting day", src: "https://www.burbankca.gov/web/city-council-office/meetings" },
  { what: "Agendas post", when: "72+ hours ahead (Brown Act)", how: "Granicus portal + agenda forecast from the City Clerk", src: "https://burbank.granicus.com/ViewPublisher.php?view_id=6" },
  { what: "Farmers market", when: "Saturdays 8:00–12:30, year-round", how: "Olive & Glenoaks, next to City Hall", src: "https://locator.lacounty.gov/lac/Location/3308283/burbank-certified-farmers-market" },
  { what: "Friends of the Library", when: "4th Wednesdays", how: "Central Library auditorium; two in-library bookstores", src: "https://friendsofburbanklibrary.org" },
  { what: "Library trustees", when: "2nd Wednesdays, 5:30 p.m.", how: "Central Library — the commission pipeline starts here", src: "https://www.burbankca.gov/calendar/-/calendar/event/2269562/0" },
  { what: "PFLAG Burbank", when: "2nd Mondays, 7 p.m.", how: "YMCA Social Impact Center, 321 E. Magnolia", src: "https://pflag.org/chapter/pflag-burbank" },
  { what: "Kiwanis lunch", when: "Wednesdays noon", how: "Burbank Community YMCA — easiest walk-in service club", src: "https://www.burbankkiwanis.org/" },
  { what: "Burbank Democratic Club", when: "Last Thursdays, 7 p.m.", how: "150 E. Olive Ave. Ste. 208", src: "https://dpsfv.com/burbank-democratic-club/" },
];

/**
 * Dated recurring anchors of the civic year (the "rhythm ticks" of the
 * Civic Orbit wheel and the daily brief's cycle rail). Month-day only;
 * dates shift by a few days year to year — treat as ~approximate.
 * Sources: research/finances.md §8 (budget calendar), government.md §6.
 */
export const RHYTHM: { md: string; label: string; approx?: boolean }[] = [
  { md: "01-01", label: "New BWP rates take effect; council goal-setting month" },
  { md: "02-15", label: "Mid-year budget review", approx: true },
  { md: "04-30", label: "Proposed budget released", approx: true },
  { md: "06-02", label: "Budget public hearing & adoption", approx: true },
  { md: "07-01", label: "Fiscal year starts" },
  { md: "08-10", label: "Candidate filing closes (election years)", approx: true },
  { md: "11-03", label: "Election Day (even years)", approx: true },
  { md: "12-14", label: "Council reorganization (mid-December)", approx: true },
];

/** YEAR_CYCLE entry for a Pacific YYYY-MM-DD (handles combined months). */
export function cycleEntryFor(ymd: string): MonthEntry | null {
  const names = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const name = names[Number(ymd.slice(5, 7)) - 1];
  return YEAR_CYCLE.find((m) => m.month.includes(name)) ?? null;
}
