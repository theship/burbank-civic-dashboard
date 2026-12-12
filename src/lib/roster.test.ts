import { describe, expect, it } from "vitest";
import { writeFileSync } from "fs";
import { join } from "path";
import { PEOPLE, ORGS, GATHERINGS } from "@/data/people";
import rosterJson from "@/data/roster.json";

type Removal = { name: string; date: string; reason: string; src: string };
const roster = rosterJson as { asOf: string; names: string[]; removed: Removal[] };

/**
 * The additive-roster guardrail (design/nightly-run.md §guardrails).
 *
 * Who's Who grows by default; it never silently shrinks. Every entry name is
 * registered in src/data/roster.json. Removing an entry fails this test
 * unless the removal is recorded in roster.json's `removed` list with a
 * date, a reason, and a citation — a deliberate, documented act, never a
 * side effect of a data edit or an automated run.
 *
 * To register additions after adding entries:  ROSTER_UPDATE=1 npx vitest run roster
 * (The update path only ADDS names; removals must always be written by hand.)
 */

const current = [
  ...PEOPLE.map((p) => p.name),
  ...ORGS.map((o) => o.name),
  ...GATHERINGS.map((g) => g.name),
].sort();

describe("roster guardrail", () => {
  const removedNames = new Set(roster.removed.map((r) => r.name));
  const active = roster.names.filter((n) => !removedNames.has(n));

  it("never loses an entry without a dated, cited removal record", () => {
    if (process.env.ROSTER_UPDATE) {
      const names = [...new Set([...roster.names, ...current])].sort();
      writeFileSync(
        join(__dirname, "../data/roster.json"),
        JSON.stringify({ asOf: new Date().toISOString().slice(0, 10), names, removed: roster.removed }, null, 2) + "\n",
      );
      return;
    }
    const currentSet = new Set(current);
    const lost = active.filter((n) => !currentSet.has(n));
    expect(lost, "entries removed without a removal record in roster.json").toEqual([]);
  });

  it("registers every current entry in the roster", () => {
    if (process.env.ROSTER_UPDATE) return;
    const registered = new Set(roster.names);
    const unregistered = current.filter((n) => !registered.has(n));
    expect(unregistered, "new entries must be added to roster.json (ROSTER_UPDATE=1 npx vitest run roster)").toEqual([]);
  });

  it("documents every removal with a date, reason, and citation", () => {
    for (const r of roster.removed) {
      expect(r.name).toBeTruthy();
      expect(r.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(r.reason.length, `removal of ${r.name} needs a real reason`).toBeGreaterThan(10);
      expect(r.src, `removal of ${r.name} needs a citation`).toMatch(/^https?:\/\//);
    }
  });

  it("keeps removed entries out of the data", () => {
    const currentSet = new Set(current);
    const resurrected = roster.removed.filter((r) => currentSet.has(r.name));
    expect(resurrected.map((r) => r.name), "removed entries that are back must leave the removed list").toEqual([]);
  });
});
