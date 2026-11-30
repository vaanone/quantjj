"""Definitive test: does a bot receive a channel_post update for a message it
sends itself to the channel?

Flow:
  1. deleteWebhook (keep pending)  -> updates now readable via getUpdates
  2. bot sendMessage to the channel (test, auto-deleted later)
  3. getUpdates (long-poll)         -> is there a channel_post for our message?
  4. deleteMessage                  -> clean up the channel
  5. setWebhook (drop_pending=true) -> restore the live webhook with a clean queue

If getUpdates returns the bot's channel_post  -> bots DO receive own posts, so
   the webhook SHOULD have fired earlier -> the failure is in the handler
   (IP check / chat.id) -> needs a code fix.
If getUpdates returns nothing               -> bots do NOT receive own posts
   (expected) -> the webhook only fires for posts a human makes from the
   Telegram app. Also recovers any real human posts that were pending.

Usage: TG_BOT_TOKEN=... python3 scripts/tg_diag.py
"""
import os
import json
import time
import urllib.request
import urllib.error

T = os.environ["TG_BOT_TOKEN"]
CHAT = -1004315433069
BASE = f"https://api.telegram.org/bot{T}"
WEBHOOK_URL = "https://quantjj.vercel.app/api/telegram/webhook"


def call(method, **params):
    data = json.dumps(params).encode() if params else None
    headers = {"Content-Type": "application/json"} if params is not None else {}
    req = urllib.request.Request(f"{BASE}/{method}", data=data, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=40) as r:
            return json.loads(r.read())
    except urllib.error.HTTPError as e:
        return {"ok": False, "error": e.read().decode(errors="replace")[:400], "status": e.code}


# 1. delete webhook (keep pending updates so getUpdates can see them)
print("1. deleteWebhook:", call("deleteWebhook").get("ok"))

# 2. bot posts a test message to the channel
r = call("sendMessage", chat_id=CHAT, text="[diag] bot-own-post probe (auto-deleted)")
mid = r.get("result", {}).get("message_id")
print("2. sendMessage ok:", r.get("ok"), "| mid:", mid)

# 3. wait + long-poll getUpdates
time.sleep(4)
gu = call("getUpdates", limit=100, timeout=8)
results = gu.get("result", []) if gu.get("ok") else []
print("3. getUpdates ok:", gu.get("ok"), "| updates:", len(results))
saw_own_post = False
real_posts = []
for u in results:
    keys = [k for k in u.keys() if k != "update_id"]
    cp = u.get("channel_post") or u.get("edited_channel_post")
    if cp:
        cid = cp.get("chat", {}).get("id")
        txt = (cp.get("text") or cp.get("caption") or "")[:70]
        sender = cp.get("sender_chat", {}).get("username") if cp.get("sender_chat") else None
        is_ours = "[diag] bot-own-post probe" in txt
        saw_own_post = saw_own_post or is_ours
        print(f"   update_id={u.get('update_id')} chat={cid} sender={sender} ours={is_ours} text={txt!r}")
        if not is_ours:
            real_posts.append(u)
    else:
        print(f"   update_id={u.get('update_id')} type={keys}")

print("   -> bot received its OWN channel_post:", saw_own_post)
print("   -> real (non-test) updates recovered:", len(real_posts))

# 4. delete the test message
if mid:
    print("4. deleteMessage:", call("deleteMessage", chat_id=CHAT, message_id=mid).get("ok"))

# 5. re-set the webhook, drop any pending so the queue is clean
sw = call(
    "setWebhook",
    url=WEBHOOK_URL,
    allowed_updates=["channel_post", "edited_channel_post"],
    drop_pending_updates=True,
)
print("5. setWebhook:", sw.get("ok"), sw.get("description") if not sw.get("ok") else "(restored)")
