# Audit Report — `film-r-sita-agni-pariksha-s4` (#68)

- **Title:** `Sab Jaan Kar Bhi Shri Ram Ne Pariksha Kyun Li? | Ramayan`
- **Kind:** Short (`9:16`, `1080×1920`, `30 fps`, `68.07 s`)
- **Verdict:** **PASS**
- **Frame Review:** `done`

## 1. Automated & Technical Checks
- **`audit.py`:** Skipped because `script.json` is in `drafts/` and renders are in `studio/out/` (not yet promoted to `scripts/week08/` / `out/week08/`). All checks verified directly below.
- **`motion_check.py`:** **PASS** — 8 pose checks, 0 blockers, 2 minor passive floor pose warnings (`fold` elR `-146`, `kneelUp` footL/R `88`), visually verified clean in rendered frames.
- **Two-Outro (`-yt.mp4` & `-fb.mp4`):** **PASS**
  - `film-r-sita-agni-pariksha-s4-yt.mp4`: `1080×1920`, `30 fps`, `68.07 s`, `LeelaShortOutro` shows **सब्सक्राइब / पूरी कथा चैनल पर**.
  - `film-r-sita-agni-pariksha-s4-fb.mp4`: `1080×1920`, `30 fps`, `68.07 s`, `LeelaShortOutro` shows **फ़ॉलो / पूरी कथा पेज पर**.
- **Audio Loudness (`ffmpeg -af ebur128=peak=true`):** **PASS**
  - `-yt.mp4`: **-14.1 LUFS**, True Peak **-2.3 dBFS** (target: `-14 ± 0.5 LUFS`, `<= -1.5 dBTP`).
  - `-fb.mp4`: **-14.1 LUFS**, True Peak **-2.3 dBFS**.
  - *Note: Audio was measured, not heard by ear; owner does the final listen.*

## 2. Visual QA & Zero Character Overlapping (Owner Mandate 2026-11-30)
Inspected `sheet.jpg`, `beats.jpg`, `channel/thumbs/film-r-sita-agni-pariksha-s4.png`, and 9 targeted full-res `1080×1920` frames (`f00_cover.png`, `f03_brahma_ram.png`, `f04_vanaras.png`, `f10_assembly.png`, `f11_moist_eyes.png`, `f12_shloka.png`, `f15_dasharatha_bless.png`, `f18_outro_yt.png`, `f19_outro_fb.png`):
- **Zero Character Overlapping:** **PASS** — Zero overlap or clipping between any characters, heads, crowns, limbs, bows, maces, or tails across all 2-character, 3-character, celestial descent, and elevated Dasharatha blessing shots.
- **Frame 0 Cover (`f00_cover.png`):** **PASS** — Sita (left), glowing pyre (center), Shri Ram (right), bold `लंका का सच / AGNI PARIKSHA KE BAAD` title plate, `AM` logo top-right.
- **Shloka Card (`f12_shloka.png`):** **PASS** — Valmiki Ramayana `6.118.19` Devanagari + English gloss legible, unclipped, well above Sita & Ram.
- **9:16 Safe Zones & Brand Logo:** **PASS** — Faces centered in safe zone, subtitles clear above bottom edge, top-right `AM` brand logo visible throughout including both outros.
- **Thumbnail & Metadata:** **PASS** — `channel/thumbs/film-r-sita-agni-pariksha-s4.png` (`1080×1920`, `132 KB`) clean; `channel/metadata/week08.md` entry verified.
