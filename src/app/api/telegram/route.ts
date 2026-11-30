import { NextResponse } from "next/server";
import { TG_RAW_URL, type TgLatest } from "@/lib/tg-store";

// Public read used by the homepage card. Returns the latest Telegram channel
// post that the webhook (/api/telegram/webhook) committed to
// data/tg-latest.json. The file is read from GitHub raw so the homepage sees
// the newest committed post without waiting for a redeploy.
//
// Why not fetch t.me/s/vaan_one directly here? The channel has "Restrict saving
// content" on, so that public preview is empty. Instead the @vaanone_bot admin
// receives each new post via a Telegram webhook and persists it here.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// CDN-cache the response for 60s so concurrent visitors don't each hit raw.
const CC = "public, s-maxage=60, stale-while-revalidate=300";

const FALLBACK: TgLatest = {
  channel: {
    name: "VAAN.ONE",
    username: "vaan_one",
    url: "https://t.me/vaan_one",
    bio: null,
  },
  message: null,
  updatedAt: null,
};

export async function GET() {
  try {
    const res = await fetch(`${TG_RAW_URL}?_=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) {
      return NextResponse.json(
        { ...FALLBACK, fetchedAt: new Date().toISOString() },
        { status: 200, headers: { "Cache-Control": CC } },
      );
    }
    const data = (await res.json()) as TgLatest;
    const body = {
      channel: data.channel ?? FALLBACK.channel,
      message: data.message ?? null,
      updatedAt: data.updatedAt ?? null,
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
