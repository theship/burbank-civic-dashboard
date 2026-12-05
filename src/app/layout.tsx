import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Burbank Civic Dashboard",
  description:
    "An independent, citation-first dashboard on the City of Burbank, California: who's in charge, the money, the plans, and how to get involved.",
};

const nav = [
  { href: "/", label: "State of the Government" },
  { href: "/who", label: "Who's Who" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/history", label: "History" },
  { href: "/research", label: "Research Library" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <header className="border-b border-edge bg-surface/80 backdrop-blur sticky top-0 z-40">
          <div className="mx-auto max-w-7xl px-4 py-3 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/" className="flex items-baseline gap-2">
              <span className="text-[15px] font-bold tracking-tight">
                BURBANK<span className="text-s1">/CIVIC</span>
              </span>
              <span className="text-[11px] text-ink-3 uppercase tracking-widest">
                unofficial · citation-first
              </span>
            </Link>
            <nav className="flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-ink-2 ml-auto">
              {nav.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className="hover:text-ink transition-colors"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="flex-1 w-full mx-auto max-w-7xl px-4 py-6">
          {children}
        </main>
        <footer className="border-t border-edge mt-10">
          <div className="mx-auto max-w-7xl px-4 py-6 text-[12px] text-ink-3 space-y-2">
            <p>
              An independent civic research project — not affiliated with the
              City of Burbank. Live tiles pull public feeds; everything else is
              a researched snapshot <strong className="text-ink-2">as of December 4, 2026</strong>,
              with sources linked in place. Flagged items the research could not
              verify are marked. Spot an error? Every fact links its source —
              corrections are welcome and will be dated in place.
            </p>
            <p>
              Primary sources:{" "}
              <a className="underline hover:text-ink-2" href="https://www.burbankca.gov/">burbankca.gov</a>{" · "}
              <a className="underline hover:text-ink-2" href="https://burbank.granicus.com/ViewPublisher.php?view_id=6">meeting agendas &amp; video</a>{" · "}
              <a className="underline hover:text-ink-2" href="https://results.lavote.gov/">LA County election results</a>{" · "}
              <a className="underline hover:text-ink-2" href="https://www.burbankwaterandpower.com/">BWP</a>{" · "}
              <a className="underline hover:text-ink-2" href="https://myburbank.com/">myBurbank</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
