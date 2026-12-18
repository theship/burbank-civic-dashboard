"use client";

/**
 * Sign-in (invite-only): there is deliberately no sign-up form. Accounts are
 * created by the maintainer in the Supabase dashboard and shared by invitation
 * — the gate exists to curb hosting costs, not to collect users.
 */
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { getSupabase } from "@/lib/supabase/browser";
import { supabaseConfigured } from "@/lib/supabase/config";
import { isSitePath } from "@/lib/sessions";

function LoginBody() {
  const router = useRouter();
  // Only ever follow a same-site path: a crafted /login?next=https://evil,
  // //evil or /\evil link must not become a post-sign-in redirect.
  const rawNext = useSearchParams().get("next") ?? "/";
  const next = isSitePath(rawNext) ? rawNext : "/";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [signedInAs, setSignedInAs] = useState<string | null>(null);

  useEffect(() => {
    getSupabase()
      ?.auth.getUser()
      .then(({ data }) => setSignedInAs(data.user?.email ?? null));
  }, []);

  if (!supabaseConfigured) {
    return (
      <p className="text-sm text-ink-2 max-w-md">
        Accounts aren&apos;t configured on this deployment — the whole site is
        open, and your clippings stay on this device.{" "}
        <Link href="/" className="text-link underline">Back to the Desk →</Link>
      </p>
    );
  }

  if (signedInAs) {
    return (
      <div className="flex flex-col gap-3 max-w-md">
        <p className="text-sm text-ink-2">
          Signed in as <span className="font-medium text-ink">{signedInAs}</span>.
        </p>
        <div className="flex gap-3">
          <Link href="/" className="text-sm bg-link text-page rounded px-3 py-1.5 hover:bg-accent-hover">
            To the Desk →
          </Link>
          <button
            onClick={async () => {
              await getSupabase()?.auth.signOut();
              setSignedInAs(null);
            }}
            className="text-sm border border-edge rounded px-3 py-1.5 text-ink-2 hover:text-accent-hover hover:border-link/50"
          >
            Sign out
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="flex flex-col gap-3 max-w-sm"
      onSubmit={async (e) => {
        e.preventDefault();
        const supabase = getSupabase();
        if (!supabase) return;
        setBusy(true);
        setError(null);
        const { error: err } = await supabase.auth.signInWithPassword({ email, password });
        setBusy(false);
        if (err) {
          setError("That sign-in didn't work. Check the email and password, or ask the maintainer.");
          return;
        }
        router.push(next);
        router.refresh();
      }}
    >
      <label className="flex flex-col gap-1 text-sm">
        <span className="text-ink-2">Email</span>
        <input
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="bg-surface border border-edge rounded px-3 py-2 text-sm focus:outline-2 focus:outline-link"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        <span className="text-ink-2">Password</span>
        <input
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="bg-surface border border-edge rounded px-3 py-2 text-sm focus:outline-2 focus:outline-link"
        />
      </label>
      {error && (
        <p role="alert" className="text-xs text-critical bg-critical-muted border border-critical/30 rounded px-3 py-2">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={busy}
        className="bg-link text-page text-sm font-medium rounded px-4 py-2 hover:bg-accent-hover disabled:opacity-60"
      >
        {busy ? "Signing in…" : "Sign in"}
      </button>
      <p className="text-2xs text-ink-3">
        Access is by invitation — there&apos;s no sign-up. Your clippings sync to
        rows only your sign-in can read; signed out, they keep saving on this
        device. <Link href="/trust" className="underline hover:text-accent-hover">Data &amp; method</Link>
      </p>
    </form>
  );
}

export default function Login() {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Sign in</h1>
        <p className="text-lede text-ink-2 mt-2 max-w-xl leading-relaxed">
          An account carries your research — named clipping sessions, synced so
          you can resume on any device. Private to your account.
        </p>
        <p className="text-xs text-ink-3 mt-2">
          What we collect, and what we never do:{" "}
          <Link href="/trust/your-data" className="underline hover:text-accent-hover">
            your data, explained
          </Link>
          .
        </p>
      </div>
      <Suspense>
        <LoginBody />
      </Suspense>
    </div>
  );
}
