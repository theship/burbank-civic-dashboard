/**
 * Server-side fetchers for the live tiles.
 *
 * Every endpoint here was verified reachable without auth on 2026-12-04
 * (see research/data-feeds.md for the full inventory, robots notes, and
 * citizen-access fallbacks). Each fetcher fails soft: on any error it
 * returns null and the UI renders the official link instead.
 */
import { XMLParser } from "fast-xml-parser";

const UA = {
  // Generic client name on purpose; no personal information.
  "User-Agent": "burbank-civic-dashboard/0.2 (public civic project)",
  Accept: "*/*",
};

export const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  processEntities: true,
  htmlEntities: true,
});

async function get(url: string, revalidate: number): Promise<string | null> {
  try {
    const res = await fetch(url, { headers: UA, next: { revalidate } });
    if (!res.ok) {
      console.warn(`[feeds] ${res.status} from ${new URL(url).host}`);
      return null;
    }
    return await res.text();
  } catch (e) {
    console.warn(`[feeds] fetch failed for ${new URL(url).host}: ${String(e)}`);
    return null;
  }
}

function toArray<T>(x: T | T[] | undefined): T[] {
  if (x === undefined) return [];
  return Array.isArray(x) ? x : [x];
}

/** Feeds are external input: only ever emit http(s) hrefs into the page. */
function safeUrl(raw: unknown, fallback: string): string {
  const s = String(raw ?? "");
  if (/^https?:\/\//i.test(s)) return s;
  return fallback;
}

/** Today's calendar date in Burbank (America/Los_Angeles), as "YYYY-MM-DD". */
export function todayPacificYmd(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles",
  }).format(new Date());
}

/* ---------------- Meetings (Granicus agendas RSS) ---------------- */

export type Meeting = { title: string; body: string; date: Date | null; ymd: string | null; link: string };

const MONTHS: Record<string, number> = {
  Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
  Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
};

/** Granicus titles look like "City Council Meeting - Dec 08, 2026". */
export function parseGranicusTitle(title: string): {
  body: string;
  date: Date | null;
  ymd: string | null;
} {
  const m = title.match(/^(.*?)\s*-\s*([A-Z][a-z]{2})\s+(\d{1,2}),\s*(\d{4})\s*$/);
  if (!m) return { body: title, date: null, ymd: null };
  const [, body, mon, day, year] = m;
  const mi = MONTHS[mon];
  if (mi === undefined) return { body: title, date: null, ymd: null };
  // Granicus dates are Burbank-local calendar dates. Compare them as Y-M-D
  // strings against the Pacific "today" — never via Date objects, whose
  // midnight is the *server's* timezone (UTC on Vercel would drop a meeting
  // from the list from 4 p.m. Pacific on the meeting day).
  const ymd = `${year}-${String(mi + 1).padStart(2, "0")}-${String(Number(day)).padStart(2, "0")}`;
  return { body: body.trim(), date: new Date(Number(year), mi, Number(day)), ymd };
}

export async function getUpcomingMeetings(): Promise<Meeting[] | null> {
  const xml = await get(
    "https://burbank.granicus.com/ViewPublisherRSS.php?view_id=6&mode=agendas",
    1800,
  );
  if (!xml) return null;
  try {
    const doc = parser.parse(xml);
    const items = toArray<Record<string, unknown>>(doc?.rss?.channel?.item);
    const today = todayPacificYmd();
    const meetings = items
      .map((it) => {
        const title = String(it.title ?? "");
        const { body, date, ymd } = parseGranicusTitle(title);
        return {
          title,
          body,
          date,
          ymd,
          link: safeUrl(it.link, "https://burbank.granicus.com/ViewPublisher.php?view_id=6"),
        };
      })
      .filter((m) => m.ymd !== null && m.ymd >= today)
      .sort((a, b) => (a.ymd as string).localeCompare(b.ymd as string));
    return meetings.slice(0, 8);
  } catch {
    return null;
  }
}

/* ---------------- Latest meeting videos (YouTube RSS) ---------------- */

export type Video = { title: string; link: string; published: string };

export async function getLatestVideos(): Promise<Video[] | null> {
  const xml = await get(
    "https://www.youtube.com/feeds/videos.xml?channel_id=UCNDlWLv3ZR1YlYRBxemNF3A",
    1800,
  );
  if (!xml) return null;
  try {
    const doc = parser.parse(xml);
    const entries = toArray<Record<string, unknown>>(doc?.feed?.entry);
    return entries.slice(0, 3).map((e) => {
      const link = toArray<Record<string, unknown>>(
        e.link as Record<string, unknown> | Record<string, unknown>[] | undefined,
      )[0];
      return {
        title: String(e.title ?? ""),
        link: safeUrl(link?.["@_href"], "https://www.youtube.com/@TheBurbankChannel"),
        published: String(e.published ?? ""),
      };
    });
  } catch {
    return null;
  }
}

/* ---------------- News (myBurbank RSS + Google News RSS) ---------------- */

export type NewsItem = { title: string; link: string; date: Date | null; source: string };

function parseRssItems(xml: string, source: string): NewsItem[] {
  const doc = parser.parse(xml);
  const items = toArray<Record<string, unknown>>(doc?.rss?.channel?.item);
  return items.map((it) => {
    const d = it.pubDate ? new Date(String(it.pubDate)) : null;
    return {
      title: String(it.title ?? "").trim(),
      link: safeUrl(it.link, "https://myburbank.com/"),
      date: d && !isNaN(d.getTime()) ? d : null,
      source,
    };
  });
}

export async function getNews(): Promise<NewsItem[] | null> {
  const [mb, gn] = await Promise.all([
    get("https://myburbank.com/feed/", 1800),
    get(
      "https://news.google.com/rss/search?q=%22City%20of%20Burbank%22%20when%3A14d&hl=en-US&gl=US&ceid=US:en",
      1800,
    ),
  ]);
  const items: NewsItem[] = [];
  try {
    if (mb) items.push(...parseRssItems(mb, "myBurbank"));
    if (gn)
      items.push(
        ...parseRssItems(gn, "Google News").map((n) => ({
          ...n,
          // Google News appends " - Outlet" to titles; keep it, it names the outlet.
          source: "news",
        })),
      );
  } catch {
    /* fall through with whatever parsed */
  }
  if (items.length === 0) return null;
  const seen = new Set<string>();
  return items
    .filter((n) => n.title && !seen.has(n.title) && seen.add(n.title))
    .sort((a, b) => (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0))
    .slice(0, 9);
}

/* ---------------- BWP outages ---------------- */

export type Outages = { count: number };

export async function getOutages(): Promise<Outages | null> {
  const text = await get(
    "https://pop.burbankwaterandpower.com/POP/model/PopOutage?ServiceType=Electric",
    300,
  );
  if (text === null) return null;
  try {
    const data = JSON.parse(text);
    return Array.isArray(data) ? { count: data.length } : null;
  } catch {
    return null;
  }
}

/* ---------------- Weather + air quality ---------------- */

export type Weather = {
  tempF: number | null;
  forecast: string | null;
  aqi: number | null;
  /** ISO time of the KBUR observation the temperature came from */
  observedAt: string | null;
};

/** Observations older than this are dropped rather than shown as "now". */
const MAX_OBS_AGE_MS = 3 * 60 * 60 * 1000;

/**
 * Pure parser for the three weather payloads, so staleness rules are
 * testable. NWS sometimes serves an old observation or a forecast whose
 * first period has already ended; neither may be presented as current.
 */
export function parseWeather(
  obsText: string | null,
  fcText: string | null,
  aqText: string | null,
  now: Date = new Date(),
): Weather | null {
  const t = now.getTime();
  let tempF: number | null = null;
  let observedAt: string | null = null;
  try {
    if (obsText) {
      const props = JSON.parse(obsText)?.properties;
      const c = props?.temperature?.value;
      const ts = Date.parse(String(props?.timestamp ?? ""));
      if (typeof c === "number" && Number.isFinite(ts) && t - ts <= MAX_OBS_AGE_MS) {
        tempF = Math.round((c * 9) / 5 + 32);
        observedAt = new Date(ts).toISOString();
      }
    }
  } catch {
    /* fail soft */
  }
  let forecast: string | null = null;
  try {
    if (fcText) {
      const periods = JSON.parse(fcText)?.properties?.periods;
      if (Array.isArray(periods)) {
        // First period that hasn't ended yet, not blindly periods[0].
        const p = periods.find((x) => {
          const end = Date.parse(String(x?.endTime ?? ""));
          return Number.isFinite(end) && end > t;
        });
        if (p?.name && p?.shortForecast) forecast = `${p.name}: ${p.shortForecast}`;
      }
    }
  } catch {
    /* fail soft */
  }
  let aqi: number | null = null;
  try {
    if (aqText) {
      const v = JSON.parse(aqText)?.current?.us_aqi;
      if (typeof v === "number") aqi = Math.round(v);
    }
  } catch {
    /* fail soft */
  }
  if (tempF === null && forecast === null && aqi === null) return null;
  return { tempF, forecast, aqi, observedAt };
}

export async function getWeather(): Promise<Weather | null> {
  const [obsText, fcText, aqText] = await Promise.all([
    get("https://api.weather.gov/stations/KBUR/observations/latest", 600),
    get("https://api.weather.gov/gridpoints/LOX/154,51/forecast", 600),
    get(
      "https://air-quality-api.open-meteo.com/v1/air-quality?latitude=34.18&longitude=-118.31&current=us_aqi",
      600,
    ),
  ]);
  return parseWeather(obsText, fcText, aqText);
}

/* ---------------- Election results (LA County RR/CC JSON) ---------------- */

export type LiveContest = {
  title: string;
  rows: { name: string; votes: number; pct: number | null; winner: boolean }[];
};

type Candidate = { Name?: unknown; Votes?: unknown; Percentage?: unknown; Winner?: unknown };

/**
 * The GetElectionData payload's exact nesting isn't documented, so walk the
 * tree generically: any object with a Title mentioning CITY OF BURBANK whose
 * first array-valued property holds {Name, Votes} rows is a contest.
 */
export function findBurbankContests(node: unknown, out: LiveContest[], depth = 0): void {
  if (depth > 8 || out.length > 12 || node === null || typeof node !== "object") return;
  if (Array.isArray(node)) {
    for (const child of node) findBurbankContests(child, out, depth + 1);
    return;
  }
  const obj = node as Record<string, unknown>;
  const title = typeof obj.Title === "string" ? obj.Title : null;
  if (title && title.toUpperCase().includes("CITY OF BURBANK")) {
    for (const v of Object.values(obj)) {
      if (
        Array.isArray(v) &&
        v.length > 0 &&
        typeof v[0] === "object" &&
        v[0] !== null &&
        "Name" in (v[0] as object) &&
        "Votes" in (v[0] as object)
      ) {
        const rows = (v as Candidate[])
          .map((c) => ({
            name: String(c.Name ?? ""),
            votes: Number(c.Votes ?? 0),
            pct: typeof c.Percentage === "number" ? c.Percentage : null,
            winner: Boolean(c.Winner),
          }))
          .sort((a, b) => b.votes - a.votes);
        // The payload holds zeroed placeholder structures too — only a
        // contest with real vote totals counts.
        if (rows.reduce((s, r) => s + r.votes, 0) > 0) out.push({ title, rows });
        return; // one candidate array per contest
      }
    }
  }
  for (const v of Object.values(obj)) findBurbankContests(v, out, depth + 1);
}

/**
 * The county feed is specific to the Nov 3, 2026 election (electionID 4348).
 * After the canvass is certified and the snapshot updated, live polling adds
 * nothing — and in 2028 it would silently show 2026 data. Hard sunset.
 */
const LIVE_ELECTION_SUNSET = "2027-02-01";

export async function getLiveElection(): Promise<LiveContest[] | null> {
  if (todayPacificYmd() >= LIVE_ELECTION_SUNSET) return null;
  const text = await get(
    "https://results.lavote.gov/ElectionResults/GetElectionData?electionID=4348",
    3600,
  );
  if (!text) return null;
  try {
    const data = JSON.parse(text);
    const out: LiveContest[] = [];
    findBurbankContests(data, out);
    return out.length > 0 ? out : null;
  } catch {
    return null;
  }
}
