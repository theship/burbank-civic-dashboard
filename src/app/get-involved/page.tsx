import Link from "next/link";
import { getUpcomingMeetings } from "@/lib/feeds";
import { LADDER, BUSINESS, MEDIA_MAP, THIRD_SPACES, ACCESS_GUIDE } from "@/data/involve";
import { YEAR_CYCLE } from "@/data/calendar";
import { Panel, Src, LiveBadge, SnapshotBadge } from "@/components/ui";

export const revalidate = 1800;

export const metadata = {
  title: "Get Involved — Burbank Civic Dashboard",
};

export default async function GetInvolved() {
  const meetings = await getUpcomingMeetings();

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Get Involved</h1>
        <p className="text-[13px] text-ink-2 max-w-3xl mt-1">
          Everything here is derived from the dashboard&apos;s research: who&apos;s who,
          where people actually gather, and the concrete on-ramps — from
          subscribing to a newsletter to taking a commission seat. Snapshot as
          of December 4, 2026; confirm dates with organizers.
        </p>
      </div>

      {/* ---- the ladder ---- */}
      <div className="grid lg:grid-cols-2 gap-4">
        {LADDER.map((l) => (
          <Panel key={l.step} title={l.step} kicker="The engagement ladder">
            <ul className="flex flex-col gap-2">
              {l.items.map((i) => (
                <li key={i.text} className="text-[13px] leading-snug flex gap-2">
                  <span className="text-s1">→</span>
                  <span>
                    {i.text}{" "}
                    <a href={i.url} target="_blank" rel="noopener noreferrer" className="text-s1 underline decoration-s1/40 hover:decoration-s1">
                      link ↗
                    </a>
                  </span>
                </li>
              ))}
            </ul>
          </Panel>
        ))}
      </div>

      {/* ---- live meetings + calendar ---- */}
      <div className="grid lg:grid-cols-3 gap-4">
        <Panel title="Next chances to speak" kicker="Public meetings" right={<LiveBadge ok={!!meetings} />}>
          {meetings ? (
            <div className="flex flex-col gap-1.5">
              {meetings.map((m) => (
                <a key={m.title + m.link} href={m.link} target="_blank" rel="noopener noreferrer" className="flex items-baseline justify-between gap-2 text-[12.5px] border-b border-grid/60 pb-1 hover:text-s1">
                  <span className="truncate">{m.body}</span>
                  <span className="text-ink-3 tabular-nums shrink-0">
                    {m.date?.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </span>
                </a>
              ))}
            </div>
          ) : (
            <p className="text-[12.5px] text-ink-2">
              Feed unavailable — see the{" "}
              <a className="text-s1 underline" href="https://burbank.granicus.com/ViewPublisher.php?view_id=6">official agenda portal</a>.
            </p>
          )}
          <div className="text-[12px] text-ink-2 border-t border-grid pt-2">
            <span className="font-medium">How public comment works:</span> in
            person, fill out a yellow card before the comment period; remote,
            join by Zoom (link on each agenda) — restored July 2026 under SB
            707; written, submit eComment until 3 p.m. on meeting day.{" "}
            <Src href="https://www.burbankca.gov/newsroom/-/newsdetail/20124/city-of-burbank-expands-public-participation-options-for-city-council-meetings-under-sb-707" />
          </div>
        </Panel>

        <Panel title="The community year" kicker="Signature events by month" right={<SnapshotBadge />} className="lg:col-span-2">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2">
            {YEAR_CYCLE.map((m) => (
              <div key={m.month} className="bg-surface-2 border border-edge rounded-md px-3 py-2">
                <div className="text-[12px] font-semibold text-s3 mb-1">{m.month}</div>
                <ul className="text-[11.5px] text-ink-2 space-y-0.5">
                  {m.community.map((c) => (
                    <li key={c}>· {c}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-[11.5px] text-ink-3">
            Watch three calendars: the{" "}
            <a className="underline hover:text-ink-2" href="https://www.burbankca.gov/calendar">city calendar</a>, the{" "}
            <a className="underline hover:text-ink-2" href="https://burbank.libnet.info/events">library calendar</a>, and{" "}
            <a className="underline hover:text-ink-2" href="https://myburbank.com/">myBurbank</a> — plus{" "}
            <a className="underline hover:text-ink-2" href="https://holidayinthepark.org">Magnolia Park Events</a> for the boulevard festivals.
          </p>
        </Panel>
      </div>

      {/* ---- third spaces + who's who ---- */}
      <div className="grid lg:grid-cols-2 gap-4">
        <Panel title="Third spaces — where you actually meet people" kicker="The social map" right={<SnapshotBadge />}>
          <div className="flex flex-col gap-1.5">
            {THIRD_SPACES.map((t) => (
              <div key={t.name} className="text-[12.5px] border-b border-grid/60 pb-1.5">
                <span className="font-medium">{t.name}.</span>{" "}
                <span className="text-ink-2">{t.what}</span>
              </div>
            ))}
          </div>
          <p className="text-[11.5px] text-ink-3">
            Full detail with sources: <Link href="/research/community-life" className="underline hover:text-s1">Community Life &amp; Third Spaces</Link>.
          </p>
        </Panel>

        <div className="flex flex-col gap-4">
          <Panel title="Business relationships" kicker="Where commerce meets City Hall">
            <ul className="flex flex-col gap-2">
              {BUSINESS.map((b) => (
                <li key={b.text} className="text-[12.5px] leading-snug flex gap-2">
                  <span className="text-s4">◆</span>
                  <span>
                    {b.text}{" "}
                    <a href={b.url} target="_blank" rel="noopener noreferrer" className="text-s1 underline decoration-s1/40">link ↗</a>
                  </span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Where the news flows" kicker="Tune your feeds">
            <ul className="flex flex-col gap-1.5">
              {MEDIA_MAP.map((m) => (
                <li key={m.text} className="text-[12.5px] leading-snug">
                  <a href={m.url} target="_blank" rel="noopener noreferrer" className="text-s1 hover:underline font-medium">↗</a>{" "}
                  {m.text}
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>

      {/* ---- access guide ---- */}
      <Panel title="Platforms that need a human" kicker="Citizen access guide">
        <p className="text-[12.5px] text-ink-2 -mt-1">
          Several Burbank platforms block automated tools (including this
          dashboard). They all work in a normal browser — here&apos;s the way in for
          each.
        </p>
        <div className="grid md:grid-cols-2 gap-x-6 gap-y-1.5">
          {ACCESS_GUIDE.map((a) => (
            <div key={a.what} className="text-[12.5px] border-b border-grid/60 pb-1.5">
              <a href={a.url} target="_blank" rel="noopener noreferrer" className="font-medium text-s1 hover:underline">{a.what} ↗</a>
              <div className="text-ink-2 leading-snug">{a.how}</div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
