# Maya Effects voice — all 51 videos (2026-11-28)

Tool: `~/.claude-tools/voice-analyze/analyze.py` (local whisper large-v3-turbo + Praat), run on every video one at a time. Per-line output: `voice/<id>.json`. Audio tracks: `~/Movies/AlphaMind - Shorts/research/maya-effects/audio/<id>.opus`.
Measured on the final mix (music under the voice), so pitch is a little blurred. Labels (soft/intense, flat/dramatic, slow/rushed) are relative to the same file.
Left out of the medians below (not normal narration): 2 hymns (`Iv9Kv4DYPj0`, `v2TO8N4pUp0`), 2 old 2025 Varaha films (`o8PdM_SxCdw`, `9Ftgby7ZM-c`: mostly music + character lines, 7-30 wpm), 2 very short narrations (`vfAuFU9p6Ek`, `FbgOEMUtTpE`). So 12 films and 33 Shorts.

| Measure | Films (12) | Shorts (33) | 2026-11-18 study (3 films) | Our Knox (Vibhishana) |
|---|---|---|---|---|
| Voice pitch | 114 Hz | 115 Hz | 112-114 Hz | 90 Hz |
| Pitch range per line | 10.2 semitones | 9.7 | 9.9-10.5 | 7.3 |
| Pitch range whole file | 13.3 | 11.7 | 12.9-14.2 | 10.2 |
| Words per minute | 125 | 133 | 128-134 | 124 |
| Pauses over 1 s per video | 1.5 | 0 | 1-3 | 7 |
| Loudness spread (p10-p90) | 2.7 dB | 2.3 dB | — | — |
| Soft / intense lines | 11% / 3% | 10% / 0% | 12-14% / 3-4% | 20% / 8% |
| Flat / dramatic lines | 26% / 27% | 26% / 25% | 26-30% / 22-27% | 29% / 33% |
| Slow / rushed lines | 14% / 7% | 10% / 9% | — | — |

## What this means (plain words)
1. **Same narrator everywhere.** 114-115 Hz in films and Shorts, the same as on 2026-11-18. One warm male storyteller voice is the brand. Knox is still about 4 semitones lower and swings about 30% less.
2. **Shorts are a little faster and never stop.** 133 wpm vs 125 in films; zero pauses over 1 s in a Short.
3. **Light and shade comes from melody, not volume.** Only 2-3 dB spread; "intense" lines are rare (0-3%). About a quarter of lines are flat and a quarter dramatic: the voice moves by pitch, not by shouting.
4. **Pictures change on the breath.** A picture change lands within 0.6 s of a line start on 26% of film lines and 47% of Short lines; after a pause longer than 0.6 s that rises to 35% (films) and 63% (Shorts). The edit waits for the voice to breathe, then moves.
5. **Loud lines do not get more cuts.** Intense lines get fewer separate picture changes (films 1.6 per 10 s vs 1.9 normal) but nearly double the motion score (13.8 vs 5.8): one continuous big move (shake, push, blast) instead of many cuts. Soft lines get slightly more changes than normal lines (2.1 per 10 s): small gentle beats, not a frozen hold.
6. **Two older styles exist on the channel.** 2025 videos (Varaha 1-2, Ganesha vs Parashurama) and the hymns cut hard (8-14 hard cuts a minute vs 0.0-0.6 in the 2026 films) and carry little narration. Varaha Ch 1 still has 240k views. The 2026 standard is the narrated, dissolve-led style.

## Not checked
- Voice and music were not separated (no Demucs); pitch on music-heavy lines is less exact.
- Emotion words (sad, angry, awe) are not measured, only energy, melody and pace.
- Whisper Hindi spelling is rough (e.g. "विश्णू"); fine for timing, not for quoting.
