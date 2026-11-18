# Voice analysis: Maya narrator vs our Knox — 2026-11-18

Tool: `~/.claude-tools/voice-analyze/analyze.py` (local whisper + Praat pitch/loudness). Measured on the final mixed audio, so music under the voice blurs pitch a little. Labels are relative to the same speaker in the same file.

| File | Voice pitch (Hz) | Pitch range per sentence (semitones) | Range whole film | Words/min | Soft / intense lines | Flat / dramatic lines | Pauses >1 s | First 30 s range |
|---|---|---|---|---|---|---|---|---|
| Maya: Sage kicks Vishnu | 114 | 10.5 | 12.9 | 134 | 12% / 4% | 30% / 22% | 1 | 9.4 |
| Maya: Mandodari | 112 | 9.9 | 14.2 | 128 | 12% / 3% | 26% / 25% | 3 | 10.1 |
| Maya: Kakabhushundi | 113 | 9.9 | 13.2 | 129 | 14% / 3% | 29% / 27% | 2 | 2.0 (chant) |
| **Our Vibhishana (Knox)** | **90** | **7.3** | **10.2** | 124 | 20% / 8% | 29% / 33% | **7** | **5.3** |
| Maya Short: Hanuman at the door | 106 | 9.1 | 9.2 | 80 (unreliable, music) | 8% / 0% | 8% / 23% | 0 | 8.5 |
| Our Indrajit Short 1 (Knox) | 107 | 8.4 | 9.3 | 148 | 0% / 0% | 27% / 18% | 0 | 8.1 |

## Findings
1. **Maya's voice "sings" more.** Each sentence moves about 10 semitones vs Knox 7.3 (about 40% more up-and-down). Across the film 13-14 vs 10.2.
2. **Knox sits lower.** 90 Hz vs Maya's 112 Hz (about 4 semitones deeper). Deep + narrow range = heavy, serious, less storyteller-warm.
3. **Same narrator in all 3 Maya films** (112-114 Hz every time): one steady, warm male storyteller voice. That is part of the brand.
4. **Our opening is flatter.** First 30 s pitch range: Vibhishana 5.3 vs Maya 9.4-10.1 (Kakabhushundi 2.0 is the chant itself).
5. **Questions:** Knox rises +2.7 semitones on question lines (sounds like asking). Maya stays level (-0.5 to +0.9): asks like a storyteller who knows the answer. Small sample (Maya 6 questions, ours 8).
6. **More stops in ours:** 7 pauses over 1 s vs 1-3 in Maya. Matches the earlier silence finding.
7. **Speed matches in films** (124 vs 128-134 wpm). Our Short is fast at 148 wpm; Maya Short number is unreliable.
8. **Our Short is very even:** loudness spread 0.9 dB, no soft or intense lines. Little light and shade.

## Not checked
- Emotion words (sad, angry, awe) are not measured: the tool gives energy, melody and pace only.
- Music was not removed first; separating voice from music (Demucs) would make pitch cleaner.
- Only 3 Maya films, 1 Maya Short, 1 of our films, 1 of our Shorts.
