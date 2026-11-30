#!/bin/bash
# Upscale sources to 1080x1920 (lanczos + light sharpen); remove J&E watermark on e22c172c.
U="$1"; OUT="$(dirname "$0")/../public/src"
prep() {
  f="$1"; id=$(basename "$f" | cut -d- -f1); pre=""
  [ "$id" = "e22c172c" ] && pre="delogo=x=28:y=902:w=272:h=54,"
  ffmpeg -v error -y -i "$f" -vf "${pre}scale=1080:1920:flags=lanczos,unsharp=5:5:0.5:5:5:0,format=yuv420p" \
    -c:v libx264 -preset medium -crf 15 -r 30 -c:a aac -b:a 192k "$OUT/$id.mp4" && echo "done $id"
}
export -f prep; export OUT
ls "$U"/*.mp4 | xargs -P 4 -I{} bash -c 'prep "{}"'
