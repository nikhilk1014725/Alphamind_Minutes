# Voice playbook: which line gets which tone

Owner job, 2026-11-18. Built from a measured study of 3 Maya Effects films (Sage kicks Vishnu, Ravana/Mandodari, Kakabhushundi) and our Vibhishana film, using `~/.claude-tools/voice-analyze/analyze.py`. Numbers: `channel/creative/maya-study-2026-11-18/voice-analysis.md`.
Used by: the scripter and main chat when writing film or Short scripts, and by whoever builds the Gemini Knox voice. Voice stays **Gemini Knox only** (PRINCIPLES rule 29/36). We learn the *pattern*, never copy Maya's lines.

## 1. The pattern in one picture

A Maya film is **one warm storyteller** who speaks most of the time in an even, warm voice, and changes colour only at a few kinds of lines:

| Share of lines (Maya, 3 films) | Tone |
|---|---|
| ~70% | **calm** storytelling (the backbone) |
| 12-14% | **soft**: low, quiet, slow (grief, silence, the gods' gentleness, consequences) |
| 20-27% of lines have **dramatic** melody: wide pitch swing on peaks, twists, wonder |
| 3-8% | **character** voice: a person speaks; pitch jumps up 40-90% (150-290 Hz vs 105-120 Hz narration) |
| 2-4 per film | **chant**: verse recited on one note (pitch range only 2-4 semitones) |

Measured gap to close (Knox in Vibhishana vs Maya):
- Melody per sentence: **7.3 semitones vs 9.9-10.5**. Knox must move more up and down, like a grandparent telling a story.
- First 30 s melody: **5.3 vs 9.4-10.1**. The opening must be the most alive part, not the flattest.
- Long pauses over 1 s: **7 vs 1-3**. Keep the story moving; pauses only at the few places listed below.
- Speed is fine: 124 vs 128-134 words/min. Target **125-135 wpm** in films, **130-140** in Shorts.

## 2. Line type → tone tag

Every script line gets one tag in its `"gv"` field. Untagged = calm.

| Line type | How to spot it | Tag (`gv`) | How it sounds |
|---|---|---|---|
| Opening verse, quoted verse, verse recalled at the end | Sanskrit/Awadhi shloka with `"chant": true` | `en-us-knox~chant` | One reciting note, slow, steady (range 2-4 st). Real chant preferred (rule 29) |
| Hook claim (the shocking fact) | First 1-3 lines after the chant | `en-us-knox~dramatic` | Wide melody, firm, the "can you believe it" line |
| Hook questions | "पर क्यों?", "कैसे?" right after the hook | `en-us-knox~dramatic` | Heated but **level**: do not lift the end like a real question. The teller knows the answer |
| Scene-setting fragment | Place or time alone: "लंका का युद्धक्षेत्र।", "तीसरा दिन।" | `en-us-knox~soft` | Short, slow, low, a breath after it |
| Normal storytelling | Who did what, sources ("पुराण कहता है", "कहते हैं") | `en-us-knox` (calm) | Warm, steady, matter-of-fact |
| Rising action / chase | Fast events, "दौड़ते-दौड़ते", battle lists | `en-us-knox~dramatic` | Quicker, more energy |
| Peak moment (the blow, the reveal) | Short sentence, 4-8 words, the turning point | `en-us-knox~dramatic` | Highest energy and pitch in the chapter |
| Right after the peak | Consequence: "धरती पर रक्त बहने लगा।" | `en-us-knox~soft` | Drop straight to low and quiet. **Peak → soft is the signature move** |
| Grief, silence, someone dying | "वह चुप रहा।", "प्राण निकल गए।" | `en-us-knox~soft` | Low (70-100 Hz in Maya), slow, **fully voiced, NOT a whisper** (lesson in section 5) |
| A god's calm or a blessing | "शिव मुस्कुराए।", boons, forgiveness | `en-us-knox~soft` | Gentle, smiling, slow |
| Wonder / scale | "करोड़ों सूरज, अनगिनत ब्रह्मांड", big numbers | `en-us-knox~dramatic` | Slow AND wide melody: awe, not shouting |
| Character speaks: anger, curse, command | Quoted speech of an angry sage, a king, a demon | `en-us-knox~character` | Acted: higher, sharper, intense |
| Character speaks: tender, wise, last words | Quoted speech of a dying hero, a mother, a teacher | `en-us-knox~soft` | Low, close, sincere |
| Talking to the viewer | "पर ध्यान दीजिए…", "सोचिए…" | `en-us-knox~dramatic` | Raised, leaning in |
| Chapter-end handoff question | Last line of a chapter (rule 30) | `en-us-knox~dramatic` | Level, weighty, then the one allowed pause |
| Moral / closing truth | "उसे अंधेरे ने नहीं, अहंकार ने हराया।" | `en-us-knox~dramatic` | Strong, raised, slow; the line people remember |
| Circle back to the opening image | Last story line repeats the hook picture | `en-us-knox~dramatic` | Same colour as the hook |
| Subscribe / outro | Very last line | `en-us-knox~soft` | Soft, slow, short, friendly |

## 3. Rhythm rules for the writer

1. **Calm is the bed, colour is the spice.** Aim for about 65-70% calm, 12-18% soft, 15-20% dramatic, 3-8% character lines in a film. A script that is "dramatic" everywhere sounds flat again.
2. **Write the drop.** After every peak line, write one short consequence line for soft. Example: "बाण छूटा।" (dramatic) → "और दस सिर एक साथ झुक गए।" (soft).
3. **Scene-set with a fragment.** Open each new place with 2-4 words alone on one line ("लंका। आधी रात।"), tagged soft.
4. **Short lines carry the weight.** Peaks are 4-8 words. Long lines (15+ words) are calm storytelling.
5. **Questions are statements with heat.** Write them so they can be read level: "पर रावण ने उस दिन क्या माँगा?" not a chain of three questions.
6. **Dialogue gets its own line** and a speaker the viewer already knows. Angry → character; tender → soft.
7. **Pauses only at:** after the chant, after the hook questions, at a chapter-end handoff, after a death line. Everywhere else `pause_after` ≤ 0.4 s.
8. **One line = one whole sentence** (rule 36). Never split a sentence across two tags; if half of it needs to be soft, write two sentences.

## 4. Generating the voice (Gemini Knox)

Copy this `gstyles` block into the script JSON. One Gemini request per tag used (free tier ≈ 10 requests/day), so a 30 s teaser with 4 tags costs 4 requests; a film costs 5-6.

```json
"gstyles": {
  "en-us-knox": "A warm Hindi storyteller telling a sacred old story to a family at night. Steady, clear and intimate, with a gentle natural rise and fall in every sentence, like a grandparent who loves this story. Never flat, never theatrical. Speak in Hindi.",
  "en-us-knox~soft": "Soft, low and slow, close to the listener, with a warm, fully voiced tone (NOT a whisper): the voice drops lower and quieter, heavy with feeling, for grief, silence, a gentle god or a last breath. Unhurried, with the end of each sentence sinking down. Speak in Hindi.",
  "en-us-knox~dramatic": "A gripping storyteller at the most exciting moment: strong, vivid and alive, with a wide rise and fall in pitch and clear emphasis on the key word. Awe and urgency, never shouting. Questions are said firmly and level, because the teller knows the answer. Speak in Hindi.",
  "en-us-knox~character": "Act the quoted words of a character in the story with real emotion (describe WHO speaks and HOW, e.g. an angry sage cursing, a calm prince giving an order). Clearly different from the narrator: higher, firmer, strong stress on key words, wide rise and fall. Not too fast. Speak in Hindi.",
  "en-us-knox~chant": "Recite this Sanskrit verse in correct classical Sanskrit pronunciation, slowly, in a resonant devotional chanting tone, like a pandit reciting a shloka at the start of a prayer, with a steady rising and falling cadence."
}
```

Build (PRINCIPLES rule 36, never piece-per-line):
1. `python3 channel/tools/build_voice.py channel/scripts/<id>.json --engine gemini` (one request per tag; cached by text+style, re-runs are free).
2. `ALIGN=1 python3 channel/tools/build_voice.py channel/scripts/<id>.json --engine gemini` (Whisper line times, no request).
3. `python3 channel/tools/voice_continuous.py <id> <id> channel/scripts/<id>.json` (cuts only at tag changes).
4. `python3 channel/tools/voice_speed.py <id> 1.1` (owner, 2026-11-18: Knox at 129 wpm sounded slow and boring; speech 1.1x, chants 1.0x, timeline remapped, 1x backup kept, no Gemini request). Then `make_srt.py` again.

## 5. Check after every voice build

Run `uv run --project ~/.claude-tools/voice-analyze ~/.claude-tools/voice-analyze/analyze.py channel/studio/public/<id>/voice.wav --lang hi` and compare:

| Measure | Target (Maya films) | Knox Vibhishana (before this playbook) |
|---|---|---|
| Pitch range per sentence (median) | ≥ 9.5 semitones | 7.3 |
| Range in first 30 s | ≥ 9 | 5.3 |
| Soft lines | 12-18% | 20% |
| Long pauses > 1 s | ≤ 3 per film | 7 |
| Words/min (after `voice_speed.py`) | 138-146 (owner 2026-11-18; Knox raw ≈ 129) | 124 |

**Lesson from the first test (teaser, 2026-11-18):** "almost a whisper" made Knox actually whisper (only 11 of 162 pitch frames voiced on a soft line). Soft must say "fully voiced, NOT a whisper". Write the character style per film: who speaks and how.

Also check by ear: every tag change, the first 30 s, and every peak → soft drop. If a soft line sounds like calm, or dramatic sounds like shouting, change that tag's style text and rebuild only that group (the others stay cached).

## 6. Every film's order: hook → last time → story → next time → voiced outro (owner, 2026-11-18; intro dropped by the owner)

**Changed 2026-11-29 (owner, PRINCIPLES 73-74):** the "last time" line may be the recap hook at 0:03-0:12 (≤ 20 words, `~dramatic` or `calm`, it ends on today's question). The outro has two versions: YouTube = shared lines 01+02 (Short 03), Facebook/Instagram = 01+04 (Short 05, "फ़ॉलो"). Lines 04-05 are built once, then reused like 01-03.
| Part | Length | What is said | Tag |
|---|---|---|---|
| Hook (`"part": "hook"`) | film 30-45 s / Short 8 s | film (owner, 2026-11-28): picture/shock with the title's question by 0:10, then the shloka, contradiction, 1-3 questions (older films: shloka first; `maya-script-bible.md` B); Short: the ≤ 12-word claim first, shloka right after | `~chant`, `~dramatic`, `~soft` |
| Last time (`"part": "prev"`) | 1-2 sentences, ≤ 12 s; never in the first 60 s (owner, 2026-11-28: later, or folded in briefly after the story has started) | "पिछली कथा में हमने देखा…" + one line that links it to today's story | calm (warm, like reminding a friend) |
| Story | 8-12 min | chapters as in sections 2-3 | as above |
| Next time (`"part": "next"`) | 2 sentences, ≤ 12 s | "अगली कथा में…" + the next story's hook as a question | first sentence `~dramatic`, last `~soft` |
| Outro | ~15 s | shared Knox outro voice (`studio/public/leela-outro/voice.wav`, lines 01-02, built once from `scripts/leela-outro.json`, never regenerated): "…लाइक कीजिए… शेयर कीजिए… सब्सक्राइब कीजिए, और कमेंट में लिखिए अगली कथा किसकी हो"; icons light up on each word | `~outro` |

- The "last time" line names the previous video in our channel order (`ideas/epic-stories.md`); the very first video of a series says "आज से शुरू होती है…" instead.
- The "next time" line must promise something the next video really opens with (same as its hook).
- **Shloka is required in every film and every Short** (only teasers may skip it): a verse from the source text, `"chant": true`, source in `"cap"`.
- Shorts: no "last time" line; the shloka comes after the hook (never the first sound). The story ends on a mirror line that reuses line 1's key noun (`~soft` or `~dramatic`), then the 4.5 s `LeelaShortOutro` with the shared Knox line 03 "लाइक, शेयर और सब्सक्राइब कीजिए, पूरी कथा चैनल पर है".

## 7. Maya 51-video re-study (owner, 2026-11-28) — new baseline; wins over the 3-film numbers above
Source: `channel/creative/maya-study-2026-11-28/voice-analysis.md` (12 narrated films + 33 Shorts; hymns, 2025 AI films and two very short teasers left out) and `channel/creative/maya-study-2026-11-28/deep-checks.md` (music).
| Measure | Maya films | Maya Shorts | 3-film study (2026-11-18) |
|---|---|---|---|
| Voice pitch | 114 Hz | 115 Hz | 112-114 Hz |
| Pitch range per line | 10.2 semitones | 9.7 | 9.9-10.5 |
| Pitch range whole file | 13.3 | 11.7 | 12.9-14.2 |
| Words/min | 125 | 133 | 128-134 |
| Pauses > 1 s | 1.5 per film | 0 | 1-3 |
| Loudness spread (p10-p90) | 2.7 dB | 2.3 dB | — |
| Soft / intense lines | 11% / 3% | 10% / 0% | 12-14% / 3-4% |
| Flat / dramatic lines | 26% / 27% | 26% / 25% | 26-30% / 22-27% |
Rules that follow:
1. **Light and shade by melody, not loudness.** Tag Knox `~dramatic` (wide melody) where you might reach for intense; keep intense to 0-3% of lines (character anger/curse only). Loudness spread stays small (2-3 dB).
2. **Shorts never stop:** no pause over 1 s; films at most 1-2.
3. **Pictures change in the breath:** a clean sentence stop gives a pause the editor uses for the visual beat (Maya: 35% of film lines and 63% of Short lines after a > 0.6 s pause start with a picture change). Do not cut pauses so short that no beat fits.
4. **Intense lines get one big continuous visual move** (motion 13.8 vs 5.8, fewer separate beats 1.6 vs 1.9 per 10 s); soft lines keep gentle motion (2.1 beats per 10 s), never a dead freeze.
5. **Music under the voice:** voice from 0:00 (no music intro); quiet strings-led bed that never stops and rises about 8-10 dB in pauses; at most one sound hit every 20-30 s, on a picture change.

## 8. Female voice for shlokas and female characters (owner, 2026-11-30; PRINCIPLES 76-77)
Updated by the owner the same day (the first version said "Kush lines"; the correct rule is below).
- **Who gets the female voice:** every line spoken by a female character in the story (Sita, Mandodari, Surpanakha, Urmila, Tara and any other woman), including a shloka (`"chant": true`) that she speaks, and the explanation lines right after that shloka. A shloka spoken by a male character or by the narrator stays Knox, with its explanation. The narrator is always Knox (male). Male characters keep the Knox line as before, never the female voice. Each line plays once (PRINCIPLES 79).
- **Voice:** Gemini library voice `achernar` (female, soft, calm, higher pitch; `tools/gemini_voices.py`). Tone follows the line tag, not the speaker: `~chant` (very slow devotional recitation), `~calm`, `~soft`, `~dramatic`, `~character` (the quoted speech style of the script's `gstyles`).
- **Speaker map:** `channel/scripts/voice-speakers/<id>.json`, one entry per shloka and per character line: `female` or `male` / `narrator`. Written by reading the line and its `see` picture note; a line with no entry blocks the build.
- **Build:** `python3 channel/tools/shloka_revoice.py <id>` (one Gemini request per tag group: female-spoken chants and female character lines; cached; the Whisper alignment splits the reply; Knox narration is copied, not regenerated). It writes `studio/public/<id>-voice-pre-shloka-backup/` once and always splices from that backup.
- **Pace:** the shloka is recited slowly (about 0.8-1.5 s per word in `achernar~chant`); the card holds 0.42 s per word at least (PRINCIPLES 76). Check the seconds per word and report them.
- **Check:** `tools/shloka_check.py <id>`; after the splice, `tools/make_film_audio.py <id> <cues.json>` so the music and sound cues follow the new times.

## 9. Gemini quota (owner, 2026-11-30; PRINCIPLES 78)
Gemini gives about 10 requests a day. Long films reuse nearly the same script, so: reuse the cache for every line with the same text, voice and tone; request only changed lines, batched into one call per tag group; generate shloka and female-character lines once per voice name (`achernar`) and reuse them; never regenerate Knox narration without the owner's yes. Count the requests a run needs and report the number before starting; if the budget is short, stop and tell the owner. A fall-back to `gemini-3.8-flash-lite-tts` is listed in the report because the voice may differ.
