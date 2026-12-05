/**
 * The entity layer: recurring actors in Burbank civic and economic life,
 * with their affiliations as tags — the "who do I need to know, what do they
 * care about, where do I meet them" index. Compiled from research/
 * civic-ecosystem.md, government.md, economic-power.md, busd.md (all cited).
 *
 * Inclusion standard (set by the project): people who hold public roles or
 * have publicly acted to shape Burbank (office, organizing, writing,
 * organized advocacy) — never mere subjects of events.
 */

export type Entity = {
  name: string;
  role: string;
  /** affiliation tags — shared tags ARE the relationship graph */
  tags: string[];
  /** what they've moved: concrete public acts, from the research */
  moved: string;
  /** where a newcomer encounters them */
  meet?: string;
  src: string;
};

export const PEOPLE: Entity[] = [
  {
    name: "Nikki Perez",
    role: "Council member — re-elected 2026 (top vote-getter, 22,851), mayor 2024-25",
    tags: ["City Council", "Commission pipeline", "CA Film Commission"],
    moved: "Library Board chair → council (the documented commission-to-council pipeline); youngest and first Indigenous, openly LGBTQ+ mayor; Newsom appointee to the California Film Commission.",
    meet: "Council meetings; civic event headliner (State of the City 2025).",
    src: "https://www.burbankca.gov/nikki-perez",
  },
  {
    name: "Konstantine Anthony",
    role: "Council member to 2028, mayor 2022-23",
    tags: ["City Council", "DSA-LA", "Labor"],
    moved: "The council's left anchor since 2020: tenant protections, labor, disability rights; visible at rallies (Jan 2026 ICE protest). Part of the new DSA-member majority.",
    meet: "Council meetings; notably active on social media.",
    src: "https://www.burbankca.gov/konstantine-anthony",
  },
  {
    name: "Christopher Rizzotti",
    role: "Council member to 2028",
    tags: ["City Council", "Real estate", "Commission pipeline"],
    moved: "Real-estate broker; ex-Planning Board, Charter Review chair — the council's business-oriented voice, and after Dec 14 its main non-DSA vote.",
    meet: "Council meetings; business-community events.",
    src: "https://www.burbankca.gov/christopher-rizzotti",
  },
  {
    name: "Mike Van Gorder",
    role: "Council member-elect (sworn in Dec 14, 2026)",
    tags: ["City Council", "DSA-LA", "Tenants", "Commission pipeline"],
    moved: "State housing-policy specialist; Burbank Planning Commission; founded the Glendale Tenants Union. Agenda: renter protections, wages, long-term planning.",
    meet: "Council meetings from Dec 14; housing-policy forums.",
    src: "https://www.burbankca.gov/documents/d/city-clerks-office/van-gorder_candidate-statement-2026",
  },
  {
    name: "Nolan Southerland",
    role: "Council member-elect (sworn in Dec 14, 2026)",
    tags: ["City Council", "DSA-LA", "Tenants", "Labor"],
    moved: "Burbank Tenants Union member and 15-year IATSE Local 700 member; won the third seat by 2,670 votes on rent stabilization, immigrant families, transit.",
    meet: "Council meetings from Dec 14; BTU events.",
    src: "https://www.burbankca.gov/documents/d/city-clerks-office/southerland_candidate-statement-2026",
  },
  {
    name: "Tamala Takahashi",
    role: "Outgoing mayor (through Dec 14, 2026); civic publisher",
    tags: ["City Council", "Media", "Leadership Burbank", "Chamber"],
    moved: "Mayor 2025-26; lost re-election Nov 2026 but keeps a civic megaphone: writes the Burbank 411 Substack ('opportunities to get involved'). Leadership Burbank '22, former Chamber board member.",
    meet: "Burbank 411 Substack; civic events through Dec 14.",
    src: "https://www.burbankca.gov/tamala-takahashi",
  },
  {
    name: "Nick Schultz",
    role: "State Assemblymember, AD-44; former Burbank mayor",
    tags: ["Sacramento", "City Council"],
    moved: "Burbank's dominant Sacramento-facing figure: town halls (with AG Bonta, Sept 2026), post-production jobs bills; left the council for the Assembly in 2024.",
    meet: "District town halls; a44.asmdc.org.",
    src: "https://a44.asmdc.org/",
  },
  {
    name: "Justin Hess",
    role: "City Manager — the chief executive",
    tags: ["City Hall"],
    moved: "Runs daily operations and the budget for the council; every department head reports through him. The person staff answer to.",
    meet: "Council meetings (staff table); City Manager's weekly management reports.",
    src: "https://www.burbankca.gov/executive-team",
  },
  {
    name: "Mandip Samra",
    role: "General Manager, Burbank Water and Power",
    tags: ["City Hall", "BWP"],
    moved: "Runs the city-owned utility — the single most distinctive institution in Burbank — through 9.9%/yr electric and 14%/yr water rate steps and the 2040 zero-carbon push.",
    meet: "BWP board meetings; rate-hearing town halls.",
    src: "https://www.burbankwaterandpower.com/",
  },
  {
    name: "Jamie Keyser Thomas",
    role: "CEO, Burbank Chamber of Commerce; TBID board secretary",
    tags: ["Chamber", "Visit Burbank", "Business"],
    moved: "Runs the hub business institution: State of the City luncheon (record 640 attendees, 2025), Governmental Review Committee watching ordinances, candidate forums with Leadership Burbank. Sits on both Chamber and Visit Burbank boards.",
    meet: "Chamber mixers; State of the City.",
    src: "https://www.burbankchamber.org/",
  },
  {
    name: "Albert Hernandez",
    role: "CEO, Home Again LA (BTAC's parent); incoming Chamber board chair",
    tags: ["Chamber", "Nonprofits", "Homelessness"],
    moved: "Leads the merged HALA/BTAC basic-needs operation AND chairs the Chamber board next — a single node bridging the social-services and business networks.",
    meet: "Chamber events; BTAC/HALA volunteer programs.",
    src: "https://www.burbankchamber.org/boardofdirectors",
  },
  {
    name: "Carmenita Helligar",
    role: "Chamber board chair 2025-27 (Local as Can Bee)",
    tags: ["Chamber", "Business", "Magnolia Park"],
    moved: "Small-business voice chairing the Chamber board through the council transition.",
    meet: "Chamber board events and mixers.",
    src: "https://www.burbankchamber.org/boardofdirectors",
  },
  {
    name: "Michael Cusumano",
    role: "Chair, Downtown Burbank Partnership (PBID); Cusumano Real Estate Group",
    tags: ["Downtown", "Real estate", "Business"],
    moved: "Downtown's major property-owning family (2,000+ units, ~1.5M sq ft, the Talaria project) chairing the district that runs downtown's clean/safe programs and festivals — property power and place governance in one seat.",
    meet: "Downtown Partnership events (Wine Walk, Arts Festival).",
    src: "https://www.globest.com/2025/07/10/downtown-burbanks-entertainment-surge-attracting-housing-developments",
  },
  {
    name: "Craig Sherwood",
    role: "Founder/editor, myBurbank — the de facto paper of record",
    tags: ["Media"],
    moved: "Daily coverage, the BUSD investigations, the Civic Tracker campaign-finance tool, editorial endorsements, and the myBurbank Talks podcast (220+ episodes). The town's information hub.",
    meet: "myburbank.com; the newsletter; the podcast.",
    src: "https://myburbank.com/",
  },
  {
    name: "Fronnie Lewis",
    role: "Media City Groove — independent blog since 2010",
    tags: ["Media"],
    moved: "The independent second voice: No Kings rally coverage, city hall transitions, no paywall.",
    meet: "mediacitygroove.com.",
    src: "https://mediacitygroove.com/about/",
  },
  {
    name: "Alissandra Valdez",
    role: "Co-founder, Burbank Tenants Union",
    tags: ["Tenants", "Organizing"],
    moved: "Co-founded the decade's most consequential grassroots group — 'instrumental in passing the first renter protection ordinance in the city's history' (New Leaders Council profile).",
    meet: "BTU general meetings (Action Network signup).",
    src: "https://newleaderscouncil.org/fellow/alissandra-valdez-2024-nlc-los-angeles-fellow",
  },
  {
    name: "Nancy Klein",
    role: "Organizer, Indivisible CA27 / Stop Avelo campaign",
    tags: ["Organizing", "National politics"],
    moved: "Organized the airport pickets against Avelo's ICE deportation-flight contract; Avelo later announced it would close its Burbank base.",
    meet: "Indivisible CA27 events via Mobilize.",
    src: "https://sites.google.com/view/indivisibleca27/stop-avelo-burbank",
  },
  {
    name: "Jef Vander Borght",
    role: "Former mayor; lead voice, BurbankUSD Watch",
    tags: ["Schools", "Accountability"],
    moved: "Fronts the coalition of former electeds that filed formal complaints against four sitting BUSD trustees (Jan 2026) — currently the sharpest organized voice on school-district governance.",
    meet: "BUSD board meetings; BurbankUSDWatch@gmail.com.",
    src: "https://myburbank.com/?p=157732",
  },
  {
    name: "Dr. Thomas McCoy",
    role: "BUSD Superintendent (from July 1, 2026)",
    tags: ["Schools"],
    moved: "Hired on a four-year contract to lead a district under a LACOE going-concern designation, FCMAT 'high risk' rating, $6M of ongoing cuts, and falling enrollment — a separate government whose crisis is Burbank's biggest institutional story.",
    meet: "BUSD board meetings (1st/3rd Thursdays, streamed).",
    src: "https://www.burbankusd.org/",
  },
  {
    name: "Shanna Warren",
    role: "CEO, Boys & Girls Club of Burbank and Greater East Valley",
    tags: ["Nonprofits", "Youth"],
    moved: "3,900+ youth served daily across ~31 sites; the WB-backlot 30th-anniversary gala shows the studio-nonprofit relationship lane.",
    meet: "BGC galas and volunteer programs.",
    src: "https://www.burbankchamber.org/product-page/boys-and-girls-club-of-burbank",
  },
  {
    name: "Tracy Tabb",
    role: "President, Burbank Pride",
    tags: ["LGBTQ+", "Organizing"],
    moved: "Leads the Family Pride in the Park events (2022–2025, growing annually); 2026 edition unconfirmed.",
    meet: "PFLAG Burbank (2nd Mondays) and Pride events.",
    src: "https://lamag.com/news/the-first-annual-burbank-family-pride/",
  },
  {
    name: "Mary Hamzoian",
    role: "Economic Development manager, City of Burbank",
    tags: ["City Hall", "Business"],
    moved: "Runs the Business Concierge program and the 2024-28 economic development strategic plan — the city's front door for business.",
    meet: "City economic development office; Chamber events.",
    src: "https://www.burbankca.gov/web/community-development/economic-development",
  },
  {
    name: "Tony Garibian",
    role: "Chair, Burbank Hospitality Association / Visit Burbank (TBID)",
    tags: ["Visit Burbank", "Business", "Hotels"],
    moved: "Chairs the hotel-funded tourism district (≈$1.4M/yr assessment, renewed to 2036) — the hotel industry's seat at the table, now paying Measure C's 12% TOT.",
    meet: "Visit Burbank board meetings (public agendas).",
    src: "https://visitburbank.com/about-visit-burbank/",
  },
  {
    name: "Rosemary Morrison",
    role: "BUSD board member-elect, Area 3 (Nov 2026)",
    tags: ["Schools"],
    moved: "Won the contested Area 3 seat (50.47%) in the middle of the district's fiscal crisis; joins a board under complaint from the BurbankUSD Watch coalition.",
    meet: "BUSD board meetings.",
    src: "https://results.lavote.gov/text-results/4348",
  },
];

export type Org = {
  name: string;
  kind: string;
  tags: string[];
  what: string;
  src: string;
};

export const ORGS: Org[] = [
  {
    name: "Burbank Tenants Union",
    kind: "Grassroots",
    tags: ["Tenants", "Organizing", "DSA-LA"],
    what: "The most consequential grassroots force of 2024-26: drove the tenant-protection ordinance, the Housing Enforcement Unit, and the rent-cap direction vote; its member Southerland now holds a council seat. Watch its Action Network page for mobilizations.",
    src: "https://actionnetwork.org/groups/burbank-tenants-union",
  },
  {
    name: "DSA-LA",
    kind: "Political",
    tags: ["DSA-LA", "Organizing"],
    what: "Burbank is its marquee electoral project: endorsed Anthony, Van Gorder, Southerland — now a council majority. No separate Burbank chapter; join via dsa-la.org.",
    src: "https://californiadsa.org/news/burbank-council-race-2024",
  },
  {
    name: "AAGLA (Apartment Assn. of Greater LA)",
    kind: "Industry",
    tags: ["Real estate", "Tenants"],
    what: "The organized counterweight to the BTU: lobbies council by letter and comment against rent stabilization. Its letters are often the best public record of what the council voted.",
    src: "https://members.aagla.org/news/editorial-news-alert-burbank-moves-forward-with-rent-caps-and-other-damaging-policies",
  },
  {
    name: "Burbank Chamber of Commerce",
    kind: "Business",
    tags: ["Chamber", "Business"],
    what: "The hub: mixers, the Governmental Review Committee, State of the City, candidate forums, and the best public directory of local organizations.",
    src: "https://www.burbankchamber.org/",
  },
  {
    name: "Downtown Burbank Partnership (PBID)",
    kind: "Place governance",
    tags: ["Downtown", "Business", "Real estate"],
    what: "Property-based district running downtown's clean/safe programs, Wine Walk, and arts festival; chaired by the district's biggest property owner.",
    src: "https://www.globest.com/2025/07/10/downtown-burbanks-entertainment-surge-attracting-housing-developments",
  },
  {
    name: "Visit Burbank / Burbank Hospitality Association",
    kind: "Place governance",
    tags: ["Visit Burbank", "Hotels", "Business"],
    what: "The tourism BID: 1% hotel assessment ≈ $1.4M/yr, renewed to 2036. (FPPC once fined it $5,000 over an unreported $50K Measure B contribution — see economic-power.md.)",
    src: "https://visitburbank.com/about-visit-burbank/",
  },
  {
    name: "Worthe Real Estate Group",
    kind: "Property",
    tags: ["Real estate", "Studios"],
    what: "With Blackstone/Stockbridge/QuadReal: ~5M sq ft including the Gehry-designed WB headquarters, Burbank Studios, and the Ranch Lot — confirmed as the LA28 Olympics International Broadcast Center. At least 3 of the city's top-10 property-tax producers are Worthe vehicles.",
    src: "https://www.burbankca.gov/newsroom",
  },
  {
    name: "Warner Bros. Discovery → Paramount Skydance",
    kind: "Employer #1",
    tags: ["Studios"],
    what: "Burbank's largest employer (8,230 jobs, 5% of the city's total). The ~$110B Paramount Skydance acquisition closed Oct 6, 2026 — one owner now holds both WB and Nickelodeon's Burbank operations. The single biggest exposure in the city's economy.",
    src: "https://www.burbankca.gov/documents/d/financial-services/acfr-2025",
  },
  {
    name: "Providence Saint Joseph Medical Center",
    kind: "Employer #4",
    tags: ["Health care"],
    what: "~431 beds, ~2,542 staff — the biggest non-entertainment private employer, with its own labor politics (March 2026 nurses' strike) and a new CEO named Nov 30, 2026.",
    src: "https://www.providence.org/locations/saint-joseph-medical-center",
  },
  {
    name: "IATSE locals (839 'Animation Guild', 700, 80, West Coast office)",
    kind: "Labor",
    tags: ["Labor", "Studios"],
    what: "Entertainment labor is headquartered in Burbank; Local 700 membership is how council member-elect Southerland introduces himself. The LA Fed and UNITE HERE endorsements moved the 2026 race.",
    src: "https://animationguild.org/",
  },
  {
    name: "BurbankUSD Watch",
    kind: "Accountability",
    tags: ["Schools", "Accountability"],
    what: "Ad hoc coalition of former electeds (incl. twelve past board members' open letter) pressing formal complaints over BUSD governance — the sharpest watchdog operation in town.",
    src: "https://myburbank.com/?p=157732",
  },
  {
    name: "myBurbank",
    kind: "Media",
    tags: ["Media"],
    what: "The de facto paper of record: daily news, the Civic Tracker money tool, podcast, endorsements. Subscribe first.",
    src: "https://myburbank.com/",
  },
];
