# Audit Report: `film-r-sita-agni-pariksha-s1` (#65 — Short, 9:16)

- **Verdict:** `PASS` (0 Blockers, 2 Warnings)
- **Frame Review:** `done` (`sheet.jpg`, `beats.jpg`, `frame0.png`, `beat_04.png`, `beat_05.png`, `outro_yt.png`, `outro_fb.png`, `thumbs/film-r-sita-agni-pariksha-s1.png`)
- **Specs:** `1080x1920`, `30 fps`, `72.13 s`
- **Two-Outros:** PASS (`-yt.mp4` Subscribe / चैनल पर, `-fb.mp4` Follow / पेज पर)
- **Loudness (measured, not heard by ear):**
  - `-yt.mp4`: `-14.3 LUFS`, True Peak `-2.5 dBFS` (PASS)
  - `-fb.mp4`: `-14.4 LUFS`, True Peak `-2.4 dBFS` (PASS)

## Zero Character Overlapping Check (2026-11-30 Mandate)
- **PASS — ZERO overlapping across all 18 beats and Frame 0:**
  - `beat_04.png` (`02.01`, `12.3 s`): All 4 vanaras (`hanuman`, `sugriva`, `angada`, `jambavan`) are cleanly separated with clear air gaps; zero gada/tail/hand/face clipping.
  - `beat_05.png` (`02.02`, `14.7 s`): `sita` (left), `rama` (right), and the 2 background vanaras (`sugriva`, `hanuman`) in the center gap are completely separated with zero overlapping.
  - `frame0.png`, `beats.jpg`, `sheet.jpg`: All multi-character shots (`01.01`, `02.04`, `02.05`, `02.06`, `03.02`, `04.01`) and `Fire` shots (`03.07`, `04.01`) have clean spacing and grounded poses.

## Warnings
1. **`runtime` (`72.13 s`):** Under `auditor.md` Short target (`85–98 s`), acceptable for tight pacing.
2. **`motion-check` (`01.02`, `02.05`):** `0 blockers`, 2 passive-pose warnings (`fold` elR -146, `kneelUp` footL/R 88); visually verified clean in `beats.jpg`.

## Passed Checks
- **Frame 0 Cover (`01.01`):** Main trio + sandalwood logs + `चिता सजाओ लक्ष्मण` title legible on mute.
- **9:16 Safe Zones & Shloka (`02.05`):** Subtitles cleanly above bottom margin (`>= 260 px`); Devanagari Shloka `6.116.18` + English gloss legible above characters.
- **Brand Logo:** `AM` logo visible top-right throughout, including `-yt` and `-fb` outros.
- **Thumbnail:** `channel/thumbs/film-r-sita-agni-pariksha-s1.png` (`158 KB`, 9:16) clean and readable.
- **Not Checked:** Audio voice quality by ear (measured via `ebur128` only; owner does final listen).
