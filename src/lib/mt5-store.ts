// Shared storage layer for MT5 (MetaTrader 5) terminal alerts.
//
// data/mt5-alerts.json  — a capped list of the most recent alerts (last 50),
//                         read and written through the GitHub Contents API
//                         (same pattern as src/lib/tg-store.ts).
// data/mt5-config.json  — public config, currently just the SHA-256 hash of
//                         the shared webhook token. Only the hash is stored
//                         (never the raw token), so the file is safe to commit.
//
// Used by:
//  - /api/mt5-alert   (POST — the MQL5 EA pushes alerts here from the terminal;
//                      GET — harmless probe)
//  - /api/mt5-alerts  (public GET — homepage reads the alert list here)
//
// Auth model: the EA sends the raw token in the `X-MT5-Token` header. The
// webhook hashes it (SHA-256) and compares against the hash in mt5-config.json.
// The raw token never lives in the app env or the repo — only in the EA inputs.

const REPO = "vaanone/quantjj";
const BRANCH = "main";
// Overridable for local testing; in production these env vars are unset.
const FILE_PATH = process.env.MT5_FILE_PATH || "data/mt5-alerts.json";
const CONFIG_PATH = process.env.MT5_CONFIG_PATH || "data/mt5-config.json";

export const MT5_RAW_URL = `https://raw.githubusercontent.com/${REPO}/${BRANCH}/${FILE_PATH}`;
const MT5_API_URL = `https://api.github.com/repos/${REPO}/contents/${FILE_PATH}`;
const CONFIG_API_URL = `https://api.github.com/repos/${REPO}/contents/${CONFIG_PATH}`;

// Cap the stored history so the file stays small + the homepage list focused.
export const MAX_ALERTS = 50;

export interface Mt5Alert {
  id: string; // stable id (symbol+ts+text hash) so dedup works
  symbol: string; // e.g. "XAUUSD"
  text: string; // human alert message
  side: string | null; // "BUY" | "SELL" | null
  price: number | null; // trigger price
  timeframe: string | null; // e.g. "M15"
  ts: string; // ISO datetime the alert fired
  tsLabel: string; // human label, e.g. "Dec 2, 16:00" (IST)
}

export interface Mt5Alerts {
  alerts: Mt5Alert[];
  updatedAt: string | null; // ISO datetime of the last webhook write
}

export interface Mt5Config {
  tokenHash: string; // SHA-256 hex of the shared webhook token
  updatedAt: string | null;
}

function getGithubToken(): string | undefined {
  return process.env.GITHUB_TOKEN;
}

function apiHeaders(): Record<string, string> {
  const h: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "quantjj-mt5-api",
  };
  const t = getGithubToken();
  if (t) h.Authorization = `Bearer ${t}`;
  return h;
}

async function readJsonFile(
  apiUrl: string,
): Promise<{ data: any | null; sha: string | null }> {
  const t = getGithubToken();
  if (!t) {
    throw new Error(
      "GITHUB_TOKEN is not configured — set it in Vercel project env vars to enable the MT5 alert webhook.",
    );
  }
  const res = await fetch(apiUrl, { headers: apiHeaders(), cache: "no-store" });
  if (res.status === 404) return { data: null, sha: null };
  if (!res.ok) throw new Error(`GitHub read failed (${res.status})`);
  const j = await res.json();
  const b64 = String(j.content || "").replace(/\n/g, "");
  const text = Buffer.from(b64, "base64").toString("utf8");
  let data: any = null;
  try {
    data = JSON.parse(text);
  } catch {
    data = null;
  }
  return { data, sha: j.sha || null };
}

// Read the alerts file + its git SHA (needed to update via the Contents API).
export async function readAlerts(): Promise<{
  data: Mt5Alerts | null;
  sha: string | null;
}> {
  const { data, sha } = await readJsonFile(MT5_API_URL);
  return { data: data as Mt5Alerts | null, sha };
}

// Commit the updated alerts JSON to the repo via the Contents API (PUT).
export async function writeAlerts(
  data: Mt5Alerts,
  sha: string | null,
  message: string,
): Promise<void> {
  const t = getGithubToken();
  if (!t) throw new Error("GITHUB_TOKEN is not configured.");
  const content = Buffer.from(JSON.stringify(data, null, 2), "utf8").toString("base64");
  const body: Record<string, string> = { message, content, branch: BRANCH };
  if (sha) body.sha = sha;
  const res = await fetch(MT5_API_URL, {
    method: "PUT",
    headers: { ...apiHeaders(), "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    throw new Error(`GitHub write failed (${res.status}): ${txt.slice(0, 200)}`);
  }
}

// Read the public config (token hash). The raw token is never stored here.
export async function readConfig(): Promise<Mt5Config | null> {
  const { data } = await readJsonFile(CONFIG_API_URL);
  return data as Mt5Config | null;
}

// SHA-256 hex digest of a string, using the Web Crypto API (available in the
// Node.js runtime on Vercel). Used to compare the incoming token to the stored
// hash without ever persisting the raw token.
export async function sha256Hex(input: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}
