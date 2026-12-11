"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { PEOPLE, ORGS, GATHERINGS, type Entity, type Org } from "@/data/people";
import { slugify } from "@/lib/dossier";
import { LinkifyText, Src } from "@/components/ui";

const ALL_TAGS = Array.from(
  new Set([
    ...PEOPLE.flatMap((p) => p.tags),
    ...ORGS.flatMap((o) => o.tags),
    ...GATHERINGS.flatMap((g) => g.tags),
  ]),
).sort();

/**
 * Role-aware sections (design/civic-actors-requirements.md §5, owner-named):
 * the office, the organized voices on each side, the organizers and the
 * places residents gather, economic power, and the press — not an alphabet.
 */
type SectionId = "office" | "voices" | "organizers" | "economic" | "media";

const SECTIONS: { id: SectionId; title: string; blurb: string }[] = [
  { id: "office", title: "In office & staff", blurb: "The people who hold the levers — elected and appointed." },
  { id: "voices", title: "Organized voices", blurb: "The people and groups already organized around the issues, on multiple sides." },
  { id: "organizers", title: "Organizers & gatherings", blurb: "The people who gather others, and the places residents organize together — with the way in wherever one is published." },
  { id: "economic", title: "Economic power", blurb: "The employers and property owners whose decisions move the city." },
  { id: "media", title: "Media", blurb: "Who tells the town what happened." },
];

function sectionForPerson(p: Entity): SectionId {
  if (p.roles.includes("official") || p.roles.includes("governmental")) return "office";
  if (p.roles.includes("media")) return "media";
  if (p.roles.includes("grassroots")) return "organizers";
  return "voices";
}

function sectionForOrg(o: Org): SectionId {
  if (o.roles.includes("media")) return "media";
  // pure economic actors: power without a documented civic-actor role
  if (o.roles.length === 0) return "economic";
  // gathers, organizes, or funds — but takes no positions
  if (!o.roles.includes("advocacy")) return "organizers";
  return "voices";
}

function TagChip({
  tag,
  active,
  onClick,
}: {
  tag: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`text-2xs rounded px-2 py-0.5 border transition-colors ${
        active
          ? "bg-link text-page border-link font-medium"
          : "bg-surface-2 text-ink-2 border-edge hover:border-link/60"
      }`}
    >
      {tag}
    </button>
  );
}

/** One card shape for people, orgs, and gatherings. */
type Card = {
  name: string;
  sub: string;
  subIsRole: boolean;
  body: string;
  meet?: string;
  join?: string;
  tags: string[];
  src: string;
  src2?: string;
  section: SectionId;
};

const CARDS: Card[] = [
  ...PEOPLE.map((p) => ({
    name: p.name, sub: p.role, subIsRole: true, body: p.moved,
    meet: p.meet, join: p.join, tags: p.tags, src: p.src, src2: p.src2,
    section: sectionForPerson(p),
  })),
  ...ORGS.map((o) => ({
    name: o.name, sub: o.kind, subIsRole: false, body: o.what,
    meet: o.meet, join: o.join, tags: o.tags, src: o.src, src2: o.src2,
    section: sectionForOrg(o),
  })),
  ...GATHERINGS.map((g) => ({
    name: g.name, sub: g.kind, subIsRole: false, body: g.what,
    meet: undefined, join: g.join, tags: g.tags, src: g.src,
    section: "organizers" as const,
  })),
];

function WhoBody() {
  const initial = useSearchParams().get("tag");
  const [filter, setFilter] = useState<string | null>(
    initial && ALL_TAGS.includes(initial) ? initial : null,
  );
  const cards = filter ? CARDS.filter((c) => c.tags.includes(filter)) : CARDS;

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">People &amp; Power</h1>
        <p className="text-lede text-ink-2 max-w-3xl mt-2 leading-relaxed">
          The recurring actors in Burbank civic and economic life. Click a name
          for its dossier — everywhere that actor appears across the desk, with
          sources — or a tag to see everyone connected to it. Shared tags are
          the relationship map.
        </p>
        <p className="text-xs text-ink-3 mt-1">
          Included: people in public roles or who have publicly acted to shape
          Burbank, and the groups residents organize through; every card
          sourced.{" "}
          <Link href="/trust/who-gets-named" className="underline hover:text-accent-hover">
            Who gets named here →
          </Link>
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5 items-center">
        <TagChip tag="everyone" active={filter === null} onClick={() => setFilter(null)} />
        {ALL_TAGS.map((t) => (
          <TagChip key={t} tag={t} active={filter === t} onClick={() => setFilter(filter === t ? null : t)} />
        ))}
      </div>

      {SECTIONS.map((sec) => {
        const items = cards.filter((c) => c.section === sec.id);
        if (items.length === 0) return null;
        return (
          <section key={sec.id}>
            <h2 className="text-2xs uppercase tracking-[0.15em] text-ink-3">
              {sec.title} · {items.length}
            </h2>
            <p className="text-xs text-ink-3 mb-2">{sec.blurb}</p>
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-2">
              {items.map((c) => (
                <div key={c.name} className="bg-surface border border-edge rounded-lg px-3.5 py-3 flex flex-col gap-1.5 min-w-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <Link href={`/who/${slugify(c.name)}`} className="font-semibold text-sm text-ink hover:text-accent-hover hover:underline">
                      {c.name}
                    </Link>
                    <span className="flex items-baseline gap-2 shrink-0">
                      <Src href={c.src} />
                      {c.src2 && <Src href={c.src2} label="source 2" />}
                    </span>
                  </div>
                  {c.subIsRole ? (
                    <div className="text-xs text-link leading-snug">{c.sub}</div>
                  ) : (
                    <div className="text-2xs uppercase tracking-wider text-ink-3">{c.sub}</div>
                  )}
                  <p className="text-xs text-ink-2 leading-snug">{c.body}</p>
                  {c.meet && (
                    <p className="text-2xs text-ink-3 leading-snug">Where: {c.meet}</p>
                  )}
                  {c.join && (
                    <p className="text-2xs leading-snug">
                      <span className="uppercase tracking-wider text-good">Join:</span>{" "}
                      <span className="text-ink-2"><LinkifyText text={c.join} /></span>
                    </p>
                  )}
                  <div className="flex flex-wrap gap-1 mt-auto pt-1 items-center">
                    {c.tags.map((t) => (
                      <button
                        key={t}
                        onClick={() => setFilter(t)}
                        className="text-2xs uppercase tracking-wider text-ink-3 bg-surface-2 border border-edge rounded px-1.5 py-0.5 hover:text-accent-hover hover:border-link/60"
                      >
                        {t}
                      </button>
                    ))}
                    <Link href={`/who/${slugify(c.name)}`} className="text-2xs uppercase tracking-wider text-link hover:text-accent-hover ml-auto">
                      dossier →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}

      <p className="text-2xs text-ink-3 max-w-3xl">
        Sources: research/civic-ecosystem.md, economic-power.md, busd.md,
        government.md — all cited inline in the{" "}
        <Link href="/research" className="underline hover:text-accent-hover">research library</Link>.
        Inclusion follows the project&apos;s public-action standard; corrections
        welcome (see footer).
      </p>
    </div>
  );
}

export default function WhoPage() {
  return (
    <Suspense>
      <WhoBody />
    </Suspense>
  );
}
