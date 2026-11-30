"""Revert the _probe field left in data/tg-latest.json by the write-permission
test. Writes the clean null-state content back via the GitHub Contents API.
"""
import os
import json
import base64
import urllib.request

GT = open("/home/z/my-project/.git/github-token").read().strip()
URL = "https://api.github.com/repos/vaanone/quantjj/contents/data/tg-latest.json"

clean = {
    "channel": {"name": "VAAN.ONE", "username": "vaan_one", "url": "https://t.me/vaan_one", "bio": None},
    "message": None,
    "updatedAt": None,
}

# 1. read current sha
req = urllib.request.Request(URL, headers={"Authorization": f"Bearer {GT}", "Accept": "application/vnd.github+json"})
with urllib.request.urlopen(req, timeout=20) as r:
    cur = json.loads(r.read())
sha = cur["sha"]
print("current sha:", sha)
print("current has _probe:", "_probe" in json.loads(base64.b64decode(cur["content"]).decode()))

# 2. PUT clean content
b64 = base64.b64encode(json.dumps(clean, indent=2).encode()).decode()
body = json.dumps({"message": "Revert tg-latest.json probe field (cleanup)", "content": b64, "branch": "main", "sha": sha}).encode()
req2 = urllib.request.Request(URL, method="PUT", data=body,
    headers={"Authorization": f"Bearer {GT}", "Accept": "application/vnd.github+json", "Content-Type": "application/json"})
try:
    with urllib.request.urlopen(req2, timeout=30) as r2:
        j = json.loads(r2.read())
        print("revert ok:", r2.status, "| new sha:", j.get("content", {}).get("sha"))
except urllib.error.HTTPError as e:
    print("revert failed:", e.code, e.read().decode(errors="replace")[:300])
