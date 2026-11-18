# Fix pass v3: FilmVibhishanaLeela (stills only, not rendered)

Code: `channel/studio/src/leela/films/VibhishanaFilm.tsx` (+ new `VibhishanaPoses.ts`, `VibhishanaPoseData.ts`). Stills: `channel/out/film-r-vibhishana-leela/stills-v3/` (`sheet.jpg` = contact sheet). `tsc --noEmit` clean except the old Sita.tsx error. Figure.tsx, Cast.tsx, Places.tsx, voice.wav, timeline.json, script untouched; no existing pose or default changed.

## 0. Timing
- The half-done edit in the file was correct and kept: every line's picture now runs from the previous line's `next` to its own `next` (timeline.json, voice 1.1x). shots.json times are no longer read.
- `STORY_END` = last line `next` = 617.355 s; `VIB_FRAMES` = (617.355 + 15 s outro) x 30 = 18971 frames. The outro starts at STORY_END and plays in full. Music fade uses STORY_END. Hardcoded seconds left: only the hook lamp push (16.6 s) and the shloka reveal times of 01.00a; the chant is not sped up, so they stay right.

## 1. Facing rule (in `Entries`, per line, not per shot)
- Every figure on a line is placed first, then: centre = middle of the group on screen (lone figure: middle of the frame). Left of centre faces right, right of centre faces left (mirror around the figure's own x). The middle figure faces its nearest neighbour. Lone Ravana on the throne faces left (toward Vibhishana's side).
- Lying figures (Ravana, fallen heroes) are not mirrored (head to the left). Creatures keep their own direction.
- Seen in stills: sabha two-shot (s10), throne (s11), counsellors round the fire (s01), camp crowd (s15), pyre mourners (s13), Rama / Hanuman (s02), 08.08 (s05).

## 2. Named = shown (all 179 lines scanned; new ids)
Fixed by showing the character (OVR table in the film file, `INSET` = small round window top right):
| Line | Named | Now shows |
|---|---|---|
| 01.12 | Indrajit | memory orb: Indrajit lying in the Nikumbhila grove |
| 02.04 | Rama, monkeys | window: Rama + vanara |
| 02.09 | Sita | window: Sita |
| 03.03 | Ravana | window: Ravana (priests sit at the kund) |
| 05.01 | Vibhishana, mace | sabha, Vibhishana in `lungeMace` with gada, Ravana on throne |
| 05.07 | Rama | window: Rama with bow |
| 05.10 | Rama's army | Rama added at the camp; the five flyers far in the sky |
| 06.08, 06.09 | Hanuman | Hanuman kneeling (one-knee) talking; 06.09 keeps the crown orb |
| 06.11 | Hanuman | Rama and Hanuman together |
| 07.07 | Rama | Rama close, talking |
| 08.01 | Rama | Rama + Sugriva + 2 vanaras |
| 08.04 | Vibhishana, Ravana | window: both |
| 08.06 | Ravana | window: Ravana |
| 09.01, 09.05, 09.11, 09.14, 09.17 | Ravana (and Kumbhakarna, Indrajit on 09.05) | window with the named figures |
| 09.07 to 09.10 | Vibhishana counts; Kumbhakarna, Indrajit, Ravana | camp, Vibhishana + Rama seated; windows with Kumbhakarna / Indrajit / Ravana |
| 10.03 | Vibhishana | added (seated) |
| 12.04 | heroes fall | Prahasta, Kumbhakarna, Indrajit stand, then fall one by one (0.8 s each) |
| 12.05, 12.06 | Kumbhakarna, Indrajit | each fallen, camera pans between them |
Also: inserts with no prop picture no longer show a bare fire. They now show their place (battlefield, pyre) or the previous real picture of the chapter; the bare fire stays only where the line is about fire / lamp (01.10, 03.04, 11.09, 15.x). 12.07, 12.08, 12.10 show the empty battlefield (wheels, banners).
Not shown (kept as plan): generic words "monkey" on 02.05 (Hanuman is already in the orb), "his brother" without name.

## 3. Sitting
- Ground sitters use `sitCross` (arm variants: rest, talk, think, fold, point, hold) on a mat (camp, yajna, grove, tree) or the council kusha mats; in the sabha on the carpet with a soft shadow. Council: each named sitter has his own kusha mat (Rama right, Hanuman front-left, Angada, Sharabha, Jambavan, Mainda, Sugriva round the fire); nobody over the fire.
- Camp: nobody stands or sits at x 1030 to 1230 (fire). Crowds skip that band.
- Ravana on the throne: `sitThrone` (variants rest, angry, talk, proud, smile); feet on the dais step, seat under him.
- Kneelers: the old both-knee `kneel` has ankle 90 (past the 45 limit), so every kneel is the audited one-knee `kneelHan` (fold / talk / bow); 13.01 "sat beside his brother" is `sitCross`. 08.08 now a kneeling bow beside the fire (a full prostration would lie across the fire).
- Variety: talking sitters rotate talk / point / fold; non-talking rotate rest / fold / think; standing neighbours never share the same pose (dedupe); crowds of vanaras have 6 fur / cloth looks.

## 4. Consistency
- `parseCast`: "a/b/c/d: pose xN" is the named people once each (no more x4 copies). Check of all cast lines: only 08.09 and 05.08 / 06.03 / 08.07 / 15.01 had multi-name lines.
- "five silhouettes" now = Vibhishana + the four. The four companions are always Anala, Panasa, Sampati, Pramati (same presets everywhere: sky, shore, 08.09). Main characters use the same preset in every scene; only item changes: Vibhishana carries his mace in 05.01 to 05.03, seated or kneeling figures put their weapon aside.

## 5. Pace
- Holds over 5 s push in harder (up to 2.2x the push); groups of 3 or more are framed as a group; a hold that changes figure pans slowly from one to the next (12.05 to 12.06, 06.06 to 06.07); long wide holds drift. Talking figures on speech lines (04.06, 06.05, 07.11, 08.05, 13.05 added) move the mouth; standing talkers get a gesture (bless / point / proud) instead of the same stand.

## 6. Physics audit summary (`channel/characters/drafts/vibhishana/fix-v3-pose-audit.md`, re-run with `node channel/characters/drafts/vibhishana/fix-v3-pose-audit-run.ts`)
- sitCross x 6 arm variants: CoM inside the support hull (margin 32 to 34 rig units), every joint inside the skill windows (smallest margin 5 deg, elbow on `fold`), hands and head above the floor. One variant (`hold`) first failed (left hand under the floor); fixed.
- sitThrone x 5 variants: CoM margin 55 to 65 over seat + feet; left ankle sits exactly on the 20 deg dorsiflexion limit (the already audited pose).
- kneelHan x 3: hip grounded (-135.2 = ground2D), CoM margin 121 to 129, no limit out (back hip extension 18, margin 2).
- Standing spot-check: stand, bless, point, hold, proud, think pass; old `fold` and `coverMouth` had elbows 1 and 5 deg past 145, so the film draws them with elbow -140 (new objects, old poses untouched). `proud` has the smallest CoM margin (7 units), passes.
- Not audited per frame: walking and the fall of the three heroes (12.04, a tipping blend stand to lie, dynamic by nature).

## Not checked / open
- Not rendered as video; only the stills in `stills-v3`. Dissolves (1 s) make stills taken in the first second of a segment show two pictures; the s-stills avoid that.
- 08.08 changed from prostration to kneeling bow (needs owner nod). Windows (INSET) are screen-fixed top right and may cover a title card on some lines (check 05.07, 09.x in the render).
- Pose changes inside one hold (05.01 lunge to 05.02 stand) are hard cuts, as before.
