# Burbank by the Numbers: Per-Capita Benchmarks and Peer-City Comparisons

**Abstract.** This document puts Burbank's government finances in context — per resident, and against four full-service peer cities (Glendale, Pasadena, Santa Monica, Torrance) — so the question "how well is the government doing with the money?" becomes answerable with denominators instead of raw millions. Core findings: Burbank spends about **$2,628 per resident from its General Fund** (FY 2026-27 budget); its much-discussed structural deficit is **~1.0% of recurring revenues** — real but small; its CalPERS unfunded pension liability works out to **~$4,100 per resident**, with annual catch-up payments consuming **~14.4% of the General Fund**; and police spending is **~$724 per resident and ~28% of recurring General Fund spending** (roughly in line with its own actuals as reported to the State Controller: $716/resident in FY 2024-25, mid-pack among the five peers). On the State Controller's all-funds basis Burbank spends **$6,642 per resident** — more than Glendale or Torrance, less than Pasadena or Santa Monica — but that figure is dominated by Burbank Water and Power, so it measures *how much government Burbank runs*, not how expensively it runs it. Burbank's long-term bonded debt ($2,198/resident, all utility revenue bonds) is the **lowest of the five peers**, its pension funded ratio (~75%) is typical of CalPERS cities, and its staffing (~14.7 employees per 1,000 residents) sits between leaner contract-adjacent peers and heavier ones — with every one of these comparisons needing the full-service-city caveat spelled out below.

**Researched: 2026-12-04.** All figures cite sources inline; computed numbers show their inputs. Claims that could not be verified are marked **(unverified)**. Source grades: **[primary record]** (government data/documents), **[press]**, **[aggregator]**.

> **Access note:** The State Controller's "By the Numbers" portal (`bythenumbers.sco.ca.gov`) is a Socrata instance whose API answered plain GETs throughout — it is the backbone of this document, and the same raw datasets are mirrored on data.ca.gov. The CA Secretary of State's report-of-registration PDFs (`elections.cdn.sos.ca.gov`) and CDTFA's tax-rate page answered GETs. `burbankca.gov` documents were read via files retrieved earlier in this research cycle (see finances.md access note); the Glendale budget document and Torrance ACFR were read via Wayback Machine captures of the cities' own URLs. SCO's Government Compensation in California site (`gcc.sco.ca.gov`) returned HTTP 403 and could not be used.

---

## 1. Denominators

Nothing below makes sense without being explicit about what we divide by.

| Denominator | Value | Source |
|---|---|---|
| Burbank population, 2020 Census | **107,337** | corpus convention (see [finances.md](finances.md)); US Census |
| Burbank population, DOF estimate used by SCO for FY 2024-25 | **106,146** | [SCO City Revenues dataset](https://bythenumbers.sco.ca.gov/d/rrtv-rsj9), `estimated_population` field for Burbank, FY 2025 **[primary record]** |
| Burbank registered voters, 15-day Report of Registration, Nov 3, 2026 election | **72,283** | [CA SOS ROR, political subdivisions](https://elections.cdn.sos.ca.gov/ror/15day-gen-2026/politicalsub.pdf) **[primary record]** |
| — same, Nov 5, 2024 election | **70,647** | [CA SOS ROR 2024](https://elections.cdn.sos.ca.gov/ror/15day-gen-2024/politicalsub.pdf) **[primary record]** |
| — same, Nov 8, 2022 election | **69,437** | [CA SOS ROR 2022](https://elections.cdn.sos.ca.gov/ror/15day-general-2022/politicalsub.pdf) **[primary record]** |
| Peer populations (DOF estimates in SCO FY 2024-25 data) | Glendale **192,212** · Pasadena **140,631** · Santa Monica **93,212** · Torrance **143,261** | same SCO dataset **[primary record]** |

Convention below: budget-document ratios (FY 2026-27) use the 2020 Census 107,337 for continuity with the rest of this corpus; SCO actuals (FY 2024-25) use the DOF estimates embedded in the SCO data. Using one or the other moves any Burbank per-capita figure by about 1%.

Why Torrance is in the table: like Burbank it is a full-service city (own police, fire, transit system, water utility — though not its own electric utility) of comparable scale, and it is the one peer here that *hasn't* been part of the corpus so far; it turns out to be the most instructive contrast (lowest spending, highest pension funded ratio — via a trick, see §5).

---

## 2. The peer table: State Controller "By the Numbers" data

The State Controller's Office collects an annual Financial Transactions Report (FTR) from every California city and publishes it at [bythenumbers.sco.ca.gov](https://bythenumbers.sco.ca.gov) **[primary record]**. The most recent year available is **FY 2024-25** (fiscal year ended June 30, 2025) in the raw [City Revenues](https://bythenumbers.sco.ca.gov/d/rrtv-rsj9) / [City Expenditures](https://bythenumbers.sco.ca.gov/d/ju3w-4gxp) datasets (updated Oct 28, 2026); the SCO's own pre-computed [revenues-per-capita](https://bythenumbers.sco.ca.gov/d/ky7j-fsk5) / [expenditures-per-capita](https://bythenumbers.sco.ca.gov/d/ykhf-vfsr) datasets run through FY 2023-24. The same raw data is mirrored at [data.ca.gov](https://data.ca.gov/dataset/cities-raw-data-for-fiscal-year-2024-25).

**Method check:** summing every raw revenue row for Burbank FY 2023-24 gives $705,883,355 — exactly matching SCO's own published FY 2023-24 total ($705,883,355, per capita $6,684). So the FY 2024-25 totals below, computed the same way, aggregate on SCO's own basis.

### All-funds totals and per-capita, FY 2024-25 (computed from SCO raw data)

| City | Population (DOF) | Total revenues | Rev/capita | Total expenditures | Exp/capita |
|---|---|---|---|---|---|
| **Burbank** | 106,146 | $765,180,234 | **$7,209** | $705,060,772 | **$6,642** |
| Glendale | 192,212 | $1,096,219,340 | $5,703 | $1,020,786,004 | $5,311 |
| Pasadena | 140,631 | $1,088,278,897 | $7,739 | $1,059,789,314 | $7,536 |
| Santa Monica | 93,212 | $918,126,739 | $9,850 | $905,268,480 | $9,712 |
| Torrance | 143,261 | $567,028,638 | $3,958 | $507,171,079 | $3,540 |

Arithmetic, Burbank row: $765,180,234 / 106,146 = $7,209; $705,060,772 / 106,146 = $6,642. (Same division per row.)

Prior-year cross-check (SCO's own published per-capita figures, FY 2023-24): Burbank $6,684 rev / $5,989 exp; Glendale $5,170 / $4,950; Pasadena $7,499 / $6,881; Santa Monica $9,496 / $9,118; Torrance $3,596 / $3,026 ([SCO per-capita datasets](https://bythenumbers.sco.ca.gov/d/ky7j-fsk5)) **[primary record]**.

### Long-term debt outstanding, end of FY 2024-25 (computed from SCO raw workbook, bonds + notes/loans)

From the FTR long-term-debt schedules (sheets "CIX_LT_DEBT" and "CIX_OTHER_LT_DEBT" in the [FY 2024-25 raw workbook](https://data.ca.gov/dataset/cities-raw-data-for-fiscal-year-2024-25)), summing end-of-year principal payable **[primary record]**:

| City | LT debt outstanding | Of which governmental funds | Debt/capita |
|---|---|---|---|
| **Burbank** | **$233,345,296** | **$0** (all utility revenue bonds) | **$2,198** |
| Glendale | $564,316,643 | $15,330,973 | $2,936 |
| Pasadena | $691,388,116 | $380,630,454 | $4,916 |
| Santa Monica | $284,525,358 | $209,941,943 | $3,052 |
| Torrance | $362,141,881 | $359,482,608 | $2,528 |

Arithmetic, Burbank: $233,345,296 / 106,146 = $2,198. The $233.3M figure matches the audited ACFR exactly ($233.3M revenue bonds, all in business-type activities — [ACFR 2025](https://www.burbankca.gov/documents/d/financial-services/acfr-2025)), a good external-consistency check on the SCO data. Excludes leases/subscriptions and claims liabilities. Note Torrance's $358.8M of *governmental* bonds — overwhelmingly its 2021 pension obligation bonds, which matters in §5.

### Net pension liability (GASB accounting basis), FY 2023-24 reporting (latest in SCO dataset)

From [Cities' Net Pension Asset and Liability, FY 2020-21 to 2023-24](https://bythenumbers.sco.ca.gov/d/83vk-3ee7) **[primary record]**; per capita uses the FY 2023-24 DOF populations (Burbank 105,603; Glendale 191,586; Pasadena 139,692; Santa Monica 92,912; Torrance 142,910):

| City | Net pension liability (all funds) | NPL/capita |
|---|---|---|
| **Burbank** | $299,529,000 + $105,021,093 = **$404,550,093** | **$3,831** |
| Glendale | $695,973,541 | $3,633 |
| Pasadena | $594,622,765 | $4,257 |
| Santa Monica | $504,272,414 | $5,427 |
| Torrance | $250,456,843 | $1,753 |

(Burbank's FY 2024-25 ACFR shows the newer measurement: NPL $373.1M at the June 30, 2024 measurement date — [finances.md §5](finances.md). The SCO dataset lags a year; the table above is used only because it is the one like-for-like, same-year source across all five cities. Pasadena's figure includes its internal-service-fund share and is CalPERS-plans-only on this basis; Pasadena also has a closed legacy Fire & Police Retirement System outside CalPERS, so its true pension footprint is somewhat larger **(extent unverified)**.)

---

## 3. Burbank's headline numbers, per resident

Computed from the corpus's verified FY 2026-27 figures ([finances.md](finances.md), citing the [June 2, 2026 staff report](https://www.burbankca.gov/documents/d/guest/staff-report-budget-public-hearing-fy-2026-27-final) and [Attachment 6](https://www.burbankca.gov/documents/d/guest/attachment-6-gf-budget-matrix-public-hearing-fy-2026-27)) **[primary record]**:

| Framing | Arithmetic | Result |
|---|---|---|
| General Fund appropriations per resident | $282,127,444 / 107,337 | **$2,628** (= $2,658 on DOF 106,146) |
| All-funds budget per resident | $1,014,669,144 / 107,337 | **$9,453** (BWP-dominated; see caveat §10) |
| Recurring deficit as % of recurring revenues | $2,697,119 / $272,194,764 | **0.99% ≈ 1.0%** |
| Recurring deficit per resident | $2,697,119 / 107,337 | **$25 per resident per year** |
| Measure C's expected ~$3M/yr vs the gap | ~$3,000,000 vs $2,697,119 | covers ~111% of the FY 26-27 gap |
| CalPERS UAL per resident | $439,142,771 / 107,337 | **$4,091** (= $4,137 on DOF 106,146) |
| Annual UAL payment as % of GF appropriations | ~$40,700,000 / $282,127,444 | **14.4%** |
| — as % of GF recurring expenses | ~$40,700,000 / $274,841,883 | **14.8%** |
| UAL payment per resident | ~$40,700,000 / 107,337 | **~$379/yr** |
| Police budget per resident (FY 26-27 recurring) | $77,731,822 / 107,337 | **$724** |
| Police as % of GF recurring expenses | $77,731,822 / $274,841,883 | **28.3%** |
| Police + Fire as % of GF recurring expenses | ($77,731,822 + $56,733,795) / $274,841,883 | **48.9%** (matches the city's "nearly half" claim) |
| Audited GF fund balance per resident | $178,800,000 / 107,337 | **~$1,666** |

The UAL figure: the SCO's [CalPERS contracting-agencies dataset](https://bythenumbers.sco.ca.gov/d/4mw7-e9iu) puts Burbank's three plans at a combined unfunded liability of $251,722,402 + $75,543,986 + $111,876,383 = **$439,142,771** (FY 2023-24 reporting) — matching the "just over $439 million" in the city's May 2025 budget presentation to the dollar, which strongly suggests both rest on the June 30, 2023 CalPERS valuations **(valuation date inferred, unverified)**.

---

## 4. Police spending in peer context

Police cost/share is a live question for the incoming DSA-majority council. Two ways to frame it, both from SCO FY 2024-25 actuals (police *current expenditures*, [City Expenditures dataset](https://bythenumbers.sco.ca.gov/d/ju3w-4gxp)) **[primary record]**:

| City | Police spending FY 24-25 | Per capita | % of total city spending |
|---|---|---|---|
| **Burbank** | **$76,037,729** | **$716** | **10.8%** |
| Glendale | $126,781,036 | $660 | 12.4% |
| Pasadena | $112,027,030 | $797 | 10.6% |
| Santa Monica | $127,810,300 | $1,371 | 14.1% |
| Torrance | $97,253,850 | $679 | 19.2% |

Arithmetic, Burbank: $76,037,729 / 106,146 = $716; $76,037,729 / $705,060,772 = 10.8%.

**Read the right column with care.** The "% of total spending" denominator includes utilities: Burbank, Glendale and Pasadena all run electric utilities that inflate their totals, while Santa Monica and Torrance don't — which is most of why Torrance "spends 19% on police." Per-capita is the cleaner cross-city comparison: Burbank ($716) sits mid-pack, above Glendale ($660) and Torrance ($679), below Pasadena ($797) and far below Santa Monica ($1,371). Within Burbank's own General Fund, the honest statement is the budget one: **police are 28.3% of recurring GF spending, police+fire 48.9%** (§3). Peer same-basis GF shares would need each city's GF budget detail, which was not assembled here **(not computed)**.

Note the two bases for Burbank police differ sensibly: $77.7M budgeted FY 26-27 (GF recurring) vs $76.0M actual FY 24-25 current expenditures reported to SCO — different years and definitions, no contradiction.

---

## 5. Pensions in peer and statewide context

From the SCO's [Funding Positions of CalPERS Contracting Agencies](https://bythenumbers.sco.ca.gov/d/4mw7-e9iu) (FY 2023-24 reporting; market value of assets ÷ actuarial liabilities, all CalPERS plans combined, computed) **[primary record]**:

| City | Actuarial liabilities | Unfunded (UAL) | Funded ratio (computed) | UAL/capita |
|---|---|---|---|---|
| **Burbank** | $1,782,090,197 | **$439,142,771** | **75.4%** | **$4,158** |
| Glendale | $2,468,909,707 | $734,394,678 | 70.3% | $3,833 |
| Pasadena (CalPERS only) | $2,245,004,278 | $629,218,613 | 72.0% | $4,504 |
| Santa Monica | $2,378,159,211 | $571,533,628 | 76.0% | $6,151 |
| Torrance | $1,909,364,342 | $266,312,775 | 86.1% | $1,863 |

Arithmetic, Burbank: assets ($848,078,586 + $221,909,917 + $272,958,920) ÷ liabilities ($1,099,800,989 + $297,453,904 + $384,835,304) = $1,342,947,423 / $1,782,090,197 = 75.4%; UAL $439,142,771 / 105,603 = $4,158. Burbank's three plans individually: Miscellaneous 77.1% funded; its two safety plans 74.6% and 70.9% (the dataset's category codes don't label which is police and which is fire **(mapping unverified)**). The city's own "average funded status 77.1%" ([May 2025 presentation](https://burbank.granicus.com/MetaViewer.php?view_id=44&clip_id=10859&meta_id=444670)) matches the Miscellaneous plan's ratio; the asset-weighted all-plans figure computes to 75.4%.

**Statewide yardstick:** the whole CalPERS fund (PERF) was 75% funded at June 30, 2024, **79%** at June 30, 2025 (after an 11.6% preliminary return — [CalPERS, July 2025](https://www.calpers.ca.gov/newsroom/calpers-news/2025/calpers-announces-preliminary-116-return-for-2024-25-fiscal-year)), and a preliminary **85%** at June 30, 2026 (14.8% return — [CalPERS, July 2026](https://www.calpers.ca.gov/newsroom/calpers-news/2026/calpers-posts-preliminary-investment-return-for-fiscal-year-2025-26)) **[primary record]**. So Burbank's ~75% (on June 30, 2023 valuations) was *typical* of CalPERS as a whole at the matching point in time, and the strong FY 2024-25 and FY 2025-26 market years should lift Burbank's next valuations materially — a tailwind for the structural-deficit outlook that the FY 2026-27 budget documents, written earlier, do not yet reflect. Newer Burbank-specific valuation reports exist on calpers.ca.gov but sit behind a search UI and were not retrieved **(current plan-level ratios unverified)**.

**The Torrance asterisk:** Torrance looks best funded (86.1%) and lowest UAL/capita — but it got there by issuing ~$350M of pension obligation bonds in 2021, which simply moves the liability into the debt table (§2: $359M of governmental bonded debt, vs Burbank's $0). Add Torrance's governmental debt back and the two cities' per-capita retirement-related burdens converge. This is the single best illustration in the dataset of why per-capita tables need footnotes.

---

## 6. Staffing: employees per 1,000 residents

Sources differ in basis — this is the least comparable table here, flagged cell by cell:

| City | Employees | Basis & source | Per 1,000 residents |
|---|---|---|---|
| **Burbank** | **1,564** (FY 2024-25) | full+part-time headcount, [ACFR 2025 Table 16](https://www.burbankca.gov/documents/d/financial-services/acfr-2025) **[primary record]** | **14.7** |
| Glendale | 1,651 (FY 2025-26 authorized) | **full-time only**, excludes hourly ([FY 26-27 budget study session 1, April 30, 2026](https://www.glendaleca.gov/home/showpublisheddocument/82905/639135040708470000), via Wayback) **[primary record]** | 8.6 (understated vs others) |
| Pasadena | 2,380.88 (FY 2024-25) | full+part-time, [ACFR FY 2025](https://ww2.cityofpasadena.net/2026%20Agendas/Feb_23_26/AR%207%20Attachment%20A%20-%20FY%202025%20City%20of%20Pasadena%20Annual%20Comprehensive%20Financial%20Report%20(Final)%20(Unsecured%20for%20Internal%20Use).pdf) **[primary record]** | 16.9 |
| Santa Monica | 2,124.8 (FY 2024-25) | FTE (2,080 hrs = 1), [ACFR FY 2025, p.229](https://www.santamonica.gov/media/Finance/Budgets%20&%20Reports/2025/2025%20Annual%20Comprehensive%20Financial%20Report.pdf) **[primary record]** | 22.8 |
| Torrance | 1,556 (FY 2023-24) | full+part-time headcount, [ACFR FY 2024, Exhibit 1](https://www.torranceca.gov/home/showpublisheddocument/93134/638711578493600000) (via [Wayback](http://web.archive.org/web/20260204233455/https://www.torranceca.gov/home/showpublisheddocument/93134/638711578493600000)) **[primary record]** | 10.9 |

Arithmetic, Burbank: 1,564 / 106,146 × 1,000 = 14.7. (Cross-check: summing the 15 departmental "Total Staff Years" tables in the FY 2026-27 proposed budget gives ≈1,578 budgeted staff years — consistent with the ACFR headcount.) Data quirk: ACFR Table 16's FY 2025 column shows Electric 73 / Water 319, almost certainly a transposition of the prior years' ~300 / ~54 pattern **(apparent error in source; total unaffected)**.

**Enterprise-stripped comparison (ANALYSIS-grade, computed here):** removing each city's utility/transit enterprise staffing to approximate general-government service levels — Burbank governmental-activities functions only (gen govt 197 + police 266 + fire 144 + public works 124 + comm dev 112 + parks 195 + library 67 = 1,105): **10.4/1,000**. Pasadena ex-Water & Power (2,380.88 − 430 = 1,950.88): 13.9. Santa Monica ex-Big Blue Bus and utility/enterprise lines (≈1,421.7): 15.3. Torrance ex-transit/water/sewer/airport (1,315): 9.2. Glendale GF-only authorized positions (999.0): 5.2 — but again full-time-only, so not fairly comparable. On this stripped basis Burbank is mid-pack, not an outlier. These subtractions are the author's, with judgment calls about which functions count as "enterprise" — treat as directional only.

---

## 7. Election turnout denominators

- **Registered voters in Burbank:** 72,283 (Oct 2026) · 70,647 (Oct 2024) · 69,437 (Oct 2022) — all 15-day Reports of Registration, CA SOS (§1) **[primary record]**. Registration grew +4.1% over the four years; 72,283 registered ÷ 107,337 residents = 67% of the total population is registered.
- **November 3, 2026:** 39,328 votes were cast on Measure C (31,072 + 8,256, the highest-participation Burbank contest — [results.lavote.gov](https://results.lavote.gov/text-results/4348)) **[primary record]**. **39,328 / 72,283 = 54.4%** — a *floor* for turnout (voters who skipped Measure C but voted other contests aren't counted; certified ballots-cast-by-city was not yet published at research time). This firms up the "~55% (estimate)" in [plans-elections.md §B.4](plans-elections.md) with the correct 2026 registration denominator.
- **November 2022 (prior municipal election):** 52.2% turnout on 69,775 certified registered voters, per the county's Dec 5, 2022 certification as reported by [Media City Groove](https://mediacitygroove.com/changing-of-the-guard-at-burbank-city-hall/news-and-general-info/) **[press]**. (The 15-day ROR count, 69,437, is consistent — registration rises slightly by election day.)
- **November 2024 (presidential):** Burbank-specific ballots cast could not be retrieved this session (the county JSON reports registration countywide only; the SOS statement-of-vote by-city files returned 403) **(unverified)**. Presidential-year turnout typically runs 20+ points above municipal-cycle turnout.
- So the usable dashboard sentence: *Burbank's 2026 municipal turnout was at least 54% of registered voters, up from 52% in 2022.*

---

## 8. Tax rates in context

### Sales tax — the corpus figure is now stale

Burbank's combined sales-tax rate is **11.00% effective October 1, 2026** — not the 10.25% in [finances.md §4](finances.md), which was correct when Measure P took effect in 2019 but has been overtaken by two *county* increases: LA County Measure A (homelessness ½-cent replacing the ¼-cent Measure H, effective April 1, 2025 → Burbank 10.50%) and **Measure ER** (county half-cent for healthcare, approved June 2026, effective October 1, 2026 → Burbank 11.00%). Sources: [CDTFA city & county rates page](https://cdtfa.ca.gov/taxes-and-fees/rates.aspx) (read Dec 4, 2026; rates effective Oct 1, 2026) and [CDTFA notice L-1037](https://cdtfa.ca.gov/formspubs/l1037.pdf) ("Burbank … 10.500% → 11.000%") **[primary record]**; [Fox LA on the Oct 1 change](https://www.foxla.com/news/la-county-sales-tax-increase-rates-october-1) **[press]**.

| City | Combined rate (Oct 1, 2026, CDTFA) | City add-on share |
|---|---|---|
| Los Angeles (city) | 10.25% | none (county base) |
| Torrance | 10.75% | 0.50% |
| **Burbank** | **11.00%** | **0.75% (Measure P, 2018)** |
| Glendale | 11.00% | 0.75% |
| Pasadena | 11.00% | 0.75% |
| Santa Monica | 11.25% | 1.00% |

So Burbank's rate is identical to its immediate neighbors' — its 0.75% Measure P is the norm, not an outlier. (Proposed city-of-LA Measure FD could later take LA to 10.75% **(pending, unverified)** **[press]**.)

### Transient Occupancy Tax (hotel tax)

SCO's [City TOT dataset](https://bythenumbers.sco.ca.gov/d/w8wj-pebu) (FY 2023-24 receipts and rates) independently confirms the Measure C framing **[primary record]**:

| City | TOT rate (SCO, FY 2024) | Rate effective since | TOT receipts FY 23-24 | TOT per capita |
|---|---|---|---|---|
| **Burbank (pre-Measure C)** | **10%** | **Sept 27, 1983** | $13,184,332 | **$125** |
| Glendale | 12% | 2015 | $10,156,547 | $53 |
| Pasadena | 12.11% | 1999 | $18,505,295 | $132 |
| Torrance | 11% | 1993 | $12,593,520 | $88 |
| West Hollywood | 12.5% | 2004 | $34,136,456 | — |
| Santa Monica | 15% | 2023 | $65,860,928 | $709 |
| Los Angeles (city) | 14% | 1993 | $335,753,753 | — |

The SCO data confirms the 1983 vintage and every rate in Resolution 26-29,718's comparison except West Hollywood, where SCO says **12.5%** vs the resolution's 12.25% **(discrepancy noted; the resolution may predate a WeHo change or reflect a different component basis — unresolved)**. At 12% from Jan 1, 2027, Burbank moves from the bottom of this table to the Glendale/Pasadena cluster — still below LA (14%) and Santa Monica (15%). Per-capita arithmetic: Burbank $13,184,332 / 105,603 = $125.

### Property tax — Burbank's share of the 1% levy

- The city's own statement: "A total tax of 1% is levied on the Assessed Value (AV) of property… **The City of Burbank receives approximately 18.5% of the 1% levy** on the AV" ([FY 2026-27 Proposed Budget](https://www.burbankca.gov/documents/d/financial-services/proposed-budget-fy-26-27-complete), General Fund revenue section) **[primary record]**. In plain terms: of every property-tax dollar a Burbank owner pays under the basic 1% rate, about 18.5 cents reaches the city; the rest goes to schools, the county, and other agencies.
- Independent corroboration of scale: SCO's [Property Tax – Allocations dataset](https://bythenumbers.sco.ca.gov/d/4r6b-cjt3) shows Burbank's city allocation of the 1% levy at **$48,113,201 in FY 2025-26** (secured $47,819,689 + unsecured $132,370 + HOPTR $161,142), plus a **$10,651,237 ERAF contribution** diverted to schools the same year **[primary record]**. The budget's larger "property tax" line ($85.9M in FY 26-27, [finances.md §1](finances.md)) also includes the VLF-swap and residual RDA distributions, so the two numbers measure different buckets — both are correct.
- Per-capita framing: $48,113,201 / 107,337 = **$448 per resident per year** reaches the city from the basic 1% levy.

---

## 9. ANALYSIS — what the comparisons say, and what they can't

*This section is the author's assessment, labeled as analysis. Everything it leans on is cited above.*

1. **The deficit is a rounding-error-sized flow problem — and the per-capita framing proves it.** $25 per resident per year, 1.0% of recurring revenues, against $1,666 per resident of audited GF fund balance. Measure C alone (~$3M/yr) arithmetically covers the FY 26-27 gap. The honest worry is trajectory (pension payments rising to ~$43.4M in FY 27-28) — not size.
2. **Pensions are the real per-capita story.** $4,091 per resident of unfunded pension promises, and ~$379 per resident per year of catch-up payments — roughly fifteen times the deficit ($40.7M vs $2.7M). Burbank's ~75% funded ratio is *normal* for a CalPERS city (whole-fund: 75% in 2024), and two strong CalPERS return years since the valuation (11.6%, then 14.8%; fund at a preliminary 85%) mean the next valuations will likely look better. The city's aggressive prepayments ($21M supplemental plan + $4.4M trust draw) are the kind of thing per-capita tables don't reward but should.
3. **"Burbank spends $6,642 per resident" is true and misleading without the caveat.** Burbank, Glendale and Pasadena all run electric utilities; Santa Monica runs a bus system and water; Torrance runs transit and water but buys electricity from SCE. All-funds per-capita therefore mostly measures *scope of enterprise*, not efficiency or burden: BWP's costs are paid by ratepayers (including large commercial users like the studios), not taxpayers. The right Burbank number for "cost of general government per resident" is the GF figure, **$2,628** — and no equivalent GF-basis peer table was assembled here, because each city's fund structure differs enough that a fair one requires reading five budget books on a common basis. SCO data cannot do it.
4. **On police, the data complicates both political narratives.** Burbank's police spending per resident ($716 actual) is mid-pack among peers — hardly exceptional. But as a share of Burbank's own discretionary (General Fund) spending, police at 28.3% and safety at 48.9% genuinely dominate — which is structural for a full-service city, since utilities and transit sit outside the GF while police sit squarely inside it. Both facts are true; dashboard should show both.
5. **Debt is Burbank's cleanest bragging right.** Lowest per-capita long-term debt of the five ($2,198), zero governmental bonded debt, confirmed independently in SCO filings and the ACFR. Torrance's seemingly superior pension ratio is largely Burbank's mirror image: Torrance borrowed (POBs) to fund pensions; Burbank kept the liability and no debt. Pasadena carries both high debt ($4,916/capita) *and* high pension UAL.
6. **Staffing comparisons are the least trustworthy table here.** Definitions (headcount vs FTE vs authorized full-time), part-time-heavy functions (parks, library), and enterprise staffing (BWP's 392 staff years ≈ 25% of Burbank's total) swamp real differences. The defensible claims: Burbank's ~14.7 employees/1,000 residents reflects its full-service scope; stripped of enterprises it is unremarkable (~10.4/1,000); Glendale's 8.6 is an artifact of counting only full-timers.
7. **What none of this answers:** value for money. Per-capita tables say Burbank runs a big, lightly-indebted, normally-pensioned, utility-heavy government — they say nothing about whether streets get fixed faster or 911 answered sooner than in Glendale. That requires the service-level outputs ([performance.md](performance.md)) joined to these denominators — exactly what the dashboard can do that no current city document does.

---

## 10. What we could not access

- **gcc.sco.ca.gov / publicpay.ca.gov** (Government Compensation in California) — HTTP 403; would have given uniform positions-and-wages counts across all five cities for the staffing table.
- **Burbank-specific CalPERS actuarial valuation PDFs** (June 30, 2024 and 2025 valuations) — exist per CalPERS circular letters but sit behind calpers.ca.gov's search UI; plan-level funded ratios newer than the SCO FY 2023-24 reporting are therefore **(unverified)**.
- **Certified ballots-cast-by-city for Nov 2024 and Nov 2026** — lavote.gov JSON carries countywide registration only; `elections.cdn.sos.ca.gov` statement-of-vote by-city files returned 403; county certification of the 2026 election was due ~Dec 8, 2026, after research. Turnout figures above are floors or press-certified.
- **Glendale's FY 2024-25 ACFR statistical tables** — the city's document URLs returned 403 directly; Wayback had only fragments, so Glendale staffing uses its budget's authorized-full-time table (different basis).
- **Peer cities' General-Fund-basis budgets** (for a same-basis GF per-capita and police-share-of-GF table) — not assembled; would require reading five budget books.
- **LA County Auditor-Controller AB8/TRA detail** that would independently verify the "18.5% of the 1% levy" share — the budget statement stands alone **(single-source)**.

---

## 11. Dashboard-ready facts

### The peer per-capita table (FY 2024-25 actuals, SCO By the Numbers; debt EOY FY 24-25; pensions FY 23-24 basis)

| Metric | **Burbank** | Glendale | Pasadena | Santa Monica | Torrance | Source |
|---|---|---|---|---|---|---|
| Population (DOF) | 106,146 | 192,212 | 140,631 | 93,212 | 143,261 | [SCO](https://bythenumbers.sco.ca.gov/d/rrtv-rsj9) |
| Revenues/capita | $7,209 | $5,703 | $7,739 | $9,850 | $3,958 | [SCO rev](https://bythenumbers.sco.ca.gov/d/rrtv-rsj9) |
| Spending/capita | $6,642 | $5,311 | $7,536 | $9,712 | $3,540 | [SCO exp](https://bythenumbers.sco.ca.gov/d/ju3w-4gxp) |
| Police/capita | $716 | $660 | $797 | $1,371 | $679 | [SCO exp](https://bythenumbers.sco.ca.gov/d/ju3w-4gxp) |
| LT debt/capita | $2,198 | $2,936 | $4,916 | $3,052 | $2,528 | [SCO raw](https://data.ca.gov/dataset/cities-raw-data-for-fiscal-year-2024-25) |
| Governmental bonded debt | $0 | $15.3M | $380.6M | $209.9M | $359.5M | same |
| CalPERS UAL/capita | $4,158 | $3,833 | $4,504 | $6,151 | $1,863 | [SCO CalPERS](https://bythenumbers.sco.ca.gov/d/4mw7-e9iu) |
| CalPERS funded ratio | 75.4% | 70.3% | 72.0% | 76.0% | 86.1%* | same |
| Employees/1,000 residents | 14.7 | 8.6† | 16.9 | 22.8 | 10.9 | ACFRs/budgets (§6) |
| TOT rate (2026 → 2027) | 10% → 12% | 12% | 12.11% | 15% | 11% | [SCO TOT](https://bythenumbers.sco.ca.gov/d/w8wj-pebu) |
| Sales tax (Oct 2026) | 11.00% | 11.00% | 11.00% | 11.25% | 10.75% | [CDTFA](https://cdtfa.ca.gov/taxes-and-fees/rates.aspx) |

\* Torrance funded ratio boosted by ~$350M pension obligation bonds (in its debt row). † Glendale counts authorized full-time only. All five cities are "full service" to differing degrees; Burbank/Glendale/Pasadena per-capita totals include municipal electric utilities.

### Ratio facts (each with arithmetic shown in §3–§8)

1. **Burbank General Fund spending ≈ $2,628 per resident** ($282,127,444 / 107,337) — FY 2026-27 budget ([staff report](https://www.burbankca.gov/documents/d/guest/staff-report-budget-public-hearing-fy-2026-27-final)).
2. **The structural deficit is ~1.0% of recurring revenues** ($2,697,119 / $272,194,764), about **$25 per resident per year** ([Attachment 6](https://www.burbankca.gov/documents/d/guest/attachment-6-gf-budget-matrix-public-hearing-fy-2026-27)).
3. **Unfunded pension liability ≈ $4,091 per resident** ($439,142,771 / 107,337) ([SCO CalPERS data](https://bythenumbers.sco.ca.gov/d/4mw7-e9iu); matches [May 2025 city presentation](https://burbank.granicus.com/MetaViewer.php?view_id=44&clip_id=10859&meta_id=444670)).
4. **Pension catch-up payments ≈ 14.4% of the General Fund** (~$40.7M / $282.1M), ~**$379 per resident per year** (same sources).
5. **Police = $724 per resident and 28.3% of recurring GF spending** ($77,731,822 / 107,337; / $274,841,883); **police + fire = 48.9%** ([Attachment 6](https://www.burbankca.gov/documents/d/guest/attachment-6-gf-budget-matrix-public-hearing-fy-2026-27)).
6. **Burbank actual police spending, $716/resident, is mid-pack among the five peers** ($76,037,729 / 106,146; peers $660–$1,371) ([SCO](https://bythenumbers.sco.ca.gov/d/ju3w-4gxp)).
7. **Lowest long-term debt of the five peers: $2,198 per resident, none of it governmental** ($233,345,296 / 106,146) ([SCO raw FY 24-25](https://data.ca.gov/dataset/cities-raw-data-for-fiscal-year-2024-25); [ACFR 2025](https://www.burbankca.gov/documents/d/financial-services/acfr-2025)).
8. **Burbank's pension plans are ~75% funded — typical for CalPERS cities** (computed $1,342,947,423 / $1,782,090,197 = 75.4%; CalPERS whole fund 75% at 6/30/2024, 85% preliminary at 6/30/2026) ([SCO](https://bythenumbers.sco.ca.gov/d/4mw7-e9iu); [CalPERS 2026 release](https://www.calpers.ca.gov/newsroom/calpers-news/2026/calpers-posts-preliminary-investment-return-for-fiscal-year-2025-26)).
9. **City workforce ≈ 14.7 employees per 1,000 residents** (1,564 / 106,146 × 1,000), of which BWP is ~25%; ex-enterprise ≈ 10.4/1,000 ([ACFR 2025 Table 16](https://www.burbankca.gov/documents/d/financial-services/acfr-2025)).
10. **Nov 2026 turnout ≥ 54.4% of registered voters** (39,328 Measure C votes / 72,283 registered) vs 52.2% in 2022 ([results.lavote.gov](https://results.lavote.gov/text-results/4348); [SOS ROR 2026](https://elections.cdn.sos.ca.gov/ror/15day-gen-2026/politicalsub.pdf); [Media City Groove](https://mediacitygroove.com/changing-of-the-guard-at-burbank-city-hall/news-and-general-info/) for 2022).
11. **Burbank keeps ~18.5 cents of each basic property-tax dollar** — ~$448 per resident/yr from the 1% levy ($48,113,201 / 107,337) ([FY 26-27 budget](https://www.burbankca.gov/documents/d/financial-services/proposed-budget-fy-26-27-complete); [SCO allocations](https://bythenumbers.sco.ca.gov/d/4r6b-cjt3)).
12. **Sales tax is 11.00% — same as Glendale and Pasadena** (effective Oct 1, 2026, after county Measures A and ER; the city's own share is unchanged at 0.75% Measure P) ([CDTFA](https://cdtfa.ca.gov/taxes-and-fees/rates.aspx), [notice L-1037](https://cdtfa.ca.gov/formspubs/l1037.pdf)). *Supersedes the 10.25% figure in finances.md.*
13. **Hotel-tax receipts were $125 per resident at the old 10% rate** ($13,184,332 / 105,603, FY 23-24); Measure C's 12% moves Burbank from last among peers to the Glendale/Pasadena cluster ([SCO TOT](https://bythenumbers.sco.ca.gov/d/w8wj-pebu)).

---

## Sources

**California State Controller — By the Numbers (Socrata; all answered plain GET) [primary record]**
- [Portal](https://bythenumbers.sco.ca.gov/) · [City Revenues (raw, FY03–FY25)](https://bythenumbers.sco.ca.gov/d/rrtv-rsj9) · [City Expenditures (raw)](https://bythenumbers.sco.ca.gov/d/ju3w-4gxp) · [City Revenues Per Capita](https://bythenumbers.sco.ca.gov/d/ky7j-fsk5) · [City Expenditures Per Capita](https://bythenumbers.sco.ca.gov/d/ykhf-vfsr)
- [Cities' Net Pension Asset and Liability FY 2020-21–2023-24](https://bythenumbers.sco.ca.gov/d/83vk-3ee7) · [Funding Positions of CalPERS Contracting Agencies](https://bythenumbers.sco.ca.gov/d/4mw7-e9iu) · [City TOT FY 2017–2024](https://bythenumbers.sco.ca.gov/d/w8wj-pebu) · [Property Tax – Allocations](https://bythenumbers.sco.ca.gov/d/4r6b-cjt3)
- [Cities Raw Data FY 2024-25 workbook (via data.ca.gov CKAN)](https://data.ca.gov/dataset/cities-raw-data-for-fiscal-year-2024-25) — long-term-debt schedules
- Example API query used: `https://bythenumbers.sco.ca.gov/resource/ju3w-4gxp.json?$select=entity_name,sum(value)&$where=entity_name in('Burbank',…) AND fiscal_year='2025'&$group=entity_name`

**City of Burbank [primary record]** (see [finances.md](finances.md) access note)
- [FY 2026-27 budget staff report](https://www.burbankca.gov/documents/d/guest/staff-report-budget-public-hearing-fy-2026-27-final) · [Attachment 6 GF matrix](https://www.burbankca.gov/documents/d/guest/attachment-6-gf-budget-matrix-public-hearing-fy-2026-27) · [FY 2026-27 Proposed Budget (complete)](https://www.burbankca.gov/documents/d/financial-services/proposed-budget-fy-26-27-complete) (property-tax 18.5% statement; departmental staff-years tables) · [ACFR FY 2024-25](https://www.burbankca.gov/documents/d/financial-services/acfr-2025) (Table 16 employees; debt) · [May 6, 2025 budget presentation](https://burbank.granicus.com/MetaViewer.php?view_id=44&clip_id=10859&meta_id=444670) (UAL $439M, 77.1%)

**Peer cities [primary record]**
- [Santa Monica ACFR FY 2025](https://www.santamonica.gov/media/Finance/Budgets%20&%20Reports/2025/2025%20Annual%20Comprehensive%20Financial%20Report.pdf) (FTE table, p.229)
- [Pasadena ACFR FY 2025](https://ww2.cityofpasadena.net/2026%20Agendas/Feb_23_26/AR%207%20Attachment%20A%20-%20FY%202025%20City%20of%20Pasadena%20Annual%20Comprehensive%20Financial%20Report%20(Final)%20(Unsecured%20for%20Internal%20Use).pdf) (employees by function, p.264)
- [Torrance ACFR FY 2024](https://www.torranceca.gov/home/showpublisheddocument/93134/638711578493600000) (Exhibit 1; read via [Wayback capture](http://web.archive.org/web/20260204233455/https://www.torranceca.gov/home/showpublisheddocument/93134/638711578493600000))
- [Glendale FY 2026-27 Proposed Budget, Study Session 1 (Apr 30, 2026)](https://www.glendaleca.gov/home/showpublisheddocument/82905/639135040708470000) (authorized positions table; read via Wayback capture of June 2026)

**Elections [primary record unless noted]**
- CA SOS 15-day Reports of Registration, political subdivisions: [Nov 2026](https://elections.cdn.sos.ca.gov/ror/15day-gen-2026/politicalsub.pdf) · [Nov 2024](https://elections.cdn.sos.ca.gov/ror/15day-gen-2024/politicalsub.pdf) · [Nov 2022](https://elections.cdn.sos.ca.gov/ror/15day-general-2022/politicalsub.pdf)
- [LA County RR/CC results, Nov 3, 2026](https://results.lavote.gov/text-results/4348) (and JSON `GetElectionData?electionID=4348`)
- [Media City Groove — 2022 certified turnout](https://mediacitygroove.com/changing-of-the-guard-at-burbank-city-hall/news-and-general-info/) **[press]**

**Taxes [primary record unless noted]**
- [CDTFA California City & County Sales & Use Tax Rates](https://cdtfa.ca.gov/taxes-and-fees/rates.aspx) (effective Oct 1, 2026) · [CDTFA notice L-1037 (new rates Oct 1, 2026)](https://cdtfa.ca.gov/formspubs/l1037.pdf)
- [Fox LA: LA County sales tax to 10.25% base, city-by-city list](https://www.foxla.com/news/la-county-sales-tax-increase-rates-october-1) **[press]** · [Avalara Burbank rate page](https://www.avalara.com/us/en/taxrates/state-rates/california/cities/burbank.html) **[aggregator]**

**CalPERS [primary record]**
- [Preliminary 14.8% return FY 2025-26; PERF funded 85%, up from 79%](https://www.calpers.ca.gov/newsroom/calpers-news/2026/calpers-posts-preliminary-investment-return-for-fiscal-year-2025-26)
- [Preliminary 11.6% return FY 2024-25](https://www.calpers.ca.gov/newsroom/calpers-news/2025/calpers-announces-preliminary-116-return-for-2024-25-fiscal-year)

## Revisions

A dated record of substantive changes to this document; the full
line-by-line history is the file's commit log on GitHub, linked at the
top of this page.

- **December 4, 2026** — initial public snapshot.
