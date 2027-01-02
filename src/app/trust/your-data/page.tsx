import type { Metadata } from "next";
import Link from "next/link";
import { Panel } from "@/components/ui";

/**
 * The user-data policy. This page documents what the running code actually
 * does — supabase/schema.sql, supabase/notifications.sql, src/components/
 * clip.tsx, session-sync-agent.tsx and lib/sessions.ts are the implementation it describes. If the
 * code changes what it collects, this page changes in the same commit.
 */

export const metadata: Metadata = {
  title: "Your data — Burbank Civic Dashboard",
  description:
    "What this site collects and what it never does: local-first clippings, invite-only accounts, no analytics, no trackers, nothing sold or shared.",
};

export default function YourData() {
  return (
    <div className="flex flex-col gap-5 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Your data</h1>
        <p className="text-lede text-ink-2 mt-2 leading-relaxed">
          The short version: reading is anonymous, your clippings are saved
          in your own browser first and sync only to your own account, and we run no
          analytics, no trackers, and no ads. Nothing is ever sold or
          shared. The longer version follows, and it describes what the
          code actually does.
        </p>
        <p className="text-xs text-ink-3 mt-2">
          Dated {`December 18, 2026`}. Changes to this policy are made in
          the same commit as the code they describe, so the{" "}
          <a
            href="https://github.com/theship/burbank-civic-dashboard/commits/main/src/app/trust/your-data/page.tsx"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link underline hover:text-accent-hover"
          >
            page&apos;s own history
          </a>{" "}
          is the record of every change.
        </p>
      </div>

      <Panel title="Reading: anonymous">
        <p className="text-sm text-ink-2 leading-relaxed">
          You can read everything here without an account, and we learn
          essentially nothing about you when you do. There is no analytics
          script, no tracking pixel, no fingerprinting, no advertising, and
          no third-party JavaScript at all. The live civic feeds (meetings,
          news, outages) are fetched by our server, not by your browser, so
          reading this site never introduces you to Granicus, myBurbank, or
          any other upstream source. The only records of a visit are the
          ordinary, short-lived server logs every hosting provider keeps.
        </p>
      </Panel>

      <Panel title="Clippings: local-first, yours">
        <div className="text-sm text-ink-2 leading-relaxed flex flex-col gap-2">
          <p>
            When you clip something, the clipping is written to your own
            browser&apos;s storage first — clipping never waits on a network.
            Without an account, that is the only place it ever lives.
            Clearing your browser&apos;s site data deletes local clippings
            completely; we could not recover them if we wanted to, because
            we never had them.
          </p>
          <p>
            Signed in, your clippings are private to your account: they
            follow from this device to your research session in the
            site&apos;s database (Supabase) in the background, so you can
            resume on any device. Clipping is the only act that writes to
            your account — we store no reading history and no searches.
            Clips you make while signed out stay on the device, and the
            next time that account signs in you are asked once whether to
            add them; they are never merged silently.
          </p>
          <p>
            What syncs is exactly what you see: the clipped
            item&apos;s title, its page link on this site, its source
            citation, any note you wrote, and when you clipped it —
            organized into the named research sessions you created, capped
            at 50 sessions of 200 clippings. Deleting a clipping or session
            in the app deletes it from the database, and deleting your
            account deletes all of it, immediately and automatically.
          </p>
          <p>
            Row-level security means the site serves your rows only to your
            own sign-in; no other reader can ever see them. Like any hosted
            service, the database operator (the maintainer) could
            technically access stored rows — nothing you clip or write is
            ever published, and no feature is built on reading it. If you
            want research that never leaves your hands, export the file,
            then delete the session.
          </p>
        </div>
      </Panel>

      <Panel title="Accounts: invite-only, minimal">
        <div className="text-sm text-ink-2 leading-relaxed flex flex-col gap-2">
          <p>
            An account is just an email address and a password, held by
            Supabase, our database provider; the password is hashed and
            nobody — including us — can read it. Signing in sets the
            essential authentication cookies that keep you signed in, and
            no other cookies exist on this site. Two small flags (your
            clippings and whether you dismissed the AI-experiment notice)
            live in your browser&apos;s own storage.
          </p>
          <p>
            One disclosure we want you to see rather than discover: because
            accounts are invite-only, the site&apos;s operator is notified
            when an account is created and when someone signs in — a
            message naming the account&apos;s email and the time. That
            alert exists to catch abuse of the invite system, it goes only
            to the operator, and it is the only place account activity is
            reported to anyone.
          </p>
        </div>
      </Panel>

      <Panel title="What we never do">
        <ul className="list-disc pl-5 text-sm text-ink-2 leading-relaxed space-y-1">
          <li>No selling, renting, or sharing of your data, with anyone, ever.</li>
          <li>No analytics, advertising, tracking, or fingerprinting.</li>
          <li>No reading of your clippings or notes to make editorial decisions; they are yours, not inputs to the site.</li>
          <li>No AI training on your data. The automated research runs that update this site read the public civic record, never reader accounts or clippings.</li>
          <li>No surprise policy changes: this page changes in the same commit as the code it describes, with the diff public.</li>
        </ul>
      </Panel>

      <Panel title="Your controls">
        <p className="text-sm text-ink-2 leading-relaxed">
          Use the site without an account and everything stays on your
          device. Delete clippings and sessions in the app at any time. To
          delete your account — which erases your synced clippings with it
          — or to ask anything about this policy, contact us through the{" "}
          <a
            href="https://github.com/theship/burbank-civic-dashboard/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link underline hover:text-accent-hover"
          >
            project&apos;s GitHub page
          </a>
          , and we will confirm when it is done. Our service providers are
          Supabase (accounts and synced clippings) and, for the operator
          alert above, Slack; when the site is deployed on Vercel, Vercel
          hosts it and keeps the ordinary server logs. How the site&apos;s
          research updates itself is documented in{" "}
          <Link href="/research/operations" className="text-link underline">
            How This Site Updates Itself
          </Link>
          .
        </p>
      </Panel>
    </div>
  );
}
