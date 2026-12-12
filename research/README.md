# Burbank Civic Research

Deep-dive research on Burbank, California — its government, finances, plans, civic ecosystem, and community life — compiled to drive a public dashboard ("state of the government") and a get-involved guide.

**Researched: December 4, 2026; revised in dated runs since.** All documents cite sources inline, preferring primary sources (city documents, county election results, agency filings). Claims that could not be verified are marked **(unverified)** in place — nothing is invented to fill gaps.

## Versioning

The research is versioned in three layers, from coarse to fine:

1. **Dated revision notes in each document.** Every document ends with a
   "Revisions" section: one dated line per substantive change. Corrections
   are made in place and dated, as the Trust page promises.
2. **Dataset datelines.** Each dataset the site serves declares an `asOf`
   dateline and an update trigger in `src/lib/temporal.ts` (the "temporal
   contract"). A research run that touches a dataset bumps its dateline the
   same day.
3. **Git.** The repository is public, every research page links its own
   file's commit history ("full history ↗"), and each research run is
   tagged `research-YYYY-MM-DD`.

**Cadence.** Live feeds (meetings, news, outages, election nights) refresh
themselves every 15–30 minutes. The curated research updates in two ways:
event-driven runs when something lands (an election is certified, a budget
adopted, a major vote taken), and a **nightly automated run**
([design/nightly-run.md](../design/nightly-run.md)) that records documented
events, re-verifies the ~3 stalest citations per night (full rotation
roughly quarterly), and appends to [changelog.md](changelog.md). Mechanical
freshness lands directly; anything touching a named person or group goes
through a judge and an independent adversarial reviewer, then a pull
request the owner approves. Who's Who is additive by default: a test-
enforced roster manifest means no entry disappears without a dated, cited
removal record, and the civic calendar's year wheel is a stable layer no
automated run edits.

## The documents

| Document | What it covers |
|---|---|
| [history.md](history.md) | History of Burbank: Tongva homeland and ranchos → Dr. David Burbank → 1887 boom → 1911 incorporation → municipal utility (1913) → Warner Bros./Disney/NBC → Lockheed and the Skunk Works → sundown-town history and the 2020 apology → airport fight → modern politics. Closes with "Personalities who shaped Burbank." |
| [government.md](government.md) | Who runs Burbank as of Dec 2026: charter/council-manager structure, the full council (including the Nov 3, 2026 election results and the Dec 14 transition), elected Clerk/Treasurer, City Manager and every department head, the boards/commissions (22 bodies catalogued — 18 city + 4 regional; the city's own handbook count is 23) and how to get appointed, what's unique (BWP, ONE Burbank fiber, airport JPA, BurbankBus, own police/fire), related governments (BUSD, county, state/federal reps), and exactly how decisions get made (meetings, Brown Act, public comment, ordinances). |
| [finances.md](finances.md) | The money: ~$1.0B all-funds / $282M General Fund budget (FY 2026-27), the **$2.7M structural deficit** projected "through at least 2031," what the city did about it, **Measure C** (TOT 10%→12%, passed 79% Nov 2026, effective Jan 1, 2027), ballot-measure history (Measures T & P 2018, RC 2020), audited fiscal health (reserves, $439M pension UAL, bond ratings, no governmental bonded debt), BWP finances and 2026–27 rate hikes, infrastructure backlog, and where all the money documents live. |
| [plans-elections.md](plans-elections.md) | What Burbank plans to do and who voters chose to steer it: Burbank2035 and its piecemeal updates, the certified Housing Element (RHNA 8,772) and opportunity-site rezoning, four specific plans in progress, major projects (the $1.3B airport terminal that opened Oct 13, 2026; studio projects; new Central Library), mobility (Metro BRT and the Olive Ave litigation), BWP's 2040 zero-carbon target, council priorities, economic development — plus full Nov 2026 election results, winners' agendas, Measures C/CC/CD, mechanics, and turnout. |
| [performance.md](performance.md) | How well the government is doing and how well that's tracked. Findings: clean audits, ISO Class 1 fire, PCI 73 streets, 99.997% grid reliability, ~9-in-10 resident satisfaction (2022) — but no public KPI dashboard, no independent auditor, once-a-decade surveys, unpublished 311 stats. Separately labeled analysis section names the holes and cheap fixes; includes how a citizen audits the city (CPRA, campaign finance, meeting archives). |
| [civic-ecosystem.md](civic-ecosystem.md) | Who participates and how: the Burbank Tenants Union (the decade's most consequential grassroots force), DSA-LA's Burbank project, Indivisible CA27 (no "Indivisible Burbank" exists), LWV, Democratic Club, Chamber of Commerce and Leadership Burbank, PBID/TBID, service clubs, BUSD-accountability coalition, named public activists, the local media map (myBurbank first), online spaces, and how engagement actually works — including a newcomer's 90-day tune-in plan. |
| [community-life.md](community-life.md) | How to plug in socially: the real event calendar (Holiday in the Park — the Nov 20, 2026 Magnolia Blvd event; Mayor's Tree Lighting; Wine Walk; new Celebrate Burbank parade; drone-show July 4; Starlight Bowl's return), the famous unofficial Halloween yard-haunt streets (125-stop community Haunt Map), farmers market, community gardens, a very active three-branch library with a new Central Library in design, third spaces (lodges, theatres, Flappers, congregations, Woodbury, queer community/PFLAG/Burbank Pride), everyday hubs (Porto's), and the parks system. |
| [demographics.md](demographics.md) | Who lives here — the base layer under the politics: population flat since 2020 (DOF series), **56.7% renter households**, owner median income $140k vs renter $71k, median rent ~$2,192 with **59.4% of renters rent-burdened**, median home value $1.09M, poverty 10.7%, race/ethnicity and the ~30% foreign-born share, housing-unit growth vs RHNA, and the homeless-count series with its city-vs-LAHSA measurement discrepancy spelled out. |
| [economic-power.md](economic-power.md) | Who holds economic power: the ACFR principal-employers table (WBD 8,230 jobs → Paramount Skydance close Oct 6, 2026; Disney; airport; Providence 2,542), top property-tax producers, $33.4B assessed valuation, the Worthe/Cusumano real-estate positions, office vacancy ~21.9% vs Magnolia Park's 0.48%, soundstage economics, the TBID/PBID money, and the LA28 International Broadcast Center. |
| [busd.md](busd.md) | The schools crisis at the separate-agency district: FCMAT **HIGH fiscal risk**, the county's "lack of going concern" designation (Jan 2026) and appointed fiscal expert, $6.0M ongoing cuts (March 2026), enrollment sliding to ~13,820, 89% of unrestricted spending on salaries, the Tabet felony case (presumed innocent), the Nov 2026 Area 3 result, and the Dec 15, 2026 first-interim test. |
| [outcomes-risk.md](outcomes-risk.md) | Measured outcomes, not narratives: FBI NIBRS crime series 2022-25 (violent peaked 2024 at 409; property now below the legacy 2019 level), 2025 clearance highs, rates vs CA/US, **RHNA delivery 20.6%** with income-tier breakdown, Very High fire zone acreage (3,565), FAIR Plan policy growth **+236%**, the soft-story ordinance clock, Verdugo fault, URM retrofit complete, and BWP grid hardening. |
| [records-texture.md](records-texture.md) | The adversarial record and the community's own voice: audit finding 2024-001 read in full (~$9M grant misbooking), the 2015 State Controller RDA findings, claims paid $11.6M, the litigation docket (Metro BRT; CVRA settled), no grand-jury focus in a decade, no internal auditor, the biggest public-comment nights (sanctuary 75 speakers; rent cap's 3 a.m. session; Flock/ICE), r/Burbank themes (no usernames), ANCA-Burbank and Armenian civic life, Burbank Housing Corp, and the definitive no-neighborhood-associations finding. |
| [money-politics.md](money-politics.md) | Who funded the 2026 election, from the actual eFile filings: the **$500 local contribution limit**, 12 candidates' ≈$271k, the landlord committee "Don't L.A. My Burbank" (ex-Burbank Fair Housing PAC, ≈$163.6k in, CAA PAC's $10k = the cycle's largest gift), union IEs (~$31k fire, ~$20k police) that all backed losers, the DSA winners' ~$1.10-per-vote campaigns, self-loans, zero measure committees, the 2024 record $630k PAC cycle, and city labor-cost context ($249M total comp 2024). |
| [benchmarks.md](benchmarks.md) | Burbank vs Glendale, Pasadena, Santa Monica, Torrance — FY 24-25 State Controller actuals with the arithmetic shown: spending/police/debt/pension per capita (Burbank: $0 governmental bonded debt, lowest of five; pensions ~75.4% funded = CalPERS-typical), staffing ratios, property-tax share (~18.5¢ on the dollar), turnout ≥54.4%, TOT and sales-tax rate tables — including the **11.00% sales-rate correction** superseding finances.md. |
| [civic-actors.md](civic-actors.md) | The organized voices and collective life of Burbank, from the December 11, 2026 judged research run: who's organized on each side of housing, transit, and schools, the service clubs and aid networks residents act through, each group's published join path, the holds and rejections, and the balance gaps named honestly. Admission follows the published standard at /trust/who-gets-named. |
| [data-feeds.md](data-feeds.md) | Engineering reference for the dashboard: every live feed tested with HTTP results. Burbank is on **Granicus** (not PrimeGov — that portal no longer resolves); confirmed working: Granicus agenda/minutes RSS, LA County election JSON, BWP outage JSON, BurbankBus GTFS-RT, NWS weather, YouTube/myBurbank/Google News RSS, Open-Meteo AQI, plus county/state data APIs. burbankca.gov itself (and BPD, permits, NetFile, airport, EMMA) blocks bots — citizen access paths documented for each. |

## Cross-cutting synthesis

1. **A transition moment.** The November 3, 2026 election re-elected Nikki Perez and elected Mike Van Gorder and Nolan Southerland; sitting Mayor Tamala Takahashi lost and Vice Mayor Zizette Mullins retired. With Konstantine Anthony, the new council seated **December 14, 2026** gives DSA members a majority — reported by the Burbank Leader as the first DSA-member majority on any U.S. city council (LAist: "first on the West Coast"). Expect movement on rent stabilization/tenant protections — the issue the Burbank Tenants Union spent 2024–2026 forcing onto the agenda.
2. **Money: strong stock, weak flow.** Reserves are full ($178.8M audited GF balance), debt is light, but recurring costs (pensions above all) outrun recurring revenue by ~$2.7M/yr. Voters answered with Measure C (hotel tax to 12%, ~79% yes, ~$3M/yr) — the shortfall and the fix the user asked about.
3. **Self-sufficiency is the identity.** Burbank owns its grid, water, fiber network, transit, police, fire, libraries, golf course, amphitheater, and a third of its airport. That's rooted in 1913 bond votes and remains the single most distinctive fact about the city.
4. **Performs well, proves it poorly.** Clean audits and high service quality, but thin measurement: no KPI dashboard, no independent auditor, decade-gap surveys. Accountability has come mostly from outside (HCD, CVRA plaintiffs, Metro).
5. **Civic life is dense and legible.** myBurbank is the town square; the Tenants Union, Chamber, DSA-LA, LWV, service clubs, and the commission pipeline are the levers; Magnolia Park and Downtown each run a festival calendar; the library system punches above its weight.

## Known discrepancies & items to re-verify

- **Election figures are the county's certified final results.** The LA County Registrar-Recorder certified the Nov 3, 2026 election on **November 27, 2026** ([certification release](https://content.lavote.gov/docs/rrcc/documents/22-20261127_certified-results.pdf); countywide turnout 53.89%); the Board of Supervisors declared the election concluded Dec 1, 2026. Earlier drafts of these documents called the Nov 27 figures a "semi-final update" awaiting a ~Dec 8 certification — that was wrong (corrected Dec 4, 2026 after adversarial review); Dec 8 is the City Council meeting expected to *accept* the certified results. State/federal race percentages differ slightly between documents (different count dates) — government.md uses the certified Nov 27 figures.
- **Dec 14, 2026 reorganization** (new mayor/vice mayor) happens after the research date — unknown as of writing.
- civic-ecosystem.md §1 was drafted against an earlier count (Southerland +481) than government.md/plans-elections.md (Nov 27 figures); outcomes agree.
- FY 2026-27 budget adoption date appears as June 2, 2026 (staff report, finances.md) and June 3, 2026 (one city news item, plans-elections.md A.7).
- Rent-cap ordinance status after the Oct 2025 3–1 direction vote: not confirmed.
- Burbank Pride 2026: unconfirmed; burbankpride.org 404'd.
- See each document's flagged **(unverified)** items for the rest.

## Provenance: archived captures actually read

`burbankca.gov` (and several other city sites) return 403 to automated tools, so the research read city PDFs via Internet Archive captures of the city's own URLs. The citations in the documents point at the live city URLs (what a citizen should open); the exact captures read are recorded here so every figure can be re-found verbatim:

| Document read | Wayback capture |
|---|---|
| ACFR FY 2024-25 | [20261003065855](http://web.archive.org/web/20261003065855/https://www.burbankca.gov/documents/d/financial-services/acfr-2025) |
| PAFR FY 2024-25 | [20261003071006](http://web.archive.org/web/20261003071006/https://www.burbankca.gov/documents/d/financial-services/fy-24-25-pafr) |
| FY 26-27 budget staff report (June 2, 2026) | [20260617065017](http://web.archive.org/web/20260617065017/https://www.burbankca.gov/documents/d/guest/staff-report-budget-public-hearing-fy-2026-27-final) |
| Attachment 6 — GF budget matrix FY 26-27 | [20260617062120](http://web.archive.org/web/20260617062120/https://www.burbankca.gov/documents/d/guest/attachment-6-gf-budget-matrix-public-hearing-fy-2026-27) |
| FY 25-26 budget staff report | [20250523100604](http://web.archive.org/web/20250523100604/https://www.burbankca.gov/documents/d/city-clerks-office/staff-report-budget-public-hearing-fy-2025-26-cco-edits-updated-final) |
| FY 25-26 budget matrix (Attachment 6) | [20250523100213](http://web.archive.org/web/20250523100213/https://www.burbankca.gov/documents/d/city-clerks-office/attachment-6-matrix-public-hearing-fy-25-26) |
| FY 25-26 adopted budget (complete) | [20260307093923](http://web.archive.org/web/20260307093923/https://www.burbankca.gov/documents/d/financial-services/fy-2025-26-adopted-budget_complete) |
| FY 26-27 proposed budget (complete) | [20261003084744](http://web.archive.org/web/20261003084744/https://www.burbankca.gov/documents/d/financial-services/proposed-budget-fy-26-27-complete) |
| Resolution 26-29,718 (Measure C) | [20260810101131](http://web.archive.org/web/20260810101131/https://www.burbankca.gov/documents/d/city-clerks-office/26-29-718) |
| Measure C explainer (tot-measure) | [20261019012804](http://web.archive.org/web/20261019012804/https://www.burbankca.gov/tot-measure) |
| Internal-control report (GAS), Jan 13, 2025 | [20250716103650](http://web.archive.org/web/20250716103650/https://www.burbankca.gov/documents/d/financial-services/city-of-burbank-report-on-ic-gas-final-01-13-25) |
| Audit communication letter | [20260308010057](http://web.archive.org/web/20260308010057/https://www.burbankca.gov/documents/d/financial-services/city-of-burbank-audit-communication-letter) |
| Executive team page (names) | [20261107012832](http://web.archive.org/web/20261107012832/https://www.burbankca.gov/executive-team) |
| $100k+ earnings disclosure (2024) | [20260308012640](http://web.archive.org/web/20260308012640/https://www.burbankca.gov/documents/d/management-services/2024-earnings-for-website-100k-employees) |
| Nov 3, 2026 election page (City Clerk) | [20260714230314](http://web.archive.org/web/20260714230314/https://www.burbankca.gov/web/city-clerks-office/november-3-2026-general-municipal-election) |
| Van Gorder candidate statement | [20261007054930](http://web.archive.org/web/20261007054930/https://www.burbankca.gov/documents/d/city-clerks-office/van-gorder_candidate-statement-2026) |
| BRT preliminary-injunction ruling | [20261019094111](http://web.archive.org/web/20261019094111/https://www.burbankca.gov/documents/d/community-development/court-s-ruling-on-the-preliminary-injunction-1) |
| City homelessness page | [20261004213643](http://web.archive.org/web/20261004213643/https://www.burbankca.gov/homelessness) |
| BPD crime statistics page | [20251021150605](http://web.archive.org/web/20251021150605/https://www.burbankpd.org/crime-information/crime-statistics/) |

(Captures recovered from the research session's own fetch logs, Dec 4, 2026. Live-feed responses captured the same night are checked into `src/lib/__fixtures__/` and exercised by `npm test`.)

## Events to watch (updating the dashboard later)

- Dec 8, 2026: City Council meeting (joint with the Housing Authority) expected to accept the certified election results — certification itself happened Nov 27, 2026
- Dec 14, 2026: council swearing-in and mayor/vice mayor selection
- Dec 2026: council resolution accepting Measure C results (TOT 12% effective Jan 1, 2027)
- Jan 2027: council goal-setting; new council's first priorities
- Spring 2027: budget study sessions (proposed budget ~April 30, hearings May, adoption early June)
- 2027: specific-plan adoption votes (Downtown TOD, Media District, Golden State, Rancho); Metro BRT litigation; old airport terminal demolition
