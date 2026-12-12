# Who Lives in Burbank: Demographics, Income, Housing, and Homelessness

**Abstract.** Burbank is a city of roughly 106,000 people that has stopped growing — 103,340 at the 2010 Census, 107,337 at the 2020 Census, and 106,229 by the state's January 1, 2026 estimate, with the Census Bureau's survey-based estimates running a few thousand lower still. It is majority non-Hispanic white (54%) with large Latino (24%) and Asian (12%) communities, and nearly 3 in 10 residents are foreign-born — the Armenian diaspora shared with Glendale being the signature stream. The decisive civic fact in this layer is tenure: **about 57% of Burbank households rent**, the median renter household earns roughly half what the median owner household earns ($71,150 vs $140,213), and **about 59% of renter households spend 30%+ of income on rent (33% spend half or more)**. That is the demographic engine under the decade's tenant politics — the Burbank Tenants Union, the failed 2020 Measure RC, the 2024–26 rent-stabilization fight, and the DSA-backed slate that won in November 2026 (see civic-ecosystem.md and plans-elections.md). Homelessness is small in absolute terms and disputed in measurement: the city's own releases show 275 (2023) → 258 (2024), while the LAHSA-based series aggregated by LA Almanac shows 129 (2023) → 123 (2024) → 110 (2025) → **143 (2026)** — a definitional gap documented below, not a typo. School enrollment is falling faster than population: BUSD lost ~7% of students over the decade to 2024-25 and enrollment is now ~13,800.

**Researched: 2026-12-04.** All figures below come from sources actually read during this research; each is cited inline. Items that could not be confirmed in a primary or reliable secondary source are marked **(unverified)**. Source grades: [primary record] (Census/DOF/city/FCMAT documents), [press], [self-published] (advocacy, blogs), [aggregator] (compilations of others' data).

> **Access notes.** (1) The classic Census API (`api.census.gov/data/...`) **now redirects to a "missing key" page even for single requests** — the no-key allowance appears to be gone as of this research; no key was registered for this project. All Census figures below were instead pulled with plain GETs against the same backend the data.census.gov website uses, e.g. `https://data.census.gov/api/access/data/table?id=ACSDT5Y2024.B25003&g=160XX00US0608954` — no key needed, and every table cited below can also be opened by a citizen in a browser at [data.census.gov's Burbank profile](https://data.census.gov/profile?g=160XX00US0608954). (2) `burbankca.gov` and `dq.cde.ca.gov` (DataQuest) block automated fetching (403 / bot-manager interstitial); city documents were read via Internet Archive captures of the city's own URLs, and DataQuest figures come from secondary carriers as flagged. (3) Zillow and Redfin block automated fetching; market sale prices below are flagged accordingly.

---

## 1. Population: a city that has plateaued

**The headline trend** — three different official measuring sticks, which disagree in level but agree in direction (flat-to-slightly-down since 2020):

| Measure | Figure | As of |
|---|---|---|
| 2010 Census | **103,340** | Apr 1, 2010 ([Census 2010 SF1 P1](https://data.census.gov/table/DECENNIALSF12010.P1?g=160XX00US0608954)) [primary record] |
| 2020 Census | **107,337** | Apr 1, 2020 ([Census 2020 PL P1](https://data.census.gov/table/DECENNIALPL2020.P1?g=160XX00US0608954)) [primary record] |
| CA DOF E-4 series | 107,171 (4/1/20) → 106,501 (1/1/21) → 105,385 (1/1/22) → 105,520 (1/1/23) → 105,623 (1/1/24) → 105,713 (1/1/25) | annual ([DOF E-4, 2021–2026 with 2020 benchmark](https://dof.ca.gov/media/docs/forecasting/Demographics/estimates/e-4-population-estimates-for-cities-counties-and-the-state-2021-2026-with-2020-census-benchmark/E-4_2026_InternetVersion.xlsx)) [primary record] |
| CA DOF E-1 (latest state estimate) | **106,229** | Jan 1, 2026, +0.49% over 2025 ([DOF E-1 2026 Internet Version](https://dof.ca.gov/media/docs/forecasting/Demographics/estimates-e1/E-1_2026_InternetVersion.xlsx), landing page [here](https://dof.ca.gov/forecasting/demographics/estimates-e1/)) [primary record] |
| ACS 5-year (2020–2024) | 104,546 | released Dec 2025 ([ACS B01003](https://data.census.gov/table/ACSDT5Y2024.B01003?g=160XX00US0608954)) [primary record] |
| ACS 1-year (2025) | 102,975 | released fall 2026 ([ACS 1-yr B01003](https://data.census.gov/table/ACSDT1Y2025.B01003?g=160XX00US0608954)) [primary record] |

So: +3.9% growth 2010→2020, then a dip in the pandemic years and an essentially flat line since. The DOF (housing-unit-method) and Census (survey/estimate) series differ by ~3,000 people; for dashboard purposes use the 2020 Census (107,337) as the anchor and DOF E-1 (106,229, 1/1/26) as "latest official estimate," which is also what the state uses for revenue allocations.

**Age structure** (ACS 2020–2024, [S0101](https://data.census.gov/table/ACSST5Y2024.S0101?g=160XX00US0608954)) [primary record]:
- Median age **40.1** (older than LA County's ~38)
- Under 18: **19.1%** · 18–24: 7.2% · 65 and over: **16.3%**
- A middle-aged, small-household city: average household size is just **2.41** ([B25010](https://data.census.gov/table/ACSDT5Y2024.B25010?g=160XX00US0608954))

**Race, ethnicity, nativity** (ACS 2020–2024, [B03002](https://data.census.gov/table/ACSDT5Y2024.B03002?g=160XX00US0608954), [B05002](https://data.census.gov/table/ACSDT5Y2024.B05002?g=160XX00US0608954)) [primary record]:
- Non-Hispanic white: 56,610 = **54.1%**
- Hispanic/Latino (any race): 25,017 = **23.9%**
- Non-Hispanic Asian: 12,021 = **11.5%**
- Non-Hispanic Black: 4,129 = **3.9%**
- **Foreign-born: 31,245 = 29.9%** — nearly one in three residents. (The ACS does not tabulate Armenian ancestry in these base tables; the large Armenian community documented in history.md is real but its size is not quantified here — ancestry table B04006 would be the citizen's next stop. **(unverified share)**)

Context from the corpus: history.md documents Burbank's sundown-town past and 2020 apology; the demographic present — a majority-white but heavily immigrant city — is the long tail of that history.

---

## 2. Income and poverty

All from ACS 2020–2024 5-year unless noted ([S1901](https://data.census.gov/table/ACSST5Y2024.S1901?g=160XX00US0608954), [S1701](https://data.census.gov/table/ACSST5Y2024.S1701?g=160XX00US0608954), [B25119](https://data.census.gov/table/ACSDT5Y2024.B25119?g=160XX00US0608954)) [primary record]:

- **Median household income: $97,082** (mean $135,769 — a long right tail). The 1-year estimates bounce around it: $85,517 (2024 1-yr) and $100,522 (2025 1-yr) — 1-year figures for a city this size carry wide margins; use the 5-year for tiles.
- **Distribution** (share of 42,995 households): under $25k: 15.3% · $25–50k: 11.9% · $50–100k: 24.1% · $100–200k: 29.9% · **$200k+: 18.8%**.
- **The tenure split is the real income story: owner households' median income is $140,213; renter households' is $71,150** — almost exactly half.
- **Poverty rate: 10.7%** overall; under-18: 10.8%; 65+: **14.7%** (seniors are the poorest age group — relevant to rent-burden politics, since many are long-tenure renters).

---

## 3. Housing and tenure — the decisive layer

### Tenure: a renter-majority city

ACS 2020–2024 ([B25003](https://data.census.gov/table/ACSDT5Y2024.B25003?g=160XX00US0608954)) [primary record]:

| Geography | Renter-occupied | Owner-occupied | Renter share |
|---|---|---|---|
| **Burbank** | 24,397 | 18,598 | **56.7%** |
| Glendale | 47,048 | 25,525 | 64.8% |
| Pasadena | 33,016 | 24,409 | 57.5% |
| LA County | 1,848,466 | 1,567,983 | 54.1% |

The expected "~56–57% renter" checks out exactly. (The 2025 1-year estimate shows renter share at 65.3% — a jump far outside the 5-year trend that is almost certainly 1-year sampling noise; do not tile it. **(unverified as a real shift)**)

### Rents

- **Median gross rent (contract rent + utilities): $2,192** (ACS 2020–2024, [B25064](https://data.census.gov/table/ACSDT5Y2024.B25064?g=160XX00US0608954)); 1-year estimates: $2,245 (2024), $2,255 (2025) [primary record].
- **Market asking rent: $2,053 median as of the December 2026 Apartment List report** (data through November 2026), **down 1.5% year-over-year**, 6.9% below the LA-metro median of $2,204 ([Apartment List Burbank rent report](https://www.apartmentlist.com/rent-report/ca/burbank)) [aggregator — model estimate extrapolated from Census baselines, per its own methodology note]. Apartment List publishes no bedroom-level breakdown for Burbank. Zumper/RentCafe bedroom-level figures were not captured this round **(unverified)**.
- Falling asking rents during 2026 are a notable backdrop to the rent-stabilization debate — the squeeze documented below is a stock of existing burdens, not a spike in new asking prices.

### Rent burden — the number under the politics

ACS 2020–2024, [B25070](https://data.census.gov/table/ACSDT5Y2024.B25070?g=160XX00US0608954) [primary record]. Of 23,340 renter households for whom burden is computed (1,057 not computed):

- Paying **30%+ of income on gross rent: 13,869 = 59.4%**
- Paying **35%+: 11,325 = 48.5%**
- Paying **50%+ (severe burden): 7,740 = 33.2%** — one renter household in three.

### Home values and sale prices

- **Median value of owner-occupied homes: $1,089,100** (ACS 2020–2024, [B25077](https://data.census.gov/table/ACSDT5Y2024.B25077?g=160XX00US0608954)); $1,121,000 on the 2024 1-year estimate [primary record].
- Market sale prices: Zillow's Burbank page reports a **median sale price of ~$1,205,333 (data through June 30, 2026)** with typical values down ~1% year-over-year, and Redfin-derived trackers put the single-family median around $1.35–1.5M with condos near $790k — **all (unverified: Zillow and Redfin blocked automated fetching; figures are from search-index snippets of [zillow.com/home-values](https://www.zillow.com/home-values/12447/burbank-ca/) and [redfin.com](https://www.redfin.com/city/2832/CA/Burbank/housing-market))** [aggregator]. A citizen can open both pages normally in a browser.
- Rough affordability math: at the ACS renter median income ($71,150), the median-priced Burbank house is ~15× household income; even at the owner median ($140,213) it is ~8×. Ownership is effectively closed to the renter majority at current prices — which keeps them renters, and keeps tenure politics alive.

### Housing stock: slow growth against an 8,772-unit obligation

| Measure | Units | Source |
|---|---|---|
| 2010 Census | 44,309 | [2010 SF1 H1](https://data.census.gov/table/DECENNIALSF12010.H1?g=160XX00US0608954) [primary record] |
| 2020 Census | 45,616 (1,972 vacant = 4.3%) | [2020 PL H1](https://data.census.gov/table/DECENNIALPL2020.H1?g=160XX00US0608954) [primary record] |
| ACS 2020–2024 | 46,243 (3,248 vacant = 7.0% — survey basis, includes units for rent/sale/seasonal) | [B25002](https://data.census.gov/table/ACSDT5Y2024.B25002?g=160XX00US0608954) [primary record] |
| DOF E-1, 1/1/2025 | 46,743 | [E-1 2026 xlsx](https://dof.ca.gov/media/docs/forecasting/Demographics/estimates-e1/E-1_2026_InternetVersion.xlsx) [primary record] |
| DOF E-1, 1/1/2026 | **47,279** (+536 units, **+1.15%**, during 2025 — one of the faster one-year adds in recent memory) | same [primary record] |

That is ~+1,663 units since the 2020 Census against the 2021–2029 **RHNA of 8,772 units** (see plans-elections.md §A.2 for the Housing Element, the 19-site HEOS overlay rezone, and the four specific plans where that growth is supposed to land). A per-year permits/completions series from the city's HCD Annual Progress Report was not pulled this round **(unverified)** — the APR dataset at [data.ca.gov](https://data.ca.gov/dataset/housing-element-annual-progress-report-apr-data) or the city's APR filings would give the dashboard a real production bar chart.

---

## 4. ANALYSIS — what the housing base layer means for the politics

*This section is interpretation, separate from the sourced facts above.*

1. **Burbank is a renter-majority city whose renters are half as rich and badly squeezed.** 56.7% of households rent; their median income ($71k) is half of owners' ($140k); 59% are rent-burdened and a third pay half their income in rent. A city where the median voter is plausibly a burdened renter is a city where rent stabilization can win — eventually.
2. **"Eventually" is the interesting part.** Measure RC (rent control) **lost** in November 2020 even though renters were already a majority (see finances.md's ballot-measure history and [Ballotpedia](https://ballotpedia.org/Burbank,_California,_Measure_RC,_Rent_Control_Ordinance_(November_2020))). What changed by November 2026 was organization, not demographics: the Burbank Tenants Union built a durable renter political identity (civic-ecosystem.md §1), the council was forced into a rent-cap direction vote in October 2025, and the DSA-backed slate then won a council majority. The base layer here says the raw material was present the whole time; the 2020→2026 swing measures organizing, turnout composition, and the post-2020 rent run-up — not a population change.
3. **Burbank is the *least* renter-heavy of the tri-city cluster.** Glendale (64.8%) and Pasadena (57.5%) out-rent it, and LA County as a whole is 54%. Burbank's distinctiveness is not having renters — everyone here has renters — it is being a small, high-capacity city where a tenant movement could actually capture a majority of a five-seat council. Glendale's higher renter share with weaker tenant-political results is the natural comparison for a dashboard "why here?" panel.
4. **Expect the new council's housing agenda to collide with the production numbers.** +536 units in 2025 is real movement, but the RHNA pace required is ~1,100/year. A council elected on tenant protection will also own the entitlement pipeline (four specific plans due for adoption votes in 2027). Protection-vs-production tension inside a pro-tenant majority is the storyline to watch.
5. **The demographic undertow is contraction, not growth:** flat population, falling school enrollment (−7% over the decade, §6), falling asking rents in 2026, and a median age of 40. Burbank's civic problem set is a mature built-out city redistributing burdens, not a boomtown absorbing newcomers.

---

## 5. Homelessness

### The counts — two series that disagree, documented

**City-released series** (point-in-time, conducted with LAHSA):
- 2020: **291** → 2022: **264** (−9%; no 2021 count — pandemic) ([myBurbank, Sept 8, 2022](https://myburbank.com/authority-says-burbank-has-a-decline-in-its-homeless-population/) [press, carrying city/LAHSA figures])
- 2023: **275** → 2024: **258** (−17) — per the city's October 2024 release, which states the 2023 figure was *adjusted* "to account for a change in the way the Los Angeles Housing Services Authority (LAHSA) reports data" ([city newsroom](https://www.burbankca.gov/newsroom/-/newsdetail/20124/burbank-s-homeless-count-declines-1) [primary record — bot-blocked; read via the verbatim press-release reprint at [myBurbank, Oct 2, 2024](https://myburbank.com/burbanks-homeless-count-declines-by-17-within-the-last-year/) [press]]). Mayor Nick Schultz: "While we are encouraged by the decline in our homeless numbers, our work is far from done."

**LAHSA-based series as compiled by LA Almanac** ([Homeless by City in Los Angeles County](https://www.laalmanac.com/social/so14b.php)) [aggregator, citing LAHSA; the page notes its city rows "reflect only direct head count numbers"]:
- 2020: 291 · 2022: 264 · 2023: **129** · 2024: **123** · 2025: **110** · **2026: 143**

The two series match exactly in 2020 and 2022, then split in 2023 — the same year the city says LAHSA changed its reporting. The likely reading is that 129/123/110/143 are the direct street/shelter head-count under LAHSA's newer method while the city's 275/258 included an adjustment (annualization or households-member estimation), but **the precise definitional difference is (unverified)** — resolving it requires LAHSA's city-level data releases or a CPRA-free email to Burbank Homeless Services (818-238-5182).

**What the dashboard can safely say:** the **2025 count (held Feb 18, 2025**, delayed from January by the wildfires; [city calendar listing](https://www.burbankca.gov/calendar/-/calendar/event/3227527/0) [primary record]) **came in at 110** and the **Jan 20, 2026 count happened ([city calendar](https://www.burbankca.gov/calendar/-/calendar/event/3910333/0)) and came in at 143** — both on the LAHSA/LA Almanac basis, both **(unverified against a LAHSA or city primary release — no city press release or local press story on the 2025/2026 results could be found from accessible sources)**. The 2026 rise (+30%) against a countywide +1.2% ([LA Almanac, same table]; LA County 2026 total 73,040 vs 72,308 in 2025) deserves a flag, not a headline, until the basis is confirmed.

### Shelter capacity and program structure

From the city's **Homeless Outreach Services FAQ, updated April 2026** ([burbankca.gov PDF](https://www.burbankca.gov/documents/d/guest/homeless-services-faq_final-4-22-26), read via Wayback capture) [primary record]:

- **Structure:** Burbank sits inside the LAHSA Continuum of Care (it does not run its own CoC, unlike Glendale and Pasadena, which conduct independent counts — [LA Almanac footnote]). The city fields its own **outreach team** (6am–9pm weekdays, 11am–9pm weekends), a Homeless Solutions Hotline (818-238-5888), and a Mental Health Evaluation Team, and contracts the service layer to partners:
  - **Home Again LA (HALA) / Burbank Temporary Aid Center (BTAC)** — now co-located at 1304 W. Burbank Blvd — family outreach, shelter, transitional housing, rapid rehousing, prevention, rental/utility assistance ("and soon individuals," per the FAQ). So "HALA" = Home Again LA, operating jointly with BTAC — this confirms the HALA-centered structure flagged in the brief.
  - **HALA Buena Vista Access Center** (2244 N. Buena Vista St.) — a remodeled 4,329 sq ft city-owned building, "expected to provide temporary shelter through **four on-site small family units**" ([city project page](https://www.burbankca.gov/web/community-development/2244-n.-buena-vista-street-hala-access-center) [primary record, via search snippet]).
  - **The Salvation Army** (401 S. Front St.) — storage, showers, food; **Family Service Agency** — counseling, DV survivor support.
- **Permanent shelter: Burbank has no year-round general shelter of its own.** In April 2024 the council **declared a shelter crisis**, selected a site for a **"Homeless Solutions Center" — ~26 studio-type interim units, ~49 beds — and a Safe Parking program** ([city newsroom, Apr 2024](https://www.burbankca.gov/newsroom/-/newsdetail/20124/burbank-city-council-moves-forward-with-development-process-of-homeless-solutions-center-and-safe-parking-program) [primary record, via search snippet]; then-Mayor Schultz: Burbank "lacks the capacity to adequately assist our existing unhoused population"). **Current status of the Solutions Center as of Dec 2026 is (unverified)** — whether it is funded, under construction, or open was not found in accessible sources; the Granicus agenda archive (data-feeds.md) is the citizen's check.
- **Policy posture:** the FAQ's language is outreach-first, "neither neglect nor purely punitive": repeated voluntary engagement, motel placements, family reunification, "paired with... when necessary, enforcement or abatement processes." The city's five-year homelessness plan (adopted 2022) is at [burbankca.gov](https://www.burbankca.gov/documents/d/guest/attachment-1-five-year-homelessness-plan-jv-sm-mg_clean-11-1-22-1-pdf) (not read this round).
- **Anti-camping post-Grants Pass:** **no Burbank anti-camping ordinance adoption or enforcement push after the June 2024 *Grants Pass v. Johnson* ruling could be found in accessible press or city sources (unverified that none exists).** Searches surfaced only other cities' ordinances. Burbank's response to Grants Pass appears, from the April 2026 FAQ's tone, to have stayed outreach-plus-existing-code rather than a new camping ban — but the Municipal Code itself (available via the city's code publisher) and 2024–25 council agendas are the definitive check a citizen can run.

---

## 6. School enrollment as a demographic signal

Headline series only (BUSD finance is covered by a separate document):

- **2014-15 → 2024-25: BUSD lost 1,089 students, −7.14%** — i.e., from ≈15,257 to **14,168**; within that, **2022-23: 14,432 → 2024-25: 14,168 (−1.83%)** ([FCMAT Fiscal Health Risk Analysis for BUSD, May 12, 2026, §10.1](https://www.fcmat.org/PublicationsReports/burbank-usd-fhra-final-report.pdf)) [primary record]. FCMAT notes the district did not provide its certified 2025-26 enrollment during fieldwork.
- **2025-26: 13,820** per the CDE district profile ([cde.ca.gov sdprofile](https://www.cde.ca.gov/sdprofile/details.aspx?cds=19643370000000), corroborated by [Ed-Data](https://www.ed-data.org/district/los-angeles/burbank-unified)) — **(unverified: both pages are bot/captcha-gated; figure comes from the search index of those pages)**. If right, that is another −348 (−2.5%) in one year, steeper than the prior trend and close to the statewide −1.3% ([EdSource](https://edsource.org/2026/california-schools-face-budget-cuts-as-enrollment-drops-by-74961-students/756174) [press]).
- Signal, not noise: enrollment is falling ~5× faster than population, consistent with the Burbank Leader's framing of an "exodus of young families" priced out of a city where the median house is ~$1.1–1.2M and 59% of renters are burdened. The under-18 share (19.1%) is already below the county norm.

---

## What we could not access (and citizen workarounds)

| Blocked / missing | Workaround for a citizen |
|---|---|
| Classic Census API without a key (redirects to `missing_key.html`) | Use [data.census.gov](https://data.census.gov/profile?g=160XX00US0608954) in a browser — every table cited here is there; or register a free Census API key |
| `burbankca.gov` pages and newsroom (403 for bots; pages are also JS-rendered) | Open normally in a browser; or Wayback Machine captures (the April 2026 Homeless FAQ was read that way); staff reports also live on [Granicus](https://burbank.granicus.com) |
| CDE DataQuest (`dq.cde.ca.gov`, Radware bot wall) and CDE profile pages (captcha) | Open [DataQuest](https://dq.cde.ca.gov/dataquest/) or [Ed-Data's Burbank Unified page](https://www.ed-data.org/district/los-angeles/burbank-unified) in a browser for the full enrollment time series |
| Zillow / Redfin market pages (403) | Open in a browser; both publish Burbank median-price dashboards; myBurbank occasionally carries market-stat columns |
| 2025 and 2026 PIT results from a primary LAHSA or city release | Check [lahsa.org/data](https://www.lahsa.org/data) (city-level dashboards), the city newsroom, or email Burbank Homeless Services (818-238-5182); the LA Almanac table is the accessible compilation meanwhile |
| Homeless Solutions Center current status; post-Grants Pass code changes | Search Granicus agendas for "Homeless Solutions Center" / "camping"; Municipal Code via the city clerk |
| HCD Annual Progress Report (permits/completions by year) | [data.ca.gov APR dataset](https://data.ca.gov/dataset/housing-element-annual-progress-report-apr-data) or the city's APR page — would turn §3's stock numbers into a production chart |
| Armenian-ancestry population share | ACS table B04006 (ancestry) at data.census.gov |

---

## Dashboard-ready facts

Each line: metric — value (year/basis) — source.

1. **Population trend:** 103,340 (2010) → 107,337 (2020) → 106,229 (Jan 1, 2026 est.) — [2010 Census](https://data.census.gov/table/DECENNIALSF12010.P1?g=160XX00US0608954) / [2020 Census](https://data.census.gov/table/DECENNIALPL2020.P1?g=160XX00US0608954) / [DOF E-1 2026](https://dof.ca.gov/forecasting/demographics/estimates-e1/)
2. **Annual DOF series (line chart):** 107,171 · 106,501 · 105,385 · 105,520 · 105,623 · 105,713 · 106,229 (4/1/20 then each Jan 1, 2021–2026) — [DOF E-4](https://dof.ca.gov/media/docs/forecasting/Demographics/estimates/e-4-population-estimates-for-cities-counties-and-the-state-2021-2026-with-2020-census-benchmark/E-4_2026_InternetVersion.xlsx)
3. **Renter share: 56.7%** (owner 43.3%; 24,397 vs 18,598 households, ACS 2020–24) — [B25003](https://data.census.gov/table/ACSDT5Y2024.B25003?g=160XX00US0608954)
4. **Renter share, comparison bar chart:** Burbank 56.7% · Pasadena 57.5% · Glendale 64.8% · LA County 54.1% (ACS 2020–24) — same table, geographies 0656000 / 0630000 / county 037
5. **Median household income: $97,082** (ACS 2020–24) — [S1901](https://data.census.gov/table/ACSST5Y2024.S1901?g=160XX00US0608954)
6. **Owner vs renter median income: $140,213 vs $71,150** (ACS 2020–24) — [B25119](https://data.census.gov/table/ACSDT5Y2024.B25119?g=160XX00US0608954)
7. **Poverty rate: 10.7%** (65+: 14.7%; under 18: 10.8%; ACS 2020–24) — [S1701](https://data.census.gov/table/ACSST5Y2024.S1701?g=160XX00US0608954)
8. **Median gross rent: $2,192** (ACS 2020–24; $2,255 on 2025 1-yr) — [B25064](https://data.census.gov/table/ACSDT5Y2024.B25064?g=160XX00US0608954)
9. **Market median rent: $2,053, −1.5% YoY** (Apartment List, Dec 2026 report) — [apartmentlist.com](https://www.apartmentlist.com/rent-report/ca/burbank)
10. **Rent burden: 59.4% of renters pay 30%+; 33.2% pay 50%+** (of 23,340 computed, ACS 2020–24) — [B25070](https://data.census.gov/table/ACSDT5Y2024.B25070?g=160XX00US0608954)
11. **Median home value: $1,089,100** (owner-occupied, ACS 2020–24); market median sale ≈ $1.2M mid-2026 (unverified, Zillow via snippet) — [B25077](https://data.census.gov/table/ACSDT5Y2024.B25077?g=160XX00US0608954)
12. **Housing units: 45,616 (2020) → 47,279 (1/1/26), +536 during 2025** — [2020 Census H1](https://data.census.gov/table/DECENNIALPL2020.H1?g=160XX00US0608954) / [DOF E-1 2026](https://dof.ca.gov/media/docs/forecasting/Demographics/estimates-e1/E-1_2026_InternetVersion.xlsx); vs RHNA 8,772 (plans-elections.md)
13. **Vacancy: 7.0%** ACS survey basis 2020–24 (4.3% on 2020 Census) — [B25002](https://data.census.gov/table/ACSDT5Y2024.B25002?g=160XX00US0608954)
14. **Median age 40.1 · under-18 19.1% · 65+ 16.3% · household size 2.41** (ACS 2020–24) — [S0101](https://data.census.gov/table/ACSST5Y2024.S0101?g=160XX00US0608954) / [B25010](https://data.census.gov/table/ACSDT5Y2024.B25010?g=160XX00US0608954)
15. **Race/ethnicity:** 54.1% NH white · 23.9% Latino · 11.5% NH Asian · 3.9% NH Black; **foreign-born 29.9%** (ACS 2020–24) — [B03002](https://data.census.gov/table/ACSDT5Y2024.B03002?g=160XX00US0608954) / [B05002](https://data.census.gov/table/ACSDT5Y2024.B05002?g=160XX00US0608954)
16. **Homeless PIT, city-released basis: 275 (2023) → 258 (2024)** — [city release via myBurbank](https://myburbank.com/burbanks-homeless-count-declines-by-17-within-the-last-year/)
17. **Homeless PIT, LAHSA/LA Almanac basis: 129 (2023) · 123 (2024) · 110 (2025) · 143 (2026)** — [laalmanac.com](https://www.laalmanac.com/social/so14b.php) (2025–26 unverified against a primary release; label the basis on any chart)
18. **Shelter pipeline: ~49 beds / 26 interim units planned** (Homeless Solutions Center, Apr 2024 council action; status unverified) + 4 family units at HALA Buena Vista Access Center — [city newsroom](https://www.burbankca.gov/newsroom/-/newsdetail/20124/burbank-city-council-moves-forward-with-development-process-of-homeless-solutions-center-and-safe-parking-program) / [April 2026 FAQ](https://www.burbankca.gov/documents/d/guest/homeless-services-faq_final-4-22-26)
19. **BUSD enrollment: ≈15,257 (2014-15) → 14,432 (2022-23) → 14,168 (2024-25) → 13,820 (2025-26, unverified)** — [FCMAT FHRA, May 2026](https://www.fcmat.org/PublicationsReports/burbank-usd-fhra-final-report.pdf) / [CDE profile](https://www.cde.ca.gov/sdprofile/details.aspx?cds=19643370000000)

---

## Sources

**Primary — U.S. Census Bureau** (all fetched via `data.census.gov/api/access/data/table?...&g=160XX00US0608954`, no key; browsable at the [Burbank profile](https://data.census.gov/profile?g=160XX00US0608954)) [primary record]
- 2010 Decennial SF1 (P1, H1); 2020 Decennial PL (P1, H1)
- ACS 2020–2024 5-year: B01003, B01002, B03002, B05002, B25001, B25002, B25003, B25010, B25064, B25070, B25077, B25119, S0101, S1701, S1901; comparison geos: Glendale (0630000), Pasadena (0656000), LA County (06037)
- ACS 1-year 2024 and 2025: B01003, B19013, B25003, B25064, B25077

**Primary — State of California** [primary record]
- [DOF E-1 2026](https://dof.ca.gov/forecasting/demographics/estimates-e1/) ([xlsx](https://dof.ca.gov/media/docs/forecasting/Demographics/estimates-e1/E-1_2026_InternetVersion.xlsx)) — population and housing units, 1/1/25 and 1/1/26
- [DOF E-4 2021–2026](https://dof.ca.gov/media/docs/forecasting/Demographics/estimates/e-4-population-estimates-for-cities-counties-and-the-state-2021-2026-with-2020-census-benchmark/E-4_2026_InternetVersion.xlsx) — annual series
- [FCMAT, Fiscal Health Risk Analysis: Burbank USD, May 12, 2026](https://www.fcmat.org/PublicationsReports/burbank-usd-fhra-final-report.pdf) — enrollment §10.1
- [CDE district profile, BUSD](https://www.cde.ca.gov/sdprofile/details.aspx?cds=19643370000000) (captcha-gated; 2025-26 figure via search snippet, unverified)

**Primary — City of Burbank** (site blocks bots; read via Wayback captures or search snippets as flagged) [primary record]
- [Homeless Outreach Services FAQ, updated April 2026](https://www.burbankca.gov/documents/d/guest/homeless-services-faq_final-4-22-26) (read in full via Wayback)
- [Homelessness hub page](https://www.burbankca.gov/homelessness) (Wayback; thin JS shell) · [2244 N. Buena Vista HALA Access Center page](https://www.burbankca.gov/web/community-development/2244-n.-buena-vista-street-hala-access-center) (snippet)
- [Newsroom: 2024 homeless count declines](https://www.burbankca.gov/newsroom/-/newsdetail/20124/burbank-s-homeless-count-declines-1) (via myBurbank reprint) · [Newsroom: Homeless Solutions Center & Safe Parking, Apr 2024](https://www.burbankca.gov/newsroom/-/newsdetail/20124/burbank-city-council-moves-forward-with-development-process-of-homeless-solutions-center-and-safe-parking-program) (snippet)
- Calendar listings: [2025 count, Feb 18, 2025](https://www.burbankca.gov/calendar/-/calendar/event/3227527/0) · [2026 count, Jan 20, 2026](https://www.burbankca.gov/calendar/-/calendar/event/3910333/0)
- [Five-Year Homelessness Plan (2022)](https://www.burbankca.gov/documents/d/guest/attachment-1-five-year-homelessness-plan-jv-sm-mg_clean-11-1-22-1-pdf) (located, not read)

**Press**
- [myBurbank: "Burbank's Homeless Count Declines by 17...", Oct 2, 2024](https://myburbank.com/burbanks-homeless-count-declines-by-17-within-the-last-year/) (city press-release reprint)
- [myBurbank: "Authority Says Burbank Has a Decline...", Sept 8, 2022](https://myburbank.com/authority-says-burbank-has-a-decline-in-its-homeless-population/)
- [EdSource: statewide 2025-26 enrollment decline](https://edsource.org/2026/california-schools-face-budget-cuts-as-enrollment-drops-by-74961-students/756174)
- [LAist: 2025 LA homeless count down](https://laist.com/news/housing-homelessness/homelessness-la-region-annual-count-2025) (countywide context)

**Aggregators**
- [LA Almanac: Homeless by City in LA County, 2020–2026](https://www.laalmanac.com/social/so14b.php) (compiling LAHSA et al.)
- [Apartment List: Burbank Rent Report, December 2026](https://www.apartmentlist.com/rent-report/ca/burbank) (model estimate)
- [Zillow Burbank home values](https://www.zillow.com/home-values/12447/burbank-ca/) / [Redfin Burbank housing market](https://www.redfin.com/city/2832/CA/Burbank/housing-market) (both bot-blocked; figures via search snippets, unverified)
- [Ballotpedia: Measure RC (Nov 2020)](https://ballotpedia.org/Burbank,_California,_Measure_RC,_Rent_Control_Ordinance_(November_2020))

**Cross-references in this corpus:** civic-ecosystem.md (Tenants Union, DSA-LA), plans-elections.md (Housing Element, RHNA 8,772, Nov 2026 results), finances.md (ballot-measure history), history.md (sundown-town history), data-feeds.md (which city feeds block bots and the workarounds).

## Revisions

A dated record of substantive changes to this document; the full
line-by-line history is the file's commit log on GitHub, linked at the
top of this page.

- **December 4, 2026** — initial public snapshot.
