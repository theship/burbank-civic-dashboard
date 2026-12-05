import { readDoc } from "@/lib/docs";
import { Markdown } from "@/components/Markdown";

export const metadata = {
  title: "History of Burbank — Burbank Civic Dashboard",
};

export default async function HistoryPage() {
  const text = await readDoc("history");
  if (!text) {
    return <p className="text-ink-2">The history document could not be loaded.</p>;
  }
  return (
    <div className="mx-auto">
      <Markdown text={text} />
    </div>
  );
}
