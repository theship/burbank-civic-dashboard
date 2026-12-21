/**
 * The temporal contract (design: experience-storyboard.md §freshness).
 * Every dataset declares what it is, when it was last true, what will
 * change it next, and what triggers that change. Panels render this as
 * one freshness pill; /data/{name} exports it with the records.
 */
import type { Freshness } from "@/components/ui";

export type TemporalContract = {
  /** how the data gets here */
  basis: "live-feed" | "auto-refresh" | "snapshot";
  /** date the snapshot was verified (snapshot basis) */
  asOf?: string;
  /** the next known event that changes this data, if any */
  nextChange?: string;
  /** what causes the update (human-readable, honest) */
  trigger: string;
  /** render as AWAITING (imminent, material change) rather than plain SNAPSHOT */
  imminent?: boolean;
};

export const CONTRACTS: Record<string, TemporalContract> = {
  government: {
    basis: "snapshot",
    asOf: "December 4, 2026",
    nextChange: "Dec 14, 2026 — council reorganization",
    trigger: "Roster flips automatically on Dec 14; the new mayor/vice mayor must then be verified against the meeting record.",
    imminent: true,
  },
  election: {
    basis: "snapshot",
    asOf: "December 4, 2026",
    trigger: "County certified the results Nov 27, 2026 — final unless a recount or contest is filed.",
  },
  finances: {
    basis: "snapshot",
    asOf: "December 4, 2026",
    nextChange: "~Feb 2027 — mid-year budget review",
    trigger: "Re-verified at each budget milestone (mid-year review, ~Apr 30 proposed budget, June adoption).",
  },
  "money-politics": {
    basis: "snapshot",
    asOf: "December 4, 2026",
    nextChange: "Jan 31, 2027 — semi-annual filings",
    trigger: "Post-election supplemental filings (Form 460, period through Dec 31) land at the end of January.",
  },
  plans: {
    basis: "snapshot",
    asOf: "December 4, 2026",
    nextChange: "2027 specific-plan adoption votes",
    trigger: "Re-verified when a plan advances (adoption vote, EIR release, court ruling).",
  },
  performance: {
    basis: "snapshot",
    asOf: "December 4, 2026",
    nextChange: "Winter 2027 — FY25-26 audit letter",
    trigger: "Annual audit cycle and department report releases.",
  },
  demographics: {
    basis: "snapshot",
    asOf: "December 4, 2026",
    nextChange: "~Dec 2027 — ACS 2021-25 release",
    trigger: "Census ACS annual release; DOF population estimates each May.",
  },
  economy: {
    basis: "snapshot",
    asOf: "December 4, 2026",
    nextChange: "Winter 2027 — FY25-26 ACFR",
    trigger: "City ACFR statistical tables (annual) and quarterly brokerage vacancy reports.",
  },
  outcomes: {
    basis: "snapshot",
    asOf: "December 4, 2026",
    nextChange: "~Mar 2027 — FBI CDE 2026 counts firm up",
    trigger: "FBI quarterly refresh; HCD APR each April; OSFM/FAIR Plan annual releases.",
  },
  accountability: {
    basis: "snapshot",
    asOf: "December 4, 2026",
    nextChange: "Dec 15, 2026 — BUSD first interim",
    trigger: "Each matter advances on its own docket; checked at each named next date.",
    imminent: true,
  },
  benchmarks: {
    basis: "snapshot",
    asOf: "December 4, 2026",
    nextChange: "~Fall 2027 — SCO FY25-26 data",
    trigger: "State Controller publishes cities data annually.",
  },
  people: {
    basis: "snapshot",
    asOf: "December 11, 2026",
    nextChange: "Dec 14, 2026 — new council seated",
    trigger: "Roles re-verified after the reorganization and as appointments turn over.",
    imminent: true,
  },
  timeline: {
    basis: "snapshot",
    asOf: "December 15, 2026",
    trigger: "Events are dated; past events are records, future events are expectations and say so.",
  },
  calendar: {
    basis: "snapshot",
    asOf: "December 4, 2026",
    trigger: "The annual cycle recurs; one-off dates re-verified each January.",
  },
  involve: {
    basis: "snapshot",
    asOf: "December 11, 2026",
    trigger: "Group meeting rhythms re-verified quarterly.",
  },
  meetings: { basis: "live-feed", trigger: "Granicus agenda RSS, refreshed in the browser on view (upstream cached ≤10 min)." },
  news: { basis: "live-feed", trigger: "News RSS feeds, refreshed in the browser on view (upstream cached ≤10 min)." },
  outages: { basis: "live-feed", trigger: "BWP outage JSON, refreshed in the browser on view (upstream cached ≤10 min)." },
  weather: { basis: "live-feed", trigger: "NWS + Open-Meteo, refreshed in the browser on view (upstream cached ≤10 min)." },
};

/** The pill a dataset's contract renders as. */
export function pillFor(name: string): Freshness {
  const c = CONTRACTS[name];
  if (!c) return { state: "snapshot" };
  if (c.basis === "live-feed") return { state: "live", detail: c.trigger.split(",")[0].toLowerCase() };
  if (c.basis === "auto-refresh") return { state: "auto", detail: c.trigger };
  if (c.imminent && c.nextChange)
    return { state: "awaiting", detail: c.nextChange.split("—")[0].trim() };
  return { state: "snapshot", asOf: c.asOf };
}
