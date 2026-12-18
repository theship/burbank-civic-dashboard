import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { AiNoteBanner } from "@/components/ai-note";
import { SiteNav } from "@/components/nav";
import { SessionSyncAgent } from "@/components/session-sync-agent";
import { FreshnessLegend } from "@/components/ui";
import { DOCS } from "@/lib/docs";
import { getUpcomingMeetings, todayPacificYmd } from "@/lib/feeds";

export const metadata: Metadata = {
  title: "Burbank Civic Dashboard",
  description:
    "An independent, citation-first civic desk for Burbank, California: a daily brief, the money, the people, the plans — every claim linked to its source.",
};

export const revalidate = 900;

function fmtDateline(ymd: string): string {
  const [y, m, d] = ymd.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d, 12));
  const wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][date.getUTCDay()];
  const mon = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1];
  return `${wd} · ${mon} ${d}, ${y} · Burbank`;
}

const FOOTER_NAV = [
  { href: "/", label: "Today" },
  { href: "/numbers", label: "Numbers" },
  { href: "/research", label: "Research" },
  { href: "/history", label: "History" },
  { href: "/who", label: "Who's who" },
  { href: "/get-involved", label: "Get involved" },
  { href: "/trust", label: "Data & method" },
  { href: "/trust/your-data", label: "Your data" },
  { href: "/clippings", label: "Your clippings" },
  { href: "/help", label: "Help" },
];

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const todayYmd = todayPacificYmd();
  const meetings = await getUpcomingMeetings().catch(() => null);
  const docketCount = meetings?.filter((m) => m.ymd === todayYmd).length ?? 0;

  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">
        <SessionSyncAgent />
        <div className="lg:flex min-h-screen">
          <SiteNav
            docs={DOCS.map((d) => ({ slug: d.slug, title: d.title }))}
            dateline={fmtDateline(todayYmd)}
            docketCount={docketCount}
          />
          <div className="min-w-0 flex-1 flex flex-col">
            <AiNoteBanner />
            <main className="flex-1 w-full mx-auto max-w-6xl px-4 sm:px-6 py-6">
              {children}
            </main>
            <footer className="border-t border-grid mt-10 print:hidden">
              <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 text-xs text-ink-3 flex flex-col gap-4">
                <FreshnessLegend />
                <p className="max-w-3xl">
                  An independent civic research project — not affiliated with the
                  City of Burbank or any government. Live tiles pull public feeds;
                  everything else is a researched, dated snapshot with sources
                  linked in place. Items the research could not verify are marked.
                  Spot an error? Every fact links its source — corrections are
                  welcome and dated in place.
                </p>
                <p className="max-w-3xl">
                  This site is also an experiment in using AI for social good.
                  We fully intend to do no harm. At the same time, we can&apos;t
                  guarantee that a frontier AI model will perform consistently
                  according to our guidelines. Please{" "}
                  <a
                    className="underline hover:text-accent-hover"
                    href="https://github.com/theship/burbank-civic-dashboard/issues"
                  >
                    contact us on the project&apos;s GitHub page
                  </a>{" "}
                  to discuss this further.
                </p>
                <nav id="footer-nav" aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-1">
                  {FOOTER_NAV.map((n) => (
                    <Link key={n.href} href={n.href} className="underline hover:text-accent-hover">
                      {n.label}
                    </Link>
                  ))}
                </nav>
                <p>
                  Primary sources:{" "}
                  <a className="underline hover:text-accent-hover" href="https://www.burbankca.gov/">burbankca.gov</a>{" · "}
                  <a className="underline hover:text-accent-hover" href="https://burbank.granicus.com/ViewPublisher.php?view_id=6">meeting agendas &amp; video</a>{" · "}
                  <a className="underline hover:text-accent-hover" href="https://results.lavote.gov/">LA County election results</a>{" · "}
                  <a className="underline hover:text-accent-hover" href="https://www.burbankwaterandpower.com/">BWP</a>{" · "}
                  <a className="underline hover:text-accent-hover" href="https://myburbank.com/">myBurbank</a>
                </p>
              </div>
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
