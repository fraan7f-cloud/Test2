import json, base64, sys, urllib.request, os
VOICE = "wfSjSFqe7lctItyuC3Uq"  # "Narraccion" (cloned)
OUT = sys.argv[1]
ADDR = (" Visítanos en Arica: Galería Dieciocho de Septiembre, local tres, y Arturo Prat cuatrocientos setenta y ocho."
        " Y en Iquique: Almirante Latorre setecientos ocho.")
LINES = json.load(open(os.path.join(os.path.dirname(__file__), "..", "src", "videos.json")))
os.makedirs(OUT, exist_ok=True)
for v in LINES:
    if not v.get("cta"):
        continue
    text = v["cta"] + ADDR
    body = json.dumps({"text": text, "model_id": "eleven_multilingual_v2",
        "voice_settings": {"stability": 0.5, "similarity_boost": 0.85, "style": 0.25, "use_speaker_boost": True}}).encode()
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}/with-timestamps?output_format=mp3_44100_128",
        data=body, headers={"xi-api-key": "proxy-injected", "Content-Type": "application/json"})
    d = json.load(urllib.request.urlopen(req))
    open(f"{OUT}/vo_{v['id']}.mp3", "wb").write(base64.b64decode(d["audio_base64"]))
    a = d["alignment"]; chars = "".join(a["characters"])
    def t(word): return a["character_start_times_seconds"][chars.index(word)]
    meta = {"visitanos": t("Visítanos"), "iquique": t("Y en Iquique"), "end": a["character_end_times_seconds"][-1]}
    json.dump(meta, open(f"{OUT}/vo_{v['id']}.json", "w"))
    print(v["id"], meta)
