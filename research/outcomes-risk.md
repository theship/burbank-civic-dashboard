# Quantified Outcomes & Risk — Crime Trends, Housing Delivery (RHNA), and Physical Risk/Resilience in Burbank

**Abstract.** This document puts numbers behind three questions the rest of the corpus raised but did not quantify: *Is crime rising or falling?* (answer: NIBRS-era violent crime rose 2022–2024 and turned down in 2025; property crime peaked in 2023 and in 2025 fell below 2019 — but the 2021–22 reporting-system change poisons naive comparisons), *Is Burbank delivering housing against its 8,772-unit RHNA?* (answer: 1,806 units permitted — 20.6% of target — with more than 60% of the planning period elapsed; lower-income delivery is at 16.5%), and *How exposed is the city physically?* (3,565 acres in a Very High Fire Hazard Severity Zone after CAL FIRE's March 2025 remap; a Mw 6.0–6.8-capable reverse fault under the city; FAIR Plan policies in hillside ZIPs roughly tripling to quadrupling since 2022; and a city that — unusually — has *finished* its unreinforced-masonry retrofit program and *started* a mandatory soft-story program). Facts are cited inline; analysis is labeled. Every machine query below was run on 2026-12-04/05 (UTC) with a plain HTTP GET and a generic User-Agent.

**Researched: 2026-12-04**

> **Access note:** `burbankpd.org` and `burbankca.gov` serve 403 challenges to automated clients (see [data-feeds.md](data-feeds.md) §2, §6), so Burbank PD's own monthly NIBRS PDFs could not be machine-read; the FBI Crime Data Explorer's public JSON endpoints — which answered plain GETs with no API key — are used as the primary machine source for crime, cross-checked against the LA Almanac's California DOJ tabulation. Housing figures come straight from HCD's datasets on data.ca.gov (CKAN API). Where a claim rests on a search snippet rather than a read document it is flagged **(unverified)**.

---

## 1. FINDINGS — Crime trends, 2019–2025

### 1.1 The reporting break you must understand first

Burbank PD switched from the FBI's legacy Summary Reporting System (SRS) to **NIBRS with a start date of December 1, 2021** (per the FBI Crime Data Explorer agency record for ORI **CA0191200**, [agency endpoint](https://cde.ucr.cjis.gov/LATEST/agency/byStateAbbr/CA), fetched 2026-12-04) [primary record]. Consequences:

- **2021 is a hole.** Only December 2021 exists in the federal series (11 months missing). Any "2021" figure for Burbank from an aggregator is suspect.
- **2019–2020 and 2022–2025 are not directly comparable.** NIBRS counts up to 10 offenses per incident and drops SRS's hierarchy rule (which counted only the most serious offense per incident). The city itself warns that NIBRS "may give the appearance that crime has increased when that may not be the case" ([city newsroom: "The Burbank Police Department is improving crime measurement and reporting"](https://www.burbankca.gov/newsroom/-/newsdetail/20124/the-burbank-police-department-is-improving-crime-measurement-and-reporting)) [primary record]. The jump visible from 2020 to 2022 in every table below is partly real and partly definitional; the honest statement is that **the NIBRS-era trend (2022→2025) is the only clean within-series trend**, and it shows violent crime peaking in 2024 and property crime peaking in 2023.

### 1.2 The series (FBI Crime Data Explorer, agency CA0191200)

All figures fetched 2026-12-04 from the CDE's public summarized endpoints, e.g. `https://cde.ucr.cjis.gov/LATEST/summarized/agency/CA0191200/violent-crime?from=01-2019&to=12-2025&type=counts` (same pattern for `property-crime` and sub-offenses; no API key was required for these GETs) [primary record]. Monthly values summed to calendar years. Rates are per 100,000 as computed by CDE.

**Violent crime (offenses known):**

| Year | Burbank count | Burbank rate /100k | California rate | US rate |
|---|---|---|---|---|
| 2019 | 189 | 182.2 | 440.7 | 381.0 |
| 2020 | 174 | 169.9 | 442.1 | 399.3 |
| 2021 | (Dec only: 21) | — | — | — |
| 2022 | 317 | 306.2 | 502.8 | 398.1 |
| 2023 | 371 | 362.5 | 526.7 | 385.5 |
| 2024 | 409 | 403.4 | 478.4 | 363.4 |
| 2025 | 350 | 340.8 | 435.3 | 329.8 |

**Property crime (offenses known):**

| Year | Burbank count | Burbank rate /100k | California rate | US rate |
|---|---|---|---|---|
| 2019 | 2,621 | 2,526.6 | 2,349.5 | 2,109.0 |
| 2020 | 2,483 | 2,424.4 | 2,168.7 | 1,955.3 |
| 2021 | (Dec only: 268) | — | — | — |
| 2022 | 2,850 | 2,753.2 | 2,387.2 | 1,998.0 |
| 2023 | 3,297 | 3,221.5 | 2,373.2 | 1,949.9 |
| 2024 | 3,110 | 3,067.8 | 1,992.9 | 1,766.0 |
| 2025 | 2,521 | 2,455.1 | 1,823.3 | 1,551.9 |

**Selected sub-offenses (counts, same source):**

| Offense | 2019 | 2020 | 2022 | 2023 | 2024 | 2025 |
|---|---|---|---|---|---|---|
| Homicide | 1 | 1 | 1 | 0 | 2 | 0 |
| Robbery | 54 | 48 | 82 | 109 | 96 | 67 |
| Aggravated assault | 123 | 113 | 213 | 242 | 287 | 271 |
| Burglary | 299 | 293 | 275 | 346 | 346 | 285 |
| Motor vehicle theft | 211 | 301 | 293 | 313 | 298 | 245 |

**Direction, stated carefully:** within the NIBRS era, violent offenses rose 2022→2024 (+29%) and fell 14% in 2025; property offenses peaked in 2023 and fell 24% by 2025 — 2025's property count (2,521) is *below* the 2019 SRS-era count (2,621) despite NIBRS's more generous counting, which is a genuinely good sign. Aggravated assault is the one violent category that stayed near its peak in 2025. Robbery and motor vehicle theft fell sharply in 2025.

### 1.3 Clearances

The same CDE endpoints return clearances. Same-year clearance ratios (clearances ÷ offenses known — a standard approximation; clearances booked in a year can clear prior-year offenses):

| Year | Violent clearance | Property clearance |
|---|---|---|
| 2019 | 122/189 ≈ 65% | 533/2,621 ≈ 20% |
| 2022 | 198/317 ≈ 62% | 593/2,850 ≈ 21% |
| 2023 | 219/371 ≈ 59% | 854/3,297 ≈ 26% |
| 2024 | 270/409 ≈ 66% | 991/3,110 ≈ 32% |
| 2025 | 251/350 ≈ 72% | 964/2,521 ≈ 38% |

Burbank's 2025 clearance *rates* (CDE: violent 244.4 cleared per 100k vs 340.8 offenses per 100k) run well above the California average (198.1 cleared vs 435.3 offenses) [primary record]. A small department with rising clearance ratios on both categories is a defensible dashboard metric — with the same-year-ratio caveat attached.

### 1.4 Cross-checks against other tabulations

- **LA Almanac (California DOJ / OpenJustice data), 2025:** Burbank 352 violent crimes (3.3 per 1,000), 2,512 property crimes (23.8 per 1,000); comparisons: Glendale 2.2 / 17.8, Pasadena 4.1 / 22.3, Santa Monica 6.0 / 38.8, LA County overall 5.4 / 22.4 per 1,000 ([laalmanac.com/crime/cr03.php](https://www.laalmanac.com/crime/cr03.php), fetched 2026-12-04) [aggregator, of a primary record]. The CA DOJ figures (352/2,512) sit within 1% of the FBI CDE figures (350/2,521) — the two independent pipelines agree.
- **Burbank's own publication:** BPD posts monthly "CDOJ Stats" PDFs plus year-end PDFs for 2022, 2023, 2024 on [burbankpd.org/crime-information/crime-statistics](https://www.burbankpd.org/crime-information/crime-statistics) (verified via the Wayback Machine's October 21, 2025 snapshot of the page; the PDF files themselves are not archived and the live site 403s bots — see §7) [primary record, catalogued not read].
- **Press:** a Burbank Leader piece reported an 18% increase in aggravated assaults in 2023 vs 2022 **(unverified — search snippet; the article URL now redirects to the Leader's homepage)** [press]. CDE's figures show +13.6% (213→242) for aggravated assault 2022→2023; the direction matches.

**Population note:** CDE's implied denominator for Burbank in 2025 is ≈102,700 (350 offenses ÷ 340.8 per 100k).

---

## 2. FINDINGS — Housing delivery vs. RHNA

### 2.1 The official scoreboard (HCD's own progress table)

Queried 2026-12-04 from HCD's **6th Cycle RHNA Progress Report** on data.ca.gov (CKAN resource `1e80a9cf-724c-432d-8374-e9708a6a92dc`, last modified 2026-12-04 — i.e., current through the 2025 APR cycle), via `https://data.ca.gov/api/3/action/datastore_search?resource_id=1e80a9cf-724c-432d-8374-e9708a6a92dc&q=Burbank` [primary record]:

| Income category | RHNA target | Units permitted (10/15/2021 → latest APR) | % of target |
|---|---|---|---|
| Very low income | 2,553 | 277 | **10.8%** |
| Low income | 1,418 | 377 | **26.6%** |
| Moderate income | 1,409 | 154 | **10.9%** |
| Above moderate | 3,392 | 998 | **29.4%** |
| **Total** | **8,772** | **1,806** | **20.6%** |

The planning period is 10/15/2021–10/15/2029. As of this research date (Dec 2026), **~64% of the cycle has elapsed and 20.6% of the obligation has been permitted**; the combined lower-income categories (very low + low: 3,971 units) stand at **654 permitted = 16.5%**. To hit 8,772 by October 2029, Burbank would need to permit ≈6,966 more units in under three years — roughly 2,400/year against a best-ever year of ~840 (below).

### 2.2 Permits by calendar year (HCD APR Table A2, building-permit columns)

Aggregated 2026-12-04 by SQL against the APR Table A2 datastore (resource `fe505d9b-8c36-42ba-ba30-08bc4f34e022` in the [Housing Element APR dataset](https://data.ca.gov/dataset/housing-element-annual-progress-report-apr-data-by-jurisdiction-and-year)), summing deed-restricted + non-deed-restricted building-permit units for `JURIS_NAME = 'BURBANK'` (very-low here includes acutely-low and extremely-low) [primary record]:

| Calendar year | Very low | Low | Moderate | Above mod | Total |
|---|---|---|---|---|---|
| 2018 | 0 | 20 | 6 | 35 | 61 |
| 2019 | 0 | 51 | 11 | 53 | 115 |
| 2020 | 0 | 44 | 12 | 140 | 196 |
| 2021 | 3 | 150 | 32 | 199 | 384 |
| 2022 | 0 | 116 | 94 | 630 | 840 |
| 2023 | 0 | 136 | 30 | 159 | 325 |
| 2024 | 151 | 66 | 16 | 130 | 363 |
| 2025 | 126 | 59 | 14 | 85 | 284 |

Reading: production peaked in 2022 (dominated by above-moderate projects), fell by more than half after, and 2025 was the weakest year of the cycle. The bright spot is that **2024–2025 delivered the cycle's only meaningful very-low-income production (277 units)** — consistent with specific affordable projects coming through the pipeline rather than broad-based production. (The calendar-year sums do not exactly equal HCD's cycle total because the cycle starts mid-October 2021; both are HCD's own data. APR data is self-reported by the city and not independently verified by HCD, per the dataset's notes.)

Context from the corpus: HCD found the Housing Element compliant in October 2022 but issued a Notice of Violation over the Pickwick project (2022, later settled), the opportunity-sites rezoning (19 sites, capacity up to 6,066 units) went to council December 10, 2024 against a February 15, 2025 state deadline (adoption **(unverified)** — see [performance.md](performance.md) §2.4), and HCD flagged the ADU ordinance as possibly out of compliance in December 2025. HCD also sent an SB 9 technical-assistance letter on September 15, 2025 (see §3.4) — a measure of how much state housing law now runs through Burbank's hillside fire zones.

---

## 3. FINDINGS — Fire risk

### 3.1 The March 24, 2025 FHSZ remap, quantified

CAL FIRE/OSFM released updated Fire Hazard Severity Zone maps for Local Responsibility Areas in Southern California on **March 24, 2025**. From OSFM's official LRA acreage table (["phase4_3_24_2025_lra_acres.pdf"](https://34c031f8-c9fd-4018-8c5a-4159cdff6b0d-cdn-endpoint.azureedge.net/-/media/osfm-website/what-we-do/community-wildfire-preparedness-and-mitigation/fire-hazard-severity-zones/phase4_3_24_2025_lra_acres.pdf), fetched and text-extracted 2026-12-04) [primary record]:

| City (LRA) | Moderate (2025) | High (2025) | Very High (2025) | Very High (2011) |
|---|---|---|---|---|
| **Burbank** | **337** | **363** | **3,565** | 3,493 |
| Glendale | 787 | 853 | 13,326 | 12,289 |
| Pasadena | 535 | 325 | 4,152 | 3,480 |

So Burbank's Very High zone grew modestly (+72 acres, +2%) versus 2011, and the 2025 maps added, for the first time in LRA, 700 acres of Moderate/High zones — **4,265 acres of the city (≈25% of Burbank's ~17.4 sq mi) now carries some FHSZ designation**, essentially the Verdugo Mountains hillsides. Parcel counts were not stated in the OSFM table; no official Burbank parcel count was found **(unverified — ask BFD or check the adoption staff report)**. Under Gov. Code §51179 the city must designate the zones by local ordinance; **whether and when Burbank's council adopted the 2025 map update could not be verified from outside the city's bot wall (unverified** — the existing designation lives in the Burbank Municipal Code's building/fire chapters ([BMC Title 9 Art. 1](https://www.codepublishing.com/CA/Burbank/html/Burbank09/Burbank0901.html)); check council minutes from mid-2025 via the Granicus archive).

### 3.2 Brush clearance program and fee

Properties in the Very High zone are automatically enrolled in BFD's **Fire Hazard Reduction Program**: notification letters each April/May, clearance required by June 1, annual inspections from June 1, with up to 200 feet of total clearance (native brush reduced 50% in the outer 100 ft) ([city FHRP page](https://www.burbankca.gov/web/fire-department/fire-hazard-reduction-program), [FAQs](https://www.burbankca.gov/web/fire-department/fire-hazard-reduction-program-faqs)) [primary record, via search rendering — pages 403 bots]. An **annual inspection fee was approved by council May 24, 2022 (effective July 1, 2022); the FAQ lists it at $23.00** — current amount **(unverified**; the figure is from 2022-era material). AB 38 defensible-space inspection applies at sale ([city AB 38 page](https://www.burbankca.gov/web/fire-department/ab-38-defensible-space)).

### 3.3 Zone 0 (ember-resistant zone) status

Burbank maintains a [Zone 0 page](https://www.burbankca.gov/web/fire-department/zone-0) describing the AB 3074 ember-resistant zone (0–5 ft from structures) and stating existing structures get **three years to comply** once rules take effect [primary record, via search rendering]. At the state level the Board of Forestry **adopted the first statewide Zone 0 regulation on August 19, 2026** — after a December 2025 delay, and weakened from a 5-foot non-combustible zone to a minimum 1-foot zone per insurance-trade press ([Insurance Journal, Aug 20, 2026](https://www.insurancejournal.com/news/west/2026/08/20/882337.htm); [Wildfire Task Force](https://wildfiretaskforce.org/california-board-of-forestry-approves-first-in-the-nation-zone-0-defensible-space-regulations/)) [press]; the final text and effective date should be confirmed on the [Board of Forestry's Zone 0 page](https://bof.fire.ca.gov/projects-and-programs/defensible-space-zones-0-1-and-2) **(final effective date unverified)**. Practical upshot for the dashboard: Zone 0 enforcement for existing Burbank hillside homes lands roughly 2029–2030.

### 3.4 Fires and the Eaton/Palisades aftermath in Burbank

- Burbank was **not** inside the January 2025 Eaton/Palisades perimeters; on January 9, 2025 the city's message was ["no evacuation orders in Burbank"](https://burbankca.gov/newsroom/-/newsdetail/20124/no-evacuation-orders-in-burbank-as-of-4-15pm-on-jan-9-2025) [primary record].
- The **Bethany Fire (June 10, 2025)** burned ~8 acres on the Burbank hillside; evacuation **orders** were issued for zones BRK-Z005 and BRK-Z011-B with warnings for BRK-Z008/Z011-A/Z012, lifted the same evening ([CAL FIRE incident updates](https://www.fire.ca.gov/incidents/2025/6/10/bethany-fire/), [ABC7](https://abc7.com/post/bethany-fire-updates-firefighters-battle-8-acre-brush-burbank/16717419/), [city page](https://www.burbankca.gov/bethanyfire)) [primary record / press]. The zone codes show Burbank now operates **pre-defined evacuation zones (BRK-Z…)** of the Genasys/Zonehaven style; residents see them during incidents via city alerts ("Alert Burbank") and CAL FIRE incident pages. A standing public map of the zones was not located **(unverified — likely at protect.genasys.com; ask BFD)**.
- The HCD letter of **September 15, 2025** (SB 9 technical assistance, read in full) records two facts straight from the city: a live SB 9 urban-lot-split application *inside* the VHFHSZ, and the city's admission that "despite this remapping, the City's Hazard Mitigation Plan fire standards have not yet been updated to reflect it" ([HCD letter PDF](https://www.hcd.ca.gov/sites/default/files/docs/planning-and-community/HAU/burbank-hau-1904-ta-091525.pdf)) [primary record]. That is the clearest documented post-remap policy lag.

---

## 4. FINDINGS — Earthquake risk and retrofit status

- **The hazard:** the **Verdugo fault** — a 21-km reverse fault dipping northeast, slip rate ~0.5 mm/yr, **probable earthquake magnitudes Mw 6.0–6.8**, most recent surface rupture Holocene; "nearby communities: Sun Valley, Burbank, Glendale" ([SCEDC fault page](https://local.scedc.caltech.edu/earthquake/verdugo.html), fetched 2026-12-04) [primary record]. A Burbank hazard document uses an **M6.7 Verdugo scenario** as the city's design-case "nearby event worse than a bigger San Andreas quake" ([burbankfire.us document](https://burbankfire.us/home/showpublisheddocument/88/634977218427430000)) **(scenario detail from search snippet — unverified)**. The Sierra Madre and Hollywood faults and the San Andreas are additional regional sources.
- **URM (unreinforced masonry): done.** Under the 1986 state URM Law, Burbank inventoried **53 URM buildings**, ran a **mandatory strengthening** program (technical standard: 1982 LA City "Division 88"), and the Seismic Safety Commission's 2006 status report records Burbank's **mitigation rate at 100 percent** ([CSSC 2006 URM report, "Status of the Unreinforced Masonry Building Law"](https://demo2.parks.ca.gov/pages/1054/files/StatusUnreinforcedMasonryLaw2006.pdf), p. Burbank entry, fetched and text-extracted 2026-12-04) [primary record]. Few LA-area cities hit 100%.
- **Soft-story: yes, Burbank has an ordinance — new.** Council **unanimously adopted a Mandatory Soft-Story Seismic Retrofit Ordinance on December 10, 2024, effective January 10, 2025**, covering pre-1978 wood-frame multi-unit buildings of 2+ stories — **about 675 buildings** citywide ([city soft-story page](https://burbankca.gov/web/community-development/soft-story), [roadmap PDF](https://www.burbankca.gov/documents/d/community-development/soft-story-roadmap-pdf), [ordinance attachment](https://burbankca.gov/documents/d/community-development/attachment-1-ordinance)) [primary record, via search rendering]. Deadlines: retrofit plans submitted by **January 11, 2027**; plan approval by Jan 10, 2028; permits by Jan 10, 2029; **construction complete by January 10, 2030**. A city grant program (Earthquake Multi-unit Retrofit, registration Aug 19–Sep 30, 2026) offered up to **$49,600 per building / 70% of costs** for 5–10-unit buildings ([EMR program notice](https://www.burbankca.gov/newsroom/-/newsdetail/20124/earthquake-multi-unit-retrofit-emr-program)). The Apartment Association of Greater LA opposed the mandate as "brutally expensive" ([AAGLA letter, Dec 2024](https://aagla.org/wp-content/uploads/2025/01/AAGLA-Seismic-Retrofit-Burbank-12202024.pdf)) [press/advocacy]. Burbank was named a **2025 "Safer City of the Year" for seismic safety** ([city release](https://www.burbankca.gov/newsroom/-/newsdetail/20124/city-of-burbank-recognized-as-2025-safer-city-of-the-year-for-seismic-safety-leadership); [myBurbank](https://myburbank.com/?p=150748)) [primary record / press]. Note the award is for *adopting* the program; zero retrofits were yet required to be complete as of this writing — the first hard compliance date is January 2027, a natural dashboard tracking point.
- Older single-family stock on **cripple-wall foundations (pre-1940s)** is the other named vulnerable class in city hazard material **(unverified detail)**; the state's Earthquake Brace + Bolt grant program applies.

---

## 5. FINDINGS — Insurance stress

### 5.1 FAIR Plan growth in Burbank ZIPs — the cleanest local indicator

The California FAIR Plan (the state's insurer of last resort) publishes residential policies-in-force by ZIP code for five fiscal years. From the FY2026 file (data as of each Sept 30; [CFP 5-yr residential PIF by ZIP](https://www.cfpnet.com/wp-content/uploads/2026/10/CFP-5-yr-PIF-Zip-FY26-DWE-261020.pdf), via the [Key Statistics & Data page](https://www.cfpnet.com/?p=1603), fetched and text-extracted 2026-12-04) [primary record]:

| Burbank ZIP | 9/30/2022 | 9/30/2023 | 9/30/2024 | 9/30/2025 | 9/30/2026 | Change 2022→2026 |
|---|---|---|---|---|---|---|
| 91501 (east hillside) | 134 | 139 | 244 | 380 | 434 | **+224%** |
| 91504 (north hillside) | 127 | 157 | 285 | 522 | 594 | **+368%** |
| 91505 | 66 | 69 | 95 | 148 | 127 | +92% |
| 91506 | 47 | 52 | 70 | 95 | 101 | +115% |
| 91502 (downtown) | 10 | 12 | 15 | 37 | 35 | +250% (tiny base) |
| **All five** | **384** | **429** | **709** | **1,182** | **1,291** | **+236%** |

The pattern is unambiguous: the two hillside/VHFHSZ ZIPs (91501, 91504) carry the growth, with the steepest jumps in FY2024–FY2025 — the period of mass non-renewals and the January 2025 fires. Statewide, FAIR Plan residential policies went from 265,909 (2022) to **665,673 (Sept 2026)** (+150%), so Burbank's hillside ZIPs grew *faster than the state*, its flatland ZIPs slower. Growth decelerated in FY2026 (91505 actually fell), consistent with the state's Sustainable Insurance Strategy reforms taking hold [analysis in §6].

### 5.2 Non-renewals and official data paths

ZIP-level **non-renewal** counts (new/renewed/non-renewed policies per ZIP since 2018) are published by the California Department of Insurance on its [wildfire data page](https://www.insurance.ca.gov/01-consumers/200-wrr/DataAnalysisOnWildfiresAndInsurance.cfm) [primary record, catalogued]; Burbank-specific non-renewal counts were not extracted for this report **(gap — the CDI tables are the citizen path)**. No evidence was found that Burbank ZIPs were in the post-Eaton/Palisades one-year non-renewal moratorium (those covered perimeter-adjacent ZIPs) **(unverified negative)**. Stanford's CEPP publishes [interactive FAIR Plan exposure maps by ZIP](https://cepp.stanford.edu/focal-areas/wildfire-climate-resilience/insurance-adaptation/Interactive-Maps_California-FAIR-plan-exposure) [aggregator].

### 5.3 The climate thread in Burbank's own credit ratings

- **Water:** S&P **downgraded BWP's water revenue bonds AAA → AA+ in May 2025** (stable outlook), citing "a weaker local economy, lower liquidity levels, heightened exposure to drought and climate risks" ([finances.md](finances.md) §5, from ACFR/rating coverage) [primary record, via corpus]. That is a rating agency pricing *climate* into Burbank's paper — the first such explicit language on a Burbank credit found in this corpus.
- **Electric:** S&P affirmed **AA- with negative outlook** on BWP electric bonds in May 2025 ([performance.md](performance.md) §2.5). In its January 2025 LA-wildfires note, S&P flagged that California's **inverse condemnation** doctrine exposes municipal utilities to wildfire liability "whether or not negligence contributed to the fire," listing Burbank Water & Power among area utilities ([S&P, "As Los Angeles Wildfires Burn, Credit Implications For U.S. Public Finance Issuers Are Unclear," Jan 9, 2025](https://spglobal.com/ratings/en/research/articles/250109-as-los-angeles-wildfires-burn-credit-implications-for-u-s-public-finance-issuers-are-unclear-13380687)) [primary record]. A city that owns its own electric utility with ~25 miles of line in a high-fire-threat district (§5.4) carries that tail risk on its own books.

### 5.4 Utility/grid resilience (brief)

- **Wildfire Mitigation Plan:** BWP publishes an annual WMP (2020 through a [2025 draft](https://stat.burbankwaterandpower.com/images/administrative/downloads/Wildfire-Mitigation-Plan-2025-DRAFT.pdf)), independently evaluated by Guidehouse ([BWP WMP page](https://www.burbankwaterandpower.com/wildfire-mitigation-plan); [2023 WMP PDF](https://burbankwaterandpower.com/images/administrative/downloads/2023%20Wildfire%20Mitigation%20Plan.pdf)) [primary record].
- **Exposure and hardening:** ~**25 miles of BWP distribution lines sit in the Tier 2 High Fire Threat District; about 44% remain overhead**; BWP's strategy is **covered conductor**, not undergrounding ([BWP "Harden the Grid" page](https://www.burbankwaterandpower.com/harden-the-grid)) [primary record, via search rendering]. The 2023 WMP contains a **pre-emptive de-energization (PSPS)** section (§5.5 of that plan) — Burbank hillside customers have formal PSPS exposure, though no Burbank PSPS event was found in press for 2019–2026 **(absence unverified)**.
- **Reliability:** BWP claims 99.99%+ availability and APPA RP3/Diamond recognition; FY 2024-25 work included 4kV→12kV conversions and the Golden State Substation rebuild (+50% capacity) ([performance.md](performance.md) §3.4; [finances.md](finances.md) §6) [self-published]. Independent SAIDI/SAIFI benchmarking would come from EIA Form 861 (not pulled here).
- Live outage JSON feed for the dashboard is already catalogued in [data-feeds.md](data-feeds.md) §7.

---

## 6. ANALYSIS

*The author's assessment, built on the findings above; not cited fact.*

1. **Crime: the story is "normal city, noisy data."** Once the NIBRS break is respected, Burbank's violent-crime rate (341/100k in 2025) sits ~22% below the California average and near the national average, while its property-crime rate (~2,455/100k) runs ~35% above the state average. The property-rate gap is partly structural: Burbank's resident population (~103k) is the denominator, but its daytime population — three major studios, the airport, two malls — is far larger, inflating per-resident property-crime rates in exactly the way retail-heavy cities (cf. Santa Monica at 38.8/1,000) experience. The 2025 numbers moved the right way in almost every category. For the dashboard, plot 2022–2025 NIBRS-era series and show 2019–2020 in a visually separated "legacy SRS" band; never draw a line across 2021.
2. **The crime *perception* gap is the civic story.** The 2022 survey ranked crime the #2 resident concern in a city whose violent-crime rate is below the state's. Publishing the clearance trend (§1.3) — which is genuinely improving and unusually high — would be the city's best counter-narrative, and it currently publishes no such series anywhere a resident would find it.
3. **RHNA: the single clearest "government performance" number in the corpus is 20.6% at 64% of the clock.** Burbank will not make 8,772 absent an implausible ~2,400-permit/year run-rate. The composition matters more than the headline: above-moderate (market-rate) is at 29% of target — the market stopped after 2022 (rates, construction costs) — while very-low is at 10.8% *but* 100% of its production landed in 2024–25, meaning the affordable pipeline (and the opportunity-sites rezoning) is only now producing. Burbank is not an outlier — most SCAG cities are far behind — but "on pace vs. target by income" is exactly the chart the dashboard should own, refreshed each spring from the CKAN API when APRs post.
4. **Builder's-remedy exposure is the sleeper risk** of the RHNA shortfall: the pace itself doesn't trigger penalties mid-cycle, but a late or decertified housing element would (performance.md §2.4 left the Feb 2025 rezoning deadline unconfirmed — worth resolving, since consequences compound).
5. **Fire: the risk didn't grow much; the accounting of it did.** +2% Very High acreage since 2011, but new Moderate/High tiers, Zone 0 coming for existing homes by ~2029-30, AB 38 at point of sale, and insurers repricing the hillsides regardless of official zones. The city's own program (letters each May, June 1 inspections, a modest fee) is real but its *results* — parcels inspected, compliance rate — are unpublished, the same pattern performance.md found everywhere. The September 2025 HCD letter catching the un-updated Hazard Mitigation Plan is a concrete, fixable lag worth tracking to closure.
6. **Insurance is where fire risk becomes a kitchen-table number.** FAIR Plan policies in 91504 nearly quintupled in four years. That's a few hundred households, not a crisis — but it is the measurable leading edge, and the FY2026 deceleration will show whether state reforms actually pull people back to the voluntary market. This series (5 ZIPs × 5 years, refreshed each fall from cfpnet.com) is cheap to maintain and highly legible.
7. **Earthquake is Burbank's quiet good-news story:** 53/53 URM buildings mitigated (many peers never finished), and a soft-story mandate adopted *before* the next earthquake rather than after, with the first real compliance test in January 2027. Track "% of ~675 buildings with plans submitted" — the city will have this number; it is not yet published anywhere.
8. **The utility is the city's biggest climate-financial nexus.** S&P has now attached climate language to the water credit and inverse-condemnation risk hangs over every California muni electric. BWP's covered-conductor program (44% of HFTD lines still overhead) is the mitigation to watch; its pace is stated in each year's WMP.

---

## 7. What we could not access (and the citizen path)

| Blocked / missing | What's there | Citizen path |
|---|---|---|
| `burbankpd.org` (403 to bots) | Monthly NIBRS/"CDOJ Stats" PDFs (2022–present), year-end PDFs 2022/2023/2024, archive back to 2017 | Browser: burbankpd.org → Crime Information → [Crime Statistics](https://www.burbankpd.org/crime-information/crime-statistics); same data mirrored at [burbankca.gov → Police → Crime Statistics](https://www.burbankca.gov/web/police-department/crime-statistics). Wayback holds the page (Oct 21, 2025 snapshot) but not the PDFs. |
| FBI CDE (manual path) | The same NIBRS data, charted | [cde.ucr.cjis.gov](https://cde.ucr.cjis.gov) → "Explore by location and dataset" → California → Burbank Police Department → Crime. (The underlying JSON — `…/LATEST/summarized/agency/CA0191200/{offense}?from=MM-YYYY&to=MM-YYYY&type=counts` — answered keyless GETs on 2026-12-04; the *documented* api.usa.gov route requires a free api.data.gov key.) |
| Burbank FHSZ adoption ordinance (2025) | Whether/when council adopted the Mar 2025 maps by ordinance | [Granicus meeting archive](https://burbank.granicus.com/ViewPublisher.php?view_id=6) → council minutes ~April–July 2025; or Public Records Portal; BMC Title 9 fire chapter on codepublishing.com. |
| VHFHSZ parcel/inspection counts & current fee | Parcels in FHRP, compliance rates, fee schedule | Ask BFD Fire Prevention, (818) 238-3388, or CPRA to the Fire Marshal; fee resolution of May 24, 2022 via City Clerk. |
| Burbank ZIP non-renewal counts | CDI's new/renewed/non-renewed by ZIP since 2018 | [CDI wildfire-and-insurance data page](https://www.insurance.ca.gov/01-consumers/200-wrr/DataAnalysisOnWildfiresAndInsurance.cfm) → download the ZIP tables → rows 91501–91506. |
| Soft-story compliance tally | Plans submitted vs. ~675 buildings (due 1/11/2027) | [City soft-story page](https://burbankca.gov/web/community-development/soft-story) in a browser, or CPRA to Building & Safety after January 2027. |
| S&P rating reports (full text) | May 2025 water downgrade & electric affirmation rationale | [EMMA](https://emma.msrb.org) → search "Burbank Water and Power" → continuing disclosures/rating reports (browser only). |
| Evacuation zone map (BRK-Z codes) | Standing zone boundaries | Ask BFD / check protect.genasys.com in a browser; zones appear live on CAL FIRE incident pages during events. |
| Internet Archive CDX API | Was partially offline ("temporarily offline") on 2026-12-04; single-snapshot lookups worked | Retry later for deeper BPD page history. |

---

## 8. Dashboard-ready facts

Each item: metric — value — source — year.

1. **Violent crimes (NIBRS era):** 317 (2022) → 371 (2023) → 409 (2024) → 350 (2025). FBI CDE, agency CA0191200: https://cde.ucr.cjis.gov/LATEST/summarized/agency/CA0191200/violent-crime?from=01-2022&to=12-2025&type=counts (fetched 2026).
2. **Property crimes (NIBRS era):** 2,850 (2022) → 3,297 (2023) → 3,110 (2024) → 2,521 (2025). Same endpoint, `property-crime` (2026).
3. **Legacy-era baseline (not comparable across 2021):** violent 189 (2019), 174 (2020); property 2,621 (2019), 2,483 (2020). Same source; NIBRS start 2021-12-01 (2026).
4. **Violent crime rate 2025:** Burbank 340.8/100k vs California 435.3 and US 329.8. FBI CDE rates, same endpoints (2025 data).
5. **Property crime rate 2025:** Burbank 2,455/100k vs California 1,823 and US 1,552. FBI CDE (2025 data).
6. **Clearance ratios 2025 (same-year approximation):** violent ≈72% (251/350), property ≈38% (964/2,521), both at series highs. FBI CDE clearances (2025 data).
7. **City comparison (CA DOJ 2025, per 1,000):** Burbank violent 3.3 / property 23.8; Glendale 2.2 / 17.8; Pasadena 4.1 / 22.3; LA County 5.4 / 22.4. https://www.laalmanac.com/crime/cr03.php (2025 data).
8. **RHNA progress, total:** 1,806 of 8,772 units permitted = 20.6%, with ~64% of the 10/2021–10/2029 cycle elapsed. HCD 6th Cycle RHNA Progress Report via https://data.ca.gov/api/3/action/datastore_search?resource_id=1e80a9cf-724c-432d-8374-e9708a6a92dc&q=Burbank (updated 2026-12-04).
9. **RHNA progress by income:** very-low 277/2,553 (10.8%); low 377/1,418 (26.6%); moderate 154/1,409 (10.9%); above-moderate 998/3,392 (29.4%). Same resource (2026).
10. **Permits by calendar year (total units):** 384 (2021), 840 (2022), 325 (2023), 363 (2024), 284 (2025). HCD APR Table A2, resource fe505d9b-8c36-42ba-ba30-08bc4f34e022 on data.ca.gov (2026).
11. **Affordable breakthrough:** 277 very-low-income units permitted in 2024–2025 — the cycle's only VLI production. Same resource (2026).
12. **FHSZ acreage (city/LRA):** Very High 3,565 acres (2025) vs 3,493 (2011), plus newly mapped High 363 and Moderate 337 acres. OSFM LRA acres table, March 24, 2025 release: https://osfm.fire.ca.gov/what-we-do/community-wildfire-preparedness-and-mitigation/fire-hazard-severity-zones (2025).
13. **Brush-clearance regime:** annual BFD inspections of all VHFHSZ parcels from June 1; inspection fee adopted May 24, 2022 ($23/yr per 2022 FAQ — verify current). https://www.burbankca.gov/web/fire-department/fire-hazard-reduction-program (2022–2026).
14. **Zone 0:** state ember-resistant-zone regulation adopted Aug 19, 2026 (weakened to ≥1-ft non-combustible per trade press); existing structures get ~3 years. https://bof.fire.ca.gov/projects-and-programs/defensible-space-zones-0-1-and-2 (2026).
15. **Verdugo fault:** 21-km reverse fault, slip ~0.5 mm/yr, probable Mw 6.0–6.8, Holocene rupture. https://local.scedc.caltech.edu/earthquake/verdugo.html (fetched 2026).
16. **URM retrofit: complete.** 53 URM buildings inventoried, mandatory strengthening, 100% mitigation rate. CSSC 2006 URM Law status report: https://demo2.parks.ca.gov/pages/1054/files/StatusUnreinforcedMasonryLaw2006.pdf (2006).
17. **Soft-story ordinance:** adopted Dec 10, 2024 (effective Jan 10, 2025); ~675 pre-1978 wood-frame buildings; plans due Jan 11, 2027; retrofits complete by Jan 10, 2030. https://burbankca.gov/web/community-development/soft-story (2024–2025).
18. **FAIR Plan policies, hillside ZIPs:** 91501: 134→434 and 91504: 127→594 between Sept 2022 and Sept 2026 (+224%/+368%); all five Burbank ZIPs 384→1,291 (+236%). CFP 5-yr PIF by ZIP: https://www.cfpnet.com/wp-content/uploads/2026/10/CFP-5-yr-PIF-Zip-FY26-DWE-261020.pdf (2026).
19. **Climate in the city's credit:** S&P cut BWP water bonds AAA→AA+ (May 2025) citing "heightened exposure to drought and climate risks"; electric AA- carries a negative outlook; S&P flagged inverse-condemnation wildfire liability for LA-area munis including BWP (Jan 9, 2025): https://spglobal.com/ratings/en/research/articles/250109-as-los-angeles-wildfires-burn-credit-implications-for-u-s-public-finance-issuers-are-unclear-13380687 (2025).
20. **Grid hardening:** ~25 miles of BWP distribution in the Tier 2 High Fire Threat District, ~44% still overhead; covered-conductor program, annual Wildfire Mitigation Plan with PSPS provisions: https://www.burbankwaterandpower.com/harden-the-grid (fetched 2026).

---

## Sources

**Crime**
- FBI Crime Data Explorer public endpoints (agency CA0191200): [agency list](https://cde.ucr.cjis.gov/LATEST/agency/byStateAbbr/CA) · [violent](https://cde.ucr.cjis.gov/LATEST/summarized/agency/CA0191200/violent-crime?from=01-2019&to=12-2025&type=counts) · [property](https://cde.ucr.cjis.gov/LATEST/summarized/agency/CA0191200/property-crime?from=01-2019&to=12-2025&type=counts) · sub-offense endpoints (homicide, robbery, aggravated-assault, burglary, motor-vehicle-theft) [primary record]
- [LA Almanac city crime table (CA DOJ data), 2025](https://www.laalmanac.com/crime/cr03.php) [aggregator]
- [BPD crime statistics page](https://www.burbankpd.org/crime-information/crime-statistics) (Wayback snapshot 2025-10-21) · [city NIBRS explainer](https://www.burbankca.gov/newsroom/-/newsdetail/20124/the-burbank-police-department-is-improving-crime-measurement-and-reporting) [primary record]

**Housing / RHNA**
- [HCD Housing Element APR dataset (CKAN)](https://data.ca.gov/dataset/housing-element-annual-progress-report-apr-data-by-jurisdiction-and-year) — Table A2 resource `fe505d9b-8c36-42ba-ba30-08bc4f34e022` [primary record]
- [HCD RHNA Progress Report dataset](https://data.ca.gov/dataset/rhna-progress-report) — 6th-cycle resource `1e80a9cf-724c-432d-8374-e9708a6a92dc` [primary record]
- [HCD SB 9 technical-assistance letter to Burbank, 9/15/2025](https://www.hcd.ca.gov/sites/default/files/docs/planning-and-community/HAU/burbank-hau-1904-ta-091525.pdf) [primary record]

**Fire**
- [OSFM FHSZ program](https://osfm.fire.ca.gov/what-we-do/community-wildfire-preparedness-and-mitigation/fire-hazard-severity-zones) · [LRA acres table, 3/24/2025 release](https://34c031f8-c9fd-4018-8c5a-4159cdff6b0d-cdn-endpoint.azureedge.net/-/media/osfm-website/what-we-do/community-wildfire-preparedness-and-mitigation/fire-hazard-severity-zones/phase4_3_24_2025_lra_acres.pdf) [primary record]
- City pages (403 to bots; read via search rendering): [FHRP](https://www.burbankca.gov/web/fire-department/fire-hazard-reduction-program) · [FHRP FAQs](https://www.burbankca.gov/web/fire-department/fire-hazard-reduction-program-faqs) · [Zone 0](https://www.burbankca.gov/web/fire-department/zone-0) · [AB 38](https://www.burbankca.gov/web/fire-department/ab-38-defensible-space) · [wildfire retrofitting](https://burbankca.gov/web/community-development/wildfire) [primary record]
- [Board of Forestry Zone 0 project page](https://bof.fire.ca.gov/projects-and-programs/defensible-space-zones-0-1-and-2) · [Wildfire Task Force on adoption](https://wildfiretaskforce.org/california-board-of-forestry-approves-first-in-the-nation-zone-0-defensible-space-regulations/) · [Insurance Journal, 8/20/2026](https://www.insurancejournal.com/news/west/2026/08/20/882337.htm) · [Insurance Journal on the Dec 2025 delay](https://www.insurancejournal.com/news/west/2025/12/10/850448.htm) [press]
- Bethany Fire: [CAL FIRE incident](https://www.fire.ca.gov/incidents/2025/6/10/bethany-fire/) · [ABC7](https://abc7.com/post/bethany-fire-updates-firefighters-battle-8-acre-brush-burbank/16717419/) · [city page](https://www.burbankca.gov/bethanyfire) · [Jan 9, 2025 "no evacuations" notice](https://burbankca.gov/newsroom/-/newsdetail/20124/no-evacuation-orders-in-burbank-as-of-4-15pm-on-jan-9-2025) [primary record / press]

**Earthquake**
- [SCEDC Verdugo fault page](https://local.scedc.caltech.edu/earthquake/verdugo.html) · [USGS Verdugo/Eagle Rock hazards report](https://pubs.usgs.gov/publication/ofr81296) [primary record]
- [CSSC 2006 URM Law status report](https://demo2.parks.ca.gov/pages/1054/files/StatusUnreinforcedMasonryLaw2006.pdf) [primary record]
- Soft-story: [city program page](https://burbankca.gov/web/community-development/soft-story) · [roadmap](https://www.burbankca.gov/documents/d/community-development/soft-story-roadmap-pdf) · [ordinance](https://burbankca.gov/documents/d/community-development/attachment-1-ordinance) · [EMR grant](https://www.burbankca.gov/newsroom/-/newsdetail/20124/earthquake-multi-unit-retrofit-emr-program) · [Safer City award](https://www.burbankca.gov/newsroom/-/newsdetail/20124/city-of-burbank-recognized-as-2025-safer-city-of-the-year-for-seismic-safety-leadership) · [myBurbank](https://myburbank.com/?p=150748) · [AAGLA opposition letter](https://aagla.org/wp-content/uploads/2025/01/AAGLA-Seismic-Retrofit-Burbank-12202024.pdf) [primary record / press / advocacy]

**Insurance**
- [FAIR Plan Key Statistics & Data](https://www.cfpnet.com/?p=1603) · [5-yr residential PIF by ZIP (FY26)](https://www.cfpnet.com/wp-content/uploads/2026/10/CFP-5-yr-PIF-Zip-FY26-DWE-261020.pdf) [primary record]
- [CDI wildfire & insurance data page](https://www.insurance.ca.gov/01-consumers/200-wrr/DataAnalysisOnWildfiresAndInsurance.cfm) · [Stanford CEPP FAIR Plan maps](https://cepp.stanford.edu/focal-areas/wildfire-climate-resilience/insurance-adaptation/Interactive-Maps_California-FAIR-plan-exposure) [primary record / aggregator]
- [S&P on LA wildfires & public finance, 1/9/2025](https://spglobal.com/ratings/en/research/articles/250109-as-los-angeles-wildfires-burn-credit-implications-for-u-s-public-finance-issuers-are-unclear-13380687) [primary record] · S&P water downgrade per [finances.md](finances.md) §5

**Utility resilience**
- [BWP Wildfire Mitigation Plan page](https://www.burbankwaterandpower.com/wildfire-mitigation-plan) · [2023 WMP](https://burbankwaterandpower.com/images/administrative/downloads/2023%20Wildfire%20Mitigation%20Plan.pdf) · [2025 draft WMP](https://stat.burbankwaterandpower.com/images/administrative/downloads/Wildfire-Mitigation-Plan-2025-DRAFT.pdf) · [Harden the Grid](https://www.burbankwaterandpower.com/harden-the-grid) · [Guidehouse independent evaluation](https://burbankwaterandpower.com/images/administrative/downloads/2023%20Independent%20Evaluator%20Report%20by%20Guidehouse.pdf) [primary record / self-published]

## Revisions

A dated record of substantive changes to this document; the full
line-by-line history is the file's commit log on GitHub, linked at the
top of this page.

- **December 4, 2026** — initial public snapshot.
