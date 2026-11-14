# Visual plan, Shorts v3: film-r-indrajit-s1, -s2, -s3 (vertical 9:16, soft style)

Visual Director, 2026-11-14. Text only: nothing built, rendered or published. Inputs read: `agents/visual-direction-playbook.md`, `viral-style-guide.md`, `visual-director.md`, the film plan `visual-plan-v3.md`, the shot code `studio/src/stage/indra3-a.tsx`, `-b`, `-c`, `-util`, `indrajit3.tsx`, the soft rig in `studio/src/soft/`, the real timelines `studio/public/film-r-indrajit-s1|s2|s3/timeline.json` (voice 76.18 s, 99.36 s, 98.88 s) and `scripts/film-r-indrajit-s1|s2|s3.json` (Knox viewer lines marked `gv`), the Shorts script `shorts-v3.md`. The words, voice and music are not changed.

## 0. How to read this plan
- **Shot ids:** `a01...` = Short 1, `b01...` = Short 2, `c01...` = Short 3 (so they never clash with the film shots `S01...S75`).
- **`at`:** the Short's own line id where the shot starts. `10+2.3` = 2.3 s after the start of line 10 (a cut inside a long line). The `t0 s` column is the absolute second, from `timeline.json`. For `+s` shots set `t0` directly and leave `at` out (the runner in `stage/Film.tsx` uses `t0` as given when there is no `at`), so no engine change is needed. The first shot starts at 0 (the runner does the same). `dur s` = next shot start minus this start; the last shot runs to the end of the voice.
- **Type:** W wide, M medium, C close-up, I insert (object), S silhouette (or black). **Reuse:** `R Sxx` = the film shot `Sxx` in `INDRA3_SHOTS` as coded (camera and positions tuned for 9:16); `R+ Sxx` = same puppets and mood, new layout; `N` = new composition, built only from existing sets (`akh grv sab riv void home`), puppets, `Torch`, `Ladle`, `LoneFlame`, `Door`, `PaperCut`, `AltarClose`, `Chariot`, `Army`, `ArrowRain`, `Arrow`, `Glint`, `Swans`, `Gate`, `HangIcon`. No new rig feature anywhere.
- **Grade:** `g0..g6` and `NITE 0..3` as in the film plan (g6 night, NITE 3 smoke plus vignette). Ravana's side is dark and smoky (`sab` g5 and `akh` g6, NITE 2 to 3); armies and dread are silhouettes; the home and the camp by the sea are the only warm places.
- **Mirror shots** (the Knox viewer lines): the face is front-on and looks into the lens, eyes open (`gaze: true`). Mood names are the soft rig's.
- **Sound cue column:** `[qN]` = cue number N in that Short's cue list (section 6); `(bed)` = music bed or ambience only; `(mute)` = the music dips.

## 1. Framing 9:16 (all three Shorts)
- The world is 1920 x 1080. At zoom z the Short window is **607/z wide by 1080/z tall** around the camera (x,y). The film cams at zoom 1.0 show only the middle 607 px of a 1920 px scene, so a film wide shot cannot be reused as it is: shift the camera onto the key object, or go closer, and pull puppets together (two figures only if their x gap is at most 80 percent of the window width).
- **Close-ups:** the film `CLOSE` camera (960,520, zoom 3.2) works unchanged for a centred face (puppet at (960,1040), scale 1.2): head about 120 world px wide in a 190 px window. Stay at zoom 3.6 or less so hair and the kundal are not cropped (Hanuman is wider: 3.1 or less). Eye line is about feet y minus 470 x scale (women minus 450 x scale); put the eye line at 38 to 42 percent of the frame height (camera y = eye line + 35 at zoom 3.2) so the lower third is free for the overlay and the subtitle.
- **Overlay placement:** the film `Over` block (left 90, bottom 150) collides with the English subtitle in 9:16. Use one centred block, Devanagari 90 px weight 800 over the Latin line 40 px letter-spacing 6, top of the block at y 1230 of 1920 (inside the Shorts safe zone, above the subtitle line at about y 1720, below the faces). Nothing important in the right 130 px or the bottom 330 px. Name plates (`Plate`) are not used in the Shorts: the voice and the subtitle already say the names, and the overlay is the only text.
- **Hook rule:** every shot after the hook may lose the overlay; the overlay returns once where its question is paid (windows in each Short header).


## 2. SHORT 1: `film-r-indrajit-s1` (76.2 s voice, 26 shots)

Title: Whose Side Would You Take? | बाप ग़लत हो, तो किसके साथ?
Overlay (the only on-screen text besides the English subtitle): `किसके साथ?` over `WHOSE SIDE?`. Window: 0.3 to 6.0 s (the hook), back at 70.5 s to the end (the question returns).

| Shot | at | t0 s | dur s | Type | Reuse / new | Picture (set, grade, NITE, who, pose, MOOD, eyes) | Camera 9:16 (x,y,zoom) | Overlay | Sound cue |
|---|---|---|---|---|---|---|---|---|---|
| a01 | 01 | 0.00 | 1.77 | C | N (S02 puppet + S01 flame) | grv altar 0.7, g6, NITE 3. FRAME 0. Indy (INDY) over the shoulder: flip, pose draw (hand already on the bow), MOOD sad, tear, eyes open, head turned (watch) to a small altar flame (AltarClose about 0.45, flame at world (850,540)) at the left edge. The flame leans on the far drum. No sky, no title card. | (1000,520,1.7) -> (990,515,1.85). Face and bow hand in the centre column, flame at the left edge above y 1100. | on at 0.3 s | far drum 0.9 s [q1]; heartbeat bed starts |
| a02 | 03 | 1.77 | 2.47 | C | R S03 | grv altar 0.7, g6, NITE 3. MIRROR 1 (Knox line 03). Same Indy turns to the lens: INDY gaze, front-on, eyes open, MOOD angry brow 1.8 (auto-grit) for 1.6 s, then calm. Move the film warm glow circle from x 420 to x 850 so it lights the left cheek. | film (960,560,2.4)->(960,520,3.2) works unchanged: head is about 55 percent of the width at the end. | on | music dips under the question; 0.3 s silence before the cut |
| a03 | 05 | 4.24 | 1.79 | S | N (S45b figures + Torch) | sab (Lanka hall), g5, NITE 2. Two silhouettes back to back, 200 px apart: Indy sil (flip, faces left) and Vib sil (faces right), one torch (Torch) between them at x 960. The promise of the choice; nothing else in frame. | (960,700,1.4) -> (960,690,1.5); both figures inside the 433 px window. | on | torch crackle (bed) |
| a04 | 09 | 6.03 | 2.66 | C | R+ S23 | sab, g5, NITE 2. Indy waist-up, centred, pose namaste, MOOD calm, brow 1.7, kavach off, eyes open: resolve, not rage. Ravana as a big dark silhouette (RAV sil, flip, scale 1.5, x 1230) cropped at the right edge: only crowns and a shoulder. | film (1100,700,1.1)->(900,640,1.25) is too wide. Short (960,640,2.0) -> (960,610,2.4). | off | brazier crackle (bed) |
| a05 | 10 | 8.69 | 2.30 | C | R S24a | sab, g5, NITE 2, shake 4. ROAR, hard cut. Indy pose fists, MOOD angry brow 1.9 (shout from the shake), Rings, 3-frame white flash, warm red rim: eyes then mouth. | film (960,520,3.4)->(960,520,3.9); Short (960,520,3.0) -> (960,520,3.5) so the shout is not cropped. | off | roar hit on the cut [q2] |
| a06 | 10+2.3 | 10.99 | 4.27 | S | R S27 (bodies moved in) | akh, g6, NITE 3. Rama and Lakshman lying (rot -82 and +82, glow off) as dark shapes, silhouette Army falling behind, ArrowRain. Pull the two bodies to x 860 and x 1140 so both sit inside the window. This is his boast, drawn. | film (960,640,1.0)->(960,700,1.15); Short (1000,700,1.0) -> (1000,740,1.1). | off | arrow hiss, 4 s [q3] |
| a07 | 11 | 15.26 | 3.04 | C | R S74 | home, g6, NITE 2. MIRROR 2 (Knox line 11). The young diner (YOUTH) in plain home clothes, front-on, gaze, eyes open, MOOD sad, the family lamp glowing behind. Hard cut from the dark field into the warm room: the interrupt of the Short. | film (960,560,2.2)->(960,480,3.0) works unchanged. | off | bed cut to room tone; music muted |
| a08 | 12 | 18.30 | 1.68 | M | R+ S46 (Door, no gaze) | void, g3, NITE 0. Vibhishana (VIB, pose open, MOOD calm, eyes open) stands alone in a home doorway (Door), warm lamp on the left, dark on the right. Lit, not a silhouette: the one who speaks up. | film (1000,700,1.0)->(1000,560,1.6); Short (1000,700,1.35) -> (1000,620,1.6). | off | room tone (bed) |
| a09 | 13 | 19.98 | 2.66 | C | R S45a | sab, g5, NITE 2. Vibhishana CU, MOOD sad, tear, eyes open: his own uncle. A ghost silhouette of Ravana (RAV sil, scale 0.7, x 1090) fades in behind-right. | film (960,520,3.0)->(1100,640,1.0); Short (960,520,3.0) -> (980,545,2.5). | off | low string (bed) |
| a10 | 16 | 22.64 | 4.39 | S | R S45b | sab, g5, NITE 2. Vib silhouette (VIB sil) walks out through the dark gate (walk dx 700, 0.4-3.4 s); Ravana as a small dark silhouette (RAV sil, scale 0.6) at the right edge of the gate. Ends on the empty gate. | (900,700,1.2) -> (1300,700,1.2), panning with the walker. | off | footsteps, gate creak (bed) |
| a11 | 17 | 27.03 | 1.94 | I | R S25c | akh, g5, NITE 1. The altar flame alone on the dark field, full, gold, steady (AltarClose size 1.05, steady): the unfinished fire, the persistent object. Locked. | (960,690,1.45) locked, 3 percent creep. | off | flame whoosh, crackle (bed) |
| a12 | 19 | 28.97 | 3.20 | M | R S11a (Brahma centred) | void, g4, NITE 1. Brahma (BRA) centred, pose point (finger raised), MOOD calm, eyes open: the condition, told as a later telling. A warm glow circle low in the frame (the unfinished fire sits below it). | film (960,640,1.0); Short (960,560,1.6) -> (960,540,1.9). | off | low drone swell (bed) |
| a13 | 19+3.2 | 32.17 | 5.31 | I | R S11b (times pulled forward) | void, g4, NITE 1. The altar flame close (refrain framing). The ladle pours, freezes mid-pour at 1.4 s, the flame sinks from full to half height (AltarClose size 1 -> 0.5 over 0.8-3.2 s), then a 2 s hold: "he would die". | (960,700,1.5) locked, slow push to 1.6. | off | drip 1.0 s [q4]; far drum 2.5 s [q5] |
| a14 | 20 | 37.48 | 3.39 | S | R S14 (rak only) | akh, g6, NITE 2. Demon soldiers as tall silhouettes with spears and crowns (Army kind rak), falling in waves while the ArrowRain thins; one torch at the edge. No faces, no flame. | film (900,640,1.0)->(1020,640,1.1); Short (1000,760,1.15) -> (1080,760,1.25). | off | far drums (bed) |
| a15 | 23 | 40.88 | 1.32 | I | R S53b | grv, g5, NITE 1. Hard cut. The ladle hand (Ladle) holds still, lets go: the ladle drops (Ladle freeze 0.2, drop 0.3, gone 1.2) and the flame leans out (AltarClose lean 24). Same camera as a13. | (960,700,1.5) locked. | off | ladle clink 0.35 s [q6] |
| a16 | 24 | 42.20 | 1.44 | S | R+ S55 (Vib in his path) | akh, g5, NITE 2. Vib silhouette (VIB sil, pose open, arms wide) fills the path at low angle, a torch behind him. Indy is not in frame: he is the camera. | (960,820,1.5) static, low angle. | off | hush |
| a17 | 25 | 43.64 | 2.30 | C | R S59a | akh, g4, NITE 2, shake 4. Indy CU flare: MOOD angry brow 1.9 (shout from the shake), 3-frame flash, hard cut. | film (960,480,3.5)->(1000,620,1.3); Short (960,500,3.2) -> (960,520,3.6). | off | roar hit [q7] |
| a18 | 25+2.3 | 45.94 | 3.52 | M | R S56 (Indy half) | akh, g6, NITE 2. Indy waist-up, pose point, MOOD angry brow 1.9, mouth moving (talk 0.2-3.2), eyes on a point to the left (watch 300) where Vib stands out of frame. Torch at the right edge. | film (700,600,1.5); Short (960,600,1.9) -> (960,565,2.3). | off | tension drone (bed) |
| a19 | 26 | 49.45 | 2.99 | C | R S56 (Vib half) | akh, g6, NITE 2. Reaction: Vibhishana CU, MOOD sad, tear, mouth moving (talk 0.3-2.8), turning toward Indy at the left (watch). | film (1260,600,1.5); Short (1000,540,2.8) -> (990,540,3.2). | off | music muted on "my own brother" |
| a20 | 28 | 52.45 | 4.27 | C | N (S52b + S03 two-puppet swap) | akh, g5, NITE 2. Indy CU, MOOD sad, tear, looking left at Vib (puppet a, watch 300). At 1.6 s puppet b (same spot, flip, looking right) takes over: he turns his face away and the right side falls into the dark (dark gradient as in S54). Hold at the end. | (960,520,3.0) -> (960,520,3.3). | off | heartbeat, music out |
| a21 | 29 | 56.72 | 4.19 | C | R+ S74 + S73 elder | home, g6, NITE 2. MIRROR 3 (Knox line 29). The young diner, front-on, gaze, eyes open, MOOD sad, lamp behind. The elder (VIB sil, flip, pose point, talk 0.3-3.8) sits behind-right at x 1110, scale 0.8, cut by the right edge: a voice that is talking and wrong. | film (960,560,2.2)->(960,480,3.0); Short (960,560,2.2) -> (960,500,2.8). | off | room tone; plate clink low (bed) |
| a22 | 30 | 60.91 | 3.85 | C | R S54 | grv altar 0.4, g5, NITE 1. MIRROR 4 (Knox line 30). Indy gaze, front-on, eyes open, MOOD angry brow 1.8 (auto-grit), at 2.0 s sad; half-done altar behind him. The dark gradient closes in from the right at 2.0 s ("so is staying quiet"). | film (960,560,2.4)->(960,520,3.2) works unchanged. | off | heartbeat [q8]; music muted from 1.9 s |
| a23 | 31 | 64.76 | 2.00 | W | R S55a | akh, g5, NITE 2. Two chariots: the fire chariot cold and dark at the back-left (Chariot fire 0, x 760), the plain yoked chariot at x 1050; Indy climbs in (walk). Armies stay out of frame. | film (960,640,1.0)->(1100,640,1.2); Short (900,740,1.5) -> (930,740,1.5). | off | wheel creak (bed) |
| a24 | 31+2 | 66.76 | 2.13 | I | R S51 / S53b | grv altar, g5, NITE 3. The altar flame close (AltarClose size 0.62), no hand, the ladle lying on the ground (Ladle t 0, drop 0): the half-done offering left alone. The flame leans with the far drum. | (960,690,1.45) locked. | off | far drum 0.1 s [q9] (the same hit as frame 0) |
| a25 | 32 | 68.89 | 4.60 | C | R S52b = a01 framing | grv altar 0.7, g6, NITE 3. PAYOFF of frame 0, same camera as a01. Indy over his shoulder looking back at the flame, eyes wet; the flame sinks slowly to nothing (size 0.45 -> 0 over 2.0-4.2 s). | (1000,520,1.7) -> (990,515,1.85), exactly as a01. | returns at 1.6 s of the shot (70.5 s) | silence as the flame dies (music muted from 3.2 s) |
| a26 | 33 | 73.49 | 2.69 | I | R S75 | void, NITE 2. The flame is low; it leans and dies, then black from 1.8 s. The overlay stays on the black. Subtitle carries "link below". | (960,690,1.45) locked. | on, to the end | sting at the black 1.7 s [q10] |

Checks (script-computed from timeline.json):
- Shots 26 (target 20 to 28). Longest 5.31 s (cap 8 s). Shortest 1.32 s. Total 76.18 s = voice 76.18 s.
- First 15 s: 6 shots (a01, a02, a03, a04, a05, a06). Hook frame = a01, overlay from 0.3 s.
- Close-ups or inserts: 17 of 26 (65 percent). No two neighbours that are both wide, medium or silhouette: pass.
- Knox mirror lines, face to the lens (gaze, eyes open): line 03 = a02, line 11 = a07, line 29 = a21, line 30 = a22.
- Reuse: 19 shots reuse a film shot as coded (R), 4 reuse the recipe with a new layout (R+), 3 are new compositions from existing sets, puppets and props (N). New rig features: none.
- Interrupt check: the longest gap between cuts is 5.31 s; every 20 s window holds at least 5 cuts (counts per window: 9, 5, 7, 5).


### Hook, colour, motif, rhyme
- **Frame 0 (muted):** a young warrior seen over his shoulder, hand already on his bow, eyes wet, looking back at a small flame that a far drum leans; the text asks whose side. Muted, you read a man leaving something behind, and a question for you.
- **Colour script:** g6 grove (a01, a02) > g5 Lanka, dark and smoky (a03 to a05) > g6 field (a06) > the home lamp, the first warm light (a07) > g3 doorway (a08) > g5 Lanka (a09, a10) > g4/g5 flame and boon (a11 to a15) > g4/g6 field (a16 to a20) > home (a21) > g5 face (a22) > g5 to g6, dark again (a23 to a26). The only warm places are the lamp and the flame.
- **Re-hook shot:** a15 to a17 (40.9 s, 54 percent): the ladle drops, Vibhishana blocks the path, the flare. It is line S1.23 "then he stood up".
- **Motif:** the unfinished altar flame (frame 0, a11, a13, a24, a25, a26) and the home lamp (a07, a21), one picture of warmth against one of duty.
- **Rhyme:** the first shot a01 and the face of a25 are the same camera, so the Short ends where it began.

## 3. SHORT 2: `film-r-indrajit-s2` (99.4 s voice, 28 shots)

Title: Hanuman Saw Sita Die. It Was a Lie | हनुमान ने सीता को मरते देखा
Overlay (the only on-screen text besides the English subtitle): `झूठी सीता` over `FALSE SITA`. Window: 0.3 to 19.1 s (through the hook), back at 68.8 s to 76.2 s (the reveal proves it true).

| Shot | at | t0 s | dur s | Type | Reuse / new | Picture (set, grade, NITE, who, pose, MOOD, eyes) | Camera 9:16 (x,y,zoom) | Overlay | Sound cue |
|---|---|---|---|---|---|---|---|---|---|
| b01 | 01 | 0.00 | 4.62 | M | N (S33 + S34 + S32 pieces) | akh, g6, NITE 3. FRAME 0, held 1.5 s. Chariot (x 1300); Sita as a grey silhouette (SIT sil, pose plead) standing in it; Indy silhouette (IND sil, pose up, sword arm raised) right behind her gripping her braid; Glint on the blade at 2.8 s; Hanuman (HAN, MOOD fear, mouth open via talk) at the left edge, half cut, scale 1.25; torch at the right. Hard cut to black 3.95-4.62 s: the blow is never shown. | (1140,640,1.35) locked, 3 percent creep. Window 450 x 800: Hanuman at the left edge, Sita and Indy in the centre column. | on at 0.3 s | heartbeat from 0.35 s [q1]; blade whoosh 3.0 s [q2]; silence in the black |
| b02 | 02 | 4.62 | 5.13 | C | R+ S36 h2 + S32 cut-in | akh, g6, NITE 3. MIRROR 1 (Knox line 02), runs through line 03. Hanuman CU, front-on, gaze, eyes open: MOOD fear with a tear for 2.5 s, then (second puppet) MOOD angry brow 1.8, tear kept. "What would you do" lands on his set jaw. | (960,520,2.6) -> (960,520,3.1). Hanuman head is wider (width 1.18): stop at 3.1 so the ears are not cropped. | on | music muted 3.9 s to the end of line 03; breath |
| b03 | 04 | 9.76 | 4.55 | S | N (S32 TELL ellipse) | akh, g6, NITE 3. Sita silhouette alone in the dark chariot, one torch low behind her. A teal rim (the maya TELL, the ellipse of S32) pulses faintly at 1.2 s and 3.0 s. The viewer reads it as a glitch in the light. | (1300,700,1.6) -> (1300,680,1.9), one third speed. | on | faint high chime at each pulse (bed) |
| b04 | 05 | 14.31 | 4.84 | I | R S43 (grove, cropped) | grv altar 0.3, g5, NITE 2. A tiny altar flame glows far back in a dark banyan grove: the hidden thing. Banyan back centre. Slow push toward the flame (PLANT of the far fire). | film (960,640,1.0)->(960,640,1.12); Short (960,620,1.5) -> (960,600,2.0). | on, to 19.1 s | grove wind, far drum (bed) |
| b05 | 06 | 19.14 | 4.42 | S | R S27 (no brothers) | akh, g6, NITE 3. Wide dark field: monkey silhouettes (Army vanar, 9, some falling) under a rain of arrows (ArrowRain n 60), torches at the edges. No faces. | film (960,640,1.0)->(960,700,1.15); Short (960,720,1.1) -> (960,700,1.25). | off | arrow hiss, 4 s [q3] |
| b06 | 08 | 23.56 | 2.74 | C | N (S28a idea as a CU) | akh, g6, NITE 3. Indrajit (IND, kavach) CU, MOOD smirk, brow 1.7, eyes open, coming down into the frame (walk dy -140 over 0-1.6 s). The camera starts looking up at the dark sky and tilts down to his face. | (960,300,2.8) -> (960,500,3.0). | off | low sting (bed) |
| b07 | 09 | 26.30 | 2.90 | W | R S32a | akh, g6, NITE 3. His chariot slides in from the dark (Chariot x 1500 -> 1130 over 0-2.2 s). Sita stands in it, thin, grey soiled cloth (SIT, pose plead, MOOD sad, tear, eyes open) with the teal TELL rim at her edge. Indy silhouette beside her. | film (1100,640,1.0)->(1250,620,1.35); Short (1080,680,1.3) static. | off | wheel creak (bed) |
| b08 | 09+2.9 | 29.20 | 2.99 | C | R S32 (Sita closer) | akh, g6, NITE 3. Sita MCU (head to waist), MOOD sad, tear, eyes open, grey soiled cloth, the teal rim a little stronger. | (1000,560,2.4) -> (1000,545,2.8). | off | drone (bed) |
| b09 | 10 | 32.19 | 3.11 | C | R S32 cut-in | akh, g6, NITE 3. Hanuman recognises her: CU, MOOD wonder, eyes wide, tear, a torch rim on the left cheek. | (960,520,3.0) -> (960,510,3.1). | off | heartbeat (bed) |
| b10 | 11 | 35.30 | 3.47 | I | R S33a as an insert | akh, g6, NITE 3. Backlit silhouettes, nothing graphic: Indy raised hand (IND sil, pose point) and Sita long braid pulled tight above it, her bowed head at the top. Put Indy at x 960 and Sita at x 1060 so both fit. A big torch glow behind. | film (1100,620,1.2)->(960,520,2.8); Short (1010,560,2.2) -> (1010,545,2.5). | off | torch gust (bed) |
| b11 | 12 | 38.76 | 3.77 | C | R S33b | akh, g6, NITE 3. Sita CU, MOOD fear, tear, mouth open (talk 0.3-3.4), eyes open: "Rama, Rama". No effects. | film (960,520,2.8)->(960,520,3.2) unchanged. | off | no music under the cry (mute) |
| b12 | 13 | 42.53 | 4.33 | S | R S34 in b01 framing | akh, g6, NITE 3. PAYOFF of frame 0, same camera as b01: Indy sil with raised arm, Sita sil, chariot, Hanuman at the edge. Glint arc 1.0-1.8 s, hard cut to BLACK 1.8-2.9 s (no blow shown), then (line 14, "Sita fell") the floor of the frame: a thin braid line (drawn at x 1060-1260, y 1000 as S34 does) and a pale cloth edge, still. | (1140,640,1.35) -> (1140,720,1.4): the same framing as b01, creeping down so the floor with the braid is in frame after the black. | off | blade whoosh 1.4 s [q4]; total silence in the black; one soft low note on the braid |
| b13 | 15 | 46.86 | 2.30 | C | R S35a | akh, g6, NITE 3, shake 5. ROAR, hard cut. Hanuman CU, MOOD angry brow 1.9 (shout from the shake), 3-frame flash, warm red rim. | film (960,520,3.3)->(960,560,1.0); Short (960,520,3.1) -> (960,540,2.9) (Hanuman is wide); the pull-out moves to b14. | off | roar hit [q5] |
| b14 | 15+2.3 | 49.16 | 2.36 | S | R S35b | akh, g6, NITE 3. Wide: Indy small and laughing in his chariot (IND sil, scale 0.7) at the left; monkey silhouettes (Army vanar, 5) run to the right. Camera pans with the runners. | (1000,760,1.4) -> (1250,760,1.4). | off | running feet (bed) |
| b15 | 17 | 51.53 | 3.31 | C | R+ S38 | riv, g5, NITE 1. Hanuman MCU, head bowed (head -14), MOOD sad, tear, eyes open. Rama small and soft at the right edge (RAM, sitting, scale 0.65). | film (760,620,1.5)->(1100,640,1.0); Short (1000,560,2.4) -> (1040,590,1.9). | off | sea waves, one low note (bed); bed cut to strings |
| b16 | 18 | 54.83 | 3.45 | C | N (reaction shot) | riv, g5, NITE 1. Rama CU, front-on, MOOD fear (eyes wide, frozen), no tear yet: the face that hears "Indrajit has killed Sita". We see the listener, not the speaker. | (960,520,2.9) -> (960,520,3.2), held. | off | hush; music muted |
| b17 | 19 | 58.28 | 2.96 | W | R S38b | riv, g5, NITE 1. Rama (RAM, rot to -84 degrees) falls like a cut tree, slow; the camera pulls back to a small figure on the sand. | (960,780,1.4) -> (960,700,1.0). | off | thud 1.0 s [q6]; silence after |
| b18 | 20 | 61.24 | 3.20 | I | R S39a (arrows, not snakes) | riv, g5, NITE 1. Rama open hand on the sand (frame on the hand of the fallen RAM), three arrows lying still around it (Arrow, k 1). Nothing moves. | film (1000,880,1.6); Short (1000,910,2.0) -> (1000,890,2.2). | off | silence |
| b19 | 20+3.2 | 64.44 | 3.12 | C | R S42a (sad, no gaze) | riv, g4, NITE 1. Rama CU, MOOD sad, tear, eyes open and wet, looking down: "one piece of news broke him". | (960,520,3.0) -> (960,520,3.3). | off | strings bed (cut at line 17) |
| b20 | 21 | 67.56 | 1.05 | S | R+ S41 (Vib in the door) | void, g3, NITE 0. Vibhishana silhouette (VIB sil, pose point = "wait") stands in the Door, warm light behind him. A hard cut after 1.05 s. | film (1000,620,1.2)->(960,600,1.35), Vib was at x 1380; Short (1060,640,1.35) static with Vib at x 1060. | off | no music |
| b21 | 22 | 68.61 | 3.12 | I | R S36 (cam on the figure) | akh, g6, NITE 3, grayscale filter. THE TWIST. The fallen woman at x 820 (as S36): colour drains 0.2-0.9 s, a teal rim shimmers, the figure flattens into a cream paper-cut and tears into strips that blow right (PaperCut k 0 -> 1 over 0.5-2.6 s); the ground under her is empty at the end. Same dark field as the braid insert of b12. | film (1100,640,1.3)->(1100,620,1.5); Short (820,880,1.4) -> (820,860,1.6). PaperCut is NOT moved: the camera moves to it. | returns at 68.8 s | paper rustle 0.3 s [q7]; chime 2.4 s [q8]; bed cut to pad |
| b22 | 23 | 71.74 | 4.43 | I | R S42b | grv, g5, NITE 2. Refrain framing: the altar flame (AltarClose size 0.9, centred). Cream paper strips drift in and burn in it (Particles grain, cream). At 2.4 s the ladle (Ladle, freeze 99) feeds it: the lie bought the offering. | (960,700,1.45) locked. | on, to 76.2 s | crackle (bed) |
| b23 | 24 | 76.17 | 4.56 | W | R S43 = b04 camera | grv altar 0.3, g5, NITE 2. PAYOFF of b04: same grove, same camera; banyan back centre, the far flame; now Indy as a small silhouette (IND sil, scale 0.4) walks toward it. | (960,620,1.5) -> (960,600,2.0), exactly as b04. | off | far drum (bed); bed cut to minor |
| b24 | 25 | 80.73 | 3.67 | I | R S44a | grv, g4, NITE 2. "Buy time": the flame shrinks a little with every ghee drip (AltarClose size 0.8 -> 0.35), ladle frozen, a slow tick-tick. | (960,700,1.5) locked. | off | ticks (bed) |
| b25 | 27 | 84.40 | 1.79 | C | R S42a (gaze) | riv, g3, NITE 0. MIRROR 2 (Knox line 27). Rama CU, front-on, gaze, eyes open, MOOD sad, tear, warm light: a man who broke on news. Same face as the film relief shot. | film (960,520,3.0)->(960,640,1.0); Short push only (960,520,3.0) -> (960,520,3.3). | off | exhale 0.0 s [q9]; music muted |
| b26 | 28 | 86.19 | 2.16 | I | R S09 question + S25c flame | grv, g5, NITE 2. The altar flame (AltarClose, steady) with a hanging question icon (HangIcon question) above it. Locked. | (960,700,1.45) locked. | off | far drum (bed) |
| b27 | 29 | 88.35 | 5.81 | W | R S10b | void, g4, NITE 1. A fire chariot (Chariot fire 1, unyoked) rises slowly out of the altar flame (y 720 -> 440 over 0.5-5.0 s), sparks around it. Brahma not drawn. "Something that made him unbeatable": shown, not named. | film (960,640,1.1)->(960,480,1.0); Short (960,780,1.2) -> (960,560,1.0), tilting up with it. | off | boon chime 0.3 s (bed); bed cut to dread |
| b28 | 30 | 94.16 | 5.20 | I | R S75 | void, NITE 2. The flame leans and dies (size 0.7 -> 0, lean up to 26 over 0.8-4.0 s), black from 3.6 s. No title. | (960,690,1.45) locked. | off | far drum 0.5 s [q10]; silence on the black |

Checks (script-computed from timeline.json):
- Shots 28 (target 20 to 28). Longest 5.81 s (cap 8 s). Shortest 1.05 s. Total 99.36 s = voice 99.36 s.
- First 15 s: 4 shots (b01, b02, b03, b04). Hook frame = b01, overlay from 0.3 s.
- Close-ups or inserts: 18 of 28 (64 percent). No two neighbours that are both wide, medium or silhouette: pass.
- Knox mirror lines, face to the lens (gaze, eyes open): line 02 = b02, line 27 = b25.
- Reuse: 21 shots reuse a film shot as coded (R), 3 reuse the recipe with a new layout (R+), 4 are new compositions from existing sets, puppets and props (N). New rig features: none.
- Interrupt check: the longest gap between cuts is 5.81 s; every 20 s window holds at least 5 cuts (counts per window: 5, 6, 6, 6, 5).


### Hook, colour, motif, rhyme
- **Frame 0 (muted):** a woman held and a sword raised, a monkey screaming at the edge, text says FALSE SITA. Muted, you ask: is it fake?
- **Colour script:** g6 for the killing (b01 to b14) > g5 and g4, the cool camp by the sea (b15 to b19) > g3 warm doorway (b20) > g6 field, the one frame that drains to grey (b21) > g5 and g4 grove and flame (b22 to b28).
- **Re-hook shot:** b21 (68.6 s, 69 percent): the paper-cut twist (line S2.22), preceded by the 1.05 s door shot b20.
- **Motif:** the teal rim (b03, b07, b08) planted before the paper-cut (b21), and the far fire (b04, b23).
- **Rhyme:** b12 repeats b01's frame so the viewer sees what the hook skipped; b21 pays the teal rim; b23 pays b04.

## 4. SHORT 3: `film-r-indrajit-s3` (98.9 s voice, 28 shots)

Title: What Did Lakshman Put on the Arrow? | लक्ष्मण ने बाण पर क्या रखा?
Overlay (the only on-screen text besides the English subtitle): `बाण पर क्या?` over `ON THE ARROW?`. Window: 0.3 to 11.2 s (through the mirror question), back at 53.2 s to 57.0 s (the answer line: dharma).

| Shot | at | t0 s | dur s | Type | Reuse / new | Picture (set, grade, NITE, who, pose, MOOD, eyes) | Camera 9:16 (x,y,zoom) | Overlay | Sound cue |
|---|---|---|---|---|---|---|---|---|---|
| c01 | 01 | 0.00 | 4.30 | C | N (S65 face + S67 arrow + S03 glow) | akh, g4, NITE 1. FRAME 0. Lakshman CU (LAK), pose draw, MOOD calm, brow 1.2, eyes open on the arrowhead, tremor 1.2. The arrow (Arrow, trail off) crosses the frame at cheek height, its head at the right; a Glint on the head catches ONE orange spark (Particles sparks) from a warm rim at the left (circle glow #ffcf70: the fire off frame) at 1.6 s. | (960,520,3.0) -> (960,515,3.35). | on at 0.3 s | spark ting 1.6 s [q1]; fire crackle (bed) |
| c02 | 02 | 4.30 | 2.72 | I | N (Arrow + Glint) | akh, g4, NITE 2. Dark frame, the arrow lies across it, plain: no glow, no fire on the head; a faint warm light waits at the nock end. Nothing to see: that is the point (not strength, not a weapon). | (960,640,1.5) -> (960,640,1.7). | on | hush; music dips |
| c03 | 03 | 7.01 | 4.23 | C | R S60 + gaze | akh, g4, NITE 1. MIRROR 1 (Knox line 03). Lakshman CU, front-on, gaze, eyes open, MOOD calm brow 1.2, steady; the same warm rim at the left as c01. | film (960,520,3.3)->(960,520,3.8); Short (960,520,3.0) -> (960,520,3.4). | on, to 11.2 s | music muted under the question |
| c04 | 04 | 11.24 | 5.17 | S | R S28a | akh, g6, NITE 3. Indrajit as a black shape in the chariot above (IND sil, pose open; Chariot y 780), low angle, arrows falling around him harmlessly. At 3.2 s the camera tilts down to one kundal glint on the dark ground (Helmet glint): "brought down". | film (960,880,1.6)->(960,620,0.98); Short (960,560,1.2) -> (960,900,1.5), tilting DOWN. | off | low drone (bed) |
| c05 | 05 | 16.41 | 4.10 | C | R S18 (+ Rama lying) | akh, g6, NITE 2. Lakshman CU, MOOD sad, tear, eyes open and wet; the pull back ends on a small figure beside the fallen Rama (add RAM lying, rot -82, glow off, x 800). | film (960,520,3.3)->(960,640,1.0); Short (960,520,3.2) -> (900,700,1.1) so both stay inside 552 px. | off | wind rises; bed cut to strings |
| c06 | 06 | 20.52 | 3.20 | I | N (Arrow + dark) | akh, g6, NITE 3. Black frame; an arrow shaft appears out of nothing and sticks in the ground (Arrow k 0 -> 1 in 0.15 s, trail off), quivers; a second one. No archer, no sky: "unseen". | (960,900,1.4) static. | off | arrow thud 0.9 s [q2] |
| c07 | 10 | 23.71 | 3.70 | M | R S39b | riv, g5, NITE 1. Rama lying (RAM, rot -86, glow off); Lakshman hugs him (LAK, pose hug, MOOD fear): the news. | film (1000,880,1.6); Short (1000,860,1.6) -> (1000,820,2.0). | off | waves, one low note (bed) |
| c08 | 11 | 27.41 | 1.78 | C | R S39c (plant) | riv, g5, NITE 1. Lakshman CU, face slightly left, pose fists low, MOOD angry brow 1.9 (auto-grit), eyes wet (tear): "dharma is nowhere". PLANT of this framing. | film (1000,880,1.6)->(960,520,3.3); Short (960,540,3.0) -> (960,520,3.4). | off | silence under the line |
| c09 | 12 | 29.18 | 3.63 | I | R S40 | riv, g5, NITE 1. A lone flame on an open palm (LoneFlame, y 760); the fingers close round it at 1.2-3.2 s: the vow. | film (960,640,1.4)->(960,600,1.7); Short (960,700,1.6) -> (960,680,1.8). | off | flame whisper, rising low drone (bed) |
| c10 | 13 | 32.82 | 3.57 | C | R S48a | riv, g2, NITE 0, shake 4. Lakshman CU, fist raised, MOOD angry brow 1.8 (shout from the shake), hard cut, flash. | film (960,520,3.2) works unchanged. | off | roar hit [q3]; bed cut to pad |
| c11 | 14 | 36.38 | 3.56 | W | R S48 swans + S57 Gate | void, g3 (pastel sky), NITE 0. Two flocks of swans (Swans, y 380 and 560, second flock 0.6 s later, x0 700 -> x1 1250) arc over a dark Lanka gate silhouette (Gate, x 960, y 960, light 0.5) at the bottom. "Like swans": the beauty is the threat. | (960,640,1.1) static; both flocks inside the 552 px window. | off | soft choir 0.3 s [q4] |
| c12 | 16 | 39.94 | 3.45 | I | R S25c | akh, g4, NITE 1. The altar flame burning on the dark field, steady and gold (AltarClose size 1.05): the fire behind the target. First look at the persistent object. | (960,690,1.45) locked, 3 percent creep. | off | crackle, far drum (bed); bed cut to minor |
| c13 | 21 | 43.40 | 2.66 | S | R S63b | akh, g6, NITE 3. A chariot (Chariot, yoked) lurches, monkey silhouettes (Army vanar, 4, shake 3) pile in from the right, a Burst on the break. Armies stay silhouettes. | film (960,640,1.0); Short (1000,860,1.3). | off | crash 0.3 s [q5]; bed cut to fury |
| c14 | 22 | 46.05 | 2.16 | C | R S64a (reversed move) | akh, g6, NITE 3. Indy (IND, kavach off) CU, MOOD fear, sweat, eyes open, smoke; the camera pulls back to a small lone figure on the ground: "on foot". | film (960,640,1.0)->(960,700,1.2); Short (960,520,3.0) -> (960,700,1.3). | off | no music; a breath |
| c15 | 23 | 48.21 | 2.10 | M | R+ S66 stage a (no crane) | void, g4, NITE 1. Lakshman medium, side-on, pose draw, MOOD calm brow 1.2, the Indra arrow nocked. | film (960,760,1.2)->(960,520,1.0); Short (960,640,1.7) static. | off | bow creak (bed) |
| c16 | 23+2.1 | 50.31 | 2.80 | I | R S64b | akh, g6, NITE 3. Indra arrow: HangIcon elephant (s 1.6, lit 0.5) above the nocked arrow (Arrow k 1, trail off), warm glow circle behind. Held 2.8 s. The re-hook. | film (960,640,1.0)->(960,700,1.2); Short (960,600,1.6) static. | off | heartbeat (bed) |
| c17 | 25 | 53.11 | 3.99 | C | R S65 (payoff of c08) | akh, g4, NITE 1. PAYOFF, same framing as c08. Lakshman CU, pose fists, MOOD calm brow 1.4, eyes steady; the gold glow behind the head grows 0 -> 0.35: dharma on the arrow. | film (960,520,3.3)->(960,520,3.8); Short (960,540,3.0) -> (960,520,3.4), as c08. | returns at 53.2 s to 57.0 s | bed cut to strings (first warm bed) |
| c18 | 26 | 57.11 | 2.63 | C | N (RAM CU) | riv, g3, NITE 0. Rama CU, front-on, MOOD calm, brow 1.0, eyes open, warm light: "if Rama truly walks in dharma". | (960,520,3.0) -> (960,520,3.3). | off | strings |
| c19 | 27 | 59.73 | 1.95 | I | R S66 stage b | void, g4, NITE 1. The lone flame on the palm, steady, the hand closed over it (LoneFlame close 1): "firm in truth". | (960,700,1.7) locked. | off | flame whisper (bed) |
| c20 | 28 | 61.68 | 4.34 | M | R S66 stage a (crane) | void, g4, NITE 1. Lakshman small under an open sky (LAK, pose draw, scale 0.7), bow drawn; crane up to the sky. | film (960,760,1.2)->(960,520,1.0); Short (960,780,1.6) -> (960,520,1.1). | off | bow creak, rising drone (bed) |
| c21 | 29 | 66.02 | 3.87 | C | R S67a/b | akh, g4, NITE 1. Lakshman CU on the eye and the string (LAK pose draw, MOOD angry brow 1.2); release at 2.2 s with a 3-frame flash; the arrow (Arrow, trail on) streaks out of frame with swans (Swans); black ramps in from 3.5 s. | film (900,620,1.1) static; Short (960,520,3.0) -> (1000,620,1.3), ease whip at the release. | off | release whoosh 2.2 s [q6] |
| c22 | 30 | 69.89 | 4.53 | I | R S67 tail | akh, g4. Black 0-1.7 s, silence. Then one kundal glint falls and lands on dark ground (Helmet glint ramp 1.7 -> 2.7 s). No head, no blood. | (940,900,2.2) locked. | off | chime 1.8 s [q7]; silence; bed cut to room |
| c23 | 31 | 74.42 | 5.08 | C | R+ S60 gaze, c01 camera | akh, g4, NITE 1. MIRROR 2 (Knox line 31). Lakshman CU in the SAME camera as c01, gaze, eyes open, MOOD calm then sad at 3.0 s; the arrow lowered out of frame, the warm rim at left stays: the viewer is asked what goes on their arrow. | (960,520,3.0) -> (960,515,3.35), as c01. | off | music muted |
| c24 | 33 | 79.50 | 3.40 | M | R S07a | sab (Lanka hall), g3, NITE 1. Indra (INDRA, pose plead, MOOD fear) with the Rope round the hands, centred (film x 760 -> 960; Rope x 880-1040): the king of the gods in chains. "No god could kill him." | film (780,640,1.2)->(1280,640,1.3) pan; Short (960,640,1.5) -> (960,620,1.8). | off | chain clinks (bed) |
| c25 | 33+3.4 | 82.90 | 3.38 | C | R S07b | sab, g3, NITE 1. Indrajit (INDY) CU, MOOD smirk, Rings pulsing, a lightning flash (Flash 0.4 s). The unbeatable. | (960,520,3.0) static. | off | thunder boom 0.0 s [q8] |
| c26 | 34 | 86.28 | 5.55 | I | R S11b | void, g4, NITE 1. The altar flame (refrain framing). The ladle pours, freezes mid-pour at 2.2 s, the flame sinks to half height (size 1 -> 0.5 over 2.2-4.0 s), hold. | (960,700,1.5) locked. | off | ghee drip 2.0 s [q9]; bed cut to dread |
| c27 | 35 | 91.83 | 3.60 | C | R+ S02 (= a01 / a25 shot) | grv altar 0.7, g6, NITE 3. Indy over his shoulder, looking back at the flame, eyes wet (same shot as Short 1 a01 and a25). "What was that fire?" The flame at the left is the "fire off frame" of frame 0, now seen. | (1000,520,1.7) -> (990,515,1.85). | off | silence under the question |
| c28 | 35+3.6 | 95.42 | 3.45 | I | R S75 | void, NITE 2. The flame (AltarClose size 0.6, lean) with the ladle on the ground; it dies, black from 2.4 s. | (960,690,1.45) locked. | off | far drum 0.4 s [q10] |

Checks (script-computed from timeline.json):
- Shots 28 (target 20 to 28). Longest 5.55 s (cap 8 s). Shortest 1.78 s. Total 98.88 s = voice 98.88 s.
- First 15 s: 4 shots (c01, c02, c03, c04). Hook frame = c01, overlay from 0.3 s.
- Close-ups or inserts: 21 of 28 (75 percent). No two neighbours that are both wide, medium or silhouette: pass.
- Knox mirror lines, face to the lens (gaze, eyes open): line 03 = c03, line 31 = c23.
- Reuse: 21 shots reuse a film shot as coded (R), 3 reuse the recipe with a new layout (R+), 4 are new compositions from existing sets, puppets and props (N). New rig features: none.
- Interrupt check: the longest gap between cuts is 5.55 s; every 20 s window holds at least 4 cuts (counts per window: 5, 7, 7, 5, 4).


### Hook, colour, motif, rhyme
- **Frame 0 (muted):** an archer's face, an arrow across it, one orange spark from a fire we cannot see; text asks what is on the arrow.
- **Colour script:** g4 hook (c01 to c03) > g6 dread (c04 to c06) > g5 camp (c07 to c09) > g2 pastel swans (c10, c11) > g4 flame, g6 battle (c12 to c16) > g4 to g3 gold for dharma (c17 to c21) > g3 Lanka hall (c24, c25) > g4 and g6 flame (c26 to c28).
- **Re-hook shot:** c15 and c16 (48.2 s, 49 percent): the Indra arrow goes on the bow (line S3.23), right after the breath on the 'on foot' shot c14.
- **Motif:** the arrow (c01, c02, c16, c21) and the flame behind it (c12, c26, c28).
- **Rhyme:** c08 plants a face and c17 repeats it in gold light (dharma); c23 repeats c01 with the eyes on us; c27 and c28 show the fire that was off frame.


## 5. Notes for the editor (things I could not settle from the code)
1. **Frame 0 must not be the curtain.** `Film.tsx` draws a `#14102a` curtain over the soft track and `curtainOpen()` is 0 at t=0 and fades open over 0.5 s (it also closes in the last 0.5 s). In a Short that makes frame 0 a blank purple screen, which kills the hook frame and the Shorts feed preview. For `format short`, open the curtain from frame 0 (keep the closing fade). Without this fix, none of the three hook frames show.
2. **The Shorts are not registered yet.** `FILMS` in `Film.tsx` has only the films; add `film-r-indrajit-s1|s2|s3` with their own shot arrays and `soft: true`. Chapter plaques are already off for `film-r-indrajit*` chapter 1, so no plaque appears.
3. **Mood names.** `SoftShot.tsx` `MOODMAP` maps only neutral, calm, smile, smirk, angry, sad, fear, wonder. `joy`, `worry` and `grit` (used by film S03, S12, S54) fall back to `calm`. This plan uses only mapped moods; "auto-grit" means `angry` with `brow` 1.8 or more and no `talk`, and "shout" means `angry` with `shake` 4 or more, both made inside `SoftPuppetAt`. If the owner wants the real `worry` face on the mirrors, add the three keys (one line).
4. **Absolute `t0` for the `+s` shots** (4 in Short 1, 3 in Short 2, 3 in Short 3): the runner takes `t0` as given when `at` is missing. If the voice is rebuilt the times must be re-read from `timeline.json`.
5. **The three hook frames are new layouts** (a01, b01, c01). The rig has no fingers or hair-grip close-up, so they are built as silhouettes, a bow hand and an arrow prop. Render one still of each before the rest is built.
6. **PaperCut at 9:16 (b21):** the strips blow to the right; the window is 405 px wide at zoom 1.6, so check they stay in frame for about 1 s. If not, lower the zoom to 1.3.
7. **Props that sit at fixed world positions:** `Ladle` draws its hand at about (1330, 230) and the ladle at about x 1030; with the camera on x 960 at zoom 1.45 the forearm leaves the frame to the right, which is fine, but check the ladle is inside the window. `AltarClose` is fixed at (960,760); a01, a25, c01 and c27 need it inside a `translate/scale` wrapper (the film S50 does the same).
8. **The home set (`SoftHome`)** is used by a07 and a21 only. Check on a still that the lamp and table read behind a 3.0 zoom head; if not, use zoom 2.6.
9. **No violence on screen:** the sword in Short 2 is a silhouette and a glint, then black; no blow, wound or blood. The head in Short 3 is never drawn (a kundal glint on dark ground).
10. **Honest limit:** I read the code and the plan; I did not render anything. Camera numbers are first guesses from the film values and the 607/z window rule. Everything here needs one still per shot before the build.

## 6. Sound plan (all three Shorts)
Names are the events of `tools/make_film_audio.py` (the same ones used in `scripts/audio-cues-film-r-indrajit-v3.json`): `drum_far clink chime bell gong whoosh hiss thud roar roar_boom sting crackle tick drip paper exhale creak groan horn choir steps heartbeat`. Cue format: `[line id, offset s from the line start, event, gain, optional length s]`; line 01 starts 0.35 s into each Short, so the first-shot cues are 0.35 s earlier than the shot-local times written in the tables. Beds are the `make_film_audio.py` beds (`dread pad minor strings fury room`), switched by `bed_cuts` (a cut lands 0.4 s before the line, crossfade 2 s). The Shorts have one chapter, so `moods` only sets the first bed. Music stays under the voice (the mixer sidechains it), and `mutes` take it out under the viewer lines, the cry and the black frames. Voice is Cruz for the story and Knox for the viewer lines; the picture rule for Knox lines is the lens look.

### Short 1
- **Music bed:** dread under the hook (0 to 15 s, no melody) > room tone under the home mirror (line 11) > minor for the telling (lines 12 to 24) > fury throb under the flare (lines 25 to 27) > minor > room tone for the table and the face (lines 29 to 30) > dread to the end. Strings never enter. The last 2 s are near silence on the black.

| # | line + offset | event | gain | shot | why |
|---|---|---|---|---|---|
| q1 | 01 + 0.55 s | drum_far | 0.9 | a01 | far drum leans the flame; the sound the end shot repeats |
| q2 | 10 + 0 s | roar | 0.9 | a05 | the boast, hard cut |
| q3 | 10 + 2.3 s | hiss (4 s) | 0.5 | a06 | arrow rain on the fallen brothers |
| q4 | 19 + 4.2 s | drip | 0.8 | a13 | ghee stops, the clock starts |
| q5 | 19 + 5.7 s | drum_far | 0.8 | a13 | flame sinks to half |
| q6 | 23 + 0.35 s | clink | 0.9 | a15 | ladle drops: "then he stood up" |
| q7 | 25 + 0 s | roar | 0.8 | a17 | the flare at his uncle |
| q8 | 30 + 0 s | heartbeat (4 s) | 0.5 | a22 | second mirror, then silence |
| q9 | 31 + 2.1 s | drum_far | 0.9 | a24 | the same far drum as frame 0 |
| q10 | 33 + 1.7 s | sting | 0.6 | a26 | the black, the question |

```json
{"moods": {"ch01": "dread"}, "bed_cuts": [["11", "room"], ["12", "minor"], ["25", "fury"], ["28", "minor"], ["29", "room"], ["31", "dread"]], "cues": [["01", 0.55, "drum_far", 0.9], ["10", 0.0, "roar", 0.9], ["10", 2.3, "hiss", 0.5, 4], ["19", 4.2, "drip", 0.8], ["19", 5.7, "drum_far", 0.8], ["23", 0.35, "clink", 0.9], ["25", 0.0, "roar", 0.8], ["30", 0.0, "heartbeat", 0.5, 4], ["31", 2.1, "drum_far", 0.9], ["33", 1.7, "sting", 0.6]], "mutes": [["03", 0.0, "03", "end"], ["11", 0.0, "11", "end"], ["26", 1.8, "26", "end"], ["29", 0.0, "30", "end"], ["32", 3.2, "33", "end"]]}
```

### Short 2
- **Music bed:** dread from the first frame to the roar > strings for Rama and the news (from line 17, grief) > pad at the twist (line 22, the only brightening) > minor for the fire (line 24) > dread for the boon (line 29). No melody before line 17. Total silence in the black of b01 and b12.

| # | line + offset | event | gain | shot | why |
|---|---|---|---|---|---|
| q1 | 01 + 0 s | heartbeat (6 s) | 0.55 | b01 | under the hook |
| q2 | 01 + 2.65 s | whoosh | 0.8 | b01 | the blade, then the black |
| q3 | 06 + 0 s | hiss (4 s) | 0.5 | b05 | arrow rain |
| q4 | 13 + 1.4 s | whoosh | 0.8 | b12 | payoff of the first blade |
| q5 | 15 + 0 s | roar | 1.0 | b13 | Hanuman roars |
| q6 | 19 + 1 s | thud | 0.8 | b17 | Rama falls |
| q7 | 22 + 0.3 s | paper | 0.9 | b21 | the figure tears into paper |
| q8 | 22 + 2.4 s | chime | 0.8 | b21 | the empty ground |
| q9 | 27 + 0 s | exhale | 0.7 | b25 | the mirror breath |
| q10 | 30 + 0.5 s | drum_far | 0.9 | b28 | the flame leans and dies |

```json
{"moods": {"ch01": "dread"}, "bed_cuts": [["17", "strings"], ["22", "pad"], ["24", "minor"], ["29", "dread"]], "cues": [["01", 0.0, "heartbeat", 0.55, 6], ["01", 2.65, "whoosh", 0.8], ["06", 0.0, "hiss", 0.5, 4], ["13", 1.4, "whoosh", 0.8], ["15", 0.0, "roar", 1.0], ["19", 1.0, "thud", 0.8], ["22", 0.3, "paper", 0.9], ["22", 2.4, "chime", 0.8], ["27", 0.0, "exhale", 0.7], ["30", 0.5, "drum_far", 0.9]], "mutes": [["01", 3.6, "03", "end"], ["12", 0.0, "12", "end"], ["13", 1.8, "14", 0.0], ["19", 0.8, "19", "end"], ["22", 0.0, "22", 1.0], ["27", 0.0, "27", "end"], ["30", 3.6, "30", "end"]]}
```

### Short 3
- **Music bed:** dread under the hook > strings for the night he broke (line 5) > pad for the vow and the swans (line 13) > minor for the fire (line 16) > fury for the smashed chariot (line 21) > strings from line 25 (the first warm bed, when dharma is named) > room tone for the head, the mirror and the question (line 30) > dread for the unfinished fire (line 34). Silence from the release to the glint.

| # | line + offset | event | gain | shot | why |
|---|---|---|---|---|---|
| q1 | 01 + 1.25 s | chime | 0.5 | c01 | the one orange spark on the arrowhead |
| q2 | 06 + 0.9 s | thud | 0.8 | c06 | the unseen arrow lands |
| q3 | 13 + 0 s | roar | 0.9 | c10 | the vow, hard cut |
| q4 | 14 + 0.3 s | choir | 0.5 | c11 | swans over Lanka |
| q5 | 21 + 0.3 s | roar_boom | 0.9 | c13 | the chariot breaks |
| q6 | 29 + 2.2 s | whoosh | 0.8 | c21 | the arrow is loosed |
| q7 | 30 + 1.8 s | chime | 0.7 | c22 | the kundal glint lands |
| q8 | 33 + 3.4 s | roar_boom | 0.8 | c25 | Indrajit, the unbeatable |
| q9 | 34 + 2 s | drip | 0.8 | c26 | the pour stops half way |
| q10 | 35 + 4 s | drum_far | 0.9 | c28 | the flame dies: the fire off frame |

```json
{"moods": {"ch01": "dread"}, "bed_cuts": [["05", "strings"], ["13", "pad"], ["16", "minor"], ["21", "fury"], ["25", "strings"], ["30", "room"], ["34", "dread"]], "cues": [["01", 1.25, "chime", 0.5], ["06", 0.9, "thud", 0.8], ["13", 0.0, "roar", 0.9], ["14", 0.3, "choir", 0.5], ["21", 0.3, "roar_boom", 0.9], ["29", 2.2, "whoosh", 0.8], ["30", 1.8, "chime", 0.7], ["33", 3.4, "roar_boom", 0.8], ["34", 2.0, "drip", 0.8], ["35", 4.0, "drum_far", 0.9]], "mutes": [["03", 0.0, "03", "end"], ["29", 3.2, "30", "end"], ["31", 0.0, "31", "end"], ["35", 5.4, "35", "end"]]}
```


## 7. Decisions (pick one each)
1. **Hook frames (a01, b01, c01):** Approve / Change the picture / Show me a still first. Suggestion: ____
2. **Overlay placement and words:** Approve centred block at y 1230 and the three word pairs / Change words / Later. Suggestion: ____
3. **Length of the opening shots (a01 is 1.77 s):** Keep / Hold frame 0 longer (cut the mirror shot a02 into the same shot). Suggestion: ____
4. **Mood fix (worry, grit, joy missing in `MOODMAP`):** Add the three keys now / Leave as calm. Suggestion: ____
5. **Next step:** Send to the editor for stills of the three hook frames / Revise the plan first (say what). Suggestion: ____
6. **This file:** Mark reviewed / Keep open. Suggestion: ____
