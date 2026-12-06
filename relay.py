#!/usr/bin/env python3
"""Telegram relay: forward videos/files sent to the bot to all configured chats.

Runs in GitHub Actions on a schedule (every 5 minutes). There is no always-on
server, so this polls Telegram getUpdates and forwards any new video/document
messages that arrive from the allowed chat IDs to every configured chat.

State (last processed update_id) is stored in this repo on the orphan branch
`bot-state` via the GitHub contents API, so runs stay stateless.

Env:
  TELEGRAM_BOT_TOKEN  bot token (secret)
  TELEGRAM_CHAT_ID    comma-separated allowed/target chat IDs (secret)
  GITHUB_TOKEN        Actions token with contents: write (for state branch)
  GITHUB_REPOSITORY   owner/repo (set automatically by Actions)
  TEST_FORWARD_FROM / TEST_FORWARD_ID  optional: skip polling and forward this
                      existing message to all chats (one-time test)
"""
import base64
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request

BOT_TOKEN = os.environ["TELEGRAM_BOT_TOKEN"]
CHATS = [c.strip() for c in os.environ.get("TELEGRAM_CHAT_ID", "").split(",") if c.strip()]
GH_TOKEN = os.environ["GITHUB_TOKEN"]
REPO = os.environ["GITHUB_REPOSITORY"]
API = "https://api.github.com"
TG = f"https://api.telegram.org/bot{BOT_TOKEN}"
STATE_PATH = "state/offset.json"
STATE_REF = "bot-state"


def http(url, method="GET", headers=None, payload=None, timeout=60):
    h = {"User-Agent": "ssc-relay"}
    if payload is not None:
        h["Content-Type"] = "application/json"
    if headers:
        h.update(headers)
    data = json.dumps(payload).encode() if payload is not None else None
    req = urllib.request.Request(url, data=data, method=method, headers=h)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        body = r.read().decode()
        return r.status, json.loads(body) if body else {}


def tg(method, params, timeout=60):
    try:
        status, body = http(f"{TG}/{method}", method="POST", payload=params, timeout=timeout)
    except urllib.error.HTTPError as e:
        try:
            detail = e.read().decode()[:200]
        except Exception:
            detail = ""
        raise RuntimeError(f"telegram {method} failed {e.code}: {detail}") from None
    except urllib.error.URLError as e:
        raise RuntimeError(f"telegram {method} network error: {e.reason}") from None
    if not body.get("ok"):
        raise RuntimeError(f"telegram {method} not ok: {str(body)[:200]}")
    return body["result"]


def gh_headers():
    return {"Authorization": f"Bearer {GH_TOKEN}", "Accept": "application/vnd.github+json"}


def load_offset():
    try:
        status, body = http(
            f"{API}/repos/{REPO}/contents/{STATE_PATH}?ref={STATE_REF}",
            headers=gh_headers(),
        )
        raw = base64.b64decode(body["content"]).decode()
        return int(json.loads(raw).get("offset", 0)), body["sha"]
    except urllib.error.HTTPError as e:
        if e.code == 404:
            return 0, None
        raise RuntimeError(f"github state read failed {e.code}") from None


def save_offset(offset, sha):
    payload = {
        "message": "bot-state: update telegram offset",
        "content": base64.b64encode(json.dumps({"offset": offset}).encode()).decode(),
        "branch": STATE_REF,
    }
    if sha:
        payload["sha"] = sha
    try:
        http(f"{API}/repos/{REPO}/contents/{STATE_PATH}", method="PUT",
             headers=gh_headers(), payload=payload)
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"github state write failed {e.code}") from None


def forward_all(from_chat_id, message_id):
    sent = 0
    for target in CHATS:
        tg("forwardMessage", {
            "chat_id": target,
            "from_chat_id": from_chat_id,
            "message_id": message_id,
        })
        sent += 1
    return sent


OUTBOX_REF = "outbox"
OUTBOX_DIR = "outbox"


def send_video_all(name, data, caption=""):
    """Upload an mp4 (bytes) to every configured chat via multipart sendVideo."""
    import uuid
    for target in CHATS:
        b = uuid.uuid4().hex
        cap = caption if caption and len(caption) <= 1024 else os.path.splitext(name)[0].replace("_", " ")
        parts = []
        for k, v in (("chat_id", target), ("caption", cap), ("supports_streaming", "true")):
            parts.append(f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode())
        parts.append(f'--{b}\r\nContent-Disposition: form-data; name="video"; filename="video.mp4"\r\nContent-Type: video/mp4\r\n\r\n'.encode())
        body = b"".join(parts) + data + f"\r\n--{b}--\r\n".encode()
        req = urllib.request.Request(f"{TG}/sendVideo", data=body, method="POST",
                                     headers={"Content-Type": f"multipart/form-data; boundary={b}",
                                              "User-Agent": "ssc-relay"})
        with urllib.request.urlopen(req, timeout=180) as r:
            if not json.loads(r.read().decode()).get("ok"):
                raise RuntimeError("sendVideo not ok")
        if caption and len(caption) > 1024:  # Telegram caption limit: send full text separately
            tg("sendMessage", {"chat_id": target, "text": caption[:4000]})


def process_outbox():
    """Send every .mp4 found in branch `outbox`/outbox/ to all chats, then delete it.

    Lets Claude (or anyone with push access) drop a finished video into the
    `outbox` branch and have it delivered within ~5 minutes.
    """
    try:
        status, items = http(f"{API}/repos/{REPO}/contents/{OUTBOX_DIR}?ref={OUTBOX_REF}",
                             headers=gh_headers())
    except urllib.error.HTTPError as e:
        if e.code != 404:
            print(f"outbox list failed {e.code}")
        return 0
    sent = 0
    txt = {os.path.splitext(i["name"])[0]: i for i in items if i.get("type") == "file" and i["name"].lower().endswith(".txt")}
    for it in items:
        if it.get("type") != "file" or not it["name"].lower().endswith(".mp4"):
            continue
        try:
            cap_item = txt.get(os.path.splitext(it["name"])[0])
            caption = ""
            if cap_item:
                with urllib.request.urlopen(urllib.request.Request(cap_item["download_url"], headers={"User-Agent": "ssc-relay"}), timeout=60) as r:
                    caption = r.read().decode("utf-8").strip()
            raw = urllib.request.Request(it["download_url"], headers={"User-Agent": "ssc-relay"})
            with urllib.request.urlopen(raw, timeout=120) as r:
                data = r.read()
            send_video_all(it["name"], data, caption)
            for f in [it] + ([cap_item] if cap_item else []):
                http(f"{API}/repos/{REPO}/contents/{urllib.parse.quote(f['path'])}", method="DELETE", headers=gh_headers(),
                     payload={"message": f"outbox: sent {f['name']}", "sha": f["sha"], "branch": OUTBOX_REF})
            sent += 1
        except Exception as e:  # never break the relay because of the outbox
            print(f"outbox send failed for {it['name']}: {e}")
    return sent


def main():
    if not CHATS:
        raise SystemExit("TELEGRAM_CHAT_ID is empty")

    tf_from = os.environ.get("TEST_FORWARD_FROM", "").strip()
    tf_id = os.environ.get("TEST_FORWARD_ID", "").strip()
    if tf_from and tf_id:
        n = forward_all(int(tf_from), int(tf_id))
        print(json.dumps({"test_forward": True, "sent_to": n}))
        return

    try:
        print(json.dumps({"outbox_sent": process_outbox()}))
    except Exception as e:
        print(f"outbox error: {e}")

    allowed = set(CHATS)
    offset, sha = load_offset()
    params = {"timeout": 20, "allowed_updates": ["message"]}
    if offset:
        params["offset"] = offset + 1
    updates = tg("getUpdates", params, timeout=40)

    new_offset = offset
    forwarded = skipped = 0
    for u in updates:
        new_offset = max(new_offset, int(u["update_id"]))
        m = u.get("message") or {}
        chat_id = str(m.get("chat", {}).get("id", ""))
        has_media = ("video" in m) or ("document" in m)
        if chat_id in allowed and has_media:
            forwarded += forward_all(m["chat"]["id"], m["message_id"])
        else:
            skipped += 1

    if new_offset != offset or sha is None:
        save_offset(new_offset, sha)
    print(json.dumps({
        "updates": len(updates),
        "forwarded": forwarded,
        "skipped": skipped,
        "offset": new_offset,
    }))


if __name__ == "__main__":
    main()
