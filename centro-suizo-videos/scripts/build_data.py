import json, os, subprocess
from PIL import Image
R = os.path.join(os.path.dirname(__file__), "..")
# Gold logo from the white PNG
logo = Image.open(os.path.join(R, "public/logo_white.png")).convert("RGBA")
w, h = logo.size
grad = Image.new("RGBA", (w, h))
stops = [(0, (255, 236, 170)), (0.45, (232, 186, 92)), (0.7, (196, 140, 50)), (1, (250, 220, 140))]
px = grad.load()
for y in range(h):
    t = y / (h - 1)
    for i in range(len(stops) - 1):
        if stops[i][0] <= t <= stops[i + 1][0]:
            a, b = stops[i], stops[i + 1]; k = (t - a[0]) / (b[0] - a[0])
            c = tuple(int(a[1][j] + (b[1][j] - a[1][j]) * k) for j in range(3)); break
    for x in range(w): px[x, y] = c + (255,)
grad.putalpha(logo.getchannel("A"))
grad.save(os.path.join(R, "public/logo_gold.png"))

videos = json.load(open(os.path.join(R, "src/videos.json")))
out = []
for v in videos:
    vid = v["id"]
    dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", os.path.join(R, "public/src", vid + ".mp4")]))
    stt = json.load(open(os.path.join(R, "scripts/stt", vid + ".json")))
    words = [x for x in stt["words"] if x["type"] == "word"]
    last_end = words[-1]["end"]
    cut = v["cut"] if v["cut"] else min(last_end + 0.45, dur)
    beats = [words[0]["start"]]
    for a, b in zip(words, words[1:]):
        if a["text"].rstrip()[-1:] in ".?!:" and b["start"] - beats[-1] > 1.6:
            beats.append(b["start"])
    scenes = [float(s) for s in open(os.path.join(R, "scripts/stt", vid + ".txt")).read().split()]
    for s in scenes:
        if all(abs(s - b) > 1.2 for b in beats): beats.append(s)
    beats = sorted(b for b in beats if b < cut - 1.0)
    d = dict(v, duration=dur, cut=round(cut, 3), beats=[round(b, 3) for b in beats])
    if v.get("keepAudio"):
        # sync address reveals to the original narration
        txt = [w["text"].lower().strip(".,;:!?¿¡") for w in words]
        d["vo"] = {"visitanos": words[txt.index("visítanos")]["start"] - cut,
                   "iquique": words[txt.index("iquique") - 1]["start"] - cut,
                   "end": last_end - cut}
    elif v.get("cta"):
        d["vo"] = json.load(open(os.path.join(R, "public/vo", f"vo_{vid}.json")))
    out.append(d)
    print(vid, "dur", round(dur, 2), "cut", d["cut"], "beats", len(beats), d.get("vo"))
json.dump(out, open(os.path.join(R, "src/data.json"), "w"), ensure_ascii=False, indent=1)
