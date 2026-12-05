"use client";

import { useState } from "react";
import { PEOPLE, ORGS } from "@/data/people";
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
      className={`text-[11px] rounded px-2 py-0.5 border transition-colors ${
        active
          ? "bg-s1 text-page border-s1 font-medium"
          : "bg-surface-2 text-ink-2 border-edge hover:border-s1/60"
      }`}
    >
      {tag}
    </button>
  );
}

export default function WhoPage() {
  const [filter, setFilter] = useState<string | null>(null);
  const people = filter ? PEOPLE.filter((p) => p.tags.includes(filter)) : PEOPLE;
  const orgs = filter ? ORGS.filter((o) => o.tags.includes(filter)) : ORGS;

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Who&apos;s who</h1>
        <p className="text-[13px] text-ink-2 max-w-3xl mt-1">
          The recurring actors in Burbank civic and economic life, with their
          affiliations as tags — click a tag to see everyone connected to it.
          Shared tags are the relationship map. Included: people in public roles
          or who have publicly acted to shape Burbank; snapshot as of Dec 4,
          2026, every card sourced.
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5 items-center">
        <TagChip tag="everyone" active={filter === null} onClick={() => setFilter(null)} />
        {ALL_TAGS.map((t) => (
          <TagChip key={t} tag={t} active={filter === t} onClick={() => setFilter(filter === t ? null : t)} />
        ))}
      </div>

      <section>
        <h2 className="text-[11px] uppercase tracking-[0.15em] text-ink-3 mb-2">
          People · {people.length}
        </h2>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-2">
          {people.map((p) => (
            <div key={p.name} className="bg-surface border border-edge rounded-lg px-3.5 py-3 flex flex-col gap-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-semibold text-[14px]">{p.name}</span>
                <Src href={p.src} />
              </div>
              <div className="text-[12px] text-s1 leading-snug">{p.role}</div>
              <p className="text-[12px] text-ink-2 leading-snug">{p.moved}</p>
              {p.meet && (
                <p className="text-[11.5px] text-ink-3 leading-snug">Where: {p.meet}</p>
              )}
              <div className="flex flex-wrap gap-1 mt-auto pt-1">
                {p.tags.map((t) => (
                  <button
                    key={t}
                    onClick={() => setFilter(t)}
                    className="text-[10px] uppercase tracking-wider text-ink-3 bg-surface-2 border border-edge rounded px-1.5 py-0.5 hover:text-s1 hover:border-s1/60"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-[11px] uppercase tracking-[0.15em] text-ink-3 mb-2">
          Organizations &amp; institutions · {orgs.length}
        </h2>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-2">
          {orgs.map((o) => (
            <div key={o.name} className="bg-surface border border-edge rounded-lg px-3.5 py-3 flex flex-col gap-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-semibold text-[13.5px]">{o.name}</span>
                <Src href={o.src} />
              </div>
              <div className="text-[11px] uppercase tracking-wider text-ink-3">{o.kind}</div>
              <p className="text-[12px] text-ink-2 leading-snug">{o.what}</p>
              <div className="flex flex-wrap gap-1 mt-auto pt-1">
                {o.tags.map((t) => (
                  <button
                    key={t}
                    onClick={() => setFilter(t)}
                    className="text-[10px] uppercase tracking-wider text-ink-3 bg-surface-2 border border-edge rounded px-1.5 py-0.5 hover:text-s1 hover:border-s1/60"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <p className="text-[11.5px] text-ink-3 max-w-3xl">
        Sources: research/civic-ecosystem.md, economic-power.md, busd.md,
        government.md — all cited inline in the{" "}
        <a href="/research" className="underline hover:text-s1">research library</a>.
        Inclusion follows the project&apos;s public-action standard; corrections
        welcome (see footer).
      </p>
    </div>
  );
}
