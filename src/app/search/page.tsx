import type { Metadata } from "next";
import Link from "next/link";
import { SUBJECTS, slugify } from "@/lib/dossier";
import { TIMELINE, LANES } from "@/data/timeline";
import { MATTERS } from "@/data/accountability";
import { PLANS, UNIQUE, WATCHLIST } from "@/data/plans";
import { SCOREBOARD } from "@/data/ontrack";
import { MEASURES } from "@/data/election";
import { MP_NOTES } from "@/data/money-politics";
import { FIN_TILES } from "@/data/finances";
import { RISK_TILES } from "@/data/outcomes";
import { EXEC_TEAM } from "@/data/government";
import { DOCS } from "@/lib/docs";
import { Src } from "@/components/ui";

export const metadata: Metadata = {
  title: "Search — Burbank Civic Dashboard",
  description: "Search the desk: people, organizations, events, plans, numbers, and the research files.",
};

type Hit = {
  kind: string;
  title: string;
  text: string;
  href: string;
  src?: string;
};

function corpus(): Hit[] {
  const out: Hit[] = [];
  for (const s of SUBJECTS) {
    out.push({
      kind: s.kind === "person" ? "Person" : "Organization",
      title: s.entity.name,
      text: s.kind === "person" ? `${s.entity.role}. ${s.entity.moved}` : `${s.entity.kind}. ${s.entity.what}`,
      href: `/who/${slugify(s.entity.name)}`,
      src: s.entity.src,
    });
  }
  for (const e of TIMELINE) {
    out.push({
      kind: `Timeline · ${LANES[e.lane].label}`,
      title: `${e.date}${e.approx ? " (approx.)" : ""} — ${e.title}`,
      text: e.detail ?? "",
      href: "/#timeline",
      src: e.src,
    });
  }
  for (const m of MATTERS) {
    out.push({ kind: "Accountability", title: m.matter, text: `${m.counterparty}. ${m.detail}`, href: "/#accountability", src: m.src });
  }
  for (const p of PLANS) {
    out.push({ kind: "Plan", title: p.name, text: p.body, href: "/numbers#plans", src: p.src });
  }
  for (const u of UNIQUE) {
    out.push({ kind: "Structure", title: u.title, text: u.body, href: "/numbers#plans", src: u.src });
  }
  for (const w of WATCHLIST) {
    out.push({ kind: "Watchlist", title: w, text: "", href: "/numbers#plans" });
  }
  for (const r of SCOREBOARD) {
    out.push({ kind: "Scoreboard", title: r.metric, text: r.evidence, href: "/#scoreboard", src: r.src });
  }
  for (const m of MEASURES) {
    out.push({ kind: "Ballot measure", title: `${m.name} — ${m.result}`, text: m.detail, href: "/#election", src: m.src });
  }
  for (const n of MP_NOTES) {
    out.push({ kind: "Money in politics", title: n.text.slice(0, 80) + (n.text.length > 80 ? "…" : ""), text: n.text, href: "/numbers#politics-money", src: n.src });
  }
  for (const t of FIN_TILES) {
    out.push({ kind: "The money", title: `${t.label}: ${t.value}`, text: t.note ?? "", href: "/#money", src: t.src });
  }
  for (const t of RISK_TILES) {
    out.push({ kind: "Risk", title: `${t.label}: ${t.value}`, text: t.note ?? "", href: "/numbers#outcomes", src: t.src });
  }
  for (const d of EXEC_TEAM) {
    out.push({ kind: "Department", title: `${d.dept} — ${d.head}`, text: d.remit, href: "/numbers#departments", src: d.src });
  }
  for (const d of DOCS) {
    out.push({ kind: "Research file", title: d.title, text: d.blurb, href: `/research/${d.slug}` });
  }
  return out;
}

/** Case-insensitive, and hyphens count as spaces ("rent cap" finds "rent-cap"). */
function norm(s: string): string {
  return s.toLowerCase().replace(/[-–—]/g, " ");
}

function rank(hits: Hit[], q: string): Hit[] {
  const needle = norm(q);
  return hits
    .map((h) => {
      const inTitle = norm(h.title).includes(needle);
      const inText = norm(h.text).includes(needle);
      return { h, score: (inTitle ? 2 : 0) + (inText ? 1 : 0) };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.h);
}

export default async function Search({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = (q ?? "").trim().slice(0, 80);
  const results = query.length >= 2 ? rank(corpus(), query) : null;

  return (
    <div className="flex flex-col gap-5 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Search the desk</h1>
        <p className="text-lede text-ink-2 mt-2 leading-relaxed">
          People, organizations, events, plans, verdicts, numbers, and the
          fifteen research files — one index, server-rendered, no tracking.
        </p>
      </div>

      <form action="/search" method="get" className="flex gap-2 max-w-xl">
        <label htmlFor="q" className="sr-only">Search query</label>
        <input
          id="q"
          name="q"
          type="search"
          defaultValue={query}
          placeholder="Try: rent cap · Measure C · Worthe · BUSD · pension…"
          className="flex-1 min-w-0 bg-surface border border-edge rounded-md px-3 py-2 text-sm text-ink placeholder:text-ink-3 focus:outline-2 focus:outline-link"
        />
        <button
          type="submit"
          className="shrink-0 bg-link text-page text-sm font-medium rounded-md px-4 py-2 hover:bg-accent-hover"
        >
          Search
        </button>
      </form>

      {results === null ? (
        <div className="text-sm text-ink-2">
          <p className="mb-2">A few places to start:</p>
          <ul className="flex flex-wrap gap-2">
            {["rent cap", "Measure C", "deficit", "BUSD", "Worthe", "Vision Zero", "tenants union", "pension"].map((s) => (
              <li key={s}>
                <Link
                  href={`/search?q=${encodeURIComponent(s)}`}
                  className="inline-block bg-surface-2 border border-edge rounded px-2.5 py-1 text-xs hover:border-link/60 hover:text-accent-hover"
                >
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : results.length === 0 ? (
        <p className="text-sm text-ink-2">
          Nothing on the desk matches &ldquo;{query}&rdquo;. The{" "}
          <Link href="/research" className="text-link underline">research files</Link> go deeper than
          this index — try a browser find inside a file, or{" "}
          <Link href="/who" className="text-link underline">browse people &amp; power</Link>.
        </p>
      ) : (
        <div className="flex flex-col">
          <p className="text-2xs uppercase tracking-wider text-ink-3 mb-1">
            {results.length} result{results.length === 1 ? "" : "s"} for &ldquo;{query}&rdquo;
          </p>
          {results.map((h) => (
            <div key={h.kind + h.title} className="border-b border-grid/60 py-2.5 min-w-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                <Link href={h.href} className="text-sm font-medium text-ink hover:text-accent-hover hover:underline min-w-0">
                  {h.title}
                </Link>
                <span className="flex items-center gap-3 shrink-0">
                  <span className="text-2xs uppercase tracking-wider text-ink-3">{h.kind}</span>
                  {h.src && <Src href={h.src} />}
                </span>
              </div>
              {h.text && <p className="text-xs text-ink-2 leading-snug mt-0.5">{h.text}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
