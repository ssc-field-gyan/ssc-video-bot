#!/bin/bash
# Pull photo/video "post ..." messages from Telegram via the GitHub Action on branch tg-inbox-run
# (needs repo secret GF_STUDIO_BOT_TOKEN = the @gyanfield_priyanshu_bot token). Prints inbox items with status "new".
set -e; REPO=$(git -C "$(dirname "$0")" rev-parse --show-toplevel)
OLD=$(git -C "$REPO" ls-remote origin refs/heads/tg-inbox | cut -f1)
W=/tmp/tgrun; rm -rf $W; git -C "$REPO" worktree prune; git -C "$REPO" fetch -q origin +refs/heads/tg-inbox-run:refs/remotes/origin/tg-inbox-run
git -C "$REPO" worktree add -f $W origin/tg-inbox-run -B tg-inbox-run >/dev/null 2>&1 || true
cd $W && date -u > ping.txt && git add ping.txt && git commit -q -m "ping" && git push -q origin HEAD:tg-inbox-run
for i in $(seq 1 30); do sleep 6; N2=$(git -C "$REPO" ls-remote origin refs/heads/tg-inbox | cut -f1); [ "$N2" != "$OLD" ] && break; done
NEW=$(git -C "$REPO" ls-remote origin refs/heads/tg-inbox | cut -f1)
[ -z "$NEW" ] && { echo "NO_INBOX_YET (no media posts, or secret GF_STUDIO_BOT_TOKEN missing)"; exit 0; }
git -C "$REPO" fetch -q origin +refs/heads/tg-inbox:refs/remotes/origin/tg-inbox
git -C "$REPO" show origin/tg-inbox:inbox.json | python3 -c "import json,sys; [print(json.dumps(i,ensure_ascii=False)) for i in json.load(sys.stdin) if i.get('status')=='new']"
