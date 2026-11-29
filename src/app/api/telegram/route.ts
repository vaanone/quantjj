import { NextResponse } from "next/server";

// Public Telegram channel whose latest post is shown on the homepage.
// The /s/ prefix forces the public web preview (HTML, no auth required).
const CHANNEL = "vaan_one";
const PREVIEW_URL = `https://t.me/s/${CHANNEL}`;

// Revalidate every 5 minutes (ISR) — the homepage reads this route, so the
// latest Telegram post appears within ~5 min of being published.
export const runtime = "nodejs";
export const revalidate = 300;

export type TgMessage = {
  text: string;
  date: string | null; // ISO datetime, e.g. 2026-11-29T11:36:19+00:00
  dateLabel: string | null; // Telegram's formatted label, e.g. "11:36" or "Nov 28"
  link: string | null; // direct link to the post
};

export type TgResponse = {
  channel: {
    name: string;
    username: string;
    url: string;
    bio: string | null;
  };
  message: TgMessage | null;
  fetchedAt: string;
};

function decodeEntities(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&nbsp;/g, " ");
}

// Convert the inner HTML of a message text bubble into plain text, keeping
// line breaks (<br>, </p>) and link text but dropping other markup.
function textFromHtml(html: string): string {
  let t = html.replace(/<br\s*\/?>/gi, "\n");
  t = t.replace(/<\/p>/gi, "\n");
  t = t.replace(/<a [^>]*>(.*?)<\/a>/gi, "$1");
  t = t.replace(/<[^>]+>/g, "");
  t = decodeEntities(t);
  t = t.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
  return t;
}

export async function GET() {
  const fallbackChannel = {
    name: "VAAN.ONE",
    username: CHANNEL,
    url: `https://t.me/${CHANNEL}`,
    bio: null as string | null,
  };

  try {
    const res = await fetch(PREVIEW_URL, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36",
        Accept: "text/html,application/xhtml+xml",
        "Accept-Language": "en-US,en;q=0.9",
      },
      redirect: "follow",
      next: { revalidate: 300 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { channel: fallbackChannel, message: null, fetchedAt: new Date().toISOString() },
        { status: 200, headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } }
      );
    }

    const html = await res.text();

    const name =
      html.match(/<meta property="og:title" content="([^"]*)"/)?.[1] ?? fallbackChannel.name;
    const bioRaw =
      html.match(/<meta property="og:description" content="([^"]*)"/)?.[1] ?? null;
    const bio = bioRaw ? decodeEntities(bioRaw).replace(/\t/g, " ") : null;

    // Each post lives in a .tgme_widget_message_wrap block; capture them all.
    const wraps =
      html.match(
        /<div class="tgme_widget_message_wrap[^"]*">[\s\S]*?(?=<div class="tgme_widget_message_wrap|<\/section>)/g
      ) ?? [];

    // Walk backwards from the newest post to find the last one that has text
    // (skip media-only / sticker posts).
    let message: TgMessage | null = null;
    for (const w of [...wraps].reverse()) {
      const textHtml = w.match(
        /<div class="tgme_widget_message_text[^"]*"[^>]*>([\s\S]*?)<\/div>/
      );
      const dt = w.match(/<time[^>]*datetime="([^"]*)"[^>]*>([^<]*)<\/time>/);
      const link = w.match(/<a class="tgme_widget_message_date"[^>]*href="([^"]*)"/)?.[1] ?? null;
      const text = textHtml ? textFromHtml(textHtml[1]) : "";
      if (text) {
        message = {
          text,
          date: dt?.[1] ?? null,
          dateLabel: dt?.[2] ?? null,
          link,
        };
        break;
      }
    }

    const body: TgResponse = {
      channel: { name, username: CHANNEL, url: fallbackChannel.url, bio },
      message,
      fetchedAt: new Date().toISOString(),
    };

    return NextResponse.json(body, {
      status: 200,
      headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" },
    });
  } catch {
    // Network / parse failure — return a safe 200 with no message so the
    // homepage card can render its fallback state.
    return NextResponse.json(
      { channel: fallbackChannel, message: null, fetchedAt: new Date().toISOString() },
      { status: 200, headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120" } }
    );
  }
}
