# AlphaMind Minutes — Week 1 Build Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (inline, recommended here — 16 GB Mac, heavy work must stay sequential) to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship the first 7 Shorts (5 Hindi AI-voice originals + 2 licensed podcast clips with Hinglish subtitles), uploaded as Private and published only on the user's per-video yes.

**Architecture:** Two lanes, one brand. Originals are made by a small script in this repo (`channel/tools/`): Hindi script → Microsoft neural Hindi voice (`edge-tts`) → animated captions on a brand background → logo sting at start and end. Clips reuse the existing pipeline in `/Users/nikhilkumar/Desktop/Projects/videoEditing` (its `CLAUDE.md` rules apply there). Upload and stats happen in YouTube Studio, inside the built-in browser, after the user signs in.

**Tech Stack:** ffmpeg (libass for captions, sidechaincompress for music ducking), edge-tts (installed with `uv tool`), rsvg-convert (librsvg, SVG → PNG), Python 3.9 stdlib, whisper.cpp via video-use (run by the user), YouTube Studio + YouTube Audio Library in the built-in browser.

**Spec:** `docs/superpowers/specs/2026-10-30-alphamind-minutes-channel-design.md`

**Hard rules for every task**
- One heavy command (`ffmpeg`, `whisper-cli`, a render) per Bash call. Never in the background. Never in parallel. If `heavy-cmd-guard` blocks for memory pressure, wait and retry — do not work around it.
- Never run `transcribe.py` yourself. Give the user the command (videoEditing `CLAUDE.md`).
- No subagents except `beat-scout` in the videoEditing repo.
- Never type a YouTube password. Never set a video Public/Scheduled without the user's yes for that video.
- Delete temp files (`*.mp3`, `body.mp4`) after each final render.

---

## File Structure

```
AplhaMinds/channel/
├── brand/
│   ├── brand.md            ← colors, font, voice, closing line (single source of truth)
│   ├── designs.html        ← approved Shorts backgrounds (section 2); logo/banner parked
│   ├── sting.mp4           ← 1 s logo sting, made by make_sting.sh
│   ├── bg/                 ← <topic>.svg + <topic>.png, 1080×1920, no caption-box guide
│   └── music/              ← royalty-free tracks by mood + LICENSES.md
├── ideas/bank.md           ← ideas pulled from podcast transcripts, with episode + timestamp
├── tools/
│   ├── make_sting.sh       ← builds brand/sting.mp4
│   └── make_original.py    ← script .txt → finished Short .mp4
├── scripts/week01/         ← one .txt per original (Hindi, one caption line per line) + sources
├── out/week01/             ← finished Shorts, named "<NN> - <title>.mp4"
├── metadata/week01.md      ← title, description, hashtags, upload status per video
├── licenses/               ← written permission per podcast source (user supplies)
└── stats/log.md            ← weekly numbers from YouTube Studio
```

---

### Task 0: Machine check

**Files:** none

- [ ] **Step 1: Check memory pressure**

Run: `sysctl -n kern.memorystatus_vm_pressure_level`
Expected: `1`. If `2` or `4`, ask the user to close apps and stop here until it's `1`.

- [ ] **Step 2: Check ffmpeg has the caption and text filters**

Run: `ffmpeg -hide_banner -filters | grep -E " (subtitles|drawtext) "`
Expected: two lines, `subtitles` and `drawtext`. If missing: tell the user `brew reinstall ffmpeg` is needed; stop.

- [ ] **Step 3: Install edge-tts**

Run: `uv tool install edge-tts`
Expected: `Installed 2 executables: edge-playback, edge-tts`

- [ ] **Step 4: Confirm the Hindi voices exist**

Run: `edge-tts --list-voices | grep hi-IN`
Expected: `hi-IN-MadhurNeural` (male) and `hi-IN-SwaraNeural` (female).

- [ ] **Step 5: Check ffmpeg has the ducking filter**

Run: `ffmpeg -hide_banner -filters | grep sidechaincompress`
Expected: one line with `sidechaincompress`.

- [ ] **Step 6: Install the SVG converter**

Run: `command -v rsvg-convert || brew install librsvg`
Expected: a path to `rsvg-convert`, or brew finishing the install.

---

### Task 1: Brand kit

**Files:**
- Create: `channel/brand/brand.md`
- Create: `channel/tools/make_sting.sh`
- Output: `channel/brand/sting.mp4`

- [ ] **Step 1: Write brand.md**

```markdown
# AlphaMind Minutes — Brand

- Promise: 1 minute a day to grow.
- Background: #0B1020 (deep navy)
- Accent: #FFD400 (gold) — sting text, caption highlight
- Text: #FFFFFF
- Font: Kohinoor Devanagari (system font, Bold) — handles Hindi and English
- Voice: VOICE_TBD_IN_TASK_2 (edge-tts)
- Closing line (last caption of every original): रोज़ 1 मिनट। कल से बेहतर।
- Clip lane caption accent: FFD400, `--caption-style boxed`
```

- [ ] **Step 2: Write make_sting.sh**

```bash
#!/bin/bash
# Build the 1-second brand sting used at the start and end of every Short.
# Silent stereo 48 kHz audio track so it concatenates cleanly with voiced bodies.
set -euo pipefail
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ffmpeg -y -hide_banner -loglevel error \
  -f lavfi -i "color=c=0x0B1020:s=1080x1920:r=30:d=1" \
  -f lavfi -i "anullsrc=r=48000:cl=stereo" \
  -vf "drawtext=fontfile=/System/Library/Fonts/Kohinoor.ttc:text='AlphaMind Minutes':fontcolor=0xFFD400:fontsize=96:x=(w-tw)/2:y=(h-th)/2:alpha='min(1,t*4)'" \
  -t 1 -c:v libx264 -pix_fmt yuv420p -crf 18 -c:a aac -ar 48000 -ac 2 \
  "$DIR/brand/sting.mp4"
echo "wrote $DIR/brand/sting.mp4"
```

- [ ] **Step 3: Run it**

Run: `chmod +x channel/tools/make_sting.sh && channel/tools/make_sting.sh`
Expected: `wrote .../channel/brand/sting.mp4`

- [ ] **Step 4: Verify**

Run: `ffprobe -v error -show_entries format=duration:stream=width,height,sample_rate -of compact channel/brand/sting.mp4`
Expected: `width=1080|height=1920`, `sample_rate=48000`, `duration=1.0…`. Grab one frame at 0.5 s and look at it: gold "AlphaMind Minutes" centred on navy.

- [ ] **Step 5: Export the approved topic backgrounds**

For each of the 4 topic backgrounds in `channel/brand/designs.html` section 2 (`self-growth`, `heroes`, `wisdom`, `money`), copy its `<svg>…</svg>` into `channel/brand/bg/<topic>.svg` with these changes:
- add `xmlns="http://www.w3.org/2000/svg" width="1080" height="1920"` to the `<svg>` tag;
- delete the dashed caption-box `<rect … stroke-dasharray=…>` and the placeholder Hindi `<text … y="990">` line (captions go there at render time);
- keep the English topic label at the top or bottom.

Then, one per Bash call:
Run: `rsvg-convert -w 1080 -h 1920 channel/brand/bg/self-growth.svg -o channel/brand/bg/self-growth.png`
(repeat for `heroes`, `wisdom`, `money`)
Expected: 4 PNGs. Open each one and compare it with the design page: same colors and motif, no dashed box.

---

### Task 2: Pick the voice (user decision)

**Files:** scratchpad only

- [ ] **Step 1: Make two samples of the same line**

Run (one per Bash call):
`edge-tts --voice hi-IN-SwaraNeural --text "हर दिन सिर्फ़ एक मिनट। यही छोटी आदत आपकी ज़िंदगी बदल सकती है।" --write-media <scratchpad>/swara.mp3`
`edge-tts --voice hi-IN-MadhurNeural --text "हर दिन सिर्फ़ एक मिनट। यही छोटी आदत आपकी ज़िंदगी बदल सकती है।" --write-media <scratchpad>/madhur.mp3`

- [ ] **Step 2: Send both files to the user (SendUserFile) and ask which one.** Also offer `--rate=+10%` if it sounds slow.

- [ ] **Step 3: Record the choice** — replace `VOICE_TBD_IN_TASK_2` in `brand.md` with the chosen voice and rate, e.g. `hi-IN-MadhurNeural, rate +5%`.

---

### Task 2b: Pick background music (user decision)

**Files:**
- Create: `channel/brand/music/LICENSES.md`
- Output: `channel/brand/music/<mood>.mp3` — `upbeat`, `cinematic`, `calm`, `modern` (plus `funny` optional)

- [ ] **Step 1: User signs in** to `https://studio.youtube.com` in the built-in browser. Never type the password.
- [ ] **Step 2: Shortlist** — Studio → Audio Library → filter by mood (Inspirational / Dramatic / Calm / Bright / Funny) and "Attribution not required". Write 2–3 track names per mood in chat for the user.
- [ ] **Step 3: User picks one per mood.** Downloads: the user clicks Download, or says "download <track>" for each one — then Claude downloads that track only. Move each file to `channel/brand/music/<mood>.mp3`.
- [ ] **Step 4: Log the license** for each file in `LICENSES.md`:
```markdown
| File | Track | Artist | Source | Attribution needed |
|---|---|---|---|---|
| upbeat.mp3 | ... | ... | YouTube Audio Library | No |
```
If a track needs attribution, copy its credit line into every description that uses it (Task 7).

---

### Task 3: The originals tool

**Files:**
- Create: `channel/tools/make_original.py`

- [ ] **Step 1: Write make_original.py**

```python
#!/usr/bin/env python3
"""Turn a Hindi script into a finished AlphaMind Minutes Short.

Script file: plain UTF-8 text, one caption line per line. Lines starting with
'#' are notes (sources, hook idea) and are not spoken.

Usage: make_original.py <script.txt> <out.mp4> --voice hi-IN-MadhurNeural
         [--rate +5%] [--bg brand/bg/wisdom.png] [--music brand/music/calm.mp3]
"""
import argparse
import pathlib
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
STING = ROOT / "brand" / "sting.mp4"
BG = "0x0B1020"
MUSIC_GAIN = 0.22          # music level before ducking
AUDIO_FMT = "aformat=sample_rates=48000:channel_layouts=stereo"
# libass scales SRT fonts against a 288-px-tall canvas: 14 -> ~93 px on 1920.
STYLE = ("FontName=Kohinoor Devanagari,FontSize=14,Bold=1,"
         "PrimaryColour=&H00FFFFFF,OutlineColour=&H00000000,"
         "BorderStyle=1,Outline=2,Shadow=0,Alignment=5,MarginL=60,MarginR=60")


def run(cmd):
    print("+", " ".join(str(c) for c in cmd[:3]), "...", flush=True)
    subprocess.run(cmd, check=True)


def spoken_lines(script):
    lines = [l.strip() for l in script.read_text(encoding="utf-8").splitlines()]
    return [l for l in lines if l and not l.startswith("#")]


def main():
    p = argparse.ArgumentParser()
    p.add_argument("script", type=pathlib.Path)
    p.add_argument("out", type=pathlib.Path)
    p.add_argument("--voice", required=True)
    p.add_argument("--rate", default="+0%")
    p.add_argument("--bg", type=pathlib.Path, help="1080x1920 PNG; default plain navy")
    p.add_argument("--music", type=pathlib.Path, help="royalty-free track, looped and ducked")
    a = p.parse_args()
    for f in (a.bg, a.music):
        if f and not f.exists():
            sys.exit(f"missing {f}")

    lines = spoken_lines(a.script)
    if not lines:
        sys.exit("script has no spoken lines")
    if not STING.exists():
        sys.exit(f"missing {STING} - run tools/make_sting.sh first")
    a.out.parent.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory() as tmp:
        tmp = pathlib.Path(tmp)
        text = tmp / "text.txt"
        # One line per sentence so edge-tts emits one subtitle cue per line.
        text.write_text("\n".join(lines), encoding="utf-8")
        voice, srt, body = tmp / "voice.mp3", tmp / "voice.srt", tmp / "body.mp4"

        run(["edge-tts", "--voice", a.voice, f"--rate={a.rate}", "-f", str(text),
             "--write-media", str(voice), "--write-subtitles", str(srt)])

        # The subtitles filter needs ':' and '\' escaped in its path.
        srt_arg = str(srt).replace("\\", "\\\\").replace(":", "\\:")
        if a.bg:
            bg_in = ["-loop", "1", "-framerate", "30", "-i", str(a.bg)]
        else:
            bg_in = ["-f", "lavfi", "-i", f"color=c={BG}:s=1080x1920:r=30"]
        graph = [f"[0:v]scale=1080:1920,subtitles='{srt_arg}':force_style='{STYLE}'[v]"]
        inputs = bg_in + ["-i", str(voice)]
        if a.music:
            # Loop the track, keep it quiet, and push it down further whenever
            # the voice is speaking (sidechain ducking). Output length = voice.
            inputs += ["-stream_loop", "-1", "-i", str(a.music)]
            graph += [
                f"[1:a]{AUDIO_FMT},asplit=2[vo][key]",
                f"[2:a]{AUDIO_FMT},volume={MUSIC_GAIN}[m]",
                "[m][key]sidechaincompress=threshold=0.02:ratio=6:attack=15:release=350[md]",
                "[vo][md]amix=inputs=2:duration=first:normalize=0[a]",
            ]
        else:
            graph += [f"[1:a]{AUDIO_FMT}[a]"]
        run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", *inputs,
             "-filter_complex", ";".join(graph), "-map", "[v]", "-map", "[a]",
             "-shortest", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20",
             "-c:a", "aac", "-ar", "48000", "-ac", "2", str(body)])

        run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
             "-i", str(STING), "-i", str(body), "-i", str(STING),
             "-filter_complex",
             "[0:v][0:a][1:v][1:a][2:v][2:a]concat=n=3:v=1:a=1[v][a]",
             "-map", "[v]", "-map", "[a]",
             "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20",
             "-c:a", "aac", "-ar", "48000", "-ac", "2",
             "-movflags", "+faststart", str(a.out)])
    print(f"wrote {a.out}")


if __name__ == "__main__":
    main()
```

- [ ] **Step 2: Smoke test with a 2-line script**

Create `<scratchpad>/test.txt`:
```
# test only
हर दिन सिर्फ़ एक मिनट।
रोज़ 1 मिनट। कल से बेहतर।
```
Run: `python3 channel/tools/make_original.py <scratchpad>/test.txt <scratchpad>/test.mp4 --voice <chosen voice>`
Expected: three `+ ...` lines, then `wrote .../test.mp4`.

- [ ] **Step 3: Verify output**

Run: `ffprobe -v error -show_entries format=duration:stream=width,height -of compact <scratchpad>/test.mp4`
Expected: `1080x1920`, duration ≈ voice length + 2 s. Grab frames at 1.5 s and at the middle; look at them: Hindi glyphs joined correctly (no broken boxes or separated matras), text centred, inside the margins.
If the glyphs are broken: change `FontName` to `Devanagari MT` and rerun.

- [ ] **Step 4: Smoke test with background and music**

Run: `python3 channel/tools/make_original.py <scratchpad>/test.txt <scratchpad>/test2.mp4 --voice <chosen voice> --bg channel/brand/bg/wisdom.png --music channel/brand/music/calm.mp3`
Expected: `wrote .../test2.mp4`. Frame check: wisdom background behind the captions. Send the file to the user to listen: voice clearly on top, music audible in pauses. Too loud → lower `MUSIC_GAIN` to 0.15; too quiet → raise to 0.30.

- [ ] **Step 5: Clean up** — delete `<scratchpad>/test*`.

---

### Task 4a: Pull ideas from a long podcast

**Files:**
- Create: `channel/ideas/bank.md`
- Input: a transcript in `/Users/nikhilkumar/Desktop/Projects/videoEditing/edit/transcripts/` (already there: FO376 Vaibhav Sisinty, FO527 DY Chandrachud)

- [ ] **Step 1: Pick the episode** with the user. A new one: user runs `./download.sh "<url>"` in videoEditing, then the transcription command from its README (user runs it — never Claude).
- [ ] **Step 2: Read the transcript in slices** (pack it with video-use `pack_transcripts.py` into `edit/takes_packed.md` and read it in parts — the full JSON is too big to read whole).
- [ ] **Step 3: Log 10–15 ideas** in `bank.md`, one row each:
```markdown
| # | Idea (our words, 1 line) | Topic | Episode | Time | Guest | Fact to verify | Used in |
|---|---|---|---|---|---|---|---|
| 1 | Start 10 small businesses, not one big one | Money | FO376 | 00:41:10 | Vaibhav Sisinty | — | — |
```
Rules: write the idea in our own words. No copied sentences, no guest's personal stories or jokes retold.
- [ ] **Step 4: Verify** each "Fact to verify" against a second, independent source in the built-in browser; add the URL to the row. Unverifiable → drop the fact or the idea.

---

### Task 4: Write the 5 week-1 scripts

**Files:**
- Create: `channel/scripts/week01/01-mon-self-growth.txt`
- Create: `channel/scripts/week01/03-wed-indian-hero.txt`
- Create: `channel/scripts/week01/04-thu-wisdom.txt`
- Create: `channel/scripts/week01/06-sat-money.txt`
- Create: `channel/scripts/week01/07-sun-weekly.txt`

Rules for every script:
- 45–60 s when spoken (about 110–140 Hindi words). 8–14 lines. One short sentence per line.
- Line 1 is the hook: a question or a surprising claim, under 8 words.
- One lesson only. The second-to-last line is a single action the viewer can take today.
- Last line is always: `रोज़ 1 मिनट। कल से बेहतर।`
- `#` note lines at the top: topic, hook idea, background, music mood, and for hero/wisdom/money scripts the **source URL for every fact or quote**. No quote without a source. Money: basics only, no "buy this" advice.
- If a script uses an idea from `ideas/bank.md`, add `# idea: #<n> (<guest>, <episode>)` and fill the bank's "Used in" column. The script is written fresh in our words — never a reworded transcript.
- The Sat money script may swap its topic for a bank idea (e.g. idea #1) if the user prefers.

Topics for week 1:
1. Mon — the 2-minute rule: start any habit by doing it for just 2 minutes.
3. Wed — Dr. APJ Abdul Kalam: newspaper boy in Rameswaram to "Missile Man" — the lesson is consistency.
4. Thu — Gita 2.47 (कर्मण्येवाधिकारस्ते): focus on effort, not on the result. Quote the verse exactly with its source.
6. Sat — the 50-30-20 budget rule explained with a ₹30,000 salary.
7. Sun — recap: the 3 lessons of the week in one minute.

- [ ] **Step 1: Write all five files** following the rules above.
- [ ] **Step 2: Fact check** — open every `#` source URL in the built-in browser and confirm each fact or quote matches. Fix or cut anything that doesn't.
- [ ] **Step 3: Show the five scripts to the user and get approval before rendering.**

---

### Task 5: Render the 5 originals (one at a time)

**Files:**
- Output: `channel/out/week01/01 - <title>.mp4` … `07 - <title>.mp4`

- [ ] **Step 1: Render script 01**

Run: `python3 channel/tools/make_original.py channel/scripts/week01/01-mon-self-growth.txt "channel/out/week01/01 - 2 Minute Rule.mp4" --voice <chosen> --rate <chosen> --bg channel/brand/bg/self-growth.png --music channel/brand/music/upbeat.mp3`
Expected: `wrote ...`

Background + music per script:
| Script | `--bg` | `--music` |
|---|---|---|
| 01 Mon self-growth | `bg/self-growth.png` | `music/upbeat.mp3` |
| 03 Wed hero | `bg/heroes.png` | `music/cinematic.mp3` |
| 04 Thu wisdom | `bg/wisdom.png` | `music/calm.mp3` |
| 06 Sat money | `bg/money.png` | `music/modern.mp3` |
| 07 Sun recap | `bg/self-growth.png` | `music/upbeat.mp3` |

- [ ] **Step 2: Check it** — duration 45–65 s, frames at start/middle/end look right. Listen-check is the user's: send the file with SendUserFile.
- [ ] **Steps 3–10: Repeat steps 1–2 for scripts 03, 04, 06, 07**, one Bash call each, waiting for each to finish.

---

### Task 6: Clip lane — 2 podcast clips with Hinglish subtitles

**Files (in `/Users/nikhilkumar/Desktop/Projects/videoEditing`):**
- Input: `/Users/nikhilkumar/Movies/VN/*.mp4` (3 licensed cuts, 2160×3840)
- Output: `channel/out/week01/02 - <title>.mp4`, `channel/out/week01/05 - <title>.mp4` (copied here from the videoEditing output folder)

- [ ] **Step 1: License gate.** Ask the user for the written permission for this podcast and save it (PDF/screenshot/email text) in `channel/licenses/`. No file → no upload of clips. Originals still go ahead.
- [ ] **Step 2: Pick 2 of the 3 clips** with the user for Tue and Fri. Suggested: "Ten ₹1M businesses…" (Tue) and "The next 3-4 years…" (Fri).
- [ ] **Step 3: Transcription — the user runs it.** Give them, per clip, the exact command from the videoEditing README with `--language` set to the clip's real language and `--edit-dir "/Users/nikhilkumar/Desktop/Projects/videoEditing/edit"`. Wait until `edit/transcripts/<stem>.json` exists.
- [ ] **Step 4: Make the captions Hinglish.** Copy the transcript to `edit/transcripts/<stem>.hinglish.json` and rewrite each word's text into Roman-script Hinglish (e.g. `बिज़नेस` → `business`, `आसान` → `aasaan`), keeping every timestamp unchanged. If the speech is English, keep English words as they are and only translate if the user asks.
- [ ] **Step 5: Render per the videoEditing `CLAUDE.md`** — clips are already vertical 2160×3840, so no crop; `--caption-style boxed --caption-accent FFD400`, captions at `--caption-vpos bottom --caption-vpos-pct 0.25`, pointed at the Hinglish transcript. One render per Bash call.
- [ ] **Step 6: Add the brand sting** at the start and the end with the same concat command as `make_original.py` (sting, clip, sting). End caption on the clip: "Full episode on the channel".
- [ ] **Step 7: QC** — frames at start, middle, end; captions clear of faces and of YouTube's bottom UI; audio in sync. Send to the user.

---

### Task 7: Metadata

**Files:**
- Create: `channel/metadata/week01.md`

- [ ] **Step 1: For each of the 7 videos write:**
```markdown
## 01 — Mon — 2 Minute Rule
- File: channel/out/week01/01 - 2 Minute Rule.mp4
- Title (≤ 60 chars, Hindi + 1 English keyword): ...
- Description (2–3 lines + "Roz 1 minute. Kal se behtar." + credit line for clips):
- Hashtags (3–5): #shorts #motivation #hindi ...
- Planned slot: Mon 2026-11-02, 7:00 PM IST
- Status: rendered | uploaded-private | approved | published
```
Clip descriptions must credit the podcast and its guest as the license requires.
Originals built on a bank idea add: `Idea from <guest> on <podcast> (<episode>)`.
Any music track marked "Attribution needed" in `LICENSES.md` adds its credit line.

---

### Task 8: Upload to YouTube Studio (Private first)

**Files:**
- Modify: `channel/metadata/week01.md` (status field)

- [ ] **Step 1: User signs in.** Open `https://studio.youtube.com` in the built-in browser and ask the user to sign in themselves. Never type a password.
- [ ] **Step 2: Upload one video** — Create → Upload videos → choose the file → paste title/description → "No, it's not made for kids" → Visibility **Private** → Save. One upload at a time.
- [ ] **Step 3: Set status to `uploaded-private`** in `week01.md`.
- [ ] **Step 4: Repeat for the other 6.**
- [ ] **Step 5: Ask the user to approve each video by name.** For each "yes", set Visibility → Schedule to the planned slot, and set status to `approved`. No yes → leave it Private.

---

### Task 9: Weekly stats

**Files:**
- Create: `channel/stats/log.md`

- [ ] **Step 1: Every Sunday,** open YouTube Studio → Analytics (signed in) and record for the last 7 days: views, subscribers gained, and per Short: views, average % viewed, and the "Viewed vs Swiped away" rate (YouTube's measure of how many people kept watching instead of scrolling past).
```markdown
## Week 01 (2026-11-02 → 2026-11-08)
| # | Video | Views | Avg % viewed | Viewed vs swiped | Subs gained |
|---|---|---|---|---|---|
Channel: views ..., subs ... (vs last week ...)
```
- [ ] **Step 2: Week 4 review** — rank the 4 topics by average views and % viewed; propose dropping the weakest topic's slot for more of the strongest. User decides.

---

## Done when

- 4 topic background PNGs and 4 logged music tracks in `channel/brand/`.
- `ideas/bank.md` holds at least 10 verified ideas from one podcast episode.
- 7 files in `channel/out/week01/`, each 1080×1920, with sting at both ends; originals have their topic background and ducked music.
- `metadata/week01.md` filled for all 7.
- All 7 uploaded as Private; only user-approved ones scheduled.
- `stats/log.md` exists with the week-1 row after the first Sunday.
