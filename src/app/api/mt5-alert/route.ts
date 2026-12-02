import { NextResponse } from "next/server";
import {
  readAlerts,
  writeAlerts,
  readConfig,
  sha256Hex,
  MAX_ALERTS,
  type Mt5Alert,
  type Mt5Alerts,
} from "@/lib/mt5-store";

// The MQL5 EA (or a manual script) POSTs alerts here from the MetaTrader 5
// terminal via WebRequest(). Auth is a shared token: the EA sends the raw token
// in the `X-MT5-Token` header; we SHA-256 it and compare to the hash stored in
// data/mt5-config.json. The raw token is never in the repo or app env.
//
// Accepted JSON body (all fields optional except nothing — at least text or
// symbol should be present so the alert is meaningful):
//   { symbol, text, side, price, timeframe }
// `ts` is taken from the server clock (IST label) so a misconfigured terminal
// clock can't forge a future timestamp.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CC = "no-store";

// IST = UTC+5:30. Format an epoch ms as "Dec 2, 16:00" in IST.
function formatIstLabel(ms: number): string {
  const ist = new Date(ms + 330 * 60 * 1000);
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  const hh = String(ist.getUTCHours()).padStart(2, "0");
  const mm = String(ist.getUTCMinutes()).padStart(2, "0");
  return `${months[ist.getUTCMonth()]} ${ist.getUTCDate()}, ${hh}:${mm}`;
}

// Stable id so duplicate POSTs (e.g. the EA retrying) don't double-list: hash
// of symbol + text + rounded ts (to the second). Identical content within the
// same second collapses to one alert.
async function alertId(symbol: string, text: string, tsMs: number): Promise<string> {
  const sec = Math.floor(tsMs / 1000);
  return await sha256Hex(`${symbol}|${text}|${sec}`);
}

function normalizeSide(s: unknown): string | null {
  if (typeof s !== "string") return null;
  const u = s.trim().toUpperCase();
  if (u === "BUY" || u === "LONG" || u === "B") return "BUY";
  if (u === "SELL" || u === "SHORT" || u === "S") return "SELL";
  return null;
}

export async function POST(req: Request) {
  // 1. Auth: compare the incoming token's SHA-256 to the stored hash.
  const token = req.headers.get("x-mt5-token") || "";
  if (!token) {
    return NextResponse.json({ ok: false, reason: "missing token" }, { status: 401, headers: { "Cache-Control": CC } });
  }
  let config;
  try {
    config = await readConfig();
  } catch (e) {
    console.error("mt5-alert: config read failed", e);
    return NextResponse.json({ ok: false, reason: "config unreadable" }, { status: 500, headers: { "Cache-Control": CC } });
  }
  if (!config?.tokenHash) {
    return NextResponse.json({ ok: false, reason: "token not configured" }, { status: 401, headers: { "Cache-Control": CC } });
  }
  const incomingHash = await sha256Hex(token);
  if (incomingHash !== config.tokenHash) {
    return NextResponse.json({ ok: false, reason: "bad token" }, { status: 403, headers: { "Cache-Control": CC } });
  }

  // 2. Parse the alert payload.
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, reason: "bad json" }, { status: 400, headers: { "Cache-Control": CC } });
  }
  const symbol = typeof body?.symbol === "string" ? body.symbol.trim().toUpperCase() : "";
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  if (!symbol && !text) {
    return NextResponse.json({ ok: false, reason: "empty alert" }, { status: 400, headers: { "Cache-Control": CC } });
  }
  const side = normalizeSide(body?.side);
  const price = typeof body?.price === "number" && isFinite(body.price) ? body.price : null;
  const timeframe = typeof body?.timeframe === "string" ? body.timeframe.trim().toUpperCase() : null;

  const tsMs = Date.now();
  const ts = new Date(tsMs).toISOString();
  const tsLabel = formatIstLabel(tsMs);
  const id = await alertId(symbol, text, tsMs);

  const alert: Mt5Alert = {
    id,
    symbol: symbol || "—",
    text: text || (side ? `${side} signal` : "MT5 alert"),
    side,
    price,
    timeframe,
    ts,
    tsLabel,
  };

  // 3. Append to the capped list (dedup by id; newest first).
  try {
    const { data: cur, sha } = await readAlerts();
    const prev = cur?.alerts ?? [];
    if (prev.some((a) => a.id === id)) {
      // duplicate (same second + content) — ack without rewriting
      return NextResponse.json({ ok: true, dedup: true }, { status: 200, headers: { "Cache-Control": CC } });
    }
    const next: Mt5Alerts = {
      alerts: [alert, ...prev].slice(0, MAX_ALERTS),
      updatedAt: ts,
    };
    await writeAlerts(next, sha, `MT5 alert: ${alert.symbol} ${alert.side ?? ""} ${tsLabel}`.trim());
  } catch (e) {
    console.error("mt5-alert: write failed", e);
    // Ack 200 so the EA doesn't hammer retries; the next alert refreshes.
  }
  return NextResponse.json({ ok: true, id }, { status: 200, headers: { "Cache-Control": CC } });
}

// GET on the webhook path — harmless probe + a way to test the route is live.
export async function GET() {
  return NextResponse.json({ ok: true, webhook: "mt5-alert" }, { headers: { "Cache-Control": CC } });
}
