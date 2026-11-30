import { NextResponse } from "next/server";
import crypto from "crypto";
import { readLatest, writeLatest, type TgLatest } from "@/lib/tg-store";

// TEMPORARY diagnostic route — confirms whether GITHUB_TOKEN is set on Vercel
// and whether readLatest/writeLatest actually work in the deployed runtime.
// Remove after diagnosing the webhook write failure.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const FALLBACK: TgLatest = {
  channel: { name: "VAAN.ONE", username: "vaan_one", url: "https://t.me/vaan_one", bio: null },
  message: null,
  updatedAt: null,
};

export async function GET() {
  const tok = process.env.GITHUB_TOKEN;
  const diag: Record<string, unknown> = {
    githubToken: tok
      ? { present: true, len: tok.length, sha256_8: crypto.createHash("sha256").update(tok).digest("hex").slice(0, 8) }
      : { present: false },
  };

  try {
    const r = await readLatest();
    diag.read = { ok: true, sha: r.sha, hasMessage: !!(r.data && r.data.message) };
    try {
      await writeLatest(r.data ?? FALLBACK, r.sha, "tg-debug: no-op write test");
      diag.write = { ok: true };
    } catch (e: unknown) {
      diag.write = { ok: false, error: e instanceof Error ? e.message : String(e) };
    }
  } catch (e: unknown) {
    diag.read = { ok: false, error: e instanceof Error ? e.message : String(e) };
  }

  return NextResponse.json(diag, { status: 200, headers: { "Cache-Control": "no-store" } });
}
