/**
 * Snapshot: what's unique about Burbank + current & future plans.
 * Sources: research/government.md and research/plans-elections.md (fully cited).
 */

export const UNIQUE = [
  {
    title: "Owns its own grid",
    body: "Burbank Water and Power — municipal electric + water since the 1913 bond votes. 99.997% electric reliability per BWP itself (APPA RP3 top tier); targeting 100% zero-carbon power by 2040, five years ahead of state law.",
    src: "https://burbankwaterandpower.com/electric/power-delivery/electric-reliability",
  },
  {
    title: "Municipal fiber network",
    body: "ONE Burbank: a city-owned fiber-optic network (begun 1986, commercial since 2010) serving studios, businesses, and city facilities.",
    src: "https://burbankwaterandpower.com/one-services",
  },
  {
    title: "Co-owns its airport",
    body: "Hollywood Burbank Airport is run by the Burbank-Glendale-Pasadena Airport Authority (a three-city JPA; Burbank appoints 3 of 9 commissioners). Its ~$1.2–1.3B replacement terminal opened Oct 13, 2026.",
    src: "https://www.hollywoodburbankairport.com/airport-authority/commissioners-staff/",
  },
  {
    title: "Own police & fire",
    body: "Unlike many LA County cities that contract with the Sheriff and County Fire, Burbank runs its own PD and an ISO Class 1 fire department.",
    src: "https://www.burbankca.gov/executive-team",
  },
  {
    title: "Own transit, venues & more",
    body: "BurbankBus transit, the Starlight Bowl amphitheater, DeBell Golf Club, an animal shelter, and three libraries — all city-run. The media industry (Warner Bros., Disney HQ) anchors the tax base.",
    src: "https://www.burbankca.gov/city-directory",
  },
];

export type Plan = {
  name: string;
  status: "done" | "active" | "draft" | "contested";
  statusLabel: string;
  body: string;
  src: string;
};

export const PLANS: Plan[] = [
  {
    name: "Airport replacement terminal (Elevate BUR)",
    status: "done",
    statusLabel: "Opened Oct 13, 2026",
    body: "~$1.2–1.3B (the Authority's FAQ says $1.2B; press reported $1.3B), 355,000 sq ft, same 14 gates (per Measure B, 2016). The 1930 terminal must be demolished within 12 months.",
    src: "https://airlinegeeks.com/2026/10/14/hollywood-burbank-opens-new-1-3b-terminal/",
  },
  {
    name: "Housing Element rezoning (RHNA 8,772 units)",
    status: "active",
    statusLabel: "Certified; overlay zoning 2024–25",
    body: "State-certified 2021–2029 Housing Element; 19-site opportunity overlay introduced Dec 2024. HCD flagged the ADU ordinance as possibly out of compliance (Dec 2025).",
    src: "https://www.hcd.ca.gov/housing-elements/docs/burbank-6th-adopted092822.pdf",
  },
  {
    name: "Downtown TOD Specific Plan",
    status: "draft",
    statusLabel: "Draft + EIR",
    body: "~965 acres around the Metrolink station; up to 5,626 homes. Council study session June 2026; not yet adopted.",
    src: "https://ceqanet.lci.ca.gov/2021050436",
  },
  {
    name: "Media District + Golden State + Rancho plans",
    status: "draft",
    statusLabel: "Drafts / EIR 2026",
    body: "Three more specific plans in progress: the studio district (draft PEIR Feb 2026), the airport-adjacent Golden State area (study session Jul 2026), and the equestrian Rancho.",
    src: "https://www.burbankca.gov/web/community-development/media-district-specific-plan",
  },
  {
    name: "Metro NoHo–Pasadena BRT",
    status: "contested",
    statusLabel: "Under construction · in litigation",
    body: "Metro sued Burbank (May 2026) over the council's refusal to permit bus-only lanes on Olive Ave; the court denied Metro's injunction in July 2026. Line targeted for late 2027–28.",
    src: "https://www.burbankca.gov/newsroom/-/newsdetail/20124/city-of-burbank-provides-update-on-metro-bus-rapid-transit",
  },
  {
    name: "New Central Library & civic plaza",
    status: "active",
    statusLabel: "Design-build team picked Oct 2026",
    body: "SOM + Clark Construction selected for a new Central Library at 301 E. Olive; $9.95M state grant; construction possibly starting summer 2027.",
    src: "https://www.burbankca.gov/web/community-development/301-e.-olive-ave.-new-central-library",
  },
  {
    name: "Safer Streets Burbank (Vision Zero)",
    status: "active",
    statusLabel: "Adopted Aug 2025",
    body: "Goal: zero traffic deaths/serious injuries by 2035, prioritizing nine corridors; downtown bike network cleared CEQA Aug 2026.",
    src: "https://www.burbankca.gov/web/community-development/safer-streets-burbank",
  },
  {
    name: "BWP: 100% zero-carbon by 2040",
    status: "active",
    statusLabel: "2024 IRP target",
    body: "Five years ahead of SB 100. 2026: city's largest solar+battery system (2 MW) at the airport transit center; 9.9%/yr electric rate hikes fund grid work.",
    src: "https://www.burbankwaterandpower.com/power-content-information",
  },
];

export const WATCHLIST = [
  "Rent stabilization: all three 2026 winners ran on housing affordability; an Oct 2025 council vote (3–1, per coverage and AAGLA's opposition letter; post-vote status unconfirmed) directed staff toward a ~4% rent cap ordinance.",
  "Dec 14, 2026: new council sworn in; mayor/vice mayor chosen.",
  "Election-method ordinance under Measure CC, in the CVRA settlement's shadow.",
  "Specific-plan adoption votes (Downtown TOD, Media District, Golden State, Rancho) in 2027.",
  "Old airport terminal demolition (due within 12 months of Oct 2026 opening) and Golden State reuse.",
];
