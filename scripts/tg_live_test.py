"""Controlled live test of the Telegram->webhook->GitHub->homepage pipeline.

The bot (an admin of @vaan_one) sends a clearly-marked test message to the
channel. Telegram should deliver it to the deployed webhook, which should
commit it to data/tg-latest.json. We then check whether the file actually
contains the test message, and ALWAYS delete the channel message afterward
(cleanup), regardless of outcome.

If PIPELINE_CAPTURED is True  -> the live pipeline works; the user just needs
                                  to publish a real post.
If PIPELINE_CAPTURED is False -> the webhook fired but the write failed (most
                                  likely GITHUB_TOKEN on Vercel) -> needs a fix.

Usage: TG_BOT_TOKEN=... python3 scripts/tg_live_test.py
"""
import os
import json
import time
import urllib.request
import urllib.error

T = os.environ["TG_BOT_TOKEN"]
CHAT = -1004315433069
BASE = f"https://api.telegram.org/bot{T}"


def call(method, **params):
    data = json.dumps(params).encode()
    req = urllib.request.Request(
        f"{BASE}/{method}", data=data, headers={"Content-Type": "application/json"}
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.loads(r.read())
    except urllib.error.HTTPError as e:
        body = e.read().decode(errors="replace")[:300]
        return {"ok": False, "error": body, "status": e.code}


# 1. send a marked test message to the channel
msg_text = "[Vaan Pivot] webhook pipeline self-test \u2014 please ignore (auto-deleted)"
r = call("sendMessage", chat_id=CHAT, text=msg_text)
print("sendMessage ok:", r.get("ok"))
mid = r.get("result", {}).get("message_id")
print("  message_id:", mid)
if not r.get("ok"):
    print("  error:", r.get("error") or r)
    raise SystemExit(1)

# 2. wait for Telegram -> webhook -> GitHub write
print("waiting 22s for webhook delivery + GitHub write...")
time.sleep(22)

# 3. webhook health after delivery
wh = call("getWebhookInfo").get("result", {})
print("webhook pending_update_count:", wh.get("pending_update_count"))
print("webhook last_error_message:", wh.get("last_error_message"))

# 4. read the data file (cache-busted) and check for the test text
url = (
    "https://raw.githubusercontent.com/vaanone/quantjj/main/data/tg-latest.json"
    f"?_={int(time.time())}"
)
captured = False
try:
    with urllib.request.urlopen(url, timeout=20) as r2:
        d = json.loads(r2.read())
    m = d.get("message")
    txt = (m or {}).get("text") or ""
    print("data file message:", "None" if not m else repr(txt[:80]))
    captured = bool(m) and "webhook pipeline self-test" in txt
except Exception as e:
    print("data file read error:", e)

# 5. ALWAYS delete the test message from the channel
if mid:
    dr = call("deleteMessage", chat_id=CHAT, message_id=mid)
    print("deleteMessage ok:", dr.get("ok"), "| error:", dr.get("error") if not dr.get("ok") else "")

print("PIPELINE_CAPTURED:", captured)
