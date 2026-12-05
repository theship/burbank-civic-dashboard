"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { PEOPLE, ORGS } from "@/data/people";
import { slugify } from "@/lib/dossier";
import { Src } from "@/components/ui";

const ALL_TAGS = Array.from(
  new Set([...PEOPLE.flatMap((p) => p.tags), ...ORGS.flatMap((o) => o.tags)]),
).sort();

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

function WhoBody() {
  const initial = useSearchParams().get("tag");
  const [filter, setFilter] = useState<string | null>(
    initial && ALL_TAGS.includes(initial) ? initial : null,
  );
  const people = filter ? PEOPLE.filter((p) => p.tags.includes(filter)) : PEOPLE;
  const orgs = filter ? ORGS.filter((o) => o.tags.includes(filter)) : ORGS;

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
          Burbank; snapshot as of Dec 4, 2026, every card sourced.
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5 items-center">
        <TagChip tag="everyone" active={filter === null} onClick={() => setFilter(null)} />
        {ALL_TAGS.map((t) => (
          <TagChip key={t} tag={t} active={filter === t} onClick={() => setFilter(filter === t ? null : t)} />
        ))}
      </div>

      <section>
        <h2 className="text-2xs uppercase tracking-[0.15em] text-ink-3 mb-2">
          People · {people.length}
        </h2>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-2">
          {people.map((p) => (
            <div key={p.name} className="bg-surface border border-edge rounded-lg px-3.5 py-3 flex flex-col gap-1.5 min-w-0">
              <div className="flex items-baseline justify-between gap-2">
                <Link href={`/who/${slugify(p.name)}`} className="font-semibold text-sm text-ink hover:text-accent-hover hover:underline">
                  {p.name}
                </Link>
                <Src href={p.src} />
              </div>
              <div className="text-xs text-link leading-snug">{p.role}</div>
              <p className="text-xs text-ink-2 leading-snug">{p.moved}</p>
              {p.meet && (
                <p className="text-2xs text-ink-3 leading-snug">Where: {p.meet}</p>
              )}
              <div className="flex flex-wrap gap-1 mt-auto pt-1 items-center">
                {p.tags.map((t) => (
                  <button
                    key={t}
                    onClick={() => setFilter(t)}
                    className="text-2xs uppercase tracking-wider text-ink-3 bg-surface-2 border border-edge rounded px-1.5 py-0.5 hover:text-accent-hover hover:border-link/60"
                  >
                    {t}
                  </button>
                ))}
                <Link href={`/who/${slugify(p.name)}`} className="text-2xs uppercase tracking-wider text-link hover:text-accent-hover ml-auto">
                  dossier →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xs uppercase tracking-[0.15em] text-ink-3 mb-2">
          Organizations &amp; institutions · {orgs.length}
        </h2>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-2">
          {orgs.map((o) => (
            <div key={o.name} className="bg-surface border border-edge rounded-lg px-3.5 py-3 flex flex-col gap-1.5 min-w-0">
              <div className="flex items-baseline justify-between gap-2">
                <Link href={`/who/${slugify(o.name)}`} className="font-semibold text-sm text-ink hover:text-accent-hover hover:underline">
                  {o.name}
                </Link>
                <Src href={o.src} />
              </div>
              <div className="text-2xs uppercase tracking-wider text-ink-3">{o.kind}</div>
              <p className="text-xs text-ink-2 leading-snug">{o.what}</p>
              <div className="flex flex-wrap gap-1 mt-auto pt-1 items-center">
                {o.tags.map((t) => (
                  <button
                    key={t}
                    onClick={() => setFilter(t)}
                    className="text-2xs uppercase tracking-wider text-ink-3 bg-surface-2 border border-edge rounded px-1.5 py-0.5 hover:text-accent-hover hover:border-link/60"
                  >
                    {t}
                  </button>
                ))}
                <Link href={`/who/${slugify(o.name)}`} className="text-2xs uppercase tracking-wider text-link hover:text-accent-hover ml-auto">
                  dossier →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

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
