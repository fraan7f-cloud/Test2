#!/bin/bash
# Renders every composition to out/CentroSuizo_<title>.mp4
cd "$(dirname "$0")/.."
export REMOTION_BROWSER=${REMOTION_BROWSER:-/opt/pw-browsers/chromium_headless_shell}
mkdir -p out
python3 -c "
import json
for v in json.load(open('src/data.json')): print(v['id'], v['title'].replace(' ', '_').replace('(','').replace(')',''))
" | while read id title; do
  [ -n "$1" ] && [ "$1" != "$id" ] && continue
  echo "== $id $title"
  npx remotion render src/index.ts CS-$id "out/CentroSuizo_${title}.mp4" --codec=h264 --crf=17 --concurrency=4 --audio-bitrate=192k --log=error || echo "FAILED $id"
done
