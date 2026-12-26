import Link from "next/link";
import { notFound } from "next/navigation";
import type { SessionRead } from "@/lib/session-server";

/** The honest non-"ok" states of a session read, shared by both routes. */
export function NotAvailable({ read, path }: { read: Exclude<SessionRead, { kind: "ok" }>; path: string }) {
  if (read.kind === "unconfigured" || read.kind === "not-found") notFound();
  return (
    <div className="max-w-xl text-sm text-ink-2 flex flex-col gap-2">
      <h1 className="text-2xl font-bold tracking-tight text-ink">Research session</h1>
      {read.kind === "signed-out" ? (
        <p>
          This session lives in an account.{" "}
          <Link href={`/login?next=${encodeURIComponent(path)}`} className="text-link underline">
            Sign in
          </Link>{" "}
          to open it — only your own sign-in is ever served your sessions.
        </p>
      ) : (
        <p>
          Couldn&apos;t reach your sessions — your clippings are safe on your device and will sync when it returns.{" "}
          <Link href="/clippings" className="text-link underline">Your clippings →</Link>
        </p>
      )}
    </div>
  );
}
