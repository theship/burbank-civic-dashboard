import { getWeather } from "@/lib/feeds";

/**
 * Weather for the Desk masthead, fetched by the browser on view. The Desk
 * page itself is ISR-cached, and on a quiet site a visitor can be served a
 * render from hours ago; asking here keeps the weather current regardless.
 * Upstream fetches are cached ≤10 min (see getWeather).
 */
export async function GET() {
  const weather = await getWeather();
  return Response.json(weather, {
    headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=60" },
  });
}
