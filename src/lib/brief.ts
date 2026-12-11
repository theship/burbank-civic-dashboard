/**
 * The daily brief composer (design/feature-spec.md 0.3): rule-composed from
 * the live feeds and the dated snapshot layer — no generated prose. Three
 * sections: today's docket, what's moved, where we are in the cycle.
 * Every docket item carries a "who to call" action (0.4).
 */
import type { Meeting, NewsItem, Video, Outages } from "@/lib/feeds";
import { TIMELINE, LANES, type TimelineEvent } from "@/data/timeline";
import { RHYTHM, cycleEntryFor, type MonthEntry } from "@/data/calendar";
import { LANE_VOICES, TOPIC_VOICES } from "@/data/people";

const DAY = 86400000;
const parse = (ymd: string) => Date.parse(`${ymd}T12:00:00Z`);
const daysBetween = (fromYmd: string, toYmd: string) =>
  Math.round((parse(toYmd) - parse(fromYmd)) / DAY);

export type Contact = {
  label: string;
  /** mailto:, tel:, or https: */
  href: string;
  note?: string;
  /** an organized voice, not an official channel — render the side label visibly */
  voice?: boolean;
};

export type DocketItem = {
  title: string;
  detail?: string;
  /** "today" | "tomorrow" | "Mon · Dec 8" */
  when: string;
  ymd: string;
  href?: string;
  lane?: keyof typeof LANES;
  key?: boolean;
  contacts: Contact[];
};

export type MovedItem = {
  title: string;
  note?: string;
  href?: string;
  kind: "news" | "outage" | "video" | "timeline";
  lane?: keyof typeof LANES;
};

export type Brief = {
  docket: DocketItem[];
  moved: MovedItem[];
  cycle: { entry: MonthEntry | null; nextAnchor: { label: string; when: string } | null };
};

/* ---- who to call (all from research/government.md; public contacts only) ---- */

const COUNCIL: Contact = {
  label: "Email the whole council",
  href: "mailto:citycouncil@burbankca.gov",
  note: "citycouncil@burbankca.gov · (818) 238-5750",
};
const ECOMMENT: Contact = {
  label: "Comment on the agenda (eComment)",
  href: "https://burbank.granicus.com/ViewPublisher.php?view_id=6",
  note: "by 3 p.m. on meeting day, or in person with a yellow card",
};
const CLERK: Contact = {
  label: "City Clerk",
  href: "https://www.burbankca.gov/web/city-clerk-s-office",
  note: "elections, agendas, records requests",
};
const FINANCE: Contact = {
  label: "Financial Services",
  href: "https://www.burbankca.gov/web/financial-services",
  note: "the budget's owners; budget hearings take public comment",
};
const COMDEV: Contact = {
  label: "Community Development",
  href: "https://www.burbankca.gov/web/community-development",
  note: "planning, housing, permits",
};
const BWP: Contact = {
  label: "BWP",
  href: "https://www.burbankwaterandpower.com/",
  note: "(818) 238-3700 · outages and rates",
};

/**
 * Organized voices (requirements §5, owner decision): after the official
 * channels, a docket item also offers the groups organized around its issue,
 * balanced where contested. Lane-wide voices live in LANE_VOICES; voices that
 * only fit a topic are matched against the item's own text (TOPIC_VOICES) so
 * a tenants-vs-owners pair never shows on a transit or airport item.
 */
function voicesFor(lane: keyof typeof LANES | undefined, text: string): Contact[] {
  const out: Contact[] = [...((lane && LANE_VOICES[lane]) || [])];
  for (const t of TOPIC_VOICES) {
    if (new RegExp(t.pattern, "i").test(text)) out.push(...t.voices);
  }
  const seen = new Set<string>();
  return out
    .filter((v) => (seen.has(v.label) ? false : (seen.add(v.label), true)))
    .slice(0, 2)
    .map((v) => ({ ...v, voice: true }));
}

/** The right first calls for a meeting body or a timeline lane. */
export function contactsFor(x: { body?: string; lane?: keyof typeof LANES; text?: string }): Contact[] {
  const body = (x.body ?? "").toLowerCase();
  const voices = voicesFor(x.lane, x.text ?? "");
  if (body.includes("council")) return [ECOMMENT, COUNCIL, ...voices];
  if (body.includes("planning")) return [ECOMMENT, COMDEV, ...voices];
  if (body.includes("water and power") || body.includes("bwp")) return [ECOMMENT, BWP, ...voices];
  if (body) return [ECOMMENT, CLERK, ...voices];
  switch (x.lane) {
    case "money":
      return [FINANCE, COUNCIL, ...voices];
    case "election":
      return [CLERK, COUNCIL, ...voices];
    case "plans":
      return [COMDEV, COUNCIL, ...voices];
    case "accountability":
      return [COUNCIL, CLERK, ...voices];
    default:
      return [COUNCIL];
  }
}

/* ---- composition ---- */

function whenLabel(ymd: string, todayYmd: string): string {
  const d = daysBetween(todayYmd, ymd);
  if (d === 0) return "today";
  if (d === 1) return "tomorrow";
  const [y, m, day] = ymd.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, day, 12));
  const wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][date.getUTCDay()];
  const mon = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1];
  return `${wd} · ${mon} ${day}`;
}

export function composeBrief(args: {
  todayYmd: string;
  meetings: Meeting[] | null;
  news: NewsItem[] | null;
  videos: Video[] | null;
  outages: Outages | null;
}): Brief {
  const { todayYmd, meetings, news, videos, outages } = args;

  /* -- docket: meetings and decision points in the next 7 days -- */
  const docket: DocketItem[] = [];
  const seenMeetings = new Set<string>();
  for (const m of meetings ?? []) {
    if (!m.ymd) continue;
    const d = daysBetween(todayYmd, m.ymd);
    if (d < 0 || d > 7) continue;
    // Granicus lists a meeting again when its agenda is amended — keep one.
    const dedupeKey = `${m.ymd}|${m.body}`;
    if (seenMeetings.has(dedupeKey)) continue;
    seenMeetings.add(dedupeKey);
    docket.push({
      title: m.body,
      when: whenLabel(m.ymd, todayYmd),
      ymd: m.ymd,
      href: m.link,
      contacts: contactsFor({ body: m.body, text: m.body }),
    });
  }
  for (const e of TIMELINE) {
    const d = daysBetween(todayYmd, e.date);
    if (d < 0 || d > 7) continue;
    // a meeting already on the docket covers its own timeline event
    const dup = docket.some((x) => x.ymd === e.date && e.lane === "election" && x.title.toLowerCase().includes("council"));
    if (dup) {
      const row = docket.find((x) => x.ymd === e.date && x.title.toLowerCase().includes("council"));
      if (row && e.detail && !row.detail) {
        row.detail = `${e.title} — ${e.detail}`;
        row.key = row.key || e.key;
        row.lane = e.lane;
      }
      continue;
    }
    docket.push({
      title: e.title,
      detail: e.detail,
      when: whenLabel(e.date, todayYmd),
      ymd: e.date,
      href: e.src,
      lane: e.lane,
      key: e.key,
      contacts: contactsFor({ lane: e.lane, text: `${e.title} ${e.detail ?? ""}` }),
    });
  }
  docket.sort((a, b) => a.ymd.localeCompare(b.ymd));

  /* -- what's moved: the last ~48 hours, plus the trailing week's events -- */
  const moved: MovedItem[] = [];
  if (outages && outages.count > 0) {
    moved.push({
      title: `${outages.count} active electric outage${outages.count === 1 ? "" : "s"} on the city-owned grid`,
      href: "https://www.burbankwaterandpower.com/power-outage-page",
      kind: "outage",
    });
  }
  const cutoff = Date.now() - 48 * 3600000;
  for (const n of news ?? []) {
    if (!n.date || n.date.getTime() < cutoff) continue;
    moved.push({
      title: n.title,
      note: n.source === "myBurbank" ? "myBurbank" : undefined,
      href: n.link,
      kind: "news",
    });
  }
  for (const e of TIMELINE) {
    const d = daysBetween(todayYmd, e.date);
    if (d >= -7 && d < 0) {
      moved.push({
        title: e.title,
        note: e.detail,
        href: e.src,
        kind: "timeline",
        lane: e.lane,
      });
    }
  }
  const v = videos?.[0];
  if (v) {
    moved.push({ title: `Latest meeting video: ${v.title}`, href: v.link, kind: "video" });
  }

  /* -- the cycle: this month + the next recurring anchor -- */
  const entry = cycleEntryFor(todayYmd);
  const year = Number(todayYmd.slice(0, 4));
  let nextAnchor: Brief["cycle"]["nextAnchor"] = null;
  const candidates = RHYTHM.flatMap((r) => [
    { ...r, ymd: `${year}-${r.md}` },
    { ...r, ymd: `${year + 1}-${r.md}` },
  ])
    .filter((r) => r.ymd > todayYmd)
    .sort((a, b) => a.ymd.localeCompare(b.ymd));
  const nx = candidates[0];
  if (nx) {
    const d = daysBetween(todayYmd, nx.ymd);
    nextAnchor = {
      label: nx.label,
      when: `${nx.approx ? "~" : ""}${d === 0 ? "today" : d === 1 ? "tomorrow" : `in ${d} days`}`,
    };
  }

  return { docket, moved: moved.slice(0, 8), cycle: { entry, nextAnchor } };
}

export type { TimelineEvent };
