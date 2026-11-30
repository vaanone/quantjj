// Shared storage layer for the latest Telegram channel post
// (data/tg-latest.json in the repo, read and written through the GitHub
// Contents API — same pattern as src/lib/sr-store.ts).
//
// Used by:
//  - /api/telegram        (public GET — homepage reads the latest post here)
//  - /api/telegram/webhook (Telegram pushes a new channel_post here, which
//                          commits it to the file so the homepage stays live)
//
// The bot token itself never lives in the app env: Telegram calls the webhook
// inbound, and the only secret needed at runtime is GITHUB_TOKEN (already set
// for the S/R feature) to commit. Webhook authenticity is checked by source IP.

const REPO = "vaanone/quantjj";
const BRANCH = "main";
// Overridable for local testing (TG_FILE_PATH=data/tg-latest-test.json); in
// production this env var is unset and defaults to the real file.
const FILE_PATH = process.env.TG_FILE_PATH || "data/tg-latest.json";

export const TG_RAW_URL = `https://raw.githubusercontent.com/${REPO}/${BRANCH}/${FILE_PATH}`;
const TG_API_URL = `https://api.github.com/repos/${REPO}/contents/${FILE_PATH}`;

export interface TgMessage {
  text: string;
  date: string | null; // ISO datetime
  dateLabel: string | null; // human label, e.g. "Nov 29, 11:36" (IST)
  link: string | null; // direct permalink to the post
  messageId?: number; // original Telegram message_id; used to reject older forwards
}

export interface TgLatest {
  channel: {
    name: string;
    username: string;
    url: string;
    bio: string | null;
  };
  message: TgMessage | null;
  updatedAt: string | null; // ISO datetime of the last webhook write
}

function getGithubToken(): string | undefined {
  return process.env.GITHUB_TOKEN;
}

function apiHeaders(): Record<string, string> {
  const h: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "quantjj-tg-api",
  };
  const t = getGithubToken();
  if (t) h.Authorization = `Bearer ${t}`;
  return h;
}

// Read the current file content + its git SHA (needed to update via the
// Contents API). Requires GITHUB_TOKEN.
export async function readLatest(): Promise<{ data: TgLatest | null; sha: string | null }> {
  const t = getGithubToken();
  if (!t) {
    throw new Error(
      "GITHUB_TOKEN is not configured — set it in Vercel project env vars to enable the Telegram webhook.",
    );
  }
  const res = await fetch(TG_API_URL, { headers: apiHeaders(), cache: "no-store" });
  if (res.status === 404) return { data: null, sha: null }; // file doesn't exist yet
  if (!res.ok) throw new Error(`GitHub read failed (${res.status})`);
  const j = await res.json();
  const b64 = String(j.content || "").replace(/\n/g, "");
  const text = Buffer.from(b64, "base64").toString("utf8");
  let data: TgLatest | null = null;
  try {
    data = JSON.parse(text);
  } catch {
    data = null;
  }
  return { data, sha: j.sha || null };
}

// Commit the updated JSON to the repo via the Contents API (PUT).
export async function writeLatest(
  data: TgLatest,
  sha: string | null,
  message: string,
): Promise<void> {
  const t = getGithubToken();
  if (!t) throw new Error("GITHUB_TOKEN is not configured.");
  const content = Buffer.from(JSON.stringify(data, null, 2), "utf8").toString("base64");
  const body: Record<string, string> = { message, content, branch: BRANCH };
  if (sha) body.sha = sha;
  const res = await fetch(TG_API_URL, {
    method: "PUT",
    headers: { ...apiHeaders(), "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    throw new Error(`GitHub write failed (${res.status}): ${txt.slice(0, 200)}`);
  }
}
