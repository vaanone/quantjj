import { NextResponse } from "next/server";
import { MT5_RAW_URL, type Mt5Alerts } from "@/lib/mt5-store";

// Public read used by the homepage's MT5 Live Alerts section. Returns the list
// of recent alerts that /api/mt5-alert (the webhook the MQL5 EA posts to)
// committed to data/mt5-alerts.json. Read from GitHub raw so the homepage sees
// the newest alerts without a redeploy.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// CDN-cache the response for 30s so concurrent visitors don't each hit raw.
const CC = "public, s-maxage=30, stale-while-revalidate=60";

const FALLBACK: Mt5Alerts = { alerts: [], updatedAt: null };

export async function GET() {
  try {
    const res = await fetch(`${MT5_RAW_URL}?_=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) {
      return NextResponse.json(
        { ...FALLBACK, fetchedAt: new Date().toISOString() },
        { status: 200, headers: { "Cache-Control": CC } },
      );
    }
    const data = (await res.json()) as Mt5Alerts;
    const body = {
      alerts: Array.isArray(data?.alerts) ? data.alerts : [],
      updatedAt: data?.updatedAt ?? null,
      fetchedAt: new Date().toISOString(),
    };
    return NextResponse.json(body, { status: 200, headers: { "Cache-Control": CC } });
  } catch {
    return NextResponse.json(
      { ...FALLBACK, fetchedAt: new Date().toISOString() },
      { status: 200, headers: { "Cache-Control": CC } },
    );
  }
}
