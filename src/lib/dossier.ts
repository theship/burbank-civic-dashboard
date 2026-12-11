/**
 * Dossiers (design/feature-spec.md 0.6): one page per recurring actor, built
 * entirely from the existing typed data layer. The mention index is computed,
 * not curated — every dataset record whose text names the entity becomes a
 * dossier line, with the record's own source link carried along. Shared tags
 * are the relationship graph; the index is where the surprising connections
 * surface (a hotel chair inside the tax story, a union local inside an
 * election result).
 */
import { PEOPLE, ORGS, GATHERINGS, type Entity, type Org } from "@/data/people";
import { TIMELINE, LANES } from "@/data/timeline";
import { MATTERS } from "@/data/accountability";
import { PLANS, UNIQUE, WATCHLIST } from "@/data/plans";
import { MP_NOTES } from "@/data/money-politics";
import { ELECTION_NOTES, MEASURES } from "@/data/election";
import { SHORTFALL_STORY } from "@/data/finances";
import { SCOREBOARD } from "@/data/ontrack";
import { COUNCIL_NOW, COUNCIL_AFTER, OTHER_ELECTED, EXEC_TEAM, REPS } from "@/data/government";

export type Subject =
  | { kind: "person"; entity: Entity }
  | { kind: "org"; entity: Org };

export type Mention = {
  /** where on the site this record lives */
  where: string;
  href: string;
  /** the record's text, verbatim */
  text: string;
  /** the record's own citation */
  src?: string;
  date?: string;
};

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Extra strings that count as a mention of the entity (beyond its name). */
const ALIASES: Record<string, string[]> = {
  "burbank-tenants-union": ["Burbank Tenants Union", "BTU", "tenants union"],
  "dsa-la": ["DSA-LA", "DSA-member", "DSA member"],
  "aagla-apartment-assn-of-greater-la": ["AAGLA"],
  "burbank-chamber-of-commerce": ["Chamber of Commerce", "the Chamber board", "Chamber board"],
  "downtown-burbank-partnership-pbid": ["Downtown Burbank Partnership", "PBID"],
  "visit-burbank-burbank-hospitality-association": ["Visit Burbank", "Burbank Hospitality Association", "TBID"],
  "worthe-real-estate-group": ["Worthe"],
  "warner-bros-discovery-paramount-skydance": ["Warner Bros", "Paramount Skydance", "WBD"],
  "providence-saint-joseph-medical-center": ["Providence Saint Joseph", "Saint Joseph Medical"],
  "iatse-locals-839-animation-guild-700-80-west-coast-office": ["IATSE", "Local 700", "Animation Guild"],
  "burbankusd-watch": ["BurbankUSD Watch"],
  myburbank: ["myBurbank"],
  "burbank-teachers-association": ["BTA"],
  "california-apartment-association": ["CAA"],
  "magnolia-park-merchants-association": ["MPMA"],
  "burbank-temporary-aid-center-btac": ["BTAC", "Temporary Aid Center"],
  "burbank-council-pta": ["Council PTA"],
  "burbank-arts-education-foundation": ["BAEF", "Arts & Education Foundation"],
  "nick-schultz": ["Schultz"],
  "tamala-takahashi": ["Takahashi"],
  "nikki-perez": ["Perez"],
  "konstantine-anthony": ["Anthony"],
  "christopher-rizzotti": ["Rizzotti"],
  "mike-van-gorder": ["Van Gorder"],
  "nolan-southerland": ["Southerland"],
  "justin-hess": ["Hess"],
  "mandip-samra": ["Samra"],
  "craig-sherwood": ["Sherwood"],
  "michael-cusumano": ["Cusumano"],
  "dr-thomas-mccoy": ["McCoy"],
  "rosemary-morrison": ["Morrison"],
};

export const SUBJECTS: Subject[] = [
  ...PEOPLE.map((entity) => ({ kind: "person" as const, entity })),
  ...ORGS.map((entity) => ({ kind: "org" as const, entity })),
  // Gatherings share the org dossier shape; their join path renders on /who.
  ...GATHERINGS.map((entity) => ({ kind: "org" as const, entity })),
];

export function subjectFor(slug: string): Subject | null {
  return SUBJECTS.find((s) => slugify(s.entity.name) === slug) ?? null;
}

function needlesFor(subject: Subject): string[] {
  const slug = slugify(subject.entity.name);
  return [subject.entity.name, ...(ALIASES[slug] ?? [])];
}

export function hit(text: string, needles: string[]): boolean {
  const lower = text.toLowerCase();
  return needles.some((n) => {
    // A short all-caps acronym must match as a whole word, so "BTA" never
    // matches "BTAC" or "obtain".
    if (n.length <= 5 && n === n.toUpperCase()) {
      return new RegExp(`\\b${n}\\b`, "i").test(text);
    }
    return lower.includes(n.toLowerCase());
  });
}

/** Every dataset record that names this entity, with its own citation. */
export function mentionsFor(subject: Subject): Mention[] {
  const needles = needlesFor(subject);
  const out: Mention[] = [];
  const self = subject.entity.name;

  for (const e of TIMELINE) {
    const text = `${e.title}${e.detail ? ` — ${e.detail}` : ""}`;
    if (hit(text, needles))
      out.push({ where: `Timeline · ${LANES[e.lane].label}`, href: "/#timeline", text, src: e.src, date: e.date });
  }
  for (const m of MATTERS) {
    const text = `${m.matter} (${m.counterparty}): ${m.detail}`;
    if (hit(text, needles))
      out.push({ where: "Accountability board", href: "/#accountability", text, src: m.src });
  }
  for (const p of PLANS) {
    const text = `${p.name}: ${p.body}`;
    if (hit(text, needles))
      out.push({ where: "Plans in motion", href: "/numbers#plans", text, src: p.src });
  }
  for (const u of UNIQUE) {
    const text = `${u.title}: ${u.body}`;
    if (hit(text, needles))
      out.push({ where: "What makes Burbank unusual", href: "/numbers#plans", text, src: u.src });
  }
  for (const w of WATCHLIST) {
    if (hit(w, needles)) out.push({ where: "Watchlist 2027–28", href: "/numbers#plans", text: w });
  }
  for (const n of MP_NOTES) {
    if (hit(n.text, needles))
      out.push({ where: "Money in politics", href: "/numbers#politics-money", text: n.text, src: n.src });
  }
  for (const n of ELECTION_NOTES) {
    if (hit(n, needles)) out.push({ where: "Election notes", href: "/#election", text: n });
  }
  for (const m of MEASURES) {
    const text = `${m.name} — ${m.result}. ${m.detail}`;
    if (hit(text, needles)) out.push({ where: "Ballot measures", href: "/#election", text, src: m.src });
  }
  if (hit(SHORTFALL_STORY.body, needles))
    out.push({
      where: "The money — the shortfall story",
      href: "/#money",
      text: SHORTFALL_STORY.body,
      src: SHORTFALL_STORY.srcs[0]?.url,
    });
  for (const r of SCOREBOARD) {
    if (hit(`${r.metric} ${r.evidence}`, needles))
      out.push({ where: "Scoreboard", href: "/#scoreboard", text: `${r.metric}: ${r.evidence}`, src: r.src });
  }
  for (const p of [...COUNCIL_NOW, ...COUNCIL_AFTER, ...OTHER_ELECTED]) {
    if (p.name === self) continue;
    const text = `${p.name} (${p.role}): ${p.detail}`;
    if (hit(text, needles)) out.push({ where: "Who's in charge", href: "/#in-charge", text, src: p.src });
  }
  for (const d of EXEC_TEAM) {
    const text = `${d.dept} · ${d.head}: ${d.remit}`;
    if (hit(text, needles)) out.push({ where: "Departments", href: "/numbers#departments", text, src: d.src });
  }
  for (const r of REPS) {
    const text = `${r.name} · ${r.role}`;
    if (hit(text, needles)) out.push({ where: "Represents Burbank elsewhere", href: "/#in-charge", text, src: r.src });
  }
  // cross-mentions in other dossiers
  for (const s of SUBJECTS) {
    if (s.entity.name === self) continue;
    const body = s.kind === "person" ? `${s.entity.role}. ${s.entity.moved}` : `${s.entity.kind}. ${s.entity.what}`;
    if (hit(body, needles))
      out.push({
        where: `Dossier · ${s.entity.name}`,
        href: `/who/${slugify(s.entity.name)}`,
        text: body,
        src: s.entity.src,
      });
  }

  // de-dupe identical texts (a record can be scanned twice)
  const seen = new Set<string>();
  return out.filter((m) => !seen.has(m.text) && seen.add(m.text));
}

export type Connection = { subject: Subject; shared: string[] };

/** Entities sharing at least one affiliation tag — the computed graph. */
export function connectionsFor(subject: Subject): Connection[] {
  const mine = new Set(subject.entity.tags);
  return SUBJECTS.filter((s) => s.entity.name !== subject.entity.name)
    .map((s) => ({ subject: s, shared: s.entity.tags.filter((t) => mine.has(t)) }))
    .filter((c) => c.shared.length > 0)
    .sort((a, b) => b.shared.length - a.shared.length);
}
