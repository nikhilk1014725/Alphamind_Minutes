# Viral story style guide (from the owner's reference film, 2026-11-12)

> **2026-11-18:** where this file disagrees with `agents/scripter.md` (Leela standard, Maya study) or `voice-playbook.md`, those win: hook 20-40 s (no 3-surprise teaser, no 1:20 cold open), at most 2 lines talking to the viewer (no 5-8 "mirror lines"), tone tags from the voice playbook, shloka required (Knox chant). **2026-11-28 (owner, 2026-11-28): films open on the hook with the title's question by 0:10, then the shloka; no पिछली कथा line in the first minute (PRINCIPLES 42, 45, 67).**


Reference: "What Ravana Told Lakshmana Before He Died" by Maya Effects, https://www.youtube.com/watch?v=i60jgkHo4D0 (11:43, about 413,000 views). The owner is not satisfied with our Karna pilot because it did not bring engagement. This guide says what the reference does that our script did not. **Every film and Short script (scripter, script-auditor, visual-director, editor) follows it from now on.** It does not replace PRINCIPLES rules; it sits on top of them. Never copy the reference's words, order of events or picture ideas. Copy the craft.

Transcript used: YouTube's own Hindi captions (the video could not be downloaded: no browser cookies on this Mac). Saved at `channel/reference/maya-effects-ravan-transcript.txt`.

## 1. What the reference does (measured on the transcript)

| Craft | What it does | Where |
|---|---|---|
| **Cold open at the END of the story, then a question** | Opens on the last scene (Mandodari weeping, Ram and Lakshman standing behind) and asks one question: how did Shiva's greatest devotee get swallowed by his own pride? | 0:06 to 0:28 (22 s) |
| **The answer is the whole film, and it closes the loop** | The film answers the question and returns to the opening image: "right where this story began" | 10:34 to 10:46 |
| **Short beats** | Median line is about 7 words. One-to-three-word sentences are used as hits: "Nine heads." "9,000 years." "Twenty arms." | all through |
| **Numbers that hurt** | 10,000 years without food. A head cut every 1,000 years. The head grew back 100 times. Hundreds of thousands of monkeys. | 1:58, 8:42, 8:09 |
| **Curses and warnings planted early, paid off later** | Nandi's curse (3:44) pays off at 7:36, 8:06 and 10:17. Four curses (5:30 to 6:24) are counted aloud ("four curses, four warnings") and then each one lands. | the spine of the film |
| **A line the viewer remembers, repeated** | "the faces he laughed at" returns 4 times. "A terrible hour" (1:06) returns at 10:38. "Even in danger his mind did not leave dharma" (2:48) returns at 7:52. | callbacks |
| **Dread lines** | "Ten heads. And blood rained from the sky." "Nandi's eyes burned." "The whole Kailash shook. Parvati trembled." "He did not know that the woman he was carrying was the same Vedavati." "Faces of animals. Thousands. Lakhs." | 1:19, 3:44, 4:01, 7:02, 8:06 |
| **A turn that makes the villain human** | Ravan is shown as a devotee, a brother, a man who kept a vow he could not break. The viewer is not told what to feel; the story gives them a reason to feel something. | whole film |
| **The payoff is a lesson in the character's own mouth** | The dying man gives two lessons: do not delay the good, do not call anyone small. Each ties back to a thing we saw. | 9:46 to 10:24 |
| **A last image that rhymes with the first** | The fire that once burned in his penance now burns on his pyre. | 11:26 |
| **Source honesty in one clause** | "Valmiki says he died at that moment, but a story told for generations says his last breaths were left." | 9:10 |
| **Silence and music** | Short gaps and music beats at 2:24 to 2:38, 4:34 to 4:46, 10:59 to 11:13. The voice stops; the picture speaks. | breath points |

## 2. What our Karna pilot did wrong (so it is not repeated)

- The big question ("who are your parents?") arrived at 6:23. The reference states its question at 0:18.
- 3.6 minutes of careful backstory before any conflict. The reference has a conflict or a threat every 30 to 40 seconds.
- Not one planted warning or curse that pays off later. No numbers. No callbacks except the final one.
- Plain explaining voice. No dread, no whisper, no roar: Edge Madhur read every line the same.
- It was written to be correct and complete. The reference is written to be felt, and is still honest about sources.
- One mood all the way (calm-sad). The reference swings: dread, wonder, rage, grief, calm, then peace.

## 3. Script rules (hard, for `kind: film`)

1. **Frame question in the first 25 seconds.** Open on the story's last or darkest image (no spoilers of the answer), then ask one question in one sentence. The last 60 seconds answer it and return to the opening image.
2. **A threat, a loss or a twist at least every 40 seconds.** Mark each in the script as a "beat" (B01, B02 ...). A film of 600 to 660 s has 15 to 20 beats.
3. **Plant at least 3 "seeds" and pay every one off.** A seed is a curse, a warning, a vow, a boon with a catch, a prophecy. The auditor checks the list: seed line, payoff line, time gap. A seed with no payoff is cut. A payoff with no seed is rewritten.
4. **One refrain.** A short phrase (4 to 8 words) said first as a throwaway and returned to at least 3 times, with new meaning each time.
5. **Numbers.** At least 6 concrete numbers or counts from the source (years, heads, arrows, days, armies). Never invent a number; if the source gives none, use a count from the story ("one", "three", "four curses").
6. **Short lines.** Median 7 words or fewer. At least 12 one-to-three-word hit lines. No line over 20 words.
7. **Dread beats.** At least 4 moments written as dread: a sound, a sign in the sky, a cold detail, a thing the character does not know ("He did not know..."). Each one carries a `style` tag for the voice (below).
8. **Two or three "breath" gaps.** A line of silence (`pause_after` 1.5 to 3.0 s) before and after the biggest turns, for music and picture.
9. **A moral spoken by a character, tied to something we saw.** Not narrator preaching. Maximum 2 lessons.
10. **Close the loop.** The last image rhymes with the first. The final line is a feeling, not a summary.
11. **Honesty.** Where traditions differ or the line is from a later telling, say so in one clause ("Valmiki says X, but a story told for generations says Y"). Verses are quoted only when verified. No invented quotes.
12. **Hindi that people speak.** Short, spoken, no Sanskrit-heavy sentences. Devanagari narration (rule 21). Title Hinglish/Hindi first (PRINCIPLES 65, 2026-11-28).

## 4. Voice rules (Edge now, paid model later)

`tools/build_voice.py` now takes `"style"` on any line (Edge engine). Styles: `dread` (slow, low, heavy), `whisper` (quiet, slow), `roar` (loud, low), `hush` (soft after a shock), `punch` (short hard hit). No style = base voice.

- 4 to 8 dread or whisper lines per film, 2 to 4 roar lines, `punch` on the one-to-three-word hits.
- A style never covers more than 2 lines in a row, or it stops working.
- Sample for the owner: `channel/creative/voice-samples/dread-style/dread-sample.mp3`.

## 5. Picture and sound rules (visual-director and editor)

- On every dread beat: slower camera push, darker grade, a sound ring or shake, the puppets stop moving. On a roar: a hard cut, a shake, a flash.
- Cut to black (0.5 to 1.5 s) before the biggest turn. Use the curtains.
- A recurring picture for the refrain (the same object every time it is said).
- Music: low drone under dread, a single drum for the hit lines, silence on the breath gaps. (`tools/make_music.py`, `tools/make_sfx.py`; the film currently plays no music: fix before the next full render.)
- The thumbnail and first frame must show the question or the dread, not the cast.

## 6. Script checklist (the auditor scores this before anything else)

| # | Check | Pass |
|---|---|---|
| 1 | Question in the first 25 s | yes / no |
| 2 | Beats per 600 s | 15 or more |
| 3 | Seeds planted and paid | 3 or more, all paid |
| 4 | Refrain returns | 3 or more times |
| 5 | Numbers from the source | 6 or more |
| 6 | Median words per line | 7 or fewer |
| 7 | Dread beats tagged | 4 or more |
| 8 | Breath gaps | 2 or more |
| 9 | Loop closed | yes / no |
| 10 | Source honesty clauses | at least 1, no unverified quote |

A film that fails 1, 3 or 9 goes back to the scripter. This is the owner's view: engagement first, then correctness, and both are required.

## 7. Hook spec and relatability (owner, 2026-11-14: "hooks ache se define karo, relatability chahiye")
The Indrajit v1 script passed the 10 checks and still bored the owner. Why: its hook was a riddle about a dead stranger ("how did a mere man bring him down?"), nothing in it was about the viewer, and the next 25 lines were textbook exposition (birth, naming, boon, source disclaimers). Rules that fix this:

### 7.1 What a hook is (the first 15 seconds, 5 required parts, in this order)
1. **Pattern break in 3 seconds (line 1, 10 words or fewer):** a shocking claim, a number, or a forbidden image. Not a place name, not "this is the story of".
2. **Stake for the viewer (line 2 to 3):** one line in second person ("tum", "aap") that makes the viewer feel it is about them: a choice, a fear, a habit, a family situation they know.
3. **The loop (line 4):** one clear question the film will answer, in plain words.
4. **The promise (line 5):** when and what they get ("film ke ant mein ek cheez, jo tum aaj raat se alag tarah dekhoge").
5. **No names, no backstory, no source notes before second 20.** Names arrive only when the story needs them.
Write 3 hooks of 3 different types, score each against these 5 parts, pick one, and say why.

### 7.2 Relatability (the mirror)
- Pick ONE human theme that a 20 to 30 year old Indian viewer lives today (loyalty to family when family is wrong, hiding your one weakness, rushing a thing you should finish, pride vs advice, a parent's expectations). Name it in one line at the top of the draft.
- **Viewer lines (max 2, 2026-11-18):** short second-person lines placed at the story's turns ("Tumne bhi kabhi...", "Agar tumhare ghar mein koi galat ho, to tum kiske saath khade ho?"). Each mirror line comes right after a story beat that proves it, never before.
- The ending returns to the mirror: the last 30 seconds tie the story's lesson to the viewer's own life in one concrete image (not a moral lecture).

### 7.3 Pace and re-hooks
- Exposition budget: the first 3 minutes carry at most 25 percent of the backstory. Tell backstory only when a scene needs it, in 1 to 2 lines.
- Every chapter ends on an open loop (a question, a threat, a "but", a sound). Every chapter starts with a concrete image or action, never a date or a place name.
- A re-hook every 60 seconds at most: a reversal, a reveal, or a direct question to the viewer.
- Number lists (arrow counts, army sizes) are cut to 2 hits for the whole film. Feeling beats facts. Source disclaimers go into the description and one short aside, not into long narration.
- Language: spoken Hindi, short, warm. A friend telling a story at night, not a textbook.

### 7.4 Checklist additions (score before the 10 checks)
| # | Check | Pass |
|---|---|---|
| 11 | Hook has all 5 parts by second 15 | yes / no |
| 12 | One named theme + at most 2 viewer lines | yes / no |
| 13 | Exposition lines before the first conflict | 25 or fewer |
| 14 | Chapters ending on an open loop | 12 of 14 or more |
| 15 | Direct questions to the viewer | 4 or more |
