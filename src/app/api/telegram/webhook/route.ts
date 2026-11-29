import { NextResponse } from "next/server";
import { readLatest, writeLatest, type TgLatest } from "@/lib/tg-store";

// Telegram pushes new channel posts here (set up via setWebhook). We verify
// the request really came from Telegram by its source IP, then persist the
// post to data/tg-latest.json so /api/telegram (and the homepage) can read it.
//
// No bot token is needed in the app env: Telegram calls *inbound*, and the
// only runtime secret is GITHUB_TOKEN (already configured) to commit the file.

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// The channel this webhook owns (internal Telegram id, = @vaan_one).
const CHANNEL_ID = -1004315433069;
const CHANNEL_USERNAME = "vaan_one";

// Telegram's official webhook source ranges (api.telegram.org docs).
// IPv4: 149.154.160.0/20, 91.108.4.0/22
// IPv6: 2001:b28:f23d::/48, 2001:b28:f23f::/48, 2001:b28:f402::/48
function isTelegramIp(ip: string): boolean {
  const v = ip.trim();
  if (!v) return false;
  // IPv4
  const m = v.match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/);
  if (m) {
    const n =
      (BigInt(m[1]) << 24n) | (BigInt(m[2]) << 16n) | (BigInt(m[3]) << 8n) | BigInt(m[4]);
    const inCidr = (base: string, prefix: number) => {
      const p = base.split(".").map(BigInt);
      const b = (p[0] << 24n) | (p[1] << 16n) | (p[2] << 8n) | p[3];
      const mask =
        prefix === 0 ? 0n : ((1n << BigInt(prefix)) - 1n) << BigInt(32 - prefix);
      return (n & mask) === (b & mask);
    };
    return inCidr("149.154.160.0", 20) || inCidr("91.108.4.0", 22);
  }
  // IPv6 — match the published /48 prefixes by their first three hextets
  const v6 = v.toLowerCase();
  return (
    v6.startsWith("2001:b28:f23d:") ||
    v6.startsWith("2001:b28:f23f:") ||
    v6.startsWith("2001:b28:f402:")
  );
}

// Vercel sets x-real-ip to the actual connecting client (not client-spoofable).
// Fall back to the LAST x-forwarded-for entry (the one the edge appended) only
// when x-real-ip is absent (e.g. local dev). Taking the first x-forwarded-for
// entry would be spoofable, so we never do that.
function clientIp(req: Request): string {
  const xrip = req.headers.get("x-real-ip");
  if (xrip && xrip.trim()) return xrip.trim();
  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    const parts = xff.split(",");
    return parts[parts.length - 1].trim();
  }
  return "";
}

// Unix timestamp -> "Nov 29, 11:36" in IST (UTC+5:30), matching the channel's
// audience.
function formatTgDate(unix: number): string {
  const ist = new Date(unix * 1000 + 330 * 60 * 1000);
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  const hh = String(ist.getUTCHours()).padStart(2, "0");
  const mm = String(ist.getUTCMinutes()).padStart(2, "0");
  return `${months[ist.getUTCMonth()]} ${ist.getUTCDate()}, ${hh}:${mm}`;
}

export async function POST(req: Request) {
  // 1. Authenticity: only accept requests from Telegram's servers.
  const ip = clientIp(req);
  if (!isTelegramIp(ip)) {
    return NextResponse.json({ ok: false, reason: "forbidden" }, { status: 403 });
  }

  // 2. Parse the update Telegram sent.
  let update: any;
  try {
    update = await req.json();
  } catch {
    return NextResponse.json({ ok: true }); // malformed — ack so Telegram doesn't retry
  }

  const post = update?.channel_post ?? update?.edited_channel_post;
  if (!post || !post.chat) {
    return NextResponse.json({ ok: true }); // not a channel post update — ack
  }

  // Only handle posts from our channel.
  if (String(post.chat.id) !== String(CHANNEL_ID)) {
    return NextResponse.json({ ok: true });
  }

  // 3. Extract the displayable fields.
  const text: string = post.text ?? post.caption ?? "";
  const messageId: number | undefined = post.message_id;
  const username: string = post.chat.username ?? CHANNEL_USERNAME;
  const link = messageId ? `https://t.me/${username}/${messageId}` : null;
  const dateNum: number | undefined = post.date;
  const dateIso = typeof dateNum === "number" ? new Date(dateNum * 1000).toISOString() : null;
  const dateLabel = typeof dateNum === "number" ? formatTgDate(dateNum) : null;

  const latest: TgLatest = {
    channel: {
      name: post.chat.title ?? "VAAN.ONE",
      username,
      url: `https://t.me/${username}`,
      bio: null,
    },
    message: text
      ? { text, date: dateIso, dateLabel, link }
      : null, // media-only post — keep the previous text? No: store null so the card shows fallback.
    updatedAt: new Date().toISOString(),
  };

  // 4. Persist (read current SHA, then PUT). If a concurrent write changed the
  //    SHA, the PUT 409s; Telegram will retry the webhook, which re-runs and
  //    succeeds once the SHA is current — fine for a daily-posting channel.
  try {
    const { sha } = await readLatest();
    await writeLatest(latest, sha, "Update Telegram latest post (webhook)");
  } catch (e) {
    console.error("tg-webhook: write failed", e);
    // Still ack 200 so Telegram doesn't hammer us with retries; the next post
    // will refresh the file.
  }

  return NextResponse.json({ ok: true });
}

// GET on the webhook path — harmless probe so setWebhook verification works.
export async function GET() {
  return NextResponse.json({ ok: true, webhook: "telegram" });
}
