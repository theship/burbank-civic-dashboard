/**
 * The research brief (design/research-sessions.md §3): one session as a
 * document — title, dateline block, the standing unofficial-compilation
 * line, items in the reader's order with notes and full citations, and a
 * footer line. Server-safe (no hooks), so the server-rendered brief route
 * and the client /clippings print view render the same artifact.
 * Print rules live in globals.css under `.brief`.
 */
import type { Clipping } from "@/lib/sessions";

function fmt(iso: string, month: "short" | "long" = "short"): string {
  return new Date(iso).toLocaleDateString("en-US", {
    timeZone: "America/Los_Angeles",
    month,
    day: "numeric",
    year: "numeric",
  });
}

export function BriefDocument({
  name,
  items,
  startedAt,
  compiledAt = new Date().toISOString(),
  origin = "",
}: {
  name: string;
  items: Clipping[];
  startedAt: string;
  compiledAt?: string;
  /** e.g. https://example.org — prefixed to site paths so they survive paper */
  origin?: string;
}) {
  const compiled = fmt(compiledAt);
  return (
    <article className="brief max-w-[65ch] text-ink">
      <header>
        <div className="text-2xs uppercase tracking-[0.2em] text-ink-3">Research brief</div>
        <h1 className="text-2xl font-bold tracking-tight mt-1">{name}</h1>
        <p className="text-xs text-ink-2 mt-2 tabular-nums">
          Compiled {compiled} · {items.length} item{items.length === 1 ? "" : "s"} · session started {fmt(startedAt)}
        </p>
        <p className="text-xs text-ink-2 mt-1">
          Compiled from the Burbank Civic Dashboard (unofficial; cite the primary sources below).
        </p>
      </header>
      <ol className="list-none m-0 p-0 mt-6 flex flex-col gap-5">
        {items.map((c, i) => (
          <li key={c.id} className="brief-item border-t border-grid pt-4">
            <h2 className="text-base font-semibold">
              <span className="text-ink-3 tabular-nums mr-1.5">{i + 1}.</span>
              {c.title}
            </h2>
            {c.note && (
              <p className="text-sm text-ink-2 mt-1.5">
                <em>Note —</em> {c.note}
              </p>
            )}
            <ul className="text-xs text-ink-2 mt-2 flex flex-col gap-0.5 list-disc pl-4">
              {c.source && (
                <li>
                  Primary source:{" "}
                  <a href={c.source} className="text-link underline break-all">
                    {c.source}
                  </a>
                </li>
              )}
              <li>
                Via the dashboard:{" "}
                <a href={c.href} className="text-link underline break-all">
                  {origin}
                  {c.href}
                </a>
              </li>
              <li className="tabular-nums">
                {c.asOf ? `Data as of ${c.asOf} · ` : ""}clipped {fmt(c.clippedAt)} · accessed {compiled}
              </li>
            </ul>
          </li>
        ))}
      </ol>
      <footer className="text-2xs text-ink-3 mt-8 border-t border-grid pt-3">
        Unofficial compilation — cite the primary sources above · Burbank Civic Dashboard · compiled {compiled}
      </footer>
    </article>
  );
}
