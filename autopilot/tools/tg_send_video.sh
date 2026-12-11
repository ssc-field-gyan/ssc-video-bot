#!/bin/bash
# usage: tools/tg_send_video.sh items.json
#   items.json = [{"chat_id": "...", "video_url": "https://raw.githubusercontent.com/.../post-media/X.mp4", "caption": "..."}]
# Sends PLAYABLE videos to Telegram (owner 2026-12-11: "Hd quality ke sath normal video v bhej de").
# Goes through the tg-inbox-run GitHub Action (bot token secret GF_STUDIO_BOT_TOKEN), because the Zapier
# telegram_send_video code action has no token (404). File must be <= 20 MB (Telegram URL limit).
# Prints the result line per item from sent.json on branch tg-inbox.
set -e; ITEMS=$(realpath "$1"); REPO=$(git -C "$(dirname "$0")" rev-parse --show-toplevel)
BATCH="b$(date +%s)"
W=/tmp/tgrun; rm -rf $W; git -C "$REPO" worktree prune
git -C "$REPO" fetch -q origin +refs/heads/tg-inbox-run:refs/remotes/origin/tg-inbox-run
git -C "$REPO" worktree add -f $W origin/tg-inbox-run -B tg-inbox-run >/dev/null 2>&1 || true
python3 -c "import json,sys; json.dump({'batch':'$BATCH','items':json.load(open('$ITEMS'))}, open('$W/send.json','w'), ensure_ascii=False, indent=1)"
cd $W && date -u > ping.txt && git add send.json ping.txt && git commit -q -m "send $BATCH" && git push -q origin HEAD:tg-inbox-run
for i in $(seq 1 40); do sleep 8
  git -C "$REPO" fetch -q origin +refs/heads/tg-inbox:refs/remotes/origin/tg-inbox 2>/dev/null || continue
  OUT=$(git -C "$REPO" show origin/tg-inbox:sent.json 2>/dev/null | python3 -c "
import json,sys
for b in json.load(sys.stdin):
  if b['batch']=='$BATCH':
    for r in b['results']: print(json.dumps(r))
" 2>/dev/null || true)
  [ -n "$OUT" ] && { echo "$OUT"; exit 0; }
done
echo "TIMEOUT: batch $BATCH not confirmed (check Actions run of tg-inbox-run)"; exit 1
