/**
 * Snapshot data: who runs Burbank. As of 2026-12-04.
 * Sources: research/government.md (fully cited). Key primary sources linked per item.
 */

export const AS_OF = "December 4, 2026";

export type Person = {
  name: string;
  role: string;
  detail: string;
  email?: string;
  src: string;
};

export const TRANSITION_NOTE = {
  headline: "Council transition in progress",
  body: "The November 3, 2026 election re-elected Nikki Perez and elected Mike Van Gorder and Nolan Southerland. Sitting Mayor Tamala Takahashi lost her seat; Vice Mayor Zizette Mullins did not run. The new council is sworn in December 14, 2026, when it also picks the next mayor and vice mayor. With Konstantine Anthony, DSA members hold a majority — the Burbank Leader called it the first DSA-member majority on any U.S. city council; LAist and DSA-LA claim only the first on the West Coast.",
  src: "https://outlooknewspapers.com/burbankleader/voters-elect-historic-dsa-majority-to-city-council/article_c26eb1e8-edd2-435d-ba1d-591ab8f29f5d.html",
};

export const COUNCIL_NOW: Person[] = [
  {
    name: "Tamala Takahashi",
    role: "Mayor (through Dec 14)",
    detail: "Therapist and nonprofit consultant; mayor since Dec 2025; lost re-election Nov 2026; writes the 'Burbank 411' Substack.",
    email: "ttakahashi@burbankca.gov",
    src: "https://www.burbankca.gov/tamala-takahashi",
  },
  {
    name: "Zizette Mullins",
    role: "Vice Mayor (through Dec 14)",
    detail: "Former Burbank City Clerk (2012–2022); did not seek re-election.",
    email: "zmullins@burbankca.gov",
    src: "https://www.burbankca.gov/zizette-mullins",
  },
  {
    name: "Konstantine Anthony",
    role: "Council Member · term to 2028",
    detail: "First elected 2020, mayor 2022–23, re-elected 2024. DSA member; tenant protections, labor, disability rights.",
    email: "kanthony@burbankca.gov",
    src: "https://www.burbankca.gov/konstantine-anthony",
  },
  {
    name: "Nikki Perez",
    role: "Council Member · re-elected to 2030",
    detail: "Social worker (MSW, UCLA); first Indigenous (K'iche') and openly LGBTQ+ member, youngest mayor (2024–25); topped the 2026 field with 22.9%. On the California Film Commission.",
    email: "nperez@burbankca.gov",
    src: "https://www.burbankca.gov/nikki-perez",
  },
  {
    name: "Christopher Rizzotti",
    role: "Council Member · term to 2028",
    detail: "Real-estate broker; former Planning Board member and Charter Review Committee chair; elected 2024. The council's business-oriented voice.",
    email: "crizzotti@burbankca.gov",
    src: "https://www.burbankca.gov/christopher-rizzotti",
  },
];

export const COUNCIL_INCOMING: Person[] = [
  {
    name: "Mike Van Gorder",
    role: "Council Member-elect · to 2030",
    detail: "State housing-policy specialist; Burbank Planning Commission member; founded the Glendale Tenants Union. Agenda: renter protections, wages, long-term planning.",
    src: "https://www.burbankca.gov/documents/d/city-clerks-office/van-gorder_candidate-statement-2026",
  },
  {
    name: "Nolan Southerland",
    role: "Council Member-elect · to 2030",
    detail: "Community organizer; 15-year IATSE Local 700 member; Burbank Tenants Union member. Agenda: stabilizing rents, protecting immigrant families, transit, accountable City Hall.",
    src: "https://www.burbankca.gov/documents/d/city-clerks-office/southerland_candidate-statement-2026",
  },
];

/** Effective dating: the roster flips itself at the Dec 14, 2026 reorganization. */
export const REORG_YMD = "2026-12-14";

/** The council from Dec 14, 2026 — mayor/vice mayor are chosen that day and
 *  stay honestly unknown here until verified against the meeting record. */
export const COUNCIL_AFTER: Person[] = [
  {
    name: "Konstantine Anthony",
    role: "Council Member · term to 2028",
    detail: "First elected 2020, mayor 2022–23, re-elected 2024. DSA member; tenant protections, labor, disability rights.",
    email: "kanthony@burbankca.gov",
    src: "https://www.burbankca.gov/konstantine-anthony",
  },
  {
    name: "Nikki Perez",
    role: "Council Member · re-elected to 2030",
    detail: "Social worker (MSW, UCLA); first Indigenous (K'iche') and openly LGBTQ+ member, youngest mayor (2024–25); topped the 2026 field with 22.9%. On the California Film Commission.",
    email: "nperez@burbankca.gov",
    src: "https://www.burbankca.gov/nikki-perez",
  },
  {
    name: "Christopher Rizzotti",
    role: "Council Member · term to 2028",
    detail: "Real-estate broker; former Planning Board member and Charter Review Committee chair; elected 2024. The council's business-oriented voice.",
    email: "crizzotti@burbankca.gov",
    src: "https://www.burbankca.gov/christopher-rizzotti",
  },
  {
    name: "Mike Van Gorder",
    role: "Council Member · term to 2030",
    detail: "Sworn in Dec 14, 2026. State housing-policy specialist; former Burbank Planning Commission member; founded the Glendale Tenants Union.",
    src: "https://www.burbankca.gov/documents/d/city-clerks-office/van-gorder_candidate-statement-2026",
  },
  {
    name: "Nolan Southerland",
    role: "Council Member · term to 2030",
    detail: "Sworn in Dec 14, 2026. Community organizer; 15-year IATSE Local 700 member; Burbank Tenants Union member.",
    src: "https://www.burbankca.gov/documents/d/city-clerks-office/southerland_candidate-statement-2026",
  },
];

export const TRANSITION_NOTE_AFTER = {
  headline: "A new council is seated",
  body: "The council elected Nov 3, 2026 was sworn in on December 14: Nikki Perez (re-elected), Mike Van Gorder, and Nolan Southerland joined Konstantine Anthony and Christopher Rizzotti. The reorganization also chose a mayor and vice mayor for the coming year — this dashboard has not yet verified who, against the meeting record. With Anthony, Perez, Van Gorder, and Southerland, DSA members hold a majority.",
  src: "https://burbank.granicus.com/ViewPublisher.php?view_id=6",
};

/** Which roster is true on a given Pacific date (YYYY-MM-DD). */
export function councilFor(todayYmd: string): {
  members: Person[];
  incoming: Person[];
  note: typeof TRANSITION_NOTE;
  mayorUnverified: boolean;
} {
  if (todayYmd >= REORG_YMD) {
    return { members: COUNCIL_AFTER, incoming: [], note: TRANSITION_NOTE_AFTER, mayorUnverified: true };
  }
  return { members: COUNCIL_NOW, incoming: COUNCIL_INCOMING, note: TRANSITION_NOTE, mayorUnverified: false };
}

export const OTHER_ELECTED: Person[] = [
  {
    name: "Kimberley Clark",
    role: "City Clerk (elected)",
    detail: "Elections, agendas/minutes, records, passports. Re-elected unopposed Nov 2026.",
    email: "cityclerks@burbankca.gov",
    src: "https://www.burbankca.gov/elected-officials",
  },
  {
    name: "Krystle Palmer",
    role: "City Treasurer (elected)",
    detail: "Custody and investment of city funds. Re-elected unopposed Nov 2026.",
    src: "https://www.burbankca.gov/elected-officials",
  },
];

export type Dept = { dept: string; head: string; remit: string; src: string };

export const EXEC_TEAM: Dept[] = [
  { dept: "City Manager's Office", head: "Justin Hess · City Manager (ACM: Courtney Padgett)", remit: "Chief executive: daily operations, budget, council policy implementation, public information", src: "https://www.burbankca.gov/executive-team" },
  { dept: "City Attorney", head: "Joe McDougall", remit: "Legal counsel; prosecutes municipal code violations", src: "https://www.burbankca.gov/web/city-attorneys-office" },
  { dept: "Burbank Water and Power", head: "Mandip Samra · General Manager", remit: "City-owned electric + water utility, street lighting, ONE Burbank fiber", src: "https://www.burbankwaterandpower.com/" },
  { dept: "Police", head: "Rafael Quintero · Chief", remit: "City's own police force: patrol, investigations, traffic, filming permits", src: "https://www.burbankca.gov/web/police-department" },
  { dept: "Fire", head: "Danny Alvarez · Chief", remit: "City's own fire/EMS (ISO Class 1): suppression, paramedics, prevention, preparedness", src: "https://www.burbankca.gov/web/fire-department" },
  { dept: "Public Works", head: "Damian Skinner", remit: "Streets, sewers, refuse & recycling, traffic engineering, street trees", src: "https://www.burbankca.gov/web/public-works" },
  { dept: "Community Development", head: "Patrick Prescott", remit: "Planning & zoning, building, code enforcement, housing, economic development, BurbankBus", src: "https://www.burbankca.gov/web/community-development" },
  { dept: "Parks & Recreation", head: "Marisa Garcia", remit: "Parks, rec programs, Starlight Bowl, animal shelter, senior services", src: "https://www.burbankca.gov/web/parks-recreation" },
  { dept: "Library Services", head: "Eric Lashley", remit: "Central, Buena Vista, and Northwest libraries; literacy services", src: "https://burbanklibrary.org/" },
  { dept: "Financial Services", head: "Jennifer Becker", remit: "Budget, accounting, purchasing", src: "https://www.burbankca.gov/web/financial-services" },
  { dept: "Management Services", head: "Betsy McClinton", remit: "Human resources, risk management, civil service", src: "https://www.burbankca.gov/web/management-services" },
  { dept: "Information Technology", head: "Jose Calderon · CIO", remit: "City technology systems", src: "https://www.burbankca.gov/web/information-technology" },
];

export const STRUCTURE = {
  summary:
    "Burbank is a charter city (charter effective January 13, 1927) with a council–manager government: five members elected at large to staggered four-year terms set policy and appoint a professional City Manager and the City Attorney. The mayor is not directly elected — the council picks one of its own each December for a one-year, largely ceremonial term. Elections moved to even-year Novembers by Measure V (2018). In Nov 2026, voters passed Measure CC (election method can now be set by ordinance) and rejected Measure CD (district elections), so at-large voting stays for now.",
  src: "https://www.burbankca.gov/council-manager-form-of-government",
};

export const REPS = [
  { name: "Nick Schultz (D)", role: "State Assembly, AD-44 — former Burbank mayor", src: "https://a44.asmdc.org/" },
  { name: "Caroline Menjivar (D)", role: "State Senate, SD-20", src: "https://sd20.senate.ca.gov/" },
  { name: "Laura Friedman (D)", role: "U.S. House, CA-30", src: "https://friedman.house.gov/" },
  { name: "Kathryn Barger", role: "LA County Supervisor, District 5", src: "https://kathrynbarger.lacounty.gov/" },
  { name: "Dr. Thomas McCoy", role: "Superintendent, Burbank Unified — the city's own school district, a separate government (not LAUSD)", src: "https://www.burbankusd.org/" },
];
