import type { Metadata } from "next";
import Link from "next/link";
import { Panel } from "@/components/ui";

/**
 * The inclusion standard as a public promise (design/who-gets-named.md,
 * owner-approved copy). This page is a trust feature: it tells readers how
 * Who's Who decides who gets named on a public site.
 */

export const metadata: Metadata = {
  title: "Who gets named here — Burbank Civic Dashboard",
  description:
    "Our standard for civic actors: named people earn their entry through public acts, groups get in easier on purpose, and organized voices weigh the same as officials.",
};

export default function WhoGetsNamed() {
  return (
    <div className="flex flex-col gap-5 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Who gets named here</h1>
        <p className="text-lede text-ink-2 mt-2 leading-relaxed">
          Our standard for civic actors — the rules that decide who appears on{" "}
          <Link href="/who" className="text-link underline">Who&apos;s Who</Link>.
        </p>
        <p className="text-xs text-ink-3 mt-2 max-w-2xl">
          This site is an experiment in using AI for social good. We fully
          intend to do no harm. At the same time, we can&apos;t guarantee that a
          frontier AI model will perform consistently according to our
          guidelines. If you&apos;d like to discuss this, please contact us (see
          the footer).
        </p>
      </div>

      <p className="text-sm text-ink-2 leading-relaxed">
        Who&apos;s Who maps the people and groups who <em>move</em> things in
        Burbank — not only officials, but also not everyone who appears in the
        news. That&apos;s a deliberate standard, and since it decides who gets
        named on a public site, you deserve to see it spelled out. It comes
        from our previous research and pilot work on mapping civic life, and it
        has three rules.
      </p>

      <Panel title="Named people earn their entry through public acts">
        <div className="text-sm text-ink-2 leading-relaxed flex flex-col gap-2">
          <p>
            A person appears here only when a cited source documents a specific
            public civic act by that person: they spoke at the podium,
            testified, filed the petition, organized the meeting, founded the
            group, signed the ordinance, published the report, ran for the
            seat. That includes the organizer named on the flyer and the byline
            on the op-ed.
          </p>
          <p>
            Being <em>mentioned</em> is not an act. Being <em>quoted</em> is
            not an act either: even a spokesperson enters only when a source
            documents them doing something, not merely saying something. Being{" "}
            <em>affected</em> is not an act. We never intend to name victims,
            bystanders, minors, or
            residents who simply live near something. When someone doesn&apos;t
            meet the standard, they&apos;re left out entirely rather than parked
            in some &quot;unverified&quot; list. An entry describes what a
            person has publicly done, never their private life.
          </p>
        </div>
      </Panel>

      <Panel title="Groups get in easier than individuals — on purpose">
        <div className="text-sm text-ink-2 leading-relaxed flex flex-col gap-2">
          <p>
            Privacy protects private individuals; it doesn&apos;t protect
            organizations. So a neighborhood association, tenants&apos; union,
            business alliance, or booster club is admitted on any cited civic
            activity: a meeting held, a position taken, a program run, public
            comment given as a group. Holding a coalition of residents to the
            same bar as a private person would erase exactly the organized
            community life this map exists to show.
          </p>
          <p>
            Wherever one exists, a group entry carries a{" "}
            <span className="text-good font-medium">join path</span>: the
            public way in, as the group itself publishes it. If residents
            organize together somewhere, you should be able to find the door.
          </p>
        </div>
      </Panel>

      <Panel title="Organized voices weigh the same as officials — on every side">
        <p className="text-sm text-ink-2 leading-relaxed">
          We do not intend to preference coverage of one group over the other —
          for example, a tenants&apos; union versus an apartment association,
          or preservationists versus pro-housing groups. Organized voices
          appear on multiple sides of each issue, with equal billing to the
          officials, because a reader deciding where to show up needs the whole
          field rather than one flank of it. One-sided coverage is a defect
          here. If you see it, please tell us.
        </p>
      </Panel>

      <Panel title="The receipts">
        <p className="text-sm text-ink-2 leading-relaxed">
          Every entry cites the public record, for example: the meeting
          minutes, the clerk&apos;s filing, or the group&apos;s own published
          page. If you believe an entry fails this standard (or that someone
          who clears it is missing), we&apos;d like to know. You can check the
          citation trail. Then use the corrections path on the{" "}
          <Link href="/trust" className="text-link underline">Trust page</Link>{" "}
          to tell us.
        </p>
      </Panel>
    </div>
  );
}
