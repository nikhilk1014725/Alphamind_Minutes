# Audit: `film-r-sita-agni-pariksha` (#64)

- **Verdict:** `FAIL` (1 blocker: `length` < 480s; all visual, overlap, loudness, two-outro, and thumbnail checks PASS)
- **Frame Review:** `done`
- **Audited At:** 2026-11-30T08:43:00+05:30

## Summary & Measurements
- **Format:** `1920x1080`, `30 fps` (both `-yt.mp4` and `-fb.mp4` exist and match)
- **Duration:** `375.20 s` (`6 min 15.2 s`) — **BLOCKER** (under `480.0 s` film minimum)
- **Loudness (`ffmpeg -af ebur128=peak=true`):**
  - `-yt.mp4`: `-14.3 LUFS`, True Peak `-2.3 dBFS` (PASS, within `-14 ± 0.5 LUFS` and `<= -1.5 dBTP`)
  - `-fb.mp4`: `-14.3 LUFS`, True Peak `-2.3 dBFS` (PASS)
  - *Note: Audio was measured, not heard by ear; owner does the final listen.*
- **Speech Pace:** `1011` words, `~169.0 wpm` total (`~181.4 wpm` speech-only) — faster than `138-146 wpm` target.
- **Motion Check (`motion_check.py`):** `PASS` (24 pose checks, 0 blockers, 4 passive-pose warnings).
- **Character Overlapping Check:** **PASS (ZERO overlaps)** — inspected `sheet.jpg` (48 frames), `beats.jpg` (25 key frames), and 12 targeted full-res frames (`01.01` Frame 0, `01.05`, `05.03`, `06.05`, `07.01` Sita in pyre, `08.01` 4 gods, `08.06` Agni Dev rising, `09.01` Agni + Sita + Ram, `10.05`, `10.08` Dasharatha blessing, `12.02` Lav + Kush + Ashva, `12.03` `-yt` & `-fb` outros). No two characters/creatures overlap or clip bodies, heads, limbs, or faces.
- **Opening & Outro:** Frame 0 opens mid-action with `"भाग 64 · पिछली कथा: रावण के 4 श्राप"` chip; Shloka 6.116.6 lands after hook (~18.5s); `-yt.mp4` ends with `सब्सक्राइब` badge, `-fb.mp4` ends with `फ़ॉलो` badge; AM brand logo visible top-right throughout including outro.
- **Thumbnail & Metadata:** `channel/thumbs/film-r-sita-agni-pariksha.png` (`997 KB`, `"LANKA KI CHITA"`, 3-character face-off, zero overlap) and `channel/metadata/week08.md` entry verified.

## Issues
1. **[BLOCKER | `length` | `voice`]** Duration `375.2s` is under `480.0s` (8 min) minimum for `film` because Knox spoke fast (`~169 wpm` total / `~181.4 wpm` speech). Slow narration via `voice_speed.py` or add beats to reach `>= 480s` (unless owner explicitly waives length for this render).
2. **[WARN | `speech-pace` | `voice`]** `169.0 wpm` total / `181.4 wpm` speech vs `138-146 wpm` target.
3. **[WARN | `caption-contrast` | `caption` | `187.8s` (`06.05`)]** English gloss over bright gold `divine` sky is slightly faint.
4. **[WARN | `pose-limits` | `scene`]** 4 passive-pose joint warnings from `motion_check.py` (`fold` `elR -146`, `kneelUp` `footL/R 88`).
