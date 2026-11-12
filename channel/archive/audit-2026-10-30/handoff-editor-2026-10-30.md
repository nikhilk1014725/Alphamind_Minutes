# Handoff to editor: week01 fixes (2026-10-30)

Follow `agents/editor-handoff.md`. Change only what is listed. Max 2 rounds per Short.

## Fix list, in order

### 1. Verse card: Roman Hinglish (video 04, blockers) 
File: `scripts/week01/04-thu-wisdom.json`, lines 3 and 7 (audit "line 2" and "line 6"), field `show.items`. Keep `highlight` as is (0 on first, 1 on second).

Replace both lines' `items` with exactly:
- items[0]: `Karmanye vadhikaraste ma phaleshu kadachana.`
- items[1]: `Ma karma-phala-hetur bhur ma te sango 'stv akarmani.`

Do not touch the `say` field or the `cap` ("Karmanye vadhikaraste, ma phaleshu kadachana." is already Roman).

Width: card is 1080 px canvas. The old Devanagari rows used font size 50 with `whiteSpace: 'nowrap'` in `Verse`, `studio/src/visuals2.tsx` (about line 300). Roman rows are 44 and 51 chars. At size 50 that is about 1250 to 1400 px wide: it will NOT fit (the card is about 785 px wide, container 820). So:
- Remove `nowrap`; let each row wrap to 2 lines, or set the font to about 40 to 44 and keep container width at or under 720.
- Aim for no display row longer than about 26 chars. Wrap points: "Karmanye vadhikaraste / ma phaleshu kadachana." and "Ma karma-phala-hetur bhur / ma te sango 'stv akarmani."
- Keep the dim/bright highlight per item (both wrapped rows of an item share its colour). Check the whole card still fits above the narrator (does not cover the head or face) and that no row is cut at the edge. Render one frame to look before the full render if cheap; no `ffmpeg` in parallel.
- Keep the `BHAGAVAD GITA 2.47` header (already Roman).

### 2. Caption chunker (all videos)
File: `studio/src/Short.tsx`, `chunkWords` (about lines 37 to 50). It pushes a word, then checks `chars > 16`, so chunks reach about 22 chars (my test run: 03 line 13 gives 25).
Fix: before adding a word, if `cur` is not empty and the length with the new word (words plus single spaces) would be over 16, push `cur` first, then start a new chunk with the word. Keep the 3-words max and the sentence-end breaks. A single word longer than 16 can stand alone.
Expected effect: no chunk over 16 visible chars; no 2-line captions like "jo subah-subah akhbaar" (03 line 1) or "pehle satellite launch" (03 line 8); "Karmanye vadhikaraste," (04 line 3) becomes "Karmanye" + "vadhikaraste,". Since this changes timing slices, check last chunk of each line still ends with the line.

### 3. Unspoken steps-card label (videos 01 line 9 and 04 line 9)
File: `studio/src/visuals2.tsx` line 98, `Steps`: text "Ek step, phir agla" is not spoken in either video, and touches the figure icon.
Fix: remove the label (preferred). If kept, it must be words the narrator says on that line, and must not touch the icon.

### 4. Paper card in 04 line 10 (open item, check first)
Sheet shows "Mere haath mein abhi kya h". Script text is "Mere haath mein abhi kya hai?". Check the last frame of that line. If the typewriter finishes before the line ends: no action. If it never completes, fix the paper timing or text so the full line shows by the end.

### 5. Optional, low priority
- 06 line 10 "solved" card reads "Har mahine ₹ 😊": consider showing "Har mahine ₹1,000" so it matches the script. Only if owner agrees.

## Re-render
All five need a re-render, because the chunker is shared and every video had chunks over 16.
Order (one heavy command at a time, never in parallel, never in background):
1. 04-thu-wisdom (blockers, verse + steps + chunker)
2. 03-wed-indian-hero (worst caption overflow)
3. 01-mon-self-growth (steps label + chunker)
4. 06-sat-money (chunker)
5. 07-sun-recap (chunker)
No voice rebuild needed: no `say` text or `mood` changed.

## After each render
- Copy the finished video to `/Users/nikhilkumar/Movies/AlphaMind - Shorts` by title (rule 14).
- Run `python3 channel/tools/audit.py <id>`. This resets `frame_review` to pending so the auditor looks again.
- Maximum 2 rounds per Short. If blockers remain after round 2, stop and tell the owner.
- 16 GB Mac: delete big temp files after each video.
