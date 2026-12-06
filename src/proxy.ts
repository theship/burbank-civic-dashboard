/**
 * Proxy (Next 16's renamed middleware — see
 * node_modules/next/dist/docs/app/api-reference/file-conventions/proxy.md).
 * Two jobs, both active only when Supabase env keys exist:
 *   1. keep the auth session cookie fresh on every request;
 *   2. when NEXT_PUBLIC_SITE_GATE=invite, send signed-out visitors to /login.
 * With no keys this is a straight pass-through — the site runs open.
 */
import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

const URL_ENV = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const KEY_ENV = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
const GATED = Boolean(URL_ENV && KEY_ENV) && process.env.NEXT_PUBLIC_SITE_GATE === "invite";

export async function proxy(request: NextRequest) {
  if (!URL_ENV || !KEY_ENV) return NextResponse.next();

  let response = NextResponse.next({ request });
  const supabase = createServerClient(URL_ENV, KEY_ENV, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookies) {
        cookies.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookies.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
      },
    },
  });

  // Refreshes the session if expired — required for SSR auth to stay valid.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (GATED && !user && request.nextUrl.pathname !== "/login") {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  // Skip static assets and Next internals; data exports stay public either way.
  // CAUTION: the extension skip means any future route ending .svg/.txt/.xml
  // (a sitemap, a generated badge) bypasses the invite gate — pages themselves
  // never check auth. Fine while the gate is only a cost control; revisit if
  // it ever guards non-public content.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml)$).*)"],
};
