# AlphaMind toolkit (studio/src/kit + tools/)

Built 2026-10-31 from `~/Downloads/Claude Code + YouTube Shorts Guide.md` (code techniques only; no Higgsfield, no ElevenLabs). Plan and 14-day schedule: `channel/creative/upgrades-2026-10-31.md`.

**Rule of use:** every feature is OFF by default, so old videos render as before. Turn on **one per video** (one variable per test).

## Turn a feature on
In the script JSON (`channel/scripts/week*/<id>.json`, copied into `timeline.json` by `build_voice.py`):

```json
"features": {"sfx": true}
```

Or for one render only: `npx remotion render Short out.mp4 --concurrency=2 --props='{"id":"14-thu-kickstart","features":{"sfx":true}}'`

| Flag | What it does | Needs |
|---|---|---|
| `sfx: true` | sound effects under the voice: whoosh on scene change, pop when a card lands, sparkle on the end card, plus per-line `"sfx"` | `python3 tools/make_sfx.py` once |
| `sfxDb: -3` | all effects 3 dB quieter (levels are starting values; **tune by ear**) | |
| `frame0: true` | no yellow wipe over the first scene | |
| `camera: "push"\|"punch"\|"drift"` | automatic camera over the finished scene | |
| `ink: true` | outline every shape (retrofit, `InkAll`) | |
| `words: true` | caption highlight uses per-word times | `python3 tools/word_times.py <id>` |

Per-line sound effects, in the script line: `"sfx": [{"n":"boing","at":0.4}]` (seconds after the card lands), or `"sfx": false` for silence. Sounds: `whoosh swish pop plop thud ding click tick boing sparkle riser boom coin chime buzz` (`make_sfx.py --list`).

## Pieces for new cards and scenes (`import ... from './kit'`)
- `motion.ts`: `squashStretch` + `squashAbout` (anticipation, stretch, spring settle), `projectile` (real gravity arc), `shake` (sums of sines, never random), `breathe`, `tremble`, `popIn`, easings.
- `ink.tsx`: `<Ink>` (one outline weight for everything inside), `<InkAll>`, `<Shadow>` (contact shadow).
- `eyes.tsx`: `<Eyes mood look at>` for faces on objects (open, happy, scared, squint `> <`, smug, angry, sleepy, shut), blinking, pop-open overshoot; `<SweatDrop>`.
- `fx.tsx`: `<Poof>` (smoke/steam), `<Sparkle>`, `<SpeedLines>`, `<ImpactRing>`.
- `camera.tsx`: `<Cam2D keys>` flat camera over any scene; `<CameraRig keys>` + `<Layer z>` real 2.5D depth (near layers grow faster, `dof` blurs far layers); `shots.push/pull/pan/punch/cut/chain` build moves in one line; shake list.
- Preview all of it: open composition **KitDemo** in Remotion Studio (`npm run studio`).

## Tools (channel/tools)
- `make_sfx.py`: makes the sound pack (stdlib, under a second) into `studio/public/_sfx/`.
- `word_times.py <id>`: per-word caption times from the real voice (syllables placed on voiced sound, snapped to quiet dips). **Estimate, not exact alignment.**
- `pop_scan.py <video> --id <id>`: finds sudden jumps in a render and labels the expected ones (scene change, card pop). One ffmpeg, low resolution.

## Not done / known limits
- Sound levels were set by numbers, **not heard**. Listen once and adjust `sfxDb`.
- `frame0` removes the wipe only. The cast and cards still start at scale 0 and the first caption starts at 0.35 s, so frame 0 is still mostly empty (see upgrades file). Needs a follow-up in `cast.tsx` / `Example`.
- `audit.py` blocks anything not 1080x1920 at 30 fps: 60 fps / 4K need an owner rule first.
- New owner rules (outlines, SFX, 60 fps/4K, end card) are **proposed, not in `PRINCIPLES.md`**.

## Epic stories: use Epic Miniature instead of cards (2026-11-05)
Epic-story videos do not use the cards above. They use `src/epic/mini/` (see its README and PRINCIPLES rule 19).

