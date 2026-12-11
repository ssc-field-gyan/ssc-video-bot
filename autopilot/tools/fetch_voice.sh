#!/bin/bash
# usage: tools/fetch_voice.sh "<zapier file url from gemini_generate_audio>" <out.mp3|out.wav>
# The container cannot download Zapier's S3 files directly. A GitHub Action on branch fetch-audio
# downloads it and force-pushes it to branch voice-out as lw.mp3 (the bytes are whatever Gemini returned, usually WAV).
set -e; URL=$1; OUT=$(realpath -m "$2"); REPO=$(git -C "$(dirname "$0")" rev-parse --show-toplevel)
W=/tmp/fa
if [ ! -e $W/.git ]; then git -C "$REPO" fetch -q origin +refs/heads/fetch-audio:refs/remotes/origin/fetch-audio && git -C "$REPO" worktree add -f $W origin/fetch-audio -B fetch-audio >/dev/null; fi
git -C "$REPO" fetch -q origin +refs/heads/fetch-audio:refs/remotes/origin/fetch-audio; git -C $W reset -q --hard origin/fetch-audio
OLD=$(git -C "$REPO" ls-remote origin refs/heads/voice-out | cut -f1)
cd $W && printf '%s' "$URL" > url.txt && git add url.txt && git commit -q -m "fetch voice $(date +%s)" && git push -q origin HEAD:fetch-audio
for i in $(seq 1 40); do sleep 6; NEW=$(git -C "$REPO" ls-remote origin refs/heads/voice-out | cut -f1); [ "$NEW" != "$OLD" ] && break; done
[ "$NEW" == "$OLD" ] && { echo "voice fetch timed out"; exit 1; }
git -C "$REPO" fetch -q origin +refs/heads/voice-out:refs/remotes/origin/voice-out && git -C "$REPO" show origin/voice-out:lw.mp3 > "$OUT.raw"
# normalise whatever came back (wav/mp3) into the requested file
ffmpeg -v error -y -i "$OUT.raw" -ar 44100 -ac 1 "$OUT" && rm -f "$OUT.raw"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT"
