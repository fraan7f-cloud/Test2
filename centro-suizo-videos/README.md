# Centro Suizo – videos con cierre de marca

Remotion project that restyles the narrated jewelry videos for Centro Suizo:

- Sources upscaled to 1080×1920 (`scripts/prep.sh`); the J&E watermark is removed from `e22c172c`.
- The main clip gets smooth push-ins synced to every narration sentence, a slow drift, light sweeps and gold bokeh.
- The video is cut before any old branding card, then transitions into an animated Centro Suizo end card:
  a headline, the logo at the end, and the Arica / Iquique addresses revealed as the voice says them.
  It never says "compra y venta de oro".
- The closing voice uses the ElevenLabs cloned voice "Narraccion" (`scripts/gen_vo.py`); the music and SFX are also from ElevenLabs.

## Rebuild
```bash
scripts/prep.sh <folder with original mp4s>   # -> public/src (not committed)
python3 scripts/gen_vo.py public/vo           # needs ElevenLabs access
python3 scripts/build_data.py                 # -> src/data.json (beats, cut points)
scripts/render_all.sh [id]                    # -> out/
```
CTA texts and cut points are in `src/videos.json`.
