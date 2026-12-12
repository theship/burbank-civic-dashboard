import Link from "next/link";
import { notFound } from "next/navigation";
import { DOCS, REPO, readDoc } from "@/lib/docs";
import { Markdown } from "@/components/Markdown";

export function generateStaticParams() {
  return DOCS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/research/[slug]">) {
  const { slug } = await params;
  const meta = DOCS.find((d) => d.slug === slug);
  return {
    title: meta
      ? `${meta.title} — Burbank Civic Dashboard`
      : "Research — Burbank Civic Dashboard",
  };
}

export default async function ResearchDoc({
  params,
}: PageProps<"/research/[slug]">) {
  const { slug } = await params;
  const meta = DOCS.find((d) => d.slug === slug);
  const text = await readDoc(slug);
  if (!text || !meta) notFound();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <Link href="/research" className="text-[12px] text-ink-2 hover:text-s1">
          ← Research Library
        </Link>
        <a
          href={`${REPO}/commits/main/research/${meta.file}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[12px] text-ink-2 hover:text-s1"
          title="Every change to this document, line by line, with dates"
        >
          full history ↗
        </a>
      </div>
      <div className="mt-3">
        <Markdown text={text} />
      </div>
    </div>
  );
}
