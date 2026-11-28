# Visual pass brief (Maya Effects study 2026-11-28)

Goal: for every voiced line of every Maya Effects video, say what the screen shows and how it relates to the words and their timing. Output feeds a "bible" for our own channel (we copy the grammar, never their drawings).

## Inputs per video id
- Timed script: `/Users/nikhilkumar/Projects/AplhaMinds/channel/creative/maya-study-2026-11-28/timed/<id>.md`
  Rows = voiced lines from local whisper (Hindi; spelling is rough, lines are cut at ~7 s, so one row can hold 1-3 real sentences). Columns: start/end seconds, voice tone (energy/melody/pace, relative to the same file), `beats in` = seconds where the picture clearly changes (cut, dissolve, big move, new element), hard cuts, motion (0-30, average picture change).
- Frame sheets: `/Users/nikhilkumar/Movies/AlphaMind - Shorts/research/maya-effects/frames/<id>/sheet_NN.jpg`
  Each block = one line: header `#n start-end beats k cuts k`, then 3 thumbs taken at 15%, 50%, 88% of the line. 16 lines per sheet. English burned-in subtitles are visible at the bottom of thumbs: use them to understand the words.
- Video facts: `/Users/nikhilkumar/Movies/AlphaMind - Shorts/research/maya-effects/<long|shorts>/<id>.info.json` (title, description, chapters). Read only what you need.

Read EVERY sheet of each video (Read tool on the jpg). Do not skip lines.

## Visual type codes (use these; add a new code only if none fits, and define it in your summary)
- `EST` establishing wide of a new set/place (scene opener)
- `TWO` two-shot / dialogue staging, speaker gestures
- `CU` close-up on a face/emotion
- `MACRO` extreme close insert of a small object/body part (foot, hand, arrow, toe)
- `ACT` the character physically does what the line says (walk, strike, bow, fly, fall)
- `ORB-F` vision orb: future / curse / prophecy shown in a glowing circle
- `ORB-M` memory orb: past / backstory
- `ORB-D` dream / wish / plan orb
- `MEDAL` ring of small icons/medallions (list of curses, boons, avatars, worlds)
- `COUNT` a number made visible (repeat, counter, multiplied figures)
- `SHOCK` shockwave rings / blast / shake / flash
- `COSMIC` literal diorama of a big abstract idea (three worlds, universe, egg, ocean)
- `TIME` time passing (sun/moon arc, seasons, ageing)
- `TEXT` on-screen Devanagari verse / shloka card / title card / map labels
- `SOURCE` the author/text as a scene (Valmiki writing, scroll, book)
- `SIL` silhouette / shadow figure on a glow (mystery, question, unnamed person)
- `GRIEF` still, low light, figure fallen, dust, slow
- `MAP` map / route / journey line
- `CROWD` group / court / army tableau
- `SYMBOL` an object or symbol alone (lamp, bow, crown, lotus) carrying meaning
- `STAGE` theatre frame: curtains open/close, stage proscenium, puppet strings shown
- `OUTRO` end card / subscribe / next video
- `OTHER` (describe)
A line can have up to 3 codes in order of appearance (e.g. `SIL>ORB-F`).

## Relation of picture to words (one code per line)
- `LIT` literal: shows the noun/verb being said
- `LEAD` picture arrives BEFORE the words name it (>0.5 s early)
- `LAG` picture arrives AFTER the words (>0.5 s late)
- `MOOD` shows feeling/atmosphere, not the literal words
- `HOLD` same picture carried over from the line before with nothing new
- `CONTRA` picture shows something different from the words on purpose (irony, contrast, the hidden truth)

## Output: write ONE file per video
`/Users/nikhilkumar/Projects/AplhaMinds/channel/creative/maya-study-2026-11-28/visual-check/<id>.md`, exactly this shape:

```
# <id> — <short English title>  (<long|short>, <duration s>, <views>)

## Line by line
| # | time | words (short English gist, max 10 words) | tone | visual codes | relation | beats | what the screen shows (max 18 words) |
|---|---|---|---|---|---|---|---|
| 1 | 0:00-0:07 | ... | normal/flat/slow | STAGE>TEXT>SIL | LIT | 3 | ... |
...

## Summary
- Counts: <code>: n (share %) for every code used; relation counts.
- Beat rate: picture-change beats per line (median) and where lines get 0 beats (what the words are then).
- Hook (first 30 s / first 5 lines for Shorts): what is shown on each line and why it works.
- Chapter/scene changes: how a new scene is entered (EST? cut on a word? dissolve?) with 2-3 time examples.
- Voice x picture: do intense/dramatic lines get faster beats, CU, SHOCK? do soft lines get GRIEF/HOLD? give examples with times.
- Repeated devices unique to this video (new codes, tricks) with times.
- Ending: last 3-5 lines and the outro.
- Odd/unclear rows (whisper garble, music-only stretches, English narration).
```

Rules: plain English, short. Do not invent what you cannot see; write `unclear` instead. Do not run ffmpeg, whisper or any heavy command (16 GB machine). Do not edit any other file. Final reply to the parent: one line per video (`id: lines, top 3 codes, one notable finding`), nothing else.

## Second-coder rules (double-check pass)
- This is an independent second labelling. Do NOT open anything in `.../maya-study-2026-11-28/visual/` (the first coder's files). Code only from the sheets and the timed script.
- For long films, code only the lines you are told (e.g. lines 1-48 = sheets 01-03). Shorts: all lines.
- Same table columns; the Summary section can be short (counts only).
