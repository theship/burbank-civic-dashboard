"use client";

import { useEffect, useState } from "react";
import type { Weather } from "@/lib/feeds";

function fmtTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("en-US", {
    timeZone: "America/Los_Angeles",
    hour: "numeric",
    minute: "2-digit",
  });
}

/**
 * Masthead weather line. Starts from the server render, then refreshes from
 * /api/weather on view so a cached page never shows yesterday's weather.
 */
export function LiveWeather({ initial }: { initial: Weather | null }) {
  const [w, setW] = useState<Weather | null>(initial);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/weather")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: Weather | null) => {
        if (!cancelled && data) setW(data);
      })
      .catch(() => {
        /* keep the server value */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!w) return null;
  const parts: string[] = [];
  if (w.tempF !== null) parts.push(`${w.tempF}°F`);
  if (w.aqi != null)
    parts.push(`AQI ${w.aqi} (${w.aqi <= 50 ? "good" : w.aqi <= 100 ? "moderate" : "unhealthy+"})`);
  if (w.forecast) parts.push(w.forecast);
  if (parts.length === 0) return null;
  return (
    <p className="text-xs text-ink-3 mt-1 tabular-nums">
      Burbank now · {parts.join(" · ")}
      {w.observedAt && ` · as of ${fmtTime(w.observedAt)}`}
    </p>
  );
}
