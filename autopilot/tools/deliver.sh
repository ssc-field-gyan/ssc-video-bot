#!/bin/bash
# usage: tools/deliver.sh factory/stories/<slug>/<Name>.mp4
# hosts the full video (for posting) and a small 720p copy (for Telegram preview); prints both URLs
set -e; F=$(realpath "$1"); D=$(dirname "$F"); N=$(basename "$F" .mp4)
SZ=$(stat -c %s "$F"); [ $SZ -gt 94000000 ] && { echo "too big: $SZ"; exit 1; }
ffmpeg -v error -y -i "$F" -vf scale=720:1280 -c:v libx264 -preset veryfast -crf 26 -maxrate 2.4M -bufsize 4.8M -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart "$D/${N}_tg.mp4"
H=$(dirname "$0")/host_video.sh
$H "$F" "$N.mp4" | tail -1
$H "$D/${N}_tg.mp4" "${N}_tg.mp4" | tail -1
