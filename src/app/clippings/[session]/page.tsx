import type { Metadata } from "next";
import Link from "next/link";
import { readSession } from "@/lib/session-server";
import { NotAvailable } from "./not-available";

/**
 * One research session, server-rendered from the reader's own rows
 * (design/research-sessions.md §1.2, §2.2): read-only, works with JS off.
 * Collecting, notes and reorder live on /clippings, which this links into.
 */

export const metadata: Metadata = {
  title: "Research session — Burbank Civic Dashboard",
  robots: { index: false, follow: false },
};

function fmt(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    timeZone: "America/Los_Angeles",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default async function SessionPage({ params }: PageProps<"/clippings/[session]">) {
  const { session } = await params;
  const read = await readSession(session);
  if (read.kind !== "ok") return <NotAvailable read={read} path={`/clippings/${session}`} />;

  return (
    <div className="flex flex-col gap-5 max-w-3xl">
      <div>
        <Link href="/clippings" className="text-xs text-ink-2 hover:text-accent-hover">← Your clippings</Link>
        <div className="text-2xs uppercase tracking-wider text-ink-3 mt-3">Session</div>
        <h1 className="text-2xl font-bold tracking-tight">{read.name}</h1>
        <p className="text-xs text-ink-2 mt-1 tabular-nums">
          {read.items.length} clipping{read.items.length === 1 ? "" : "s"} · {fmt(read.startedAt)} – {fmt(read.updatedAt)}
        </p>
        <p className="text-xs text-ink-3 mt-1">
          Private to your account. Shown read-only from your account here;{" "}
          <Link href={`/clippings?session=${session}`} className="text-link underline">open it in your clippings</Link>{" "}
          to add, annotate, or reorder. With JavaScript off, use <strong>❝ Cite</strong> on any claim to copy it with sources.
        </p>
        <div className="flex gap-2 mt-3">
          <Link
            href={`/clippings/${session}/brief`}
            className="text-xs bg-surface-2 border border-edge rounded px-2.5 py-1 hover:border-link/50 hover:text-accent-hover"
          >
            ⎙ Brief / PDF
          </Link>
        </div>
      </div>

      {read.items.length === 0 ? (
        <p className="text-sm text-ink-2">Nothing clipped in this session yet.</p>
      ) : (
        <ol className="flex flex-col gap-3 list-none m-0 p-0">
          {read.items.map((c, i) => (
            <li key={c.id} className="bg-surface border border-edge rounded-lg px-4 py-3 min-w-0">
              <span className="text-sm font-medium">
                <span className="text-ink-3 tabular-nums mr-1.5">{i + 1}.</span>
                <Link href={c.href} className="hover:text-accent-hover">{c.title}</Link>
              </span>
              <div className="text-2xs text-ink-3 mt-1 flex flex-wrap gap-x-3 gap-y-0.5">
                {c.asOf && <span>data as of {c.asOf}</span>}
                <span>clipped {fmt(c.clippedAt)}</span>
                {c.source && (
                  <a href={c.source} target="_blank" rel="noopener noreferrer" className="text-link underline break-all">
                    {c.source}
                  </a>
                )}
              </div>
              {c.note && <p className="text-xs text-ink-2 mt-2"><em>Note —</em> {c.note}</p>}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
