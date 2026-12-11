"use client";

/**
 * Site navigation (design/experience-storyboard-addendum-nav.md):
 * five owner-confirmed groups — The Desk · The Files · People & Power ·
 * Act · Trust — plus the YOUR WORK well and Help in the foot.
 * Desktop ≥lg: persistent sidebar (replaces any top header).
 * Below lg: slim top bar + full-screen nav sheet (no-JS: anchors to
 * the footer nav, which mirrors these links).
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getSupabase } from "@/lib/supabase/browser";
import { supabaseConfigured } from "@/lib/supabase/config";

export type NavDoc = { slug: string; title: string };

const DESK_ANCHORS: { href: string; label: string }[] = [
  { href: "/#brief", label: "Daily brief" },
  { href: "/#orbit", label: "The year" },
  { href: "/#scoreboard", label: "On track?" },
  { href: "/#in-charge", label: "Who's in charge" },
  { href: "/#election", label: "The election" },
  { href: "/#money", label: "The money" },
  { href: "/#accountability", label: "Accountability" },
  { href: "/#pulse", label: "Civic pulse" },
  { href: "/#timeline", label: "Timeline" },
];

function groups(docs: NavDoc[]) {
  return [
    { name: "The Desk", items: [{ href: "/", label: "Today" }] },
    {
      name: "The Files",
      items: [
        { href: "/numbers", label: "Numbers" },
        { href: "/research", label: "Research" },
        { href: "/history", label: "History" },
      ],
    },
    { name: "People & Power", items: [{ href: "/who", label: "Who's who" }] },
    { name: "Act", items: [{ href: "/get-involved", label: "Get involved" }] },
    { name: "Trust", items: [{ href: "/trust", label: "Data & method" }] },
  ];
}

function NavList({
  docs,
  pathname,
  onNavigate,
}: {
  docs: NavDoc[];
  pathname: string;
  onNavigate?: () => void;
}) {
  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
  return (
    <nav className="flex flex-col gap-5 text-sm" aria-label="Site">
      {groups(docs).map((g) => (
        <div key={g.name}>
          <div className="text-2xs uppercase tracking-[0.15em] text-ink-3 mb-1.5">{g.name}</div>
          <ul className="flex flex-col">
            {g.items.map((it) => {
              const current = isCurrent(it.href);
              return (
                <li key={it.href}>
                  <Link
                    href={it.href}
                    onClick={onNavigate}
                    aria-current={current ? "page" : undefined}
                    className={`block rounded px-2 py-1 -mx-2 border-l-[3px] ${
                      current
                        ? "border-ink font-semibold text-ink"
                        : "border-transparent text-ink-2 hover:text-accent-hover hover:underline"
                    }`}
                  >
                    {current && <span aria-hidden>● </span>}
                    {it.label}
                  </Link>
                  {/* contextual second level */}
                  {it.href === "/" && current && (
                    <ul className="mt-1 mb-1 ml-2 border-l border-grid pl-3 flex flex-col gap-0.5">
                      {DESK_ANCHORS.map((a) => (
                        <li key={a.href}>
                          <a
                            href={a.href}
                            onClick={onNavigate}
                            className="block text-xs text-ink-3 hover:text-accent-hover py-0.5"
                          >
                            {a.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                  {it.href === "/research" && pathname.startsWith("/research") && (
                    <ul className="mt-1 mb-1 ml-2 border-l border-grid pl-3 flex flex-col gap-0.5">
                      {docs.map((d) => {
                        const cur = pathname === `/research/${d.slug}`;
                        return (
                          <li key={d.slug}>
                            <Link
                              href={`/research/${d.slug}`}
                              onClick={onNavigate}
                              aria-current={cur ? "page" : undefined}
                              className={`block text-xs py-0.5 ${
                                cur ? "text-ink font-semibold" : "text-ink-3 hover:text-accent-hover"
                              }`}
                            >
                              {cur && <span aria-hidden>● </span>}
                              {d.title}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

/**
 * Account line in the YOUR WORK well: renders nothing on a keyless (public)
 * deployment; otherwise shows Sign in, or the signed-in email with Sign out.
 * Auth state is live via onAuthStateChange, so signing in/out anywhere
 * (e.g. /login) updates the sidebar without a reload.
 */
function AccountLine({ onNavigate }: { onNavigate?: () => void }) {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user?.email ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  if (!supabaseConfigured) return null;

  return (
    <div className="mt-2 pt-2 border-t border-grid/60">
      {email ? (
        <div className="flex items-baseline justify-between gap-2 min-w-0">
          <span className="text-2xs text-ink-3 truncate" title={`Signed in as ${email}`}>
            {email}
          </span>
          <button
            onClick={() => void getSupabase()?.auth.signOut()}
            className="text-2xs text-ink-3 hover:text-critical underline shrink-0"
          >
            Sign out
          </button>
        </div>
      ) : (
        <Link
          href="/login"
          onClick={onNavigate}
          className="block text-2xs text-ink-3 hover:text-accent-hover underline"
        >
          Sign in — sync clippings to your account
        </Link>
      )}
    </div>
  );
}

function Foot({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="mt-6 pt-4 border-t border-grid flex flex-col gap-2">
      <Link
        href="/search"
        onClick={onNavigate}
        className="text-sm text-ink-2 hover:text-accent-hover hover:underline"
      >
        ⌕ Search
      </Link>
      <div className="bg-surface-2 border border-edge rounded-md px-3 py-2.5">
        <div className="text-2xs uppercase tracking-[0.15em] text-ink-3 mb-1">Your work</div>
        <Link
          href="/clippings"
          onClick={onNavigate}
          className="text-sm text-ink-2 hover:text-accent-hover hover:underline"
        >
          ＋ Your clippings
        </Link>
        <AccountLine onNavigate={onNavigate} />
      </div>
      <Link
        href="/help"
        onClick={onNavigate}
        className="text-sm text-ink-2 hover:text-accent-hover hover:underline"
      >
        ? Help
      </Link>
    </div>
  );
}

function Wordmark({ dateline }: { dateline: string }) {
  return (
    <div>
      <Link href="/" className="block">
        <span className="text-base font-bold tracking-tight">
          BURBANK<span className="text-s1">/CIVIC</span>
        </span>
      </Link>
      <div className="text-2xs text-ink-3 uppercase tracking-widest mt-0.5">
        unofficial · citation-first
      </div>
      <div className="text-2xs text-ink-3 tabular-nums mt-1">{dateline}</div>
    </div>
  );
}

export function SiteNav({
  docs,
  dateline,
  docketCount,
}: {
  docs: NavDoc[];
  dateline: string;
  docketCount: number;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      {/* ---- desktop sidebar ---- */}
      <aside className="print:hidden hidden lg:flex flex-col w-[232px] shrink-0 sticky top-0 h-screen overflow-y-auto px-5 py-6 border-r border-grid">
        <div className="mb-6">
          <Wordmark dateline={dateline} />
          {docketCount > 0 && (
            <div className="mt-2 text-2xs text-ink-2">
              <span className="inline-flex items-center gap-1 bg-accent-muted text-accent-hover rounded-full px-2 py-0.5">
                {docketCount} on today&apos;s docket
              </span>
            </div>
          )}
        </div>
        <NavList docs={docs} pathname={pathname} />
        <Foot />
      </aside>

      {/* ---- mobile / tablet top bar + sheet ---- */}
      <div className="print:hidden lg:hidden sticky top-0 z-40 bg-page/95 backdrop-blur border-b border-grid">
        <div className="flex items-center justify-between px-4 py-2.5">
          <Link href="/" className="text-base font-bold tracking-tight">
            BURBANK<span className="text-s1">/CIVIC</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/search" aria-label="Search" className="text-ink-2">⌕</Link>
            <Link href="/clippings" aria-label="Your clippings" className="text-ink-2">＋</Link>
            <a
              href="#footer-nav"
              aria-label="Menu"
              className="text-ink-2"
              onClick={(e) => {
                e.preventDefault();
                setOpen(true);
              }}
            >
              ☰
            </a>
          </div>
        </div>
        <div className="px-4 pb-1.5 -mt-1 text-2xs text-ink-3 uppercase tracking-widest">
          unofficial · citation-first · <span className="normal-case tracking-normal tabular-nums">{dateline}</span>
        </div>
      </div>
      {open && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-page overflow-y-auto px-5 py-4"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className="flex items-center justify-between mb-5">
            <Wordmark dateline={dateline} />
            <button
              onClick={close}
              aria-label="Close menu"
              className="w-9 h-9 rounded-full border border-edge text-ink-2"
            >
              ✕
            </button>
          </div>
          {docketCount > 0 && (
            <div className="mb-4 text-2xs">
              <span className="inline-flex items-center gap-1 bg-accent-muted text-accent-hover rounded-full px-2 py-0.5">
                {docketCount} on today&apos;s docket
              </span>
            </div>
          )}
          <NavList docs={docs} pathname={pathname} onNavigate={close} />
          <Foot onNavigate={close} />
        </div>
      )}
    </>
  );
}
