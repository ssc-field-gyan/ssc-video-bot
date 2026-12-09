#!/bin/bash
# usage: tools/host_video.sh <file.mp4> [published_name.mp4]
# pushes the file to the post-media branch and prints its public raw URL (used by Instagram/Facebook/Telegram)
set -e; F=$(realpath "$1"); N=${2:-$(basename "$F")}; REPO=$(git -C "$(dirname "$0")" rev-parse --show-toplevel)
W=/tmp/w_post-media
if [ ! -d $W/.git ] && [ ! -f $W/.git ]; then git -C "$REPO" fetch -q origin +refs/heads/post-media:refs/remotes/origin/post-media && git -C "$REPO" worktree add -f $W origin/post-media -B post-media >/dev/null; fi
cd $W && git pull -q --rebase origin post-media || true
cp "$F" "$W/$N" && git add "$N" && (git commit -q -m "post-media: $N" || true) && git push -q origin HEAD:post-media
echo "https://raw.githubusercontent.com/ssc-field-gyan/ssc-video-bot/post-media/$N"
