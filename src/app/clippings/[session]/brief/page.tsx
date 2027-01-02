import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { readSession } from "@/lib/session-server";
import { BriefDocument } from "@/components/brief";
import { PrintButton } from "@/components/print-button";
import { NotAvailable } from "../not-available";

/**
 * The session brief → PDF (design/research-sessions.md §3): a print-designed,
 * server-rendered document of one session. No server PDF rendering — the
 * print stylesheet and the browser's Save-as-PDF produce the file.
 */

export const metadata: Metadata = {
  title: "Research brief — Burbank Civic Dashboard",
  robots: { index: false, follow: false },
};

export default async function BriefPage({ params }: PageProps<"/clippings/[session]/brief">) {
  const { session } = await params;
  const read = await readSession(session);
  if (read.kind !== "ok") return <NotAvailable read={read} path={`/clippings/${session}/brief`} />;

  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = /^[a-z0-9.:-]+$/i.test(host) ? `${proto === "http" ? "http" : "https"}://${host}` : "";

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3 print:hidden">
        <Link href={`/clippings/${session}`} className="text-xs text-ink-2 hover:text-accent-hover">← Session</Link>
        <PrintButton />
      </div>
      <BriefDocument name={read.name} items={read.items} startedAt={read.startedAt} origin={origin} />
    </div>
  );
}
