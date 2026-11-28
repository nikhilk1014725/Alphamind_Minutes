# Maya study 2026-11-28 — the five extra checks

Owner asked to check the five "not checked" items: music and sound effects, thumbnails, retention / click-through, a second check of the picture labels, and changes shorter than a second.

## 1. Music and sound effects — done (35 Shorts in full, first 2 minutes of 11 narrated films)
Method: Demucs (Meta's open music/voice splitter) split each audio into voice and music; then levels, sound hits and a sound-tagging model (PANNs, trained on Google AudioSet's 527 sound labels) on the music part in 2-second windows. Per video: `music/<id>.json`; summary: `music-summary.txt`.

| Measure | Shorts (35) | Film openings (11) | Plain meaning |
|---|---|---|---|
| Music clearly audible (within 25 dB of the voice) | 15% of the time | 25% | The voice carries the video; music is a low bed |
| Music level under the voice | about 36 dB lower | about 35 dB lower | Very far under: you feel it more than hear it |
| Music rises when the voice pauses | +7.8 dB | +9.2 dB | Music swells in the gaps and dips under words (ducking) |
| Music before the first word | 0 s | 0 s | Voice starts at once; no music intro |
| Sound hits (sharp accents) per minute | 2.3 | 1.0 | Few, saved for moments |
| Hits that land on a picture change | 40% | low | When a hit comes, the picture usually moves with it |
| Tempo (rough) | 125 bpm | 115 bpm | Medium, steady pulse |

- **Instruments heard** (files where the tag shows up): violin 29 of 35 Shorts and 11 of 11 films; cello 29 / 9; brass 25 / 10; piano 17 / 10; orchestra 15 / 6; synth pads 13 / 9. A soft Western orchestral bed (strings first), not a sitar-and-tabla bed. The tagger did not find sitar, tabla, flute or shehnai in any file. Note: a "horse" tag shows up in 18 Shorts. It is most likely hand percussion that sounds like hooves, so treat it as "light percussion" (could not confirm).
- **Sound effects** are rare and specific. Whoosh appears in 11 of 35 Shorts, roar in 7, heartbeat in 4, bells in 3, timpani rolls in 3, a gong in 2 films. They come on reveals, curses, monsters and divine arrivals, not as a constant layer.
- **Top vs bottom Shorts** (by views): music swells more in the gaps (+10.2 dB vs +7.0) and there are a few more hits a minute (3.0 vs 2.3). Bed level and loudness under the voice are the same. Small difference, small sample.
- **Rule for us:** keep the voice on top; keep a quiet strings-led bed that never stops; let it rise about 8-10 dB in the pauses; use one sound hit at most every 20-30 s, on a picture change (reveal, curse, arrival); use whoosh/roar/heartbeat/bell only on the matching picture. Music must be our own or licensed (never theirs).
- **Not covered:** the middle and end of the long films (only the first 2 minutes); exact instruments (the tagger knows Western labels better than Indian ones); the hymn and 2025 AI films.

## 2. Thumbnails — done (all 51)
Sheets sorted by views: `thumbs/long.jpg`, `thumbs/shorts.jpg`.
- **Films:** one or two big puppet figures in action on a dark, glowing set; a 2-5-word English claim in large white/gold serif capitals ("RAVANA'S LAST WORDS", "HE KICKED GOD. GOD SAID SORRY", "WHO WOUNDED HANUMAN?"); a smaller Hindi line under it; a small tag "हिंदी में · English subtitles". The top two state the story's contradiction or last moment, not a topic.
- **Newest films** add an "EP 1" badge and a language list ("हिंदी · తెలుగు · தமிழ் · ಕನ್ನಡ · English"); these are the lowest-viewed so far (22k-65k, young).
- **2025 AI films / hymns:** photoreal art, "4K" badge, "PART 1/2", even "100000 VIEWS" text. Different brand; not the model.
- **Shorts covers:** a vertical frame with one figure or one symbol and a small label. The top three (3.9M, 3.7M, 3.0M) carry only a tiny title ("Story of Seshnag", "Death of Rama") over a single symbol. The "Episode N / शिव-शक्ति" covers all sit at 58k-247k. Shorts are mostly found by swiping, so the cover matters less than the first second.

## 3. Retention and click-through — partly done (private data cannot be read)
Retention and click-through rate are only visible to the channel owner; no public source has them. The closest public signal is YouTube's **"Most replayed" graph**: how often each part of a video is rewatched, compared with the rest of the same video. It exists for 28 of 51 videos (10 films, 18 Shorts). File: `heatmap-summary.txt`.
- **Films:** replay is highest in the first tenth and falls by the end (median 0.33 in the first tenth → 0.12 in the last tenth). The two biggest films have the strongest openings (0.63 and 0.66 in the first tenth) vs 0.26-0.34 for most others. The peaks sit on the first backstory claims (Ravana 0:35-0:49; Bhrigu 0:52-1:07) and on mid-film surprises (demons born from Vishnu's earwax 4:18; Krishna's cosmic form 6:21; the start of the crow's own story 3:27).
- **Shorts:** the top peak is almost always the last 2-3 seconds. That is the loop replaying, so it does not mean "people loved the end". The real signal is the first second (high on the big Shorts: 0.56-1.0) and any bump in the middle. The clearest middle bump: "so Jatayu was Garuda's nephew" (1SX6, 0:27-0:29, 0.88). A surprising family link makes people rewind.
- **Rule for us:** make the first 10 seconds the most rewatchable part (the shock claim); put one "wait, what?" link in the middle of a Short; a film needs a surprise every 2-4 minutes.
- **Not covered:** real retention %, click-through rate, traffic sources: Maya's private data. Our own retention is in YouTube Studio (owner access).

## 4. Second check of the picture labels — done (366 lines, 12 videos, 15% of all lines)
A second helper agent labelled 12 videos without seeing the first labels: 8 Shorts in full and the first 48 lines of 4 films. File: `visual-check/agreement.txt`.
- **91%** of lines share at least one picture type between the two labellers; **65%** have the same first type; **85%** have the same picture-to-words relation; average overlap 64%.
- **Solid types:** verse/title text 96% agree, curtains/stage 83%, outro 83%. **Middle:** silhouette 63%, macro 63%, crowd 61%, wide 58%, two-shot 57%, action 54%. **Weak:** grief 29%, shock 39%, cosmic 38%: treat those counts as rough.
- **The main finding holds for both labellers:** high-view Shorts show action on 45% / 48% of lines vs 27% / 26% for low-view ones; two-shots 20% / 22% vs 36% / 36%. Literal picture-to-words 91-93% vs 86-89%.

## 5. Changes shorter than a second — done (6 videos, 10 frames a second)
File: `fine-timing.json`. Two films (first 4 minutes) and four Shorts were re-read at 10 frames a second and compared with the 2-a-second count.
- Of **204** sharp picture changes, only **11 (5%)** were missed at 2 a second. **7 of the 11** are in one Short (fJ5p, the curse flash at 1:03); the other 5 videos miss 0-2 each.
- Quick flashes that come and go inside a second: 10 in total, 7 of them in fJ5p and 3 in the Ravana film.
- **So:** the beat counts in the study (10 a minute in films, 18 in Shorts) are within about 5%. Maya uses sub-second flashes almost only on a curse or a blast.
- The label pass itself used 3 frames a line; the agreement test above covers that limit.

## Still not covered
- Music in the middle and end of long films; exact Indian instruments.
- Real retention and click-through (private).
- A human ear on the music; the numbers above are measured, not listened to.
