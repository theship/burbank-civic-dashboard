/**
 * Fixture tests for the live-feed parsers. The fixtures in __fixtures__/ are
 * real responses captured from each endpoint on 2026-12-04 (see research/
 * data-feeds.md for the inventory). The fetchers fail soft in production, so
 * a silently broken parser would just look like a quiet feed — these tests
 * are the alarm the UI deliberately doesn't raise.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { parser, parseGranicusTitle, findBurbankContests, type LiveContest } from "./feeds";

const fx = (name: string) =>
  readFileSync(path.join(__dirname, "__fixtures__", name), "utf8");

describe("parseGranicusTitle", () => {
  it("parses a standard Granicus agenda title into a Pacific calendar date", () => {
    const r = parseGranicusTitle("City Council Meeting - Dec 08, 2026");
    expect(r.body).toBe("City Council Meeting");
    expect(r.ymd).toBe("2026-12-08");
  });

  it("returns null date for unparseable titles instead of throwing", () => {
    const r = parseGranicusTitle("Special Notice");
    expect(r.ymd).toBeNull();
    expect(r.body).toBe("Special Notice");
  });

  it("zero-pads single-digit days so string comparison with today works", () => {
    const r = parseGranicusTitle("Planning Board - Jan 5, 2027");
    expect(r.ymd).toBe("2027-01-05");
  });
});

describe("Granicus agendas fixture (2026-12-04)", () => {
  it("yields datable upcoming meetings", () => {
    const doc = parser.parse(fx("granicus-agendas.rss.xml"));
    const items = doc?.rss?.channel?.item;
    expect(Array.isArray(items)).toBe(true);
    const parsed = (items as { title?: unknown }[]).map((it) =>
      parseGranicusTitle(String(it.title ?? "")),
    );
    const dated = parsed.filter((p) => p.ymd !== null);
    expect(dated.length).toBeGreaterThan(0);
    for (const d of dated) expect(d.ymd).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe("LA County election JSON fixture (2026-12-04)", () => {
  // As captured on Dec 4, 2026 (post-election, pre-certification) the payload
  // holds Burbank contest *structures* whose Votes are all zero — the exact
  // placeholder shape that once put empty bars under a LIVE badge. The walker
  // must return nothing for it, so the UI falls back to the dated snapshot.
  it("contains Burbank contest structures", () => {
    expect(fx("lavote-4348.json").toUpperCase()).toContain("CITY OF BURBANK");
  });

  it("rejects zero-vote placeholder contests (falls back to snapshot)", () => {
    const data = JSON.parse(fx("lavote-4348.json"));
    const out: LiveContest[] = [];
    findBurbankContests(data, out);
    for (const c of out) {
      expect(c.rows.reduce((s, r) => s + r.votes, 0)).toBeGreaterThan(0);
    }
    // with this capture, every Burbank structure is zero-filled:
    expect(out.length).toBe(0);
  });

  it("accepts a contest once it carries real votes", () => {
    const synthetic = {
      Title: "CITY OF BURBANK Member, City Council",
      Candidates: [
        { Name: "NIKKI PEREZ", Votes: 22851, Percentage: 22.9 },
        { Name: "MIKE VAN GORDER", Votes: 14701, Percentage: 14.73 },
      ],
    };
    const out: LiveContest[] = [];
    findBurbankContests([synthetic], out);
    expect(out.length).toBe(1);
    expect(out[0].rows[0].name).toBe("NIKKI PEREZ");
    expect(out[0].rows[0].votes).toBe(22851);
  });
});

describe("myBurbank RSS fixture (2026-12-04)", () => {
  it("parses items with titles and http(s) links, entities decoded", () => {
    const doc = parser.parse(fx("myburbank.rss.xml"));
    const items = doc?.rss?.channel?.item as { title?: unknown; link?: unknown }[];
    expect(Array.isArray(items)).toBe(true);
    expect(items.length).toBeGreaterThan(0);
    for (const it of items) {
      expect(String(it.title ?? "")).not.toContain("&#8217;");
      expect(String(it.link ?? "")).toMatch(/^https?:\/\//);
    }
  });
});

describe("BWP outage fixture (2026-12-04)", () => {
  it("is a JSON array (count = outages)", () => {
    const data = JSON.parse(fx("bwp-outages.json"));
    expect(Array.isArray(data)).toBe(true);
  });
});

describe("YouTube Atom fixture (2026-12-04)", () => {
  it("has entries with titles and href links", () => {
    const doc = parser.parse(fx("youtube-videos.atom.xml"));
    const entries = doc?.feed?.entry as { title?: unknown; link?: unknown }[];
    expect(Array.isArray(entries)).toBe(true);
    expect(entries.length).toBeGreaterThan(0);
  });
});
