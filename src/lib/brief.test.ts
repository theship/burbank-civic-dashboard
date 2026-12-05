import { describe, expect, it } from "vitest";
import { composeBrief, contactsFor } from "./brief";
import { pillFor } from "./temporal";
import { slugify, subjectFor, mentionsFor } from "./dossier";
import { councilFor, REORG_YMD } from "@/data/government";
import type { Meeting } from "./feeds";

const mk = (body: string, ymd: string): Meeting => ({
  title: `${body} - ${ymd}`,
  body,
  ymd,
  date: null,
  link: "https://burbank.granicus.com/x",
});

describe("composeBrief", () => {
  it("keeps only the next 7 days on the docket and dedupes amended agendas", () => {
    const brief = composeBrief({
      todayYmd: "2026-12-05",
      meetings: [
        mk("Landlord Tenant Commission", "2026-12-07"),
        mk("Landlord Tenant Commission", "2026-12-07"), // amended repost
        mk("Planning Board", "2026-12-20"), // beyond the window
      ],
      news: null,
      videos: null,
      outages: null,
    });
    const titles = brief.docket.map((d) => d.title);
    expect(titles.filter((t) => t === "Landlord Tenant Commission")).toHaveLength(1);
    expect(titles).not.toContain("Planning Board");
  });

  it("merges a same-day council timeline event into the meeting row", () => {
    const brief = composeBrief({
      todayYmd: "2026-12-05",
      meetings: [mk("City Council Meeting - Joint with the Housing Authority", "2026-12-08")],
      news: null,
      videos: null,
      outages: null,
    });
    const council = brief.docket.find((d) => d.title.includes("City Council"));
    expect(council?.detail).toMatch(/certified/i);
    // the timeline event must not also appear as its own docket row
    expect(brief.docket.filter((d) => d.ymd === "2026-12-08")).toHaveLength(1);
  });

  it("surfaces outages under what's moved and names the next rhythm anchor", () => {
    const brief = composeBrief({
      todayYmd: "2026-12-05",
      meetings: [],
      news: null,
      videos: null,
      outages: { count: 2 },
    });
    expect(brief.moved[0].kind).toBe("outage");
    expect(brief.cycle.nextAnchor?.label).toMatch(/reorganization/i);
  });

  it("routes who-to-call by body and lane", () => {
    expect(contactsFor({ body: "City Council Meeting" })[1].href).toContain("citycouncil");
    expect(contactsFor({ lane: "money" })[0].label).toBe("Financial Services");
  });
});

describe("temporal pills", () => {
  it("marks only imminent snapshots as awaiting", () => {
    expect(pillFor("government").state).toBe("awaiting");
    expect(pillFor("finances").state).toBe("snapshot");
    expect(pillFor("meetings").state).toBe("live");
    expect(pillFor("nonexistent").state).toBe("snapshot");
  });
});

describe("effective-dated council", () => {
  it("flips the roster at the reorganization date", () => {
    const before = councilFor("2026-12-13");
    const after = councilFor(REORG_YMD);
    expect(before.incoming.length).toBeGreaterThan(0);
    expect(before.mayorUnverified).toBe(false);
    expect(after.incoming).toHaveLength(0);
    expect(after.mayorUnverified).toBe(true);
    expect(after.members.map((m) => m.name)).toContain("Nolan Southerland");
  });
});

describe("dossiers", () => {
  it("slugifies names stably", () => {
    expect(slugify("Nikki Perez")).toBe("nikki-perez");
    expect(slugify("AAGLA (Apartment Assn. of Greater LA)")).toBe(
      "aagla-apartment-assn-of-greater-la",
    );
  });

  it("builds a mention index with citations from the data layer", () => {
    const s = subjectFor("nolan-southerland");
    expect(s).not.toBeNull();
    const mentions = mentionsFor(s!);
    expect(mentions.length).toBeGreaterThan(2);
    // the election-night timeline event must be among them
    expect(mentions.some((m) => m.where.startsWith("Timeline"))).toBe(true);
  });
});
