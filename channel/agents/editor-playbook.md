# Editor playbook: toolkit, craft, new cards, QA, limits

**RESTRUCTURE 2026-11-12:** new kinds: `film` renders at 1920x1080 (composition `EpicFilm`, to be built, CP7) and `epicshort` at 1080x1920. Render a film in chapters, one heavy render at a time. Audit rules: `tools/audit.py` constants `FILM_*`, `EPICSHORT_*`.


Linked from `agents/editor-handoff.md`. Written 2026-10-31 from: the guide `~/Downloads/Claude Code + YouTube Shorts Guide.md` (craft and Remotion code only; Higgsfield and ElevenLabs steps are ignored, our voice stays `tools/build_voice.py`), `creative/upgrades-2026-10-31.md` (editor section and the 14-day plan), `studio/KIT.md`, `studio/src/kit/*`, `studio/src/KitDemo.tsx`, `tools/make_sfx.py`, `tools/word_times.py`, `tools/pop_scan.py`, `PRINCIPLES.md`, `agents/auditor.md`.

Hard limits stay: one heavy command at a time (render, ffmpeg, voice build, pop scan), never in parallel, never in the background. Everything the viewer reads is Roman Hinglish. `PRINCIPLES.md` rule 1 (pictures made for the script) beats every shortcut in this file.

---

## 1. Turn the toolkit on

### 1.1 The rule
Every feature is **off by default**. A video gets **at most the one flag the day's plan names** (section 5 of the upgrades file). One flag per video = one variable. Do not change script words, voice or hook on an upgrade day. Features are cumulative across days only when the plan says so: carry earlier days' flags forward in the same `features` object and say so in your note.

Flags that are still only *proposed* (not in `PRINCIPLES.md`, no `audit.py` check): `sfx` (R-A), `frame0` (R-B), `ink` (R-C, changes the flat no-outline style), 60 fps / 4K (R-E). Turn one on for a real, public video only if the owner has approved that day's plan. If unsure, ask; do not guess.

### 1.2 The flags (script JSON `"features": {...}`)

| Flag | Effect | Needs first |
|---|---|---|
| `"sfx": true` | whoosh on scene change, pop when a card lands, sparkle on the end card, plus per-line `sfx` | `studio/public/_sfx/*.wav` exist (15 files; if `ls studio/public/_sfx` shows them, skip `make_sfx.py`) |
| `"sfxDb": -3` | all effects 3 dB quieter (positive = louder). Levels were set by numbers, never heard: expect to tune | `sfx` on |
| `"frame0": true` | no yellow wipe over the first scene. **Only that** (see section 5) | nothing |
| `"camera": "push"` or `"punch"` or `"drift"` | automatic camera over the whole finished scene (`Cam2D`) | nothing |
| `"ink": true` | outline every shape (`InkAll`, width 5, colour `#14182a`) | owner yes for R-C |
| `"words": true` | caption gold highlight uses per-word times | `python3 channel/tools/word_times.py <id>` run **after** the last `build_voice.py` |

Per-line sound in the script line: `"sfx": [{"n":"boing","at":0.4}]` (seconds after that line's card lands; optional `"db"`), or `"sfx": false` to silence that line. Sound names: `whoosh swish pop plop thud ding click tick boing sparkle riser boom coin chime buzz` (`python3 channel/tools/make_sfx.py --list`). Use at most one extra cue per line. A cue that sits on a spoken word fights the voice: put big sounds (boom, riser) into a pause, not on words.

### 1.3 Where the flag lives (and the voice trap)
`build_voice.py` copies `features` from the script JSON into `studio/public/<id>/timeline.json`. `Short.tsx` reads `timeline.features` and lets the render's `--props` override it.
- **Do not re-run `build_voice.py` just to flip a flag.** It re-synthesises the voice and rewrites `timeline.json`, so the voice may change and the day has two variables. Instead: write the flag in the script JSON (so a later build keeps it) **and** add the same `"features"` key by hand to `studio/public/<id>/timeline.json`; or pass it for one render only with `--props` (1.5).
- `word_times.py` writes `lines[i].words` into `timeline.json`. A later `build_voice.py` wipes them. Order: build_voice, then word_times, then render.

### 1.4 Build order of a video with the new tools
One heavy command per step. Wait for each to finish.
1. `python3 channel/tools/make_sfx.py` (once per machine; seconds, no ffmpeg; the pack is already there). Only if `sfx` is the day's flag and the files are missing.
2. Script work (only on a new video): lines, `visual`, `visual_tags`, cards (section 3). Run `python3 channel/tools/audit.py <id>` early: rule 1 blocks late.
3. `python3 channel/tools/build_voice.py channel/scripts/week*/<id>.json` (new video, or a script/mood change). Skip on a pure re-render of an old video.
4. `python3 channel/tools/word_times.py <id>` if `words` is the flag. Read its printed lines: each caption word with its start time. Check that the gold word lands on the spoken word on the contact sheet; it is an estimate, not exact alignment.
5. Look at frame 0 as a still: `cd channel/studio && REMOTION_SHORT_ID=<id> npx remotion still Short ../audit/<id>/frame0.png --frame=0` (one still, light). Is the premise visible? (section 5)
6. Render, one video: `cd channel/studio && REMOTION_SHORT_ID=<id> npm run render -- "../out/weekNN/NN - Title vN.mp4"` (`render` = `remotion render Short --concurrency=2`). Keep the `NN - Title vN.mp4` naming; `audit.py` finds the newest by number. Do not run Remotion Studio at the same time.
7. QA (section 4): pop scan, contact sheet, audit.
8. Copy to `/Users/nikhilkumar/Movies/AlphaMind - Shorts/ready/` by title, no week number, no version (PRINCIPLES rule 5), run `audit.py` again.

### 1.5 One-off flag test without editing any file
`npx remotion render Short out.mp4 --concurrency=2 --props='{"id":"14-thu-kickstart","features":{"sfx":true,"sfxDb":-3}}'` (output into a scratch folder, not `out/`, until it is a real render).

### 1.6 Preview
`npm run studio`, open composition **KitDemo** to see every piece (camera, faces, physics, effects, sound) before using it. Studio and a render are both heavy: not together.

---

## 2. Craft checklist (from the guide; applies to scripts, beat sheets and cards)

Use it when you write `show` lines, draw a new card, or review a card. On an upgrade day for an old video you only change what the day's flag names; use the list to *judge*, and report misses to the manager instead of rewriting.

**Writing the line (the manager owns words; the editor owns the picture)**
1. **One visual beat per line, landing on the exact word.** Name the beat word in your note: line "Pehla dhakka sabse bhaari lagta hai" -> beat word "dhakka" -> the car squashes and leans on that word, not at the line start.
2. **One gag per beat.** One thing a child would smile at: an object opens its eyes, a sweat drop, an inhale before a reveal, a `> <` squint. Not three.
3. **Frame 0 states the premise.** Hero picture, big, centred, readable like a thumbnail (it is also the Instagram cover). No empty intro. **Owner rule 2026-11-02 (PRINCIPLES 16): every new video sets `features.frame0` on and draws line 0's card with real content at progress 0** (see video 18's `TwoBoxesEmpty` for the pattern: show the finished picture and its words, not an empty frame). Check it with the still in 1.4 step 5 before rendering.
4. **The payoff sits on the last word of the line**, the curiosity before it.
5. **Plain words, no hype words, no "!" lines** in the audience text (Hinglish equivalents: no "zabardast", "kamaal", "shocking", "insane"). Exclamation makes the voice over-act. Flag it to the manager; do not rewrite on an upgrade day.
6. **Beat sheet** in your handoff note (not in the script JSON until the owner approves `beat_word` / `gag` fields): a table of time, words, what is on screen, which card, which sound. Take times from `timeline.json` (`start`, `end`, `next` per line) and, if `words` is on, from `lines[i].words`.

**Motion**
7. **Squash, anticipation, stretch instead of cross-fades.** Never fade one drawing into another; half-transparent ghosts read as a glitch. Swap a drawing on the narrowest frame of a squash. Use `squashStretch(frame, hit, fps)` + `squashAbout(sx, sy, footX, footY)`.
8. **Real physics for anything thrown or falling.** `projectile({x0,y0,x1,y1,T,h,spin})` (gravity arc, spin about one turn). A landing gets a small squash. A coin that moves in a straight line is a miss.
9. **Faces on objects, one per video.** `<Eyes>` on the one prop the line is about; pop open with overshoot, blink, look at the action, `squint` (`> <`) never empty lids. More than one face per video = template look (playbook section 6).
10. **No random jitter.** `shake()` is sums of sines times an envelope; `tremble()` is sines. Never `Math.random()` per frame (it also breaks Remotion's repeatable frames).
11. **Every move eased.** Use the `EASE` names (`out`, `inout`, `back`). Linear only for constant-speed things (a conveyor). Camera glides of 1 s or more; holds are perfectly still.
12. **Effects stop when their beat ends.** `Poof`, `Sparkle`, `SpeedLines`, `ImpactRing` take `at` and end by themselves. Nothing keeps wobbling in the next line. Smoke and puffs shrink away; they do not fade.
13. **Life on holds**: `breathe()` about the feet, small bounce on a key word. Only sines.
14. **One focal action at a time.** If the card and the cast both move hard in the same 0.5 s, cut one.
15. **One outline weight family everywhere** (`INK_W` 8 for drawn shapes, thinner for fine detail, same colour `#14182a`). Code-drawn effects use the same ink. Flat colours, no gradients on characters. (Outlines are rule R-C, pending.)
16. **Contact shadow** under things that stand (`<Shadow>`), soft, low opacity.
17. **The last frame loops to the first.** The closing line "Roz 1 minute. Kal se behtar." and the end card stay (PRINCIPLES rule 3). A loop is only a quiet return of the first scene in the last 0.5 s; never cut the closing line. Loop ending is plan day 12; until then, just do not end on a frame that looks dead.
18. **No motion blur**, no random zoom. Everything centred and balanced on holds; nothing important cut by the frame edge or covered by the caption box (`top: 1400`).
19. **Sound on the beat**: effects sit under the voice, big hits go into pauses, silence before a payoff is better than a louder hit.

**Review questions for a finished card (ask each)**
- Can I say in one Hinglish sentence what the picture shows, and is that the line's topic?
- Which word does it land on? Is that frame visible in the contact sheet?
- Is there exactly one gag? Is anything still moving after its beat?
- Any text on it in Devanagari? Any number not in the script or `facts`?

---

## 3. Make a NEW card with the kit

### 3.1 Rules that never bend
- **Rule 1:** the picture is made for this script's topic. Do not reuse a card from another video because it is "nearby". Kit pieces (`Eyes`, `Poof`, `Ink`...) are *tools*, not pictures: using `Eyes` in many cards is fine; using the same finished card in two videos is not.
- A non-generic card kind used by more than 2 videos is flagged as recycled. Generic kinds (list in `visual_registry.json`) fill at most 25% of a video's lines.
- **Roman Hinglish only** on the card: every `<Txt>` and string ("Shuru karo, mann lagega", "Abhi nahi..."). No Devanagari, no English headline unless it is the topic word itself already used in the script. Never invent a number: every digit on a card is in the script or `facts`.
- The face (`Eyes`) has no text; it can never break the language rule.

### 3.2 Steps
1. Per line write the `visual` note in plain words (what the picture is, what moves, on which word), and the `visual_tags` for the video (a new topic gets its own tag, e.g. `kickstart`).
2. New file `studio/src/visuals_<topic>.tsx`. Pattern (copy from `visuals_kickstart.tsx`): a card is `React.FC<{dur: number; show: Show}>` that returns `<Card tint="#..."><svg width={900} height={620}>...</svg></Card>`. The SVG is a 900x620 design space (shown at 87%, sits at y 230-770 so it never covers the narrator's head).
3. Export a map at the bottom: `export const <TOPIC>_CARDS: Record<string, React.FC<P>> = {my_kind: MyCard, ...}`.
4. Register it: import and spread into `ALL` in `studio/src/visuals_topic.tsx`.
5. Register each kind with tags in `studio/src/visual_registry.json` (`"my_kind": ["topic_tag"]`).
6. In the script JSON: `"show": {"kind": "my_kind"}`, `"visual": "..."` on every line, `"visual_tags": ["topic_tag"]`.
7. `python3 channel/tools/audit.py <id>`; then render, QA.

### 3.3 Drawing with the kit
```tsx
import {Ink, Eyes, SweatDrop, Poof, Sparkle, ImpactRing, Shadow, squashStretch, squashAbout, projectile, breathe, tremble, popIn} from './kit';
import {Card, Show, progress} from './visuals';
import {Txt, clamp} from './vkit';

const MyCard: React.FC<{dur: number; show: Show}> = ({dur}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();   // f starts at 0 when the line starts
  const HIT = Math.round(dur * 0.55);                              // the frame of the beat word
  const sq = squashStretch(f, HIT, fps);
  return (
    <Card tint="#eef7ff">
      <svg width={900} height={620}>
        <Shadow x={300} y={500} />
        <Ink>                                                       {/* one outline for everything inside */}
          <g transform={squashAbout(sq.sx, sq.sy, 300, 500)}>
            <rect x={190} y={300} width={220} height={200} rx={36} fill="#f2b45a" />
            <Eyes x={300} y={390} gap={90} r={30} at={Math.round(dur * 0.2)} mood={f < HIT ? 'open' : 'squint'} look={[1, 0]} seed={3} />
          </g>
          <Poof x={440} y={330} at={HIT} />
          <ImpactRing x={300} y={500} at={HIT} />
        </Ink>
        <Txt x={450} y={570} size={40} w={900}>Pehla dhakka</Txt>   {/* text stays OUTSIDE Ink */}
      </svg>
    </Card>
  );
};
```
Notes:
- **`<Ink>` outlines children by inheriting a stroke.** A child that sets its own `stroke` keeps it. `<text>` inside `<Ink>` would get an outline: keep `Txt` outside the group.
- **Do not wrap a card in `<InkAll>`**; `InkAll` is for retrofitting a whole finished scene through the `ink` flag.
- **Eyes / SweatDrop / Poof / Sparkle** use frames relative to the card (frame 0 = the line start, because each line is in its own `Sequence`). `at` is in frames. Draw them around (0,0) and place with `x`/`y`, or pass `x`/`y` directly as above.
- `projectile(o)(tau)` returns `{x,y,z,u,rot}` for `tau` seconds since release; clamp before release (`Math.max(0, f / fps - tRelease)`). Land it **exactly** on the object drawn in the next state so the swap is invisible.
- Hold values: `breathe(f, fps)` (scaleY about the feet), `tremble(f)` (when scared). Both are sines.
- Frames not seconds: `pop(f, at)` in `vkit.tsx` has `fps: 30` hard-coded. Keep new cards on `useVideoConfig().fps`.
- The card is the *picture of the idea*. A spotlight, a tick or a plain text box is decoration: fine as a small part, never the whole card when the topic can be drawn.
- **`Layer` / `CameraRig`** (real depth) are for a whole scene or a new scene file, not for a single `Card`. Use them only when the plan day names depth (day 10): split a scene into 3 layers (`z` 650 near, 1000 cast, 1800 mid, 3000 far), `keys` from `shots.push/pull/pan/punch/cut/chain`, `shake` list only on impact beats, `dof` blur only while zoomed in; measure render time and memory first (blur is slow on this Mac). `features.camera` (flat `Cam2D`) is the cheap alternative. Whether a `CameraRig` can sit inside a `Cam2D` is **not tested**: try it in KitDemo first.

### 3.4 New scene or character
Rule 1 allows a new scene or cast member when the topic needs it (shopkeeper in a shop line). Same ink and colour rules. Add it in `scenes.tsx` / `cast.tsx`; do not change an existing look that other videos use without telling the manager (it changes old renders).

---

## 4. QA step: pop scan, contact sheet, audit

Order after a render finishes (one heavy command at a time): pop scan -> contact sheet -> `audit.py`.

### 4.1 Pop scan
```
python3 channel/tools/pop_scan.py "channel/out/week03/14 - Mood Ka Intezaar Mat Kijiye v2.mp4" --id 14-thu-kickstart
```
One ffmpeg at 135x240 grey, a few seconds. Needs the render to be finished and `--id` to label events (it reads `studio/public/<id>/timeline.json`). Quote the path (spaces). Exit code 1 = at least one event needs a look.

How to read it:
- Header: `<file>: N frames, median change X, E events, floor 2.5`. *Median change* is the normal frame-to-frame difference of this video (0-255 scale). A frame is flagged when it is above 2.2x the local median (+-15 frames) **and** above the floor 2.5. Flags within 0.4 s are merged into one **event** (a wipe lasts about 0.3 s).
- Each event: `start-end s  peak change V (R x local median)  label`.
  - `opening (first scene + cast pop-in)`: start before 0.6 s. Expected (cast and card spring up from scale 0). When `frame0` is fixed (section 5) this label should disappear; until then it hides real problems at the start, so also look at frame 0 by eye.
  - `scene change`: within -0.1 to +0.45 s after a scene change in `timeline.json`. Expected: the yellow wipe.
  - `line start / card pop`: same window after a line start. Expected: the new card and cast spring in.
  - `UNEXPLAINED`: mid-line jump, no scene change or line start nearby. **Look.** It is an intended in-card pop (a "Click!" bubble), a caption box change, or a glitch (a re-pop, a ghost, a layer popping in). Extract the frames just before and after (one ffmpeg per call): `ffmpeg -ss <t-0.1> -i <video> -frames:v 1 channel/audit/<id>/a.png` and `-ss <t+0.1>` for `b.png`, read both.
  - `LAST FRAME`: the peak is within 0.1 s of the video end. **Look.** The video must end on a settled frame, not a jump.
- Last line: `K event(s) need a look` or `all events explained`. Only `UNEXPLAINED` and `LAST FRAME` count.
- Every flag in your handoff note ends as one of: **intended** (say which element: "Click! pill pops at frame 22 of line 4"), **fixed** (say the edit, re-render, re-scan), or **open** (tell the owner). Never silence a flag by raising `--ratio` or `--floor` to hide it.

### 4.2 Video 14 v2: the open case (from `out/week03/14 - Mood Ka Intezaar Mat Kijiye v2.mp4`)
Pop scan shows three things to investigate:

1. **Hard jump on the last frame at 26.23 s. Likely cause (found by reading the code and the timeline, not yet confirmed on a render):** `timeline.duration` is 26.242 s. The composition length is `Math.ceil(26.242 * 30)` = **788** frames (index 0 to 787), but `Short.tsx` ends the last line's `Sequence` (line 184: `Math.round(timeline.duration * fps)` = **787**) and the last scene block (`SceneBlocks`, `to = total`, duration `Math.round(...)`) one frame early. So frame 787 (t = 26.233 s) has no scene, cast or end card: only the dark background, topic chip, progress bar and the caption. That is exactly a one-frame hard jump at 26.23 s. The same can happen on any video whose `duration * 30` has a fractional part below 0.5 (here .26). Check by reading frame 787 (`-ss 26.233` one frame). Fix = TODO 1 for the owner (use `durationInFrames` as the end of the last line and last scene block). Until then, no video that shows this should be called clean.
2. **Unexplained at 14.2 s** (line 4 "Shuru hote hi aksar mann lagne lagta hai", scene change at 13.29 s so the scene wipe is already past). Likely: the `Click!` pill in the `brain_click` card pops at frame 22 of the line (`pop(f, 22)` in `visuals_kickstart.tsx`) = 13.29 + 0.73 = 14.02 s and settles near 14.2 s. If so it is an intended in-card pop, large dark shape on a light card, which is why it crosses the threshold. **Unconfirmed.**
3. **Unexplained at 15.1 s** (same line, 0.75 s before the line ends). Candidates: a caption chunk change (the dark caption box changes width when the chunk goes from three words to the short last chunk "lagta hai."), or the card's `progress()` finishing. **Unconfirmed; no cause found by reading.**
To close 2 and 3: extract the frames before and after each (4 frames, one ffmpeg per call), look at what changes, and write the answer in the handoff note. If it is a caption chunk change, it is below the intent of the scan; ask the owner for the allow-list (TODO 4) instead of changing the captions.

### 4.3 Contact sheet and audit
- `python3 channel/tools/contact_sheet.py <id> "<video>" channel/audit/<id>/sheet.jpg` (one ffmpeg): one frame from the middle of each line only. Frame 0, each card pop and the last frame are **not** on it yet (TODO 6): extract frame 0 and the last frame by hand (`remotion still --frame=0` and `--frame=<durationInFrames-1>`) and look at them.
- `python3 channel/tools/audit.py <id>` after the render and the copy. It does not run `pop_scan` yet; the auditor reads your pop-scan note.
- Say in the note what you did **not** check: sound by ear, phone view, platform overlays.

### 4.4 Sound check
You cannot hear. Report: flag on, `sfxDb`, cue list (`autoCues` rules: whoosh at scene changes, pop 0.14 s after a card appears, sparkle on the end card, plus per-line cues), `audit.py` loudness (must stay -16 LUFS plus or minus 2) and peak (not above -1.0 dBFS). The owner does the listen and may ask for `sfxDb` changes. Do not call SFX "good", only "present and within loudness".

---

## 5. Known limits and what to fix next

1. **Sound levels were set by numbers, never heard.** `SFX_DB` in `kit/sfx.tsx` and the guide's ranges (whoosh -25 to -31, impact -14 to -19, bed -26 to -33 dB) are for an English voice mix; starting values only. Day 1 needs the owner's ear.
2. **`word_times.py` is an estimate** (syllable counts on voiced sound, snapped to quiet dips), not aligned words. Hindi spelling in Roman vs the Devanagari `say` can make word counts differ: the tool splits the *Roman* caption, so counts match the caption; timing is the estimate.
3. **60 fps and 4K are blocked.** `audit.py` blocks any file not 1080x1920 at 30 fps (lines 226-230) and `Root.tsx` has `FPS = 30`. Do **not** render `--scale=2`, `--fps` changes, or the guide's `--gl=angle` 4K recipe for a real video until the owner approves rule R-E and `audit.py` allows it. Before 60 fps there is extra work: much of our motion is counted in **frames**, not seconds (`vkit.tsx` `pop` has `fps: 30` hard-coded, `Person` uses `f / 14`, `squashStretch` uses 5 frames of anticipation, `Eyes` blink period and every `at`), so at 60 fps it all runs twice as fast. Convert to seconds first.
4. **UPDATE 2026-10-31 (`decision.md` D17): the frame-0 fix below is built** (`InstantCtx`, `Captions` first chunk, `Person`/`Card`/`EndCard`), still behind the `frame0` flag and used only on video 18. Check each first card at progress 0 before turning it on for another video. Pops you have checked can be listed in the script JSON `pops` (D18). Original note: **`frame0` only removes the wipe.** After it, frame 0 is still mostly empty (by code reading; confirm with one still): the cast is at scale 0 (`cast.tsx` line 42), the card is at scale 0 (`visuals.tsx` `Card` line 21 and `EndCard` line 237), and the first caption starts at 0.35 s (`LEAD_IN` in `build_voice.py`; `Captions` skips anything before `line.start - 0.05`). The topic chip and the progress bar are the only things there. Plan the fix as one build, behind the `frame0` flag (so old renders do not change):

   **Short.tsx**
   - `Captions`: take `frame0`; for line 0 show the first chunk from t = 0 (replace the `t < line.start - 0.05` skip for `line.i === 0`), and draw it at full scale (no `0.85 + 0.15 * pop` for that chunk at frame 0).
   - `Cast`: new prop `instant`; pass `instant={ft.frame0 && i === 0}` from the `lines.map`; pass it to each `Person` and set their `enterDelay` to 0.
   - `Example`: pass `instant` (or wrap line 0 in a small React context `Frame0Ctx` from the kit that `Card` and `EndCard` read).
   - Last line: use `durationInFrames` instead of `Math.round(timeline.duration * fps)` as the end (also fixes the last-frame jump of 4.2; safe without a flag, owner decides).

   **cast.tsx** `Person` (line 42): add `instant?: boolean`; `const pop = instant ? 1 : spring({...})`. (`RobotActor` has no spring, nothing to change.)

   **visuals.tsx**
   - `Card` (line 21): `const s = instant ? 1 : spring({...})`, read from the context or prop. Every topic card goes through `Card`, so one edit covers all `visuals_*.tsx`.
   - `EndCard` (line 237): same.
   - `Example` (line 248): accept and forward `instant`.
   - **Per card check, not code:** many cards draw their parts by `progress(f, dur, 4)`, so at frame 0 their moving parts are empty. For the first line's card, the main picture (sofa, meter, phone) must already be drawn at p = 0; only the extras (a bubble, a count) may arrive. Check the first card of each video.

   **Not in this fix:** shortening `LEAD_IN` (plan item E2) is a separate variable; do not mix it in. A persistent cast across lines (C6; today every line restarts the cast spring from 0, breathing and blink phase, because each line has its own `Sequence`) is the next step after `frame0`; the same `instant`/`settled` prop can carry it.
5. **Rules not yet owner rules.** Outlines, SFX, frame 0, 60 fps/4K, neutral end card (still says "Subscribe" with a bell on both platforms) are **proposed**, not in `PRINCIPLES.md`, and `audit.py` has no check for them. Per PRINCIPLES rule 9 a rule is added to `PRINCIPLES.md`, `audit.py` and `agents/auditor.md` the same day.
6. **Untested:** `InkAll` on a full Short (blush ovals, eyes and shadows may need `stroke: none`); `CameraRig` inside `Cam2D`; blur render time on 16 GB; `tblend`-based pop scan on all 15 renders (only video 14 v2 has been read).

---

## 6. Handoff note (what you tell the manager and auditor after a build)
Short, plain, verdict first: which flag was on; what changed; build order you ran; pop-scan result with every flag marked intended / fixed / open; frame 0 and last frame looked at (yes/no); loudness and peak; not checked (sound by ear, phone view); next step with an owner.

## Voice for new scripts (owner decision 2026-10-31, `decision.md` D22; replaces the D20 text)

New script JSON gets `"voice": {"engine": "gemini_or_edge", "name": "auto", "fallback": "hi-IN-MadhurNeural"}`. `build_voice.py` tries Gemini TTS first (free tier, ONE request per video, 10 requests a day, voice by topic from `tools/voices.json`, Knox for self-growth). If Gemini is not available (daily cap, no key, network, bad audio) it uses Edge Madhur and prints which engine it used. Kokoro and Chatterbox were rejected by the owner's ear: do not use them. Videos already built with Edge keep their voice until the owner asks for a rebuild: a rebuild changes `voice.wav` and wipes `word_times` (see above). The printed line `engine=gemini` or `engine=edge` goes into the posting note, so the owner knows which voice a video has.

## Epic stories: Epic Miniature look (owner, 2026-11-05) — RETIRED 2026-11-18
**Superseded by the Leela standard (PRINCIPLES 38-45, `leela-style-guide.md`, code `studio/src/leela/`). The notes below are kept only for rebuilding old videos; never use them for new work.**

### Old Epic Miniature notes
Owner chose this look as the best ("faces pe expressions kaafi dikh rahe hain") and it is the only look for Ramayan, Mahabharat, Puranas and Veda/Upanishad story videos.
- Engine: `studio/src/epic/mini/` (README there). Composition `EpicMini`. Characters: `Person.tsx` (ram, lakshman, sita, surp, ravan, minister; tiers vana and raja; 10 moods incl. `quiet`; poses incl. namaste, chest, stop, lungeS, foldlow). Scenes: `scenes.tsx` (clearing, arch window, camp, court, map). Props: `props.tsx`. Frame layer: `frame.tsx` (border, caption tablet, place plaque, ember).
- Each line is one shot component. Faces must carry the feeling of the line, also in wide shots; use an arch-window close-up for the key feeling (head about 270 px tall). Heroes: calm, human, no halo. Armies: faceless silhouettes. No blood or wounds.
- The last line draws the shared `EndCard` (done by `MiniVideo`). Voice and music are the video's own `voice.wav` and `music.wav`.
- Render one at a time: `npx remotion render src/index.ts EpicMini <out.mp4> --concurrency=1 --props='{"id":"<id>"}'` (about 3 min). Check one still per shot first (`remotion still ... --frame=N`), then the full render, then `audit.py`.
- `audit.py` skips the card-kind checks for scripts with `"engine": "epic-mini"` (the plan and the frame review judge the pictures).

