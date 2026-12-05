/**
 * Large-print cards (design/feature-spec.md 0.9): every anchored panel opens
 * as its own shareable route at reading size. The [data-print="lg"] attribute
 * remaps the whole token type scale (globals.css), so the same classes render
 * one step larger — ≥16px body — with no per-component forking.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getUpcomingMeetings, getNews, getOutages, getLatestVideos, todayPacificYmd } from "@/lib/feeds";
import { composeBrief } from "@/lib/brief";
import { councilFor } from "@/data/government";
import { COUNCIL_RESULTS, MEASURES, ELECTION_SRC } from "@/data/election";
import { FIN_TILES, DEFICIT_ARC, DEFICIT_CONTEXT, SHORTFALL_STORY } from "@/data/finances";
import { MATTERS } from "@/data/accountability";
import { SCOREBOARD, VERDICT_META } from "@/data/ontrack";
import { TIMELINE, LANES } from "@/data/timeline";
import { Src, SeparateAgency, StatusChip } from "@/components/ui";
import { CivicOrbit } from "@/components/CivicOrbit";

const PANELS: Record<string, { title: string; back: string }> = {
  brief: { title: "The daily brief", back: "/#brief" },
  orbit: { title: "The year, as one turning wheel", back: "/#orbit" },
  scoreboard: { title: "Is the government on track?", back: "/#scoreboard" },
  "in-charge": { title: "Who's in charge", back: "/#in-charge" },
  election: { title: "November 3, 2026 — who just got elected", back: "/#election" },
  money: { title: "The money", back: "/#money" },
  accountability: { title: "Accountability & open conflicts", back: "/#accountability" },
  timeline: { title: "Where power is moving — the timeline", back: "/#timeline" },
};

export function generateStaticParams() {
  return Object.keys(PANELS).map((id) => ({ id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = PANELS[id];
  return { title: p ? `${p.title} — large print · Burbank Civic Dashboard` : "Panel" };
}

export const revalidate = 900;

export default async function LargePanel({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const panel = PANELS[id];
  if (!panel) notFound();
  const todayYmd = todayPacificYmd();

  let body: React.ReactNode = null;

  if (id === "brief") {
    const [meetings, news, videos, outages] = await Promise.all([
      getUpcomingMeetings(),
      getNews(),
      getLatestVideos(),
      getOutages(),
    ]);
    const brief = composeBrief({ todayYmd, meetings, news, videos, outages });
    body = (
      <div className="flex flex-col gap-6">
        <section>
          <h2 className="text-lg font-semibold mb-3">Today&apos;s docket</h2>
          {brief.docket.length === 0 && <p className="text-base text-ink-2">A quiet week — nothing public is scheduled.</p>}
          {brief.docket.map((d) => (
            <div key={d.ymd + d.title} className="border-b border-grid py-3">
              <div className="text-base font-medium">
                {d.href ? <a href={d.href} className="hover:text-accent-hover" target="_blank" rel="noopener noreferrer">{d.title}</a> : d.title}{" "}
                <span className="text-ink-3">· {d.when}</span>
              </div>
              {d.detail && <p className="text-sm text-ink-2 mt-1">{d.detail}</p>}
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1.5">
                {d.contacts.map((c) => (
                  <a key={c.href} href={c.href} className="text-sm text-link hover:text-accent-hover" target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                    ☎ {c.label}{c.note ? ` — ${c.note}` : ""}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </section>
        <section>
          <h2 className="text-lg font-semibold mb-3">What&apos;s moved</h2>
          {brief.moved.length === 0 && <p className="text-base text-ink-2">Nothing new in the last 48 hours.</p>}
          {brief.moved.map((m) => (
            <div key={m.kind + m.title} className="border-b border-grid py-2 text-base">
              {m.href ? <a href={m.href} className="hover:text-accent-hover" target="_blank" rel="noopener noreferrer">{m.title}</a> : m.title}
              {m.note && <span className="text-sm text-ink-3"> · {m.note}</span>}
            </div>
          ))}
        </section>
      </div>
    );
  } else if (id === "orbit") {
    body = <CivicOrbit todayYmd={todayYmd} />;
  } else if (id === "scoreboard") {
    body = (
      <div className="flex flex-col">
        {SCOREBOARD.map((r) => (
          <div key={r.metric} className="border-b border-grid py-3">
            <div className="text-base font-semibold">
              <span aria-hidden>{VERDICT_META[r.verdict].glyph}</span> {r.metric}{" "}
              <span className="text-sm font-normal uppercase tracking-wider text-ink-3">· {VERDICT_META[r.verdict].label} · {r.basis}</span>
            </div>
            <p className="text-base text-ink-2 mt-1">{r.evidence} <Src href={r.src} /></p>
          </div>
        ))}
      </div>
    );
  } else if (id === "in-charge") {
    const c = councilFor(todayYmd);
    body = (
      <div className="flex flex-col gap-3">
        {[...c.members, ...c.incoming].map((p) => (
          <div key={p.name} className="border-b border-grid pb-3">
            <div className="text-base font-semibold">{p.name} <span className="font-normal text-ink-2">— {p.role}</span></div>
            <p className="text-base text-ink-2 mt-1">{p.detail}</p>
            {p.email && <a href={`mailto:${p.email}`} className="text-sm text-link">{p.email}</a>}{" "}
            <Src href={p.src} />
          </div>
        ))}
        {c.mayorUnverified && (
          <p className="text-base text-ink-3 italic">
            Mayor and vice mayor are chosen at the Dec 14 reorganization — unknown here until the meeting record confirms them.
          </p>
        )}
        <p className="text-base">
          Whole council: <a className="text-link" href="mailto:citycouncil@burbankca.gov">citycouncil@burbankca.gov</a> · (818) 238-5750 · 275 E. Olive Ave.
        </p>
      </div>
    );
  } else if (id === "election") {
    body = (
      <div className="flex flex-col gap-4">
        <div>
          {COUNCIL_RESULTS.rows.map((r, i) => (
            <div key={r.name} className={`flex items-baseline justify-between border-b border-grid py-2 ${r.winner ? "" : "text-ink-3"}`}>
              <span className="text-base">{i + 1}. {r.name}{r.note ? ` · ${r.note}` : ""}{r.winner ? " ✓" : ""}</span>
              <span className="text-base tabular-nums">{r.pct.toFixed(1)}% · {r.votes.toLocaleString()}</span>
            </div>
          ))}
          <p className="text-sm text-ink-3 mt-2">Top three elected; sworn in Dec 14, 2026, terms to Dec 2030. <Src href={ELECTION_SRC} label="county results" /></p>
        </div>
        <div>
          {MEASURES.map((m) => (
            <div key={m.id} className="border-b border-grid py-2">
              <div className="text-base font-medium">{m.name} — {m.result}</div>
              <p className="text-sm text-ink-2 mt-0.5">{m.detail} <Src href={m.src} /></p>
            </div>
          ))}
        </div>
      </div>
    );
  } else if (id === "money") {
    body = (
      <div className="flex flex-col gap-4">
        <div className="grid sm:grid-cols-2 gap-3">
          {FIN_TILES.map((t) => (
            <div key={t.label} className="border border-edge rounded-md px-4 py-3 bg-surface-2">
              <div className="text-sm text-ink-3">{t.label}</div>
              <div className={`text-xl font-semibold tabular-nums ${t.bad ? "text-serious" : ""}`}>{t.value}</div>
              {t.note && <div className="text-sm text-ink-2 mt-0.5">{t.note}</div>}
              {t.src && <Src href={t.src} />}
            </div>
          ))}
        </div>
        <div>
          <h2 className="text-lg font-semibold mb-1">{SHORTFALL_STORY.headline}</h2>
          <p className="text-base text-ink-2 leading-relaxed">{SHORTFALL_STORY.body}</p>
        </div>
        <div>
          {DEFICIT_ARC.map((p) => (
            <div key={p.label} className="flex justify-between border-b border-grid py-2 text-base">
              <span>{p.label} <span className="text-ink-3">· {p.note}</span></span>
              <span className={`tabular-nums font-semibold ${p.value < 0 ? "text-serious" : ""}`}>
                {p.value > 0 ? "+" : "−"}${Math.abs(p.value).toFixed(1)}M
              </span>
            </div>
          ))}
          <p className="text-sm text-ink-3 mt-2">{DEFICIT_CONTEXT}</p>
        </div>
      </div>
    );
  } else if (id === "accountability") {
    body = (
      <div className="flex flex-col">
        {MATTERS.map((m) => (
          <div key={m.matter} className="border-b border-grid py-3">
            <div className="text-base font-semibold">
              {m.matter}
              {m.separateAgency && <SeparateAgency />}
            </div>
            <div className="text-sm text-ink-3">{m.counterparty}</div>
            <div className="my-1"><StatusChip status={m.status} label={m.statusLabel} /></div>
            <p className="text-base text-ink-2">{m.detail}</p>
            <p className="text-sm text-ink-2 mt-1">Next: {m.next} <Src href={m.src} /></p>
          </div>
        ))}
      </div>
    );
  } else if (id === "timeline") {
    body = (
      <div className="flex flex-col">
        {[...TIMELINE].sort((a, b) => a.date.localeCompare(b.date)).map((e) => (
          <div key={e.date + e.title} className={`border-b border-grid py-2.5 ${e.date < todayYmd ? "text-ink-2" : ""}`}>
            <div className="text-base">
              <span className="tabular-nums text-ink-3">{e.date}{e.approx ? " ~" : ""}</span>{" "}
              <span className="uppercase text-sm tracking-wider" style={{ color: LANES[e.lane].color }}>{LANES[e.lane].label}</span>{" "}
              <span className={e.key ? "font-semibold" : ""}>{e.title}</span>
            </div>
            {e.detail && <p className="text-sm text-ink-2 mt-0.5">{e.detail}</p>}
            {e.src && <Src href={e.src} />}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div data-print="lg" className="flex flex-col gap-5 max-w-3xl">
      <div>
        <Link href={panel.back} className="text-2xs uppercase tracking-wider text-ink-3 hover:text-accent-hover">
          ← Back to the Desk
        </Link>
        <h1 className="text-2xl font-bold tracking-tight mt-1">{panel.title}</h1>
        <p className="text-sm text-ink-3 mt-1">
          Large-print card — the same records as the Desk panel, one type step up.
        </p>
      </div>
      {body}
    </div>
  );
}
