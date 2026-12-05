import Link from "next/link";
import { DOCS } from "@/lib/docs";

export const metadata = {
  title: "Research Library — Burbank Civic Dashboard",
};

export default function ResearchIndex() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Research Library</h1>
        <p className="text-[13px] text-ink-2 max-w-3xl mt-1">
          The fifteen documents behind this dashboard — researched December 4,
          2026, cited inline (primary sources preferred), with anything
          unverifiable flagged in place rather than invented.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-3">
        {DOCS.map((d) => (
          <Link
            key={d.slug}
            href={`/research/${d.slug}`}
            className="bg-surface border border-edge rounded-lg p-4 hover:border-s1/50 transition-colors"
          >
            <div className="text-[15px] font-semibold">{d.title}</div>
            <p className="text-[12.5px] text-ink-2 mt-1 leading-snug">{d.blurb}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
