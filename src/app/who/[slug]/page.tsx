import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SUBJECTS, subjectFor, slugify, mentionsFor, connectionsFor } from "@/lib/dossier";
import { pillFor } from "@/lib/temporal";
import { LinkifyText, Panel, Src, FreshPill } from "@/components/ui";

export function generateStaticParams() {
  return SUBJECTS.map((s) => ({ slug: slugify(s.entity.name) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = subjectFor(slug);
  if (!s) return { title: "Dossier — Burbank Civic Dashboard" };
  return {
    title: `${s.entity.name} — dossier · Burbank Civic Dashboard`,
    description:
      s.kind === "person" ? s.entity.role : `${s.entity.kind} — ${s.entity.what.slice(0, 140)}`,
  };
}

export default async function Dossier({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const subject = subjectFor(slug);
  if (!subject) notFound();

  const e = subject.entity;
  const mentions = mentionsFor(subject);
  const connections = connectionsFor(subject);

  return (
    <div className="flex flex-col gap-5 max-w-4xl">
      <div>
        <Link href="/who" className="text-2xs uppercase tracking-wider text-ink-3 hover:text-accent-hover">
          ← People &amp; power
        </Link>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mt-1">
          <h1 className="text-2xl font-bold tracking-tight">{e.name}</h1>
          <span className="flex items-baseline gap-3">
            <Src href={e.src} label="primary source" />
            {e.src2 && <Src href={e.src2} label="second source" />}
          </span>
        </div>
        <p className="text-lede text-ink-2 mt-1 leading-relaxed">
          {subject.kind === "person" ? subject.entity.role : subject.entity.kind}
        </p>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {e.tags.map((t) => (
            <Link
              key={t}
              href={`/who?tag=${encodeURIComponent(t)}`}
              className="text-2xs uppercase tracking-wider text-ink-3 bg-surface-2 border border-edge rounded px-1.5 py-0.5 hover:text-accent-hover hover:border-link/50"
            >
              {t}
            </Link>
          ))}
        </div>
      </div>

      <Panel
        title={subject.kind === "person" ? "What they've moved" : "What it is"}
        kicker="From the cited research record"
        right={<FreshPill f={pillFor("people")} />}
      >
        <p className="text-sm text-ink-2 leading-relaxed">
          {subject.kind === "person" ? subject.entity.moved : subject.entity.what}
        </p>
        {e.meet && (
          <p className="text-xs text-ink-3">
            <span className="uppercase tracking-wider text-2xs">
              Where to encounter {subject.kind === "person" ? "them" : "it"}:
            </span>{" "}
            {e.meet}
          </p>
        )}
        {e.join && (
          <p className="text-xs leading-snug">
            <span className="uppercase tracking-wider text-2xs text-good">Join:</span>{" "}
            <span className="text-ink-2"><LinkifyText text={e.join} /></span>
          </p>
        )}
        {e.relations && e.relations.length > 0 && (
          <div className="text-xs text-ink-2 flex flex-col gap-0.5">
            {e.relations.map((r) => (
              <p key={`${r.type}:${r.to}`} className="leading-snug">
                <span className="uppercase tracking-wider text-2xs text-ink-3">{r.type.replace("_", " ")}:</span>{" "}
                {r.to} <Src href={r.src} />
              </p>
            ))}
          </div>
        )}
      </Panel>

      <Panel
        title={`Everywhere ${subject.kind === "person" ? "they appear" : "it appears"} on this desk`}
        kicker={`Mention index · computed from the data layer · ${mentions.length} record${mentions.length === 1 ? "" : "s"}`}
      >
        {mentions.length > 0 ? (
          <div className="flex flex-col">
            {mentions.map((m) => (
              <div key={m.where + m.text.slice(0, 40)} className="border-b border-grid/60 py-2.5 min-w-0">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <Link href={m.href} className="text-2xs uppercase tracking-wider text-link hover:text-accent-hover">
                    {m.where} →
                  </Link>
                  <span className="flex items-center gap-3">
                    {m.date && <span className="text-2xs text-ink-3 tabular-nums">{m.date}</span>}
                    {m.src && <Src href={m.src} />}
                  </span>
                </div>
                <p className="text-sm text-ink-2 leading-snug mt-1">{m.text}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-ink-2">
            No other dataset on the desk currently names {e.name} — the card above is the record.
          </p>
        )}
        <p className="text-2xs text-ink-3">
          This index is computed from the site&apos;s typed data records, not curated — if a dataset
          mentions {subject.kind === "person" ? "this person" : "this organization"}, it appears here with its own citation.
        </p>
      </Panel>

      <Panel
        title="Connections"
        kicker="Shared affiliations are the relationship graph — the tag names the tie"
      >
        {connections.length > 0 ? (
          <div className="grid sm:grid-cols-2 gap-2">
            {connections.map((c) => (
              <Link
                key={c.subject.entity.name}
                href={`/who/${slugify(c.subject.entity.name)}`}
                className="bg-surface-2 border border-edge rounded-md px-3 py-2 hover:border-link/50 min-w-0"
              >
                <div className="text-sm font-medium">{c.subject.entity.name}</div>
                <div className="text-2xs text-ink-3 leading-snug">
                  {c.subject.kind === "person" ? c.subject.entity.role : c.subject.entity.kind}
                </div>
                <div className="text-2xs uppercase tracking-wider text-link mt-1">
                  via {c.shared.join(" · ")}
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-ink-2">No shared affiliations in the current record.</p>
        )}
      </Panel>

      <p className="text-2xs text-ink-3">
        Inclusion follows the project&apos;s public-action standard: people in public roles or who
        have publicly acted to shape Burbank, snapshot-dated, every card sourced. Corrections welcome —{" "}
        <Link href="/trust" className="underline hover:text-accent-hover">data &amp; method</Link>.
      </p>
    </div>
  );
}
