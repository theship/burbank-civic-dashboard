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

/**
 * Ontology roles (design/civic-actors-requirements.md §2): what an actor DOES
 * here. Multi-valued; every role is backed by the entry's cited acts.
 */
export type ActorRole =
  | "official"
  | "governmental"
  | "grassroots"
  | "advocacy"
  | "organizer"
  | "funder"
  | "media"
  | "public_actor";

/** A typed, cited connection — used only where a shared tag can't say it. */
export type Relation = {
  type:
    | "member_of"
    | "organizes"
    | "convenes"
    | "meets_at"
    | "supports"
    | "opposes"
    | "funds"
    | "publishes";
  to: string;
  src: string;
};

export type Entity = {
  name: string;
  role: string;
  /** ontology roles — drive the Who's Who sections */
  roles: ActorRole[];
  /** affiliation tags — shared tags ARE the relationship graph */
  tags: string[];
  /** what they've moved: concrete public acts, from the research */
  moved: string;
  /** where a newcomer encounters them */
  meet?: string;
  /** a second source, when one citation cannot carry every claim */
  src2?: string;
  /** the public way in, as the group itself publishes it */
  join?: string;
  relations?: Relation[];
  src: string;
};

export const PEOPLE: Entity[] = [
  {
    name: "Nikki Perez",
    roles: ["official", "public_actor"],
    role: "Council member — re-elected 2026 (top vote-getter, 22,851), mayor 2024-25",
    tags: ["City Council", "Commission pipeline", "CA Film Commission"],
    moved: "Library Board chair → council (the documented commission-to-council pipeline); youngest and first Indigenous, openly LGBTQ+ mayor; Newsom appointee to the California Film Commission.",
    meet: "Council meetings; civic event headliner (State of the City 2025).",
    src: "https://www.burbankca.gov/nikki-perez",
  },
  {
    name: "Konstantine Anthony",
    roles: ["official", "public_actor"],
    role: "Council member to 2028, mayor 2022-23",
    tags: ["City Council", "DSA-LA", "Labor"],
    moved: "The council's left anchor since 2020: tenant protections, labor, disability rights; visible at rallies (Jan 2026 ICE protest). Part of the new DSA-member majority.",
    meet: "Council meetings; notably active on social media.",
    src: "https://www.burbankca.gov/konstantine-anthony",
  },
  {
    name: "Christopher Rizzotti",
    roles: ["official", "public_actor"],
    role: "Council member to 2028",
    tags: ["City Council", "Real estate", "Commission pipeline"],
    moved: "Real-estate broker; ex-Planning Board, Charter Review chair — the council's business-oriented voice, and after Dec 14 its main non-DSA vote.",
    meet: "Council meetings; business-community events.",
    src: "https://www.burbankca.gov/christopher-rizzotti",
  },
  {
    name: "Mike Van Gorder",
    roles: ["official", "organizer", "public_actor"],
    role: "Council member-elect (sworn in Dec 14, 2026)",
    tags: ["City Council", "DSA-LA", "Tenants", "Commission pipeline"],
    moved: "State housing-policy specialist; Burbank Planning Commission; founded the Glendale Tenants Union. Agenda: renter protections, wages, long-term planning. Endorsed for the November 3, 2026 at-large race by both DSA-LA and YIMBY Action's YIMBY Los Angeles chapter.",
    meet: "Council meetings from Dec 14; housing-policy forums.",
    src: "https://www.burbankca.gov/documents/d/city-clerks-office/van-gorder_candidate-statement-2026",
  },
  {
    name: "Nolan Southerland",
    roles: ["official", "grassroots", "public_actor"],
    role: "Council member-elect (sworn in Dec 14, 2026)",
    tags: ["City Council", "DSA-LA", "Tenants", "Labor"],
    moved: "Burbank Tenants Union member and 15-year IATSE Local 700 member; won the third seat by 2,670 votes on rent stabilization, immigrant families, transit.",
    meet: "Council meetings from Dec 14; BTU events.",
    src: "https://www.burbankca.gov/documents/d/city-clerks-office/southerland_candidate-statement-2026",
  },
  {
    name: "Tamala Takahashi",
    roles: ["official", "media", "public_actor"],
    role: "Outgoing mayor (through Dec 14, 2026); civic publisher",
    tags: ["City Council", "Media", "Leadership Burbank", "Chamber"],
    moved: "Mayor 2025-26; lost re-election Nov 2026 but keeps a civic megaphone: writes the Burbank 411 Substack ('opportunities to get involved'). Leadership Burbank '22, former Chamber board member.",
    meet: "Burbank 411 Substack; civic events through Dec 14.",
    src: "https://www.burbankca.gov/tamala-takahashi",
  },
  {
    name: "Nick Schultz",
    roles: ["official", "public_actor"],
    role: "State Assemblymember, AD-44; former Burbank mayor",
    tags: ["Sacramento", "City Council"],
    moved: "Burbank's dominant Sacramento-facing figure: town halls (with AG Bonta, Sept 2026), post-production jobs bills; left the council for the Assembly in 2024.",
    meet: "District town halls; a44.asmdc.org.",
    src: "https://a44.asmdc.org/",
  },
  {
    name: "Justin Hess",
    roles: ["governmental"],
    role: "City Manager — the chief executive",
    tags: ["City Hall"],
    moved: "Runs daily operations and the budget for the council; every department head reports through him. The person staff answer to.",
    meet: "Council meetings (staff table); City Manager's weekly management reports.",
    src: "https://www.burbankca.gov/executive-team",
  },
  {
    name: "Mandip Samra",
    roles: ["governmental"],
    role: "General Manager, Burbank Water and Power",
    tags: ["City Hall", "BWP"],
    moved: "Runs the city-owned utility — the single most distinctive institution in Burbank — through 9.9%/yr electric and 14%/yr water rate steps and the 2040 zero-carbon push.",
    meet: "BWP board meetings; rate-hearing town halls.",
    src: "https://www.burbankwaterandpower.com/",
  },
  {
    name: "Jamie Keyser Thomas",
    roles: ["advocacy", "organizer"],
    role: "CEO, Burbank Chamber of Commerce; TBID board secretary",
    tags: ["Chamber", "Visit Burbank", "Business"],
    moved: "Runs the hub business institution: State of the City luncheon (record 640 attendees, 2025), Governmental Review Committee watching ordinances, candidate forums with Leadership Burbank. Sits on both Chamber and Visit Burbank boards.",
    meet: "Chamber mixers; State of the City.",
    src: "https://www.burbankchamber.org/",
  },
  {
    name: "Albert Hernandez",
    roles: ["advocacy", "organizer"],
    role: "CEO, Home Again LA (BTAC's parent); incoming Chamber board chair",
    tags: ["Chamber", "Nonprofits", "Homelessness"],
    moved: "Leads the merged HALA/BTAC basic-needs operation AND chairs the Chamber board next — a single node bridging the social-services and business networks.",
    meet: "Chamber events; BTAC/HALA volunteer programs.",
    src: "https://www.burbankchamber.org/boardofdirectors",
  },
  {
    name: "Carmenita Helligar",
    roles: ["advocacy"],
    role: "Chamber board chair 2025-27 (Local as Can Bee)",
    tags: ["Chamber", "Business", "Magnolia Park"],
    moved: "Small-business voice chairing the Chamber board through the council transition.",
    meet: "Chamber board events and mixers.",
    src: "https://www.burbankchamber.org/boardofdirectors",
  },
  {
    name: "Michael Cusumano",
    roles: ["funder", "advocacy"],
    role: "Chair, Downtown Burbank Partnership (PBID); Cusumano Real Estate Group",
    tags: ["Downtown", "Real estate", "Business"],
    moved: "Downtown's major property-owning family (2,000+ units, ~1.5M sq ft, the Talaria project) chairing the district that runs downtown's clean/safe programs and festivals — property power and place governance in one seat.",
    meet: "Downtown Partnership events (Wine Walk, Arts Festival).",
    src: "https://www.globest.com/2025/07/10/downtown-burbanks-entertainment-surge-attracting-housing-developments",
  },
  {
    name: "Craig Sherwood",
    roles: ["media", "public_actor"],
    role: "Founder/editor, myBurbank — the de facto paper of record",
    tags: ["Media"],
    moved: "Daily coverage, the BUSD investigations, the Civic Tracker campaign-finance tool, editorial endorsements, and the myBurbank Talks podcast (220+ episodes). The town's information hub.",
    meet: "myburbank.com; the newsletter; the podcast.",
    src: "https://myburbank.com/",
  },
  {
    name: "Fronnie Lewis",
    roles: ["media", "public_actor"],
    role: "Media City Groove — independent blog since 2010",
    tags: ["Media"],
    moved: "The independent second voice: No Kings rally coverage, city hall transitions, no paywall.",
    meet: "mediacitygroove.com.",
    src: "https://mediacitygroove.com/about/",
  },
  {
    name: "Alissandra Valdez",
    roles: ["grassroots", "organizer", "public_actor"],
    role: "Co-founder, Burbank Tenants Union",
    tags: ["Tenants", "Organizing"],
    moved: "Co-founded the decade's most consequential grassroots group — 'instrumental in passing the first renter protection ordinance in the city's history' (New Leaders Council profile).",
    meet: "BTU general meetings (Action Network signup).",
    src: "http://web.archive.org/web/20240416104044/https://www.newleaderscouncil.org/fellow/alissandra-valdez-2024-nlc-los-angeles-fellow/",
  },
  {
    name: "Nancy Klein",
    roles: ["grassroots", "organizer", "public_actor"],
    role: "Organizer, Indivisible CA27 / Stop Avelo campaign",
    tags: ["Organizing", "National politics"],
    moved: "Organized the airport pickets against Avelo's ICE deportation-flight contract; Avelo later announced it would close its Burbank base.",
    meet: "Indivisible CA27 events via Mobilize.",
    src: "https://sites.google.com/view/indivisibleca27/stop-avelo-burbank",
  },
  {
    name: "Jef Vander Borght",
    roles: ["advocacy", "organizer", "public_actor"],
    role: "Former mayor; lead voice, BurbankUSD Watch",
    tags: ["Schools", "Accountability"],
    moved: "Fronts the coalition of former electeds that filed formal complaints against four sitting BUSD trustees (Jan 2026) — currently the sharpest organized voice on school-district governance.",
    meet: "BUSD board meetings; BurbankUSDWatch@gmail.com.",
    src: "https://myburbank.com/?p=157732",
  },
  {
    name: "Dr. Thomas McCoy",
    roles: ["official", "governmental"],
    role: "BUSD Superintendent (from July 1, 2026)",
    tags: ["Schools"],
    moved: "Hired on a four-year contract to lead a district under a LACOE going-concern designation, FCMAT 'high risk' rating, $6M of ongoing cuts, and falling enrollment — a separate government whose crisis is Burbank's biggest institutional story.",
    meet: "BUSD board meetings (1st/3rd Thursdays, streamed).",
    src: "https://www.burbankusd.org/",
  },
  {
    name: "Shanna Warren",
    roles: ["advocacy", "organizer"],
    role: "CEO, Boys & Girls Club of Burbank and Greater East Valley",
    tags: ["Nonprofits", "Youth"],
    moved: "She has led the club for over a decade — already CEO at its 19th annual gala in 2014, which raised over $175,000 — serving Burbank and Greater East Valley youth during out-of-school hours through its main club and school-site programs.",
    meet: "BGC galas and volunteer programs.",
    src: "https://bgcburbank.org/main-club-staff/",
    src2: "https://myburbank.com/boys-and-girls-club-of-burbank-raise-over-175-000-at-19th-gala-event/",
  },
  {
    name: "Tracy Tabb",
    roles: ["grassroots", "organizer", "public_actor"],
    role: "President, Burbank Pride",
    tags: ["LGBTQ+", "Organizing"],
    moved: "Leads the Family Pride in the Park events (2022–2025, growing annually); 2026 edition unconfirmed.",
    meet: "PFLAG Burbank (2nd Mondays) and Pride events.",
    src: "https://lamag.com/news/the-first-annual-burbank-family-pride/",
  },
  {
    name: "Mary Hamzoian",
    roles: ["governmental"],
    role: "Economic Development manager, City of Burbank",
    tags: ["City Hall", "Business"],
    moved: "Runs the Business Concierge program and the 2024-28 economic development strategic plan — the city's front door for business.",
    meet: "City economic development office; Chamber events.",
    src: "https://www.burbankca.gov/web/community-development/economic-development",
  },
  {
    name: "Tony Garibian",
    roles: ["advocacy", "funder"],
    role: "Chair, Burbank Hospitality Association / Visit Burbank (TBID)",
    tags: ["Visit Burbank", "Business", "Hotels"],
    moved: "Chairs the hotel-funded tourism district (≈$1.4M/yr assessment, renewed to 2036) — the hotel industry's seat at the table, now paying Measure C's 12% TOT.",
    meet: "Visit Burbank board meetings (public agendas).",
    src: "https://visitburbank.com/about-visit-burbank/",
  },
  {
    name: "Rosemary Morrison",
    roles: ["official", "public_actor"],
    role: "BUSD board member-elect, Area 3 (Nov 2026)",
    tags: ["Schools"],
    moved: "Won the contested Area 3 seat (50.47%) in the middle of the district's fiscal crisis; joins a board under complaint from the BurbankUSD Watch coalition.",
    meet: "BUSD board meetings.",
    src: "https://results.lavote.gov/text-results/4348",
  },
  {
    name: "David Donahue",
    role: "President, Vision Burbank",
    roles: ["organizer", "public_actor"],
    tags: ["Mobility", "Transit", "Organizing"],
    moved: "He organized the February 27, 2024 rally in front of City Hall against converting Olive Avenue lanes for bus rapid transit, gathering volunteers to make the signs, and was organizing another rally for the March 26, 2024 council meeting. He ran for City Council in November 2026, finishing fourth of thirteen; his campaign site listed him as president of both Vision Burbank and Burbank Fair Housing, and the Burbank Leader reported he co-founded the PAC now filing as 'Don't L.A. My Burbank.'",
    meet: "BRT items at City Council.",
    src: "https://myburbank.com/?p=136106",
    src2: "https://burbank.civictracker.app/elections/2026/committees/csi_4cbb21b3ac2a444c/",
  },
  {
    name: "Eddy Polon",
    role: "Co-founder, Strong Towns Burbank",
    roles: ["advocacy", "organizer", "public_actor"],
    tags: ["Mobility", "Transit", "Development", "Organizing"],
    moved: "He wrote a June 11, 2026 Streetsblog guest editorial urging City Hall to stop resisting the voter-approved bus rapid transit project, writing that \"a small group of us founded Strong Towns Burbank,\" and called readers to the June 30 council meeting. He ran for City Council in November 2026, finishing eighth of thirteen.",
    src: "https://la.streetsblog.org/2026/06/11/guest-editorial-burbank-voters-approved-transit-why-is-city-hall-still-fighting-it",
    src2: "https://burbank.civictracker.app/elections/2026/races/city-council/",
  },
];

export type Org = {
  name: string;
  kind: string;
  /** ontology roles — drive the Who's Who sections; [] = economic actor only */
  roles: ActorRole[];
  tags: string[];
  what: string;
  /** where a newcomer encounters it */
  meet?: string;
  /** a second source, when one citation cannot carry every claim */
  src2?: string;
  /** the public way in, as the group itself publishes it */
  join?: string;
  relations?: Relation[];
  src: string;
};

/**
 * Gatherings (requirements §2, Rule G): recurring spaces — physical or
 * online — where residents organize together. Every entry MUST carry `join`:
 * the public way in, as the group itself publishes it. Online spaces name
 * the specific group, never the platform; public groups only.
 */
export type Gathering = Org & { join: string };

export const ORGS: Org[] = [
  {
    name: "Burbank Tenants Union",
    roles: ["grassroots", "advocacy", "organizer"],
    kind: "Grassroots",
    tags: ["Tenants", "Organizing", "DSA-LA"],
    what: "The most consequential grassroots force of 2024-26: drove the tenant-protection ordinance, the Housing Enforcement Unit, and the rent-cap direction vote; its member Southerland now holds a council seat. Every election cycle it sends City Council candidates a questionnaire; the 2026 version asks about rent caps, a rental registry, just-cause eviction protections, and developer and landlord campaign contributions.",
    join: "Weekly general meetings, Thursdays at 7:30 pm — in person on the 2nd and 4th Thursdays (location sent to the email list), online the other Thursdays, 'for tenants and allies only.' Sign up: https://actionnetwork.org/forms/join-a-burbank-tenants-union-general-meeting/ · burbanktenants@gmail.com",
    src: "https://actionnetwork.org/groups/burbank-tenants-union",
    src2: "https://www.burbanktenants.com/city-council-candidates-26",
  },
  {
    name: "DSA-LA",
    roles: ["advocacy", "organizer"],
    kind: "Political",
    tags: ["DSA-LA", "Organizing"],
    what: "Burbank is its marquee electoral project: endorsed Anthony, Van Gorder, Southerland — now a council majority. No separate Burbank chapter; join via dsa-la.org.",
    src: "https://californiadsa.org/news/burbank-council-race-2024",
  },
  {
    name: "AAGLA (Apartment Assn. of Greater LA)",
    roles: ["advocacy"],
    kind: "Industry",
    tags: ["Real estate", "Tenants"],
    what: "The organized counterweight to the BTU: lobbies council by letter and comment against rent stabilization. Its letters are often the best public record of what the council voted. In 2020 it joined the coalition the Burbank Association of REALTORS formed with the California Apartment Association against that November's rent-control measure, which voters rejected with 64% of the vote.",
    src: "https://members.aagla.org/news/editorial-news-alert-burbank-moves-forward-with-rent-caps-and-other-damaging-policies",
    src2: "https://realtorparty.realtor/homepage/success-story/burbank-association-of-realtors-defeats-threat-of-extreme-rent-control",
  },
  {
    name: "Burbank Chamber of Commerce",
    roles: ["advocacy", "organizer"],
    kind: "Business",
    tags: ["Chamber", "Business"],
    what: "The hub: mixers, the Governmental Review Committee, State of the City, candidate forums, and the best public directory of local organizations.",
    src: "https://www.burbankchamber.org/",
  },
  {
    name: "Downtown Burbank Partnership (PBID)",
    roles: ["funder", "organizer"],
    kind: "Place governance",
    tags: ["Downtown", "Business", "Real estate"],
    what: "Property-based district running downtown's clean/safe programs, Wine Walk, and arts festival; chaired by the district's biggest property owner.",
    src: "https://www.globest.com/2025/07/10/downtown-burbanks-entertainment-surge-attracting-housing-developments",
  },
  {
    name: "Visit Burbank / Burbank Hospitality Association",
    roles: ["funder", "advocacy"],
    kind: "Place governance",
    tags: ["Visit Burbank", "Hotels", "Business"],
    what: "The tourism BID: 1% hotel assessment ≈ $1.4M/yr, renewed to 2036. (FPPC once fined it $5,000 over an unreported $50K Measure B contribution — see economic-power.md.)",
    src: "https://visitburbank.com/about-visit-burbank/",
  },
  {
    name: "Worthe Real Estate Group",
    roles: [],
    kind: "Property",
    tags: ["Real estate", "Studios"],
    what: "With Blackstone/Stockbridge/QuadReal: ~5M sq ft including the Gehry-designed WB headquarters, Burbank Studios, and the Ranch Lot — confirmed as the LA28 Olympics International Broadcast Center. At least 3 of the city's top-10 property-tax producers are Worthe vehicles.",
    src: "https://www.burbankca.gov/newsroom",
  },
  {
    name: "Warner Bros. Discovery → Paramount Skydance",
    roles: [],
    kind: "Employer #1",
    tags: ["Studios"],
    what: "Burbank's largest employer (8,230 jobs, 5% of the city's total). The ~$110B Paramount Skydance acquisition closed Oct 6, 2026 — one owner now holds both WB and Nickelodeon's Burbank operations. The single biggest exposure in the city's economy.",
    src: "https://www.burbankca.gov/documents/d/financial-services/acfr-2025",
  },
  {
    name: "Providence Saint Joseph Medical Center",
    roles: [],
    kind: "Employer #4",
    tags: ["Health care"],
    what: "~431 beds, ~2,542 staff — the biggest non-entertainment private employer, with its own labor politics (March 2026 nurses' strike) and a new CEO named Nov 30, 2026.",
    src: "https://www.providence.org/locations/saint-joseph-medical-center",
  },
  {
    name: "IATSE locals (839 'Animation Guild', 700, 80, West Coast office)",
    roles: ["advocacy", "organizer"],
    kind: "Labor",
    tags: ["Labor", "Studios"],
    what: "Entertainment labor is headquartered in Burbank; Local 700 membership is how council member-elect Southerland introduces himself. The LA Fed and UNITE HERE endorsements moved the 2026 race.",
    src: "https://animationguild.org/",
  },
  {
    name: "BurbankUSD Watch",
    roles: ["grassroots", "advocacy", "organizer"],
    kind: "Accountability",
    tags: ["Schools", "Accountability"],
    what: "Ad hoc coalition of former electeds (incl. twelve past board members' open letter) pressing formal complaints over BUSD governance — the sharpest watchdog operation in town.",
    src: "https://myburbank.com/?p=157732",
  },
  {
    name: "myBurbank",
    roles: ["media"],
    kind: "Media",
    tags: ["Media"],
    what: "The de facto paper of record: daily news, the Civic Tracker money tool, podcast, endorsements. Subscribe first.",
    src: "https://myburbank.com/",
  },
  // ---- Civic Actors research run (research/civic-actors.md; judge-reviewed) ----
  {
    name: "Burbank Association of REALTORS",
    kind: "Industry",
    roles: ["advocacy", "organizer"],
    tags: ["Real estate", "Business", "Tenants"],
    what: "It hired a local campaign coordinator and formed a coalition with the California Apartment Association, the Apartment Association of Greater Los Angeles, and individual apartment owners against the rent-control measure on Burbank's November 3, 2020 ballot. Voters rejected the measure with 64% of the vote, according to the REALTOR Party's February 2021 account.",
    src: "https://realtorparty.realtor/homepage/success-story/burbank-association-of-realtors-defeats-threat-of-extreme-rent-control",
  },
  {
    name: "California Apartment Association",
    kind: "Industry",
    roles: ["advocacy"],
    tags: ["Real estate", "Tenants", "City Council"],
    what: "By its own account, it persuaded the City Council in September 2023 to keep Burbank's existing relocation fees. It also campaigned against the November 2020 rent-control initiative, which it reports defeating.",
    join: "https://caanet.org/join/",
    src: "https://caanet.org/city/burbank/",
  },
  {
    name: "Burbank Fair Housing PAC",
    kind: "Political committee",
    roles: ["advocacy", "organizer"],
    tags: ["Real estate", "Tenants", "City Council"],
    what: "Its website says it stands against rent caps and a rent registry and argues that the state's AB 1482 tenant protections are adequate. It tells supporters how to call in and speak at City Council meetings on rent control. Since 2026 the same committee files as 'Don't L.A. My Burbank'; the Burbank Leader reported it was formed in 2025 by business owner David Donahue, landlord Ronald Bax, and treasurer April Fangio, and its filings show $10,000 from the California Apartment Association's PAC. Our money-in-politics research follows its spending.",
    join: "https://www.burbankfairhousing.com/act",
    src: "https://www.burbankfairhousing.com/",
    src2: "https://burbank.civictracker.app/elections/committees/csi_12ab899b51cd3fd5/",
  },
  {
    name: "YIMBY Law",
    kind: "Pro-housing legal",
    roles: ["advocacy"],
    tags: ["Real estate", "Development"],
    what: "On June 21, 2022, it sued the City of Burbank for blocking the 96-unit Pickwick Gardens condominium project, which it said complied with state law SB 35. It reports that the case settled in December 2022 after Burbank approved a modified project with the same square footage.",
    src: "https://www.yimbylaw.org/press/burbank-lawsuit",
  },
  {
    name: "Abundant Housing LA",
    kind: "Pro-housing advocacy",
    roles: ["advocacy"],
    tags: ["Real estate", "Development"],
    what: "It submitted comments to the state on Burbank's draft 2021-2029 Housing Element. The state housing department's February 1, 2022 review letter to the city says it considered those comments.",
    src: "https://www.hcd.ca.gov/community-development/housing-element/docs/lanburbank2nddraftout020122.pdf",
  },
  {
    name: "YIMBY Action (YIMBY Los Angeles chapter)",
    kind: "Pro-housing advocacy",
    roles: ["advocacy", "organizer"],
    tags: ["Real estate", "City Council", "Organizing"],
    what: "Its YIMBY Los Angeles chapter endorsed Mike Van Gorder for Burbank's at-large council seat in the November 3, 2026 election, saying he \"has an actual vision for a thriving Burbank.\"",
    join: "https://yimbyaction.org/join",
    relations: [{ type: "supports", to: "Mike Van Gorder", src: "https://yimbyaction.org/candidates/mike-van-gorder" }],
    src: "https://yimbyaction.org/candidates/mike-van-gorder",
  },
  {
    name: "Burbank Teachers Association",
    kind: "Labor",
    roles: ["advocacy", "organizer"],
    tags: ["BUSD", "Schools", "Labor", "Organizing"],
    what: "On April 20, 2023, BUSD teachers rallied on the City Hall steps before the school board meeting while the union asked for a 9% salary-schedule increase against the district's 5% offer. By its own November 2025 account, it grew from about 300 to 470 active members, held parent roundtables, and explored a parcel tax to replace state funding at risk.",
    meet: "BUSD Board of Education meetings.",
    src: "https://myburbank.com/?p=123708",
    src2: "https://www.cta.org/educator/posts/burbank-site-structures-that-build-power",
  },
  {
    name: "Burbank Council PTA",
    kind: "Parents",
    roles: ["grassroots", "advocacy", "organizer"],
    tags: ["BUSD", "Schools", "Organizing"],
    what: "It coordinates 16 PTA and PTSA units across Burbank's public schools under the motto \"Every Child. One Voice.\" On January 24, 2026, it hosted its annual Reflections arts ceremony at Luther Middle School.",
    join: "https://www.burbankcouncilpta.org/joinpta",
    src: "https://myburbank.com/burbank-students-shine-at-council-pta-reflections-ceremony-celebrating-creativity-and-belonging/",
  },
  {
    name: "Burbank Arts & Education Foundation",
    kind: "Funder",
    roles: ["funder", "grassroots"],
    tags: ["BUSD", "Schools"],
    what: "It raises money for all of Burbank's public schools. On November 16, 2023, it presented the BUSD Board of Education with $100,026 raised for the district that year.",
    src: "https://myburbank.com/?p=132560",
  },
  {
    name: "Vision Burbank",
    kind: "Grassroots",
    roles: ["grassroots", "advocacy", "organizer"],
    tags: ["Mobility", "Transit", "Organizing"],
    what: "It organized a February 27, 2024 rally in front of City Hall against taking Olive Avenue lanes for Metro's bus rapid transit project, then called a second rally for the March 26, 2024 council meeting.",
    meet: "Rallies in front of City Hall before council votes on the BRT project.",
    src: "https://myburbank.com/?p=136106",
  },
  {
    name: "Strong Towns Burbank",
    kind: "Grassroots",
    roles: ["grassroots", "advocacy", "organizer"],
    tags: ["Mobility", "Transit", "Development", "Organizing"],
    what: "In November 2025 it urged residents to email the council and comment at the November 18 meeting in support of extending the Chandler bike path. In a June 11, 2026 editorial, its co-founder reported more than 100 emails and 45 public comments from supporters of Metro's bus rapid transit project, and called them to the June 30 council meeting.",
    join: "Its email campaigns invite readers to subscribe and to join a future meeting: https://mailchi.mp/d28de3359a06/chandler-extension",
    src: "https://la.streetsblog.org/2025/11/17/this-week-in-livable-streets-476",
  },
  {
    name: "Walk Bike Burbank",
    kind: "Grassroots",
    roles: ["grassroots", "advocacy"],
    tags: ["Mobility", "Organizing"],
    what: "It began as a group of cyclists pushing a stalled section of the Burbank Channel Bike Path; members canvassed the neighborhood and urged residents to tell council members where they stood. The path was completed in February 2021.",
    join: "Contact form: https://walkbikeburbank.org/?page_id=16",
    src: "https://walkbikeburbank.org/?p=1840",
  },
  {
    name: "Building Bridges Coalition (#BRTforBurbank)",
    kind: "Grassroots",
    roles: ["advocacy", "organizer"],
    tags: ["Mobility", "Transit"],
    what: "Its campaign site asks residents to email council members \"in support of safe, green, rapid transit in Burbank\" and to join its list for updates on the BRT project. We found no dated meeting or event.",
    join: "Email sign-up on https://sites.google.com/view/brtforburbank/home",
    src: "https://sites.google.com/view/brtforburbank/home",
  },
  {
    name: "Magnolia Park Merchants Association",
    kind: "Business",
    roles: ["advocacy", "organizer"],
    tags: ["Magnolia Park", "Business", "Development"],
    what: "Magnolia Park merchants founded it as a nonprofit in 2014, and it offers members business advocacy with the City of Burbank about the district's future. It also runs a newsletter that reaches about 2,400 people and gives members discounted Holiday in the Park registration.",
    join: "$150-a-year membership via the application linked from https://www.visitmagnoliapark.com/merchants",
    src: "https://www.visitmagnoliapark.com/merchants",
  },
  {
    name: "Burbank for Quiet Skies",
    kind: "Grassroots",
    roles: ["grassroots", "advocacy"],
    tags: ["Airport", "Environment"],
    what: "It presented to the Southern San Fernando Valley Airplane Noise Task Force, the joint body set up by the Hollywood Burbank and Van Nuys airports, at its January 2020 meeting. We found no later activity and no public way to join.",
    src: "https://www.lawa.org/news-releases/2020/vny-news-release-005",
  },
  {
    name: "Burbank Historical Society",
    kind: "Civic heritage",
    roles: ["grassroots", "organizer"],
    tags: ["History", "Community"],
    what: "It runs the Gordon R. Howard Museum at 1100 West Clark Avenue and a public program series there. Talks are scheduled from October 2026 through January 2027.",
    join: "https://www.burbankhistoricalsoc.org/membership",
    src: "https://www.burbankhistoricalsoc.org/public-events",
  },
  {
    name: "Burbank Noon Rotary",
    kind: "Service club",
    roles: ["grassroots", "organizer", "funder"],
    tags: ["Service", "Organizing"],
    what: "Chartered nearly 100 years ago, it has funded local projects including the Providence St. Joseph urgent care, BUSD's Teachers of Excellence program, and a refrigerator for the Burbank Temporary Aid Center. On July 8, 2026, nearly 30 volunteers labeled soaps for 20 Burbank hotels to raise awareness of human trafficking.",
    meet: "Tuesdays at noon at VFW Post 8310 (USS Gudgeon Ship), 1006 Magnolia Blvd; an evening mixer replaces one noon meeting a month, and a satellite club meets 2nd and 4th Tuesdays at 4:30 pm at the Capital Grille.",
    join: "\"Join us for lunch!\" Membership info: https://www.burbanknoonrotary.org/page/join-the-club",
    src: "https://www.burbanknoonrotary.org",
  },
  {
    name: "Kiwanis Club of Burbank",
    kind: "Service club",
    roles: ["grassroots", "organizer"],
    tags: ["Service", "Schools", "Organizing"],
    what: "It sponsors Key Clubs at five Burbank high schools and Builders Clubs at John Muir and Jordan middle schools, and supports the Burbank Temporary Aid Center and a weekly senior nutrition program. It held a golf-ball adoption fundraiser at Ralph Foy Park on November 7, 2026.",
    meet: "Wednesdays at noon, Burbank Community YMCA.",
    join: "\"Join us any Wednesday at noon at the Burbank Community YMCA.\" Application: https://www.burbankkiwanis.org/join-now/",
    src: "https://www.burbankkiwanis.org/about-us/",
  },
  {
    name: "Burbank Temporary Aid Center (BTAC)",
    kind: "Basic needs",
    roles: ["grassroots", "organizer"],
    tags: ["Service", "Mutual aid"],
    what: "It runs a food pantry and client-intake services that rely on volunteers for intake, pantry stocking, data entry, and bookkeeping. Burbank's Noon Rotary and Kiwanis both list it among the work they support.",
    join: "Volunteer listing: https://www.givegab.com/nonprofits/burbank-temporary-aid-center/opportunities/volunteer-with-the-burbank-temporary-aid-center",
    src: "https://www.givegab.com/nonprofits/burbank-temporary-aid-center/opportunities/volunteer-with-the-burbank-temporary-aid-center",
  },
];

/**
 * Gatherings — admitted under Rule G only (design/civic-actors-requirements.md
 * §3): each entry carries the public join path as the group itself publishes
 * it. Populated from the judged civic-actors research run.
 */
export const GATHERINGS: Gathering[] = [];

/**
 * Organized-voice contacts per daily-brief lane (requirements §5, owner
 * decision 2026-12-11): a docket item also offers the organized voices on the
 * issue, balanced where contested. Populated from the judged research run.
 */
export const LANE_VOICES: Record<string, { label: string; href: string; note?: string }[]> = {
  election: [
    { label: "BTU candidate questionnaire", href: "https://www.burbanktenants.com/city-council-candidates-26", note: "tenants' side" },
    { label: "Burbank Fair Housing PAC", href: "https://www.burbankfairhousing.com/act", note: "owners' side · files as 'Don't L.A. My Burbank'" },
  ],
  money: [
    { label: "Burbank Chamber of Commerce", href: "https://www.burbankchamber.org/", note: "Governmental Review Committee" },
  ],
};

/**
 * Voices that only fit a topic, not a whole lane: matched against an item's
 * own title and detail so a tenants-vs-owners pair never shows on a transit
 * or airport item (requirements §6 — mismatched routing is a defect).
 */
export const TOPIC_VOICES: { pattern: string; voices: { label: string; href: string; note?: string }[] }[] = [
  {
    pattern: "rent|tenant|eviction|housing",
    voices: [
      { label: "Burbank Tenants Union", href: "https://www.burbanktenants.com/support-us", note: "tenants' side · weekly Thursday meetings" },
      { label: "California Apartment Association", href: "https://caanet.org/city/burbank/", note: "apartment owners' side" },
    ],
  },
  {
    pattern: "busd|school",
    voices: [
      { label: "Burbank Teachers Association", href: "https://www.cta.org/educator/posts/burbank-site-structures-that-build-power", note: "the teachers' union" },
      { label: "BurbankUSD Watch", href: "mailto:BurbankUSDWatch@gmail.com", note: "the organized watchdog" },
    ],
  },
];
