import { NextResponse } from "next/server";
import { readAlerts, type Mt5Alerts } from "@/lib/mt5-store";

// Public read used by the homepage's MT5 Live Alerts section. Returns the list
// of recent alerts that /api/mt5-alert (the webhook the MQL5 EA posts to)
// committed to data/mt5-alerts.json.
//
// Why the Contents API (not raw.githubusercontent.com)? raw is fronted by a CDN
// that caches the file for ~5 minutes and ignores the cache-buster query
// string, so a freshly posted alert wouldn't show for minutes. The Contents
// API returns the live file content (no CDN cache), so alerts appear within
// the route's own short CDN window below. Authenticated with GITHUB_TOKEN
// (already in env); rate limit is 5000/hr — with a 15s cache that's ~240/hr,
// comfortably under the limit.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// CDN-cache the response for 15s so concurrent visitors don't each hit the API;
// serve stale for up to 15s more while revalidating.
const CC = "public, s-maxage=15, stale-while-revalidate=15";

const FALLBACK: Mt5Alerts = { alerts: [], updatedAt: null };

export async function GET() {
  try {
    const { data } = await readAlerts();
    const body = {
      alerts: Array.isArray(data?.alerts) ? data.alerts : [],
      updatedAt: data?.updatedAt ?? null,
      fetchedAt: new Date().toISOString(),
    };
    return NextResponse.json(body, { status: 200, headers: { "Cache-Control": CC } });
  } catch {
    // GITHUB_TOKEN missing, GitHub down, etc. — degrade to empty rather than 500
    // so the homepage still renders (the empty state shows).
    return NextResponse.json(
      { ...FALLBACK, fetchedAt: new Date().toISOString() },
      { status: 200, headers: { "Cache-Control": CC } },
    );
  }
}
