# Burbank, CA — Live Data Feed Inventory (engineering reference)

Researched: 2026-12-04

Purpose: catalog every machine-readable or scrape-able live data source about Burbank city government for a Next.js dashboard deployed on Vercel. Every endpoint marked **CONFIRMED** was fetched on 2026-12-04/05 (UTC) with a plain HTTP GET and the status/snippet recorded. Anything not fetched is marked **(untested)**; anything we could not pin down is **(unverified)** or labeled a *candidate*.

## Summary table (ranked by dashboard value)

| Rank | Source | What it gives the dashboard | Format | Server-side fetch from Vercel? | Status |
|---|---|---|---|---|---|
| 1 | Granicus — `burbank.granicus.com` | Upcoming + past council/commission meetings, agendas, minutes, video | RSS (+ HTML, PDF) | Yes — no auth, permissive robots | **CONFIRMED** (HTTP 200) |
| 2 | LA County RR/CC — `results.lavote.gov` | Election results incl. Burbank contests/measures | JSON | Yes — open JSON endpoints | **CONFIRMED** (HTTP 200) |
| 3 | BurbankBus — `rideburbankbus.com` | GTFS static + realtime vehicle positions/trip updates/alerts | GTFS zip, GTFS-RT protobuf | Yes — no auth | **CONFIRMED** (HTTP 200) |
| 4 | BWP outage API — `pop.burbankwaterandpower.com` | Live electric (and water) outage list for outage tile | JSON | Yes — no auth | **CONFIRMED** (HTTP 200, `[]` = no outages) |
| 5 | NWS — `api.weather.gov` | Forecast + current conditions (KBUR) | JSON (GeoJSON-LD) | Yes — free, needs User-Agent | **CONFIRMED** (HTTP 200) |
| 6 | YouTube RSS — The Burbank Channel | Latest council/commission meeting videos | Atom XML | Yes | **CONFIRMED** (HTTP 200) |
| 7 | myBurbank — `myburbank.com/feed/` | Local news headlines | RSS | Yes (WordPress feed) | **CONFIRMED** (HTTP 200) |
| 8 | Library — `burbank.libnet.info` (Communico) | Library events | RSS + HTML (+ internal JSON) | Yes, with caveats (RSS sparse at test time) | **CONFIRMED endpoint**, content partial |
| 9 | Open-Meteo Air Quality | US AQI / PM2.5 (no key) | JSON | Yes — no auth | **CONFIRMED** (HTTP 200) |
| 10 | CA SOS — `api.sos.ca.gov` | Statewide election returns status/results | JSON | Yes | **CONFIRMED** (HTTP 200) |
| 11 | Google News RSS | Burbank news aggregation fallback | RSS | Yes | **CONFIRMED** (HTTP 200) |
| 12 | OpenGov — `burbankca.opengov.com` | Budget/financial transparency | HTML app (link-out) | Reachable (200) but SPA; no public API found | **CONFIRMED reachable** |
| 13 | Census geocoder / ACS API | Demographics (ACS needs free key) | JSON | Yes (geocoder keyless; ACS key required) | **CONFIRMED** (geocoder 200; ACS redirects to “Missing Key”) |
| 14 | LA County Assessor API | Parcel/property lookups | JSON | Yes — open | **CONFIRMED** (HTTP 200) |
| 15 | data.ca.gov CKAN (HCD APR etc.) | Housing-element progress data | JSON/CSV | Yes — open CKAN API | **CONFIRMED** (HTTP 200) |
| 16 | Metrolink / Metro GTFS | Regional rail/bus schedules | GTFS zip | Yes | **CONFIRMED** (206 on ranged GET) |
| 17 | Starlight Bowl — `starlightbowl.com` | Concert season info | WordPress RSS/HTML | Yes (feed thin in off-season) | **CONFIRMED** (HTTP 200) |
| 18 | NetFile Connect2 API (campaign finance) | Form 460 filings | JSON | Endpoint responds; Burbank query returned 0 rows (params unverified) | **PARTIAL** |
| 19 | City site — `www.burbankca.gov` | News, calendar, budget PDFs, clerk pages | HTML (Liferay) | **No — Cloudflare challenge (403)** | **BLOCKED** to bots |
| 20 | `permit.burbankca.gov/CAP/`, `burbankpd.org`, `public.netfile.com`, `hollywoodburbankairport.com`, `emma.msrb.org`, `311.burbankca.gov` | Permits, PD, campaign portal, airport, bonds, 311 | HTML | **No — 403 to automated fetchers** | **BLOCKED** — link out |

General notes for Vercel implementation:
- All **CONFIRMED** feeds above were fetched with `curl` and a generic UA from a residential/datacenter-agnostic connection; none required cookies or JS. CORS was not needed because fetches should run **server-side** (Route Handler / ISR); none of these feeds advertise permissive CORS for browser-side use, so do not fetch them from the client.
- Respect polling etiquette: meetings/news feeds change daily — revalidate every 15–60 min; GTFS-RT every 15–60 s only if you actually render live buses; outage JSON every 1–5 min.
- robots.txt checked where it mattered: `burbank.granicus.com` disallows only `/JSON.php` (crawl-delay 10 for named crawlers); `burbank.libnet.info` disallows only search pages; `www.burbankwaterandpower.com` and `www.burbankca.gov` robots are fully permissive (`Disallow:` empty) — the city block is a Cloudflare WAF challenge, not robots policy. `burbankca.opengov.com` robots allows all.

---

## 1. Council & commission meetings — **Granicus** (not PrimeGov)

**Platform (verified Dec 2026):** Burbank is on **Granicus** (“Peak Agenda Management” per a city news release announcing the move: https://www.burbankca.gov/newsroom/-/newsdetail/20124/updates-to-city-meeting-agendas-and-agenda-packets). The former PrimeGov portal is gone — `burbank.primegov.com` **does not resolve in DNS** (curl: “Could not resolve host”, tested 2026-12-04). Do not build against PrimeGov’s `/api/v2/PublicPortal/ListUpcomingMeetings`.

**Main portal (CONFIRMED, HTTP 200, 33,873 bytes):**
- `https://burbank.granicus.com/ViewPublisher.php?view_id=6` — combined “Upcoming Meetings” table + archive for all bodies. Subsection views also exist (titles “Burbank's Web Page - Subsection 1/2/3”): `view_id=42`, `view_id=43`, `view_id=44` (all HTTP 200; contents of each subsection not individually mapped — *(untested beyond title)*).

**RSS feeds (CONFIRMED, all HTTP 200, valid RSS 2.0 XML):**
- Agendas: `https://burbank.granicus.com/ViewPublisherRSS.php?view_id=6&mode=agendas`
  Sample items fetched 2026-12-04: “Parks and Recreation Board - Dec 10, 2026”, “City Council Meeting - Joint with the Housing Authority - AMENDED - Dec 08, 2026”, “Audit Committee Meeting - Dec 09, 2026”, Senior Citizen Board items through Mar 24, 2027. Includes upcoming meetings — this is the dashboard’s “next meetings” feed.
- Minutes: `.../ViewPublisherRSS.php?view_id=6&mode=minutes` (CONFIRMED; sample: “Planning Commission - Sep 14, 2026”).
- Video podcast: `.../ViewPublisherRSS.php?view_id=6&mode=vpodcast` (CONFIRMED — “Videos Feed”).
- Audio podcast: `.../ViewPublisherRSS.php?view_id=6&mode=podcast` *(untested, link present on portal page)*.

**Per-meeting resources:**
- Agenda viewer: `https://burbank.granicus.com/AgendaViewer.php?view_id=6&event_id={N}` (event IDs seen live: 8368, 9871, 9912, 9916…). Agenda packet PDFs are served from Granicus CloudFront, e.g. `https://d3n9y02raazwpg.cloudfront.net/burbank/<uuid>.pdf` (URL observed in page source; stable per document).
- Video player (Granicus MediaPlayer) is linked from the portal/vpodcast feed items *(player URLs untested individually)*.
- `https://burbank.granicus.com/JSON.php?view_id=6` exists on Granicus installs as an undocumented JSON listing, but Burbank’s robots.txt explicitly disallows `/JSON.php` — **do not use it**; use the RSS feeds.

**Fetch/CORS/robots:** No auth. robots.txt only restricts `/JSON.php` and sets crawl-delay 10 for search crawlers. Server-side fetch from Vercel: **feasible and allowed**. Update frequency: agendas typically posted ~72 hours before meetings; poll hourly.

**Citizen access:** Agendas/minutes/video page: `https://burbank.granicus.com/ViewPublisher.php?view_id=6`, reached from `https://www.burbankca.gov/web/city-clerks-office/meeting-agendas-and-minutes`. Council meets generally every other Tuesday 6 pm (per `https://www.burbankca.gov/web/city-council-office/meetings`). Older agendas (2003–2006) live at `https://web2.burbankca.gov/cityclerk/agendas/`.

**Video archive (second channel):** YouTube **@TheBurbankChannel**, channel ID `UCNDlWLv3ZR1YlYRBxemNF3A`.
- RSS (CONFIRMED HTTP 200, 18,329 B): `https://www.youtube.com/feeds/videos.xml?channel_id=UCNDlWLv3ZR1YlYRBxemNF3A` — live items on fetch: “Burbank Police Commission Meeting - November 18, 2026”, “Burbank City Council Study Session Meeting - November 17, 2026”. The city has used YouTube as the fallback when Granicus is down (https://burbankca.gov/newsroom/-/newsdetail/20124/granicus-is-currently-down.-view-the-latest-council-meeting-on-youtube-1).
- Citizen access: https://www.youtube.com/@TheBurbankChannel and The Burbank Channel cable guide at `https://www.burbankca.gov/web/public-information-office/burbank-channel`.

## 2. City website — burbankca.gov

- **CMS:** Liferay DXP (not CivicPlus) — evidenced by `/web/...` and `/documents/{id}/{id}/...` URL patterns and `analytics-js-cdn.liferay.com` references on the sister BWP site.
- **Bot access: BLOCKED.** Every tested path returns **HTTP 403 with `cf-mitigated: challenge` and `server: cloudflare`** (Cloudflare managed challenge): `/home`, `/newsroom`, `/calendar`, even `/sitemap.xml`, and `311.burbankca.gov` (403, 5,260 B). `robots.txt` itself is reachable (HTTP 200) and fully permissive (`User-Agent: * / Disallow:` — empty), so this is WAF policy, not robots policy. **A Vercel server-side fetch will be challenged and fail.** Do not try to bypass the challenge.
- **News RSS:** none discoverable from outside the Cloudflare wall *(unverified — if one exists it would be a Liferay asset-publisher RSS)*. **Fallback (CONFIRMED):** Google News RSS (see §12) surfaces burbankca.gov newsroom items, and myBurbank covers city news.
- **Event calendar:** Liferay calendar portlet at `https://www.burbankca.gov/calendar` (dept-filterable, e.g. `?...departmentCatIds=47112` for BWP — URL pattern observed in BWP page source). iCal/RSS export unknown *(unverified; page unreachable to bots)*.
- **Citizen access / subscriptions (the dashboard should link out):**
  - Newsroom: `https://www.burbankca.gov/newsroom`
  - Calendar: `https://www.burbankca.gov/calendar`
  - E-Notify email lists: `https://www.burbankca.gov/what-s-new/enotify-me-sign-up` *(untested; cited by city COVID-era release)*
  - Emergency alerts (“Alert Burbank” / Everbridge-style sign-up): `https://www.burbankca.gov/alertburbank`; `readyburbank.org` redirects to `https://www.burbankca.gov/web/fire-department/emergency-preparedness` (redirect confirmed; destination 403 to bots).

## 3. Elections

### LA County Registrar-Recorder/County Clerk — results (CONFIRMED JSON API)
Base: `https://results.lavote.gov/` (HTTP 200). The site’s own JS (`/js/election-results.min.js`) calls these open JSON endpoints — all verified working:
- `GET https://results.lavote.gov/ElectionResults/GetMenuYears` → `{"Data":[2026,2025,...,2013],...}` (HTTP 200)
- `GET https://results.lavote.gov/ElectionResults/GetMenuElections?year=2026` → HTTP 200; returns e.g. `{"ID":4348,"Date":"2026-11-03","Title":"General Election",...}` and `{"ID":4338,...,"Title":"Statewide Direct Primary Election"}`
- `GET https://results.lavote.gov/ElectionResults/GetElectionData?electionID=4348` → HTTP 200, 249,595 B; includes Burbank contest structures, e.g. contest ID 10880 “CITY OF BURBANK GENERAL MUNICIPAL ELECTION - MEASURE C”. (The sample object `{"ID":26481,"Name":"WENDI MORSE",…}` previously shown here was actually from a Bellflower council contest elsewhere in the same payload — corrected Dec 4, 2026.) **Caveat for builders:** as of Dec 4, 2026 (post-certification) every `Votes` field in this JSON is 0 — the real totals live on the [text-results page](https://results.lavote.gov/text-results/4348), not in this endpoint's current state. Any consumer must reject zero-vote contests or it will render empty bars under a "live" badge.
- `GET https://results.lavote.gov/ElectionResults/GetCounterData?electionID={id}` *(seen in JS; untested)* — ballots-counted ticker.
- `GET https://results.lavote.gov/ElectionResults/GetMenuGroups?electionID={id}` *(seen in JS; untested)* — contest groupings.
Filter `GetElectionData` client-side for contests whose Title contains “BURBANK”. On election nights this updates in waves (~hourly); otherwise static. Server-side fetch: **feasible** (no auth; no restrictive robots — `/robots.txt` serves the SPA shell, i.e. no crawl rules). Citizen access: https://results.lavote.gov/ and https://www.lavote.gov/ (HTTP 200).

### California Secretary of State
- `GET https://api.sos.ca.gov/returns/status` — **CONFIRMED HTTP 200 JSON** (per-county precincts-reporting/turnout). The same API family serves contest results (e.g. `/returns/ballot-measures`, `/returns/status/{county}`) *(other routes untested)*. Citizen access: https://electionresults.sos.ca.gov/.

### Burbank City Clerk election pages (citizen link-outs; behind Cloudflare)
- Elections hub & candidate log: `https://www.burbankca.gov/web/city-clerks-office/...` — e.g. the 11/03/2026 candidate log PDF: `https://www.burbankca.gov/documents/d/city-clerks-office/11-03-2026-election-candidate-log-for-all-candidates` *(reachable in a browser; 403 to bots)*.

### Campaign finance (Form 460)
- **Filer system is NetFile** (per the city’s “How to Run for City Office” guide). Public portal the city links: `https://public.netfile.com/pub2/?aid=COB` — **HTTP 403 to curl**; browser-only. Agency ID: `COB`.
- NetFile public API candidate: `https://netfile.com/Connect2/api/public/list/filing` — endpoint **responds with JSON** (HTTP 200: `{"filings":[],"totalMatchingCount":0,...}`) but our `Aid=COB` queries returned **0 filings** — parameter format **(unverified)**; treat as a candidate to debug, not a working feed.
- **City eFile portal (CONFIRMED reachable, HTTP 200):** `https://efile.burbankca.gov/public/search` — public search incl. “Campaign Disclosures (Series 400)”. JS app; no obvious public API *(untested for XHR endpoints)*.
- Citizen access: either portal above, plus FPPC filings page `https://www.burbankca.gov/web/city-clerks-office/fair-political-practices-commission-filings2`.

## 4. Library — Burbank Public Library

- **Platform: Communico** (confirmed — events site `https://burbank.libnet.info/` serves pages referencing `apiServer: https://api.communico.co` and “Copyright 2026 - Communico”). Main site `https://www.burbanklibrary.org/` (HTTP 200) links event detail pages like `https://burbank.libnet.info/event/17124285`.
- **RSS (CONFIRMED endpoint, content sparse):** `https://burbank.libnet.info/feeds/events` → HTTP 200 `application/rss+xml`, channel “RSS Feed for Burbank Public Library … Event Feed”, `ttl 60`. At test time it contained **one empty item** — the feed likely needs filter query params generated by the site’s RSS button *(exact params unverified)*. Treat as candidate; verify in a browser which querystring the RSS button produces.
- **Internal JSON (candidate):** `https://burbank.libnet.info/eeventcaldata` responds HTTP 200 `application/json` (returned `[]` without the right params — the events page populates via client JS; param format *(unverified)*).
- **Communico public API:** `https://api.communico.co` — requires an API key issued to the library (documented Communico “Attend” API) *(untested; key required)*.
- **Scrape fallback:** `https://burbank.libnet.info/events?r=thismonth` → HTTP 200, 51,984 B server-rendered HTML with event links — scrape-able. robots.txt only disallows `/results*` and `/sitesearch*`, so `/events` scraping is allowed.
- **Citizen access:** https://www.burbanklibrary.org/ → “Events” → https://burbank.libnet.info/events; each event page offers add-to-calendar (iCal per event).

## 5. Parks/Rec events & Starlight Bowl

- **Registration platform: CivicPlus CivicRec (rec1).** `https://www.burbankparks.com/` redirects to `https://www.burbankparks.com/CA/burbank-ca/catalog` (HTTP 200; page title “Catalog - City of Burbank Parks & Recreation”; source references `rec1`/`civicplus` — the classic `secure.rec1.com`-style catalog path). No public feed API documented; catalog is scrape-able HTML/JS *(JSON XHRs untested)*. Citizen access: https://www.burbankparks.com/.
- **City special events calendar:** the Liferay calendar (`https://www.burbankca.gov/calendar`) — Cloudflare-blocked to bots; link out (see §2).
- **Starlight Bowl:** `https://starlightbowl.com/` (HTTP 200, WordPress). RSS `https://starlightbowl.com/feed/` — **CONFIRMED** HTTP 200 `application/rss+xml` (only 1,217 B in December; expect content when the summer season is announced). Scrape the homepage/events pages for the concert schedule in season. Citizen access: https://starlightbowl.com/ (venue: 1249 Lockheed View Dr).

## 6. Public safety

- **Crime map: CrimeMapping.com** (TriTech/CentralSquare). Burbank PD’s site directs residents there (`https://www.burbankpd.org/crime-information` — the page itself is **403 to bots**; attribution from search snippet, *(unverified directly)*). `https://www.crimemapping.com/map/ca/burbank` — **HTTP 200** reachable, but data loads via the app; no public/documented API, and ToS restricts automated extraction → **link out only**. No CityProtect or LexisNexis Community Crime Map presence found for Burbank *(unverified negative)*.
- **Crime statistics (NIBRS since Jan 2022):** `https://www.burbankca.gov/web/police-department/crime-statistics` (Cloudflare-blocked to bots; citizen link-out). FBI Crime Data Explorer API is an alternative machine source for Burbank PD NIBRS: `https://api.usa.gov/crime/fbi/cde/` *(untested; requires free api.data.gov key)*.
- **Fire/EMS — PulsePoint:** Burbank Fire is a PulsePoint agency *(unverified)*; PulsePoint’s incident JSON is encrypted for its apps and has no public API → **citizen path:** PulsePoint app or https://web.pulsepoint.org (search “Burbank”).
- **Emergency alerts:** Alert Burbank sign-up (see §2). BPD/BFD also post on X/Facebook *(handles not enumerated; city footer lists socials)*.

## 7. Burbank Water & Power (BWP)

Site: `https://www.burbankwaterandpower.com/` — **HTTP 200 to curl** (Liferay, but *not* behind the Cloudflare challenge that blocks burbankca.gov). robots.txt permissive. Scraping feasible.

- **Outage map (CONFIRMED live JSON):**
  - Embed page: `https://pop.burbankwaterandpower.com/POP/pages/outage-map.html?ServiceType=Electric` (HTTP 200; iframed on `https://www.burbankwaterandpower.com/power-outage-page`).
  - **Data endpoint:** `GET https://pop.burbankwaterandpower.com/POP/model/PopOutage?ServiceType=Electric` → **HTTP 200 `application/json`**, returned `[]` (no active outages at test time). Without the param it returns HTTP 400 `"Service type parameter required."`. `ServiceType=Water` is a likely valid value *(untested)*. Poll every 1–5 min max. No auth. Ideal dashboard tile: “BWP outages: 0”.
- **Rates:** pages under the main site (e.g. electric/water rate schedules) — HTML/PDF, scrape or link out *(exact URLs untested; site nav is JS-heavy)*. Citizen: site menu → Rates.
- **Reliability / sustainability:** `https://www.burbankwaterandpower.com/sustainability` (link confirmed in homepage source; HTML page, no data API found). Annual reliability reports are PDFs on the site *(untested)*.

## 8. Finance

- **OpenGov transparency portal (CONFIRMED reachable):** `https://burbankca.opengov.com/` → redirects to `https://burbankca.opengov.com/transparency` (HTTP 200). OpenGov’s citizen portal is an SPA without a documented public API; link out, or investigate its XHRs later *(API untested)*. robots.txt permissive.
- **Budget & ACFR PDFs:** published on burbankca.gov under Financial Services (Liferay `/documents/d/...` stable-slug URLs) — **Cloudflare-blocked to bots**; link out. Citizen: `https://www.burbankca.gov/web/management-services/financial-services` *(path (unverified); navigate from burbankca.gov → Departments → Financial Services → Budget)*.
- **Bonds — EMMA:** `https://emma.msrb.org/` — **HTTP 403 to curl**; no public API. Citizen path: EMMA → search issuer “Burbank” (City of Burbank, Burbank Public Financing Authority, BWP revenue bonds).
- **CalPERS:** `https://www.calpers.ca.gov/` HTTP 200. Annual public-agency actuarial valuation reports (Burbank Miscellaneous/Safety plans) are PDFs behind a search UI *(untested)*; no API. Citizen: calpers.ca.gov → Employers → Actuarial reports search.

## 9. Development / permits

- **Permit portal:** `https://permit.burbankca.gov/CAP/` (“Burbank Online Permits” Citizen Access Portal) — **HTTP 403 to automated fetch**; vendor not externally identifiable *(unverified; not obviously Accela or eTRAKiT)*. Citizen access: `https://permit.burbankca.gov/CAP/` (account needed for most functions; per city pages it supports permit search, fee payment, inspection scheduling — see `https://www.burbankca.gov/web/community-development/building-permits`).
- **Plan review:** ProjectDox (invite-only; `https://www.burbankca.gov/web/community-development/projectdox`).
- **Projects under review / hearing notices:** Planning Division pages on burbankca.gov (Cloudflare-blocked; link out): `https://www.burbankca.gov/web/community-development/planning` *(exact “projects under review” slug (unverified))*. Planning Commission agendas (the richest machine-readable signal for projects) **are** available via the Granicus agendas RSS (§1) — recommended proxy.
- **Business licenses:** moved to HdL portal *(untested; per search result on city business-license page)*.

## 10. Transit / mobility

- **BurbankBus GTFS static (CONFIRMED):** `https://rideburbankbus.com/gtfs` → HTTP 200, `Content-Disposition: attachment; filename="gtfs.zip"` (25,565 B). Operated on GMV Syncromatics. Registry listings: Mobility Database mdb-2149 (https://mobilitydatabase.org/feeds/gtfs/mdb-2149), Transitland `f-9q5f7-burbankbus`.
- **BurbankBus GTFS-Realtime (CONFIRMED, no auth, `application/x-protobuf`):**
  - `https://rideburbankbus.com/gtfs-rt/vehiclepositions` (HTTP 200, 294 B at fetch)
  - `https://rideburbankbus.com/gtfs-rt/tripupdates` (HTTP 200, 1,181 B)
  - `https://rideburbankbus.com/gtfs-rt/alerts` (HTTP 200, 15 B = empty feed)
  - Human-readable alerts page: `https://rideburbankbus.com/gtfs-rt/servicealerts` (HTML).
- **Metrolink GTFS (CONFIRMED):** `https://metrolinktrains.com/globalassets/about/gtfs/gtfs.zip` (ranged GET → HTTP 206, zip). Burbank stations: Downtown Burbank, Burbank Airport–North/South. Realtime requires Metrolink developer terms *(untested)*. Citizen: https://metrolinktrains.com/.
- **LA Metro:** GTFS bus zip `https://gitlab.com/LACMTA/gtfs_bus/raw/master/gtfs_bus.zip` (HTTP 206 confirmed on ranged GET). Realtime Swiftly-backed API at `https://api.metro.net` *(untested; key policies vary)*. Citizen: https://www.metro.net/.
- **Hollywood Burbank Airport (BUR):** `https://hollywoodburbankairport.com/` — **HTTP 403 to curl** (bot-blocked). Flight status: link out to the airport site or FlightAware (`https://www.flightaware.com/live/airport/KBUR`; AeroAPI is paid *(untested)*). **Noise portal — WebTrak:** `https://webtrak.emsbk.com/bur4` — **HTTP 200 confirmed reachable**; it is an interactive embed (no public data API) → link out. Citizen: airport site → Noise → WebTrak.

## 11. General civic data

- **US Census/ACS:** Burbank city FIPS **06-08954** (GEOID `0608954`) — **CONFIRMED** via keyless Census geocoder: `https://geocoding.geo.census.gov/geocoder/geographies/coordinates?x=-118.309&y=34.1808&benchmark=Public_AR_Current&vintage=Current_Current&layers=Places&format=json` (HTTP 200; returns `"NAME":"Burbank city","PLACE":"08954"`). The ACS API now **requires a (free) API key**: `https://api.census.gov/data/2023/acs/acs5?get=NAME,B01003_001E&for=place:08954&in=state:06` redirected to `api.census.gov/data/missing_key.html` when keyless. With key: feasible from Vercel. Citizen: https://data.census.gov/profile?g=160XX00US0608954.
- **CA data portal (CKAN) — CONFIRMED:** `https://data.ca.gov/api/3/action/package_search?q=annual+progress+report+housing` → HTTP 200. HCD Housing Element APR dataset slug: `housing-element-annual-progress-report-apr-data-by-jurisdiction-and-year` → `https://data.ca.gov/dataset/housing-element-annual-progress-report-apr-data-by-jurisdiction-and-year` (CSV resources downloadable via CKAN; filter jurisdiction = Burbank). Also `rhna-progress-report`. Update: annual (spring).
- **DOF population estimates:** E-1/E-5 tables at `https://dof.ca.gov/forecasting/demographics/estimates/` — Excel downloads, annual (May) *(untested)*.
- **LA County GIS — CONFIRMED:** ArcGIS REST root `https://public.gis.lacounty.gov/public/rest/services?f=json` (HTTP 200 JSON). Parcels, districts, etc. as feature services.
- **LA County Assessor — CONFIRMED JSON API:** `https://portal.assessor.lacounty.gov/api/search?search={query}` (HTTP 200; returns `{"TotalCount":...,"Parcels":[{"AIN":...}]}`). Citizen: https://portal.assessor.lacounty.gov/.
- **CalPERS / EMMA:** see §8.

## 12. News & social

- **myBurbank (CONFIRMED):** `https://myburbank.com/feed/` → HTTP 200 `application/rss+xml`, 97,303 B, live items (sports, obituaries, city news). WordPress; robots disallows only calendar-param URLs — `/feed/` fine. Poll ≤ hourly. Citizen: https://myburbank.com/.
- **Google News RSS (CONFIRMED):** `https://news.google.com/rss/search?q=%22Burbank%22%20California&hl=en-US&gl=US&ceid=US:en` → HTTP 200 with fresh items (first result at fetch was a burbankca.gov newsroom item — useful because the city site itself is bot-blocked). `q=site:burbankca.gov` also works but mixes evergreen pages; prefer the keyword query or `q="City of Burbank" when:7d`.
- **City social:** YouTube @TheBurbankChannel (RSS confirmed, §1); BWP X/Twitter `https://twitter.com/burbankH2OPower` (found in BWP page source); other city handles are in the burbankca.gov footer *(not enumerable — footer behind Cloudflare)*. X/Facebook/Instagram have no free read APIs → link out only.

## 13. Weather / air quality (dashboard flourish)

- **NWS (CONFIRMED, free, no key; set a descriptive User-Agent):**
  - Gridpoint lookup: `https://api.weather.gov/points/34.1808,-118.3090` → forecast URLs **`https://api.weather.gov/gridpoints/LOX/154,51/forecast`** and **`/forecast/hourly`** (verified from live response).
  - Current conditions: `https://api.weather.gov/stations/KBUR/observations/latest` — **CONFIRMED** (HTTP 200; obs timestamp `2026-12-05T05:10:00Z`, 13 °C at fetch). KBUR = Hollywood Burbank Airport station.
  - Alerts: `https://api.weather.gov/alerts/active?point=34.1808,-118.309` *(untested; standard NWS route)*.
- **Air quality:**
  - **AirNow API** (`https://www.airnowapi.org/aq/observation/zipCode/current/?zipCode=91502&format=application/json&API_KEY=...`) — requires free API key *(untested)*. Citizen: https://www.airnow.gov/?city=Burbank&state=CA&country=USA.
  - **Open-Meteo Air Quality (CONFIRMED, keyless):** `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=34.18&longitude=-118.31&current=us_aqi,pm2_5` → HTTP 200 JSON with `current.us_aqi`. Non-commercial use free; good zero-friction choice.
  - **South Coast AQMD:** forecasts at https://www.aqmd.gov/ (Burbank is in forecast area 7 — East San Fernando Valley) *(untested; no simple public JSON found)*.

---

## Blocked-source cheat sheet (citizen paths for the dashboard’s “view on official site” links)

| Blocked source (403/challenge) | Citizen URL to link out | Subscription option |
|---|---|---|
| burbankca.gov (all pages) | https://www.burbankca.gov/ — /newsroom, /calendar | E-Notify: https://www.burbankca.gov/what-s-new/enotify-me-sign-up; Alert Burbank: https://www.burbankca.gov/alertburbank |
| burbankpd.org | https://www.burbankpd.org/crime-information | CrimeMapping.com email alerts (per-address radius alerts on that site) |
| permit.burbankca.gov/CAP/ | same URL in browser | portal account |
| public.netfile.com/pub2/?aid=COB | same URL in browser; or https://efile.burbankca.gov/public/search | — |
| hollywoodburbankairport.com | same URL; noise: https://webtrak.emsbk.com/bur4 | airport newsletter on site |
| emma.msrb.org | https://emma.msrb.org/ (search “City of Burbank”) | EMMA email alerts per CUSIP (account) |
| 311.burbankca.gov | same URL in browser | Burbank 311 app |

## Recommended live tiles (engineering shortlist)

1. **Next public meetings** — Granicus agendas RSS (`view_id=6&mode=agendas`), revalidate 30 min; link each item to its AgendaViewer page.
2. **Latest meeting video** — YouTube RSS for `UCNDlWLv3ZR1YlYRBxemNF3A`.
3. **BWP outages now** — `PopOutage?ServiceType=Electric` JSON, revalidate 2 min.
4. **BurbankBus status** — GTFS-RT alerts (+ optional live vehicle count from vehiclepositions), revalidate 60 s.
5. **Weather + AQI** — NWS gridpoint forecast + KBUR obs + Open-Meteo `us_aqi`, revalidate 10–30 min.
6. **News** — myBurbank RSS merged with Google News RSS, revalidate 30 min.
7. **Election results (seasonal)** — `GetElectionData?electionID=…` filtered to “BURBANK”, revalidate 5 min on election nights.

## Revisions

A dated record of substantive changes to this document; the full
line-by-line history is the file's commit log on GitHub, linked at the
top of this page.

- **December 4, 2026** — initial public snapshot.
