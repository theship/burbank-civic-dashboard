import Link from "next/link";
import { notFound } from "next/navigation";
import { DOCS, readDoc } from "@/lib/docs";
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
  const text = await readDoc(slug);
  if (!text) notFound();
  return (
    <div>
      <Link href="/research" className="text-[12px] text-ink-2 hover:text-s1">
        ← Research Library
      </Link>
      <div className="mt-3">
        <Markdown text={text} />
      </div>
    </div>
  );
}
