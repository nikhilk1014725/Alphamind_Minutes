# AlphaMind Minutes — Video Style Playbook

**For:** the AI video editing agent that makes every AlphaMind Minutes Short.
**Written:** 2026-10-30. **Status:** v1, tested on one Short (`06 - 800 Log = 1 Crore`).
**Goal:** every video looks alive (moving scenes, a storyteller, examples on screen) and sounds human (not a flat robot voice).

Read this whole file before making a video. Follow the rules marked **MUST**.

---

## 0. The 12 rules (short version)

1. **MUST** use the flat 2D cartoon style: our own cast on layered, moving backgrounds (section 2).
2. **MUST** put a storyteller on screen: **Mitra**, our narrator, talks with a moving mouth (section 3).
3. **MUST** change the scene every 1–3 lines (about every 4–8 seconds). Never hold one still picture for longer than 8 s.
4. **MUST** show an example on screen for every line that has a number, a thing or an idea (section 4). The captions say it, the card shows it.
5. **MUST** write captions in **Hinglish (Roman script)**, never Devanagari (section 5).
6. **MUST** keep captions to 1–3 words per chunk, with the word being spoken in gold.
7. **MUST** write the script to be spoken: short sentences, everyday Hinglish, English words where people really say them (section 6.2).
8. **MUST** synthesize the voice **one line at a time**, with its own pace per line and real pauses between lines (section 6.3).
9. **MUST** run the voice cleanup chain and duck the music under speech (sections 6.4 and 7).
10. **MUST NOT** copy characters, art or audio from any other channel, including the reference video. We copy the *style*, never the *assets* (section 1.3).
11. **MUST** keep heavy jobs one at a time (16 GB Mac). Render with `--concurrency=2`.
12. **MUST** pass the QC checklist (section 10) before a video goes to the user.
13. **MUST** speak the closing line "Roz 1 minute. Kal se behtar." **fast**: `"mood": "+22%"`, quicker than every other line (user's request).
14. **MUST** copy every finished video to `/Users/nikhilkumar/Movies/AlphaMind - Shorts/ready/` named `<title>.mp4` (no week number, no version). Move it to `/Users/nikhilkumar/Movies/AlphaMind - Shorts/uploaded/` once it is on both YouTube and Instagram.
15. **MUST** draw the pictures for the script's own topic and keywords. Never recycle a card or scene across videos. If a line says AI, bot or machine, show Bolt the robot or a thinking machine; WhatsApp, a phone chat; a shop, a shop; a degree, a certificate and cap; and so on. Every script lists `visual_tags` and a `visual` note per line, every card kind is registered with tags in `studio/src/visual_registry.json`, generic cards (swap, recap, paper, spotlight...) fill at most 25% of lines, and a non-generic card used by more than 2 videos is rejected. New topic = new `visuals_<topic>.tsx` (and a new scene or character if needed). Enforced by `tools/audit.py` (checks visual-tags, visual-generic, visual-offtopic, visual-recycled, visual-keyword) and by the auditor's frame review. Owner rule, 2026-10-30. See `channel/PRINCIPLES.md`.

---

## 1. The reference video, and what we take from it

**Reference:** "Valmiki vs Tulsidas | Which Ramayan is True and Real", channel FaithvsFact, https://www.youtube.com/watch?v=gRsLj0SKWG8 (13 min 21 s, 1920×1080). Studied from 1:41 onward, plus samples across the whole video.

### 1.1 What the reference does (observed)

| What we saw | Where | Why it works |
|---|---|---|
| **Flat 2D vector art**: simple shapes, soft shading, warm earthy colours. **Outlines: owner said YES on 2026-11-01 (rule R-C).** One outline weight on every cast and prop shape, no other weights. Rolled out in the 14-day upgrade plan: first on the cast only (B1), cards unchanged until the owner sees the cast result. Before that, no outlines. | everywhere | Clean, readable on a phone, cheap to animate. Outline makes the cast pop off pastel scenes at thumbnail size |
| **A new location for each story beat**: hut with a fire, forest, palace court, city walls, seashore with a city on the horizon, a map of India | 1:41, 3:00, 6:25, 8:40, 11:40, 13:10 | The eye always gets something new |
| **A stable set while the action moves**: the hut stays, characters walk in, a fire grows, a character changes | 1:41–2:03 | Motion inside the scene, not just cuts |
| **Characters are puppets**: they stand, gesture, enter and leave; simple limb motion | 1:48–2:03, 8:40 | Feels animated without frame-by-frame drawing |
| **Effects on top**: animated fire, a flying chariot, light glows | 1:48, 2:03, 11:40 | Small moving details keep attention |
| **Chapter cards** on a sky background between sections | 4:22 | Gives rhythm and a clear structure |
| **Captions**: bottom centre, small-caps serif, short groups of 4–6 words, key names kept in Devanagari | everywhere | Readable; names stay authentic |
| **Narration is voice-over**: we saw no on-screen narrator in our 12 samples | — | (We add one; see section 3) |

### 1.2 What we change for Shorts (9:16, 30–60 s)

- **Faster rhythm:** the reference holds a set for 10–20 s (long video). A Short changes the scene every **4–8 s**.
- **A storyteller on screen:** you asked for a person telling the story. Mitra stands in every scene and talks.
- **Examples:** the reference rarely shows numbers or diagrams. Our topics (money, habits, careers) need them, so every line gets an example card.
- **Captions:** larger (80 px), in Hinglish Roman script, with the spoken word highlighted.

### 1.3 Characters: our own, in the same style (important)

The reference's characters and backgrounds are **FaithvsFact's own artwork**. Reusing them in our videos would be copyright infringement, and a strike or "reused content" flag can block the channel from earning.

So the rule is: **copy the style, build our own cast.**
- Same *kind* of characters: flat 2D Indian characters, simple shapes, warm colours.
- Our own *designs*: Mitra (narrator), shopkeeper, teacher, gym trainer, and more as topics need them (section 3.3).
- For Indian heroes and epics (Ram, Sita, Kalam, Bhagat Singh…), draw **our own versions**. The people and stories are public; another channel's drawings of them are not.

---

## 2. The look: scenes and layout

### 2.1 Screen layout for a 1080×1920 Short

| Zone | y (px) | What goes there |
|---|---|---|
| Progress bar | 0–12 | Thin gold bar that fills as the video plays |
| Topic chip | 110–170 | e.g. `MONEY & CAREER` in the topic colour |
| **Example card** | 230–770 | The visual that illustrates the line |
| **Cast** | 830–1330 | Mitra and other characters, feet on the ground line (y 1330) |
| **Captions** | 1400–1560 | Hinglish, 1–3 words, dark pill behind |
| Quiet zone | 1600–1920 | Ground texture only: YouTube puts its title and buttons here |

Keep the right edge (x > 960, y 900–1700) free of important text: YouTube's like/comment buttons sit there.

### 2.2 Scene library

Built in `channel/studio/src/scenes.tsx`. Every scene is **layers**: sky → far layer → near layer → ground.

| Scene | Use for | Colours |
|---|---|---|
| `city` | everyday life, jobs, followers, ambition | blue sky, colourful buildings |
| `market` | money, business, shops, customers | warm sky, stalls with awnings, string lights |
| `stage` | crowds, fame, the spotlight, choices | dark purple, sweeping spotlights |
| `room` | study, planning, writing, habits at home | warm wall, window, desk, plant |
| `sunrise` | endings, new starts, the closing line | orange sky, rising sun, hills |
| `coast` | small-town childhoods, Rameswaram, humble starts | sea, boats bobbing, temple tower |
| `sky` | dreams, ambition, flying | blue sky, jet crossing, green hills |
| `launchpad` | science, space, big launches | night sky, stars, rocket on a gantry |
| `kurukshetra` | Gita, epics, inner battles | dusty plain, waving flags, chariot |

**To add a scene:** add a component in `scenes.tsx` with 3–4 layers, register it in `Scene`, add it to this table. Ideas for next ones: `village`, `classroom`, `office`, `gym`, `temple-courtyard`, `riverbank`, `map-of-india`, `night-sky` (for chapter cards), `battlefield` (heroes topic).

### 2.3 Motion rules (nothing is ever still)

- **Parallax:** far layers drift slowly (0.25–0.4 px/frame), near layers faster (0.7–0.9 px/frame).
- **Slow push-in:** every scene zooms from 100% to 108% over 10 s.
- **Scene change:** a diagonal gold wipe, 9 frames (0.3 s). Group lines that share a scene so the parallax keeps flowing.
- **Living details:** at least one moving extra per scene (spotlights sweep, the sun rises, lights sway, clouds drift).

---

## 3. The cast and the storyteller

### 3.1 Mitra: our narrator

- Young Indian guide: teal kurta, glasses, friendly face. Stands at the left (x ≈ 230), 500 px tall.
- Appears in every line unless the line is about other characters.
- Waves at the end card.

### 3.2 How characters move (all automatic, in `cast.tsx`)

| Motion | How |
|---|---|
| Breathing | Body moves up and down 4 px on a slow sine wave |
| Blinking | Eyes squash shut for 4 frames every ~3 s |
| Talking | Mouth opening follows the **loudness of the voice** frame by frame (`visualizeAudio`), so it moves exactly when speech happens |
| Head tilt | Small sway, a bit more while talking |
| Gestures | Right arm rotates up to wave; left arm swings gently |
| Entrances | Characters pop in with a spring, 7 frames apart |

**Upgrade later, still free:** real mouth shapes with **Rhubarb Lip Sync**. It reads a WAV and outputs a timed list of 6–9 mouth shapes (A–F, plus G/H/X). Use `--recognizer phonetic` for Hindi, because the default recognizer is English-only. Command:
```bash
rhubarb -r phonetic -f json -o channel/studio/public/06-sat-money/mouth.json channel/studio/public/06-sat-money/voice.wav
```
Then draw 6 mouth shapes in `cast.tsx` and pick the shape for the current time from `mouth.json`.

### 3.3 Adding a character (about 1 line of code)

Every character is one `Person` with a different `Look` (skin, top, bottom, hair style, extra prop). Add an entry to `CAST`:
```ts
farmer: {skin: '#8d5a3b', top: '#f2e8cf', bottom: '#6b4f2a', hair: '#222', style: 'cap', long: true, extra: 'moustache'},
```
Current cast: `narrator` (Mitra), `shopkeeper`, `teacher`, `trainer`, `kalam_young` (boy with newspapers, 380 px), `kalam` (white swept hair, navy bandhgala), `krishna` (blue skin, gold crown with peacock feather, flute), `arjuna` (gold helmet, bow). Without Mitra in a line, the cast stands centred.

Rules: keep the same body shape and proportions for everyone (consistency); vary clothes, hair, colour and props. Use a varied, realistic range of Indian skin tones.

**Bigger upgrade (optional):** for richer characters (e.g. epic heroes), draw them once as layered SVG parts (head, torso, arms, legs, mouths) in the same flat style, by hand or by AI image tool + tracing, then rig them like `Person`. Never generate a new look for the same character per video: one design per character, reused forever.

---

## 4. Show, don't just say: example cards

**Rule:** while the caption *says* something, the card *shows* it. A viewer with the sound off should still get the point.

### 4.1 How to pick a card for a line

| The line contains… | Card | Example |
|---|---|---|
| A count of people | `people` (grid filling to the number) | "Sirf 800 log chahiye" → 800 icons fill |
| A money amount | `counter` (number rolls up in ₹) | "₹8 lakh har mahine" |
| Money per person | `coin` (coins rise from people) | "₹1,000 / mahina" |
| Months or a year | `calendar` (months fill, total rolls, stamp) | "Saal bhar mein ≈ ₹1 crore" |
| Fame or followers | `followers` (phone, count, red cross) | "Lakhon followers nahi chahiye" |
| "Everyone / the masses" | `crowd` | "Sabko khush karna padega" |
| "A small group / the few" | `spotlight` | "Ek chhota group" |
| Finding or noticing a problem | `magnifier` | "Jinki problem aap samajhte hain" |
| Fixing it, or a success | `solved` (! turns into ✓) | "Problem solve kijiye" |
| An action for the viewer | `paper` (handwriting appears) | "Aaj hi likhiye…" |
| The closing line | `endcard` (logo + Subscribe) | "Roz 1 minute. Kal se behtar." |
| Characters doing the talking | `none` (the cast is the picture) | "Dukaandaar, teacher, gym trainer" |

More cards (in `visuals2.tsx`):

| Card | Use for | Fields |
|---|---|---|
| `timer` | "2 minute", any short time | — |
| `swap` | big habit → small version | `items: [from, to]` |
| `streak` | a week of trying; `fail: true` breaks on day 3 | `fail` |
| `seed` | small things grow | — |
| `start` | "just begin" | — |
| `steps` | progress, one step at a time | — |
| `newspaper`, `report` | childhood, school | — |
| `rank` | missed the cut-off | `count`, `highlight` (1-based row) |
| `broken` | a dream breaks, then turns upward | — |
| `rocket` | science; `launch: true` lifts off | `launch`, `label` |
| `orbit` | satellites, reaching the goal | `label` |
| `badge` | titles and honours | `label`, `sub` |
| `doors` | one door closes, another opens | — |
| `worry` | result anxiety | — |
| `verse` | Sanskrit/Hindi verse, one line lit | `items`, `highlight`, `sub` (source) |
| `control` | in your hands vs not | `items: [not, yes]`, `highlight` |
| `focus` | full attention on the work | — |
| `recap` | numbered list of lessons | `items`, `highlight` (−1 = all) |

**Never invent numbers on a card.** If the source says "hours", the card says "ghanton", not "90+ ghante".

### 4.2 Card rules

- Pops in with a spring (0.3 s), then **animates its idea over the line** (count, fill, reveal), finishing at ~80% of the line.
- Text on cards: at most 3 words, and only words the voice also says (or a number).
- Use the brand palette: navy `#14182a`, gold `#FFD400`, teal `#2a9d8f`, red `#e63946` for "no" and warnings.
- **New card types:** add a component in `visuals.tsx`, add a case in `Example`, add a row to the table above. Good next ones: `bar-compare` (two bars), `timeline` (years), `checklist`, `before-after`, `map` (India map with a pin), `quote` (for Gita/Kalam lines, with the source shown small).

---

## 5. Captions in Hinglish

### 5.1 The script carries two versions of each line

```json
{"say": "सिर्फ़ आठ सौ लोग चाहिए।",   "cap": "Sirf 800 log chahiye."}
```
- `say`: what the voice reads (Devanagari for Hindi words, English words in English, numbers written as words so the voice reads them right).
- `cap`: the same words in Hinglish Roman script, numbers as digits and `₹`.
- **MUST:** `cap` is a word-for-word match of `say`. Don't summarise.

### 5.2 Hinglish spelling (keep it consistent)

Use the spelling people type on WhatsApp, not a formal transliteration:

| Write | Not |
|---|---|
| nahi, hai, hain, mein, aur, kya | nahīṁ, haiṃ, meṃ |
| chahiye, kijiye, likhiye | cāhie |
| paise, log, mahina, saal | paisē |
| problem, group, teacher (English stays English) | prōblam |

### 5.3 Timing and look

- Each line has an exact start and end (from line-by-line voice, section 6.3). Inside a line, each word gets time in proportion to its length.
- Chunks: up to 3 words, at most ~16 characters, and a chunk always ends at a comma or full stop.
- Look: 80 px, weight 900, white; the word being spoken turns gold `#FFD400`; dark pill behind; small pop-in for each chunk.
- **Upgrade (free):** for exact word timing, run whisper.cpp on `voice.wav` with word timestamps and map the words onto `cap`. Only worth it if captions visibly drift.

---

## 6. Fixing the robotic voice

### 6.1 Why the first video sounded robotic

1. **One long block of text** was synthesised at once, at one fixed speed, so there was no variety from line to line.
2. **Formal, written Hindi** ("कीजिए", long sentences) instead of how people talk.
3. **Hardly any pauses**: lines ran into each other.
4. **Dry studio sound**: no room tone, no EQ, so it sounded "computer-made".
5. **The engine itself**: Microsoft's free neural voice (edge-tts) has flat intonation, especially in Hindi.

Points 1–4 are fixed in the new pipeline at no cost. Point 5 needs a better engine (section 6.5).

### 6.2 Write for the ear

- One idea per line, at most ~12 words.
- Conversational Hinglish: "problem", "group", "solve" stay English. Use "आप" consistently.
- Questions and answers: "और साल भर में? लगभग एक करोड़।" Questions make the voice rise and fall.
- Numbers as words in `say` ("आठ सौ", "एक हज़ार रुपये"), digits only in `cap`.
- Commas where you want a breath. Use `!` sparingly, for the one surprising number.

### 6.3 Speak line by line (done in `tools/build_voice.py`)

- Each line is synthesised on its own, with its own pace (`mood`: −4% for a calm, important line, +4% to +12% for energy, **+22% for the closing line**).
- Pitch lowered by 2 Hz for a warmer tone (edge-tts).
- Silence trimmed off each line, then **our own pauses** are added: 0.22 s normally, 0.42 s after `?` or `!`, +0.12 s at a scene change.
- Result: exact timings per line, which also drive scene cuts, cards and captions.

### 6.4 Clean-up chain (applied to the joined voice)

```
highpass 70 Hz → cut 250 Hz by 2 dB (less boxy) → boost 3.5 kHz by 3 dB (clearer)
→ compressor 3:1 → small room echo (28/46 ms, very low) → loudness −16 LUFS
```
The room echo is what removes the "dry robot" feel; keep it subtle.

### 6.5 Voice engine ladder (best value first)

| Engine | Cost | Hinglish quality | Status |
|---|---|---|---|
| **edge-tts** (Microsoft, `hi-IN-MadhurNeural` / `SwaraNeural`) | Free, no key | OK, flat intonation | **In use now**, working |
| **Gemini 3.8 Flash-Lite TTS** (Google) | **Free tier** (rate-limited; Google may use free-tier data to improve its products). Paid: $0.0015 per 10 s through Dec 31, 2026 | Good; 100+ languages; style per line ("warm and excited"), inline `<short pause>`, `<breath>` | Needs a free API key from Google AI Studio. **Not tested yet** |
| **Sarvam Bulbul v3** (Indian) | ₹3 per 1,000 characters ≈ **₹1.5–2.5 per Short**. ₹100 free credits on signup (about 40 Shorts) | **Best for Hinglish code-mixing** in independent 2026 tests; 35+ Indian voices; pace 0.5–2.0 | Built into `build_voice.py` (`--engine sarvam`). Needs `SARVAM_API_KEY`. **Not tested yet** |
| ElevenLabs | Free plan is **non-commercial, attribution needed**. Commercial use starts at ~$5–6/month (Starter) | Very natural, best overall polish | Only if Bulbul falls short |
| Kokoro (local, free) | Free, offline | Hindi voices graded **C** by its makers | Not recommended for Hindi |
| Your own voice | Free | Most human | Record with a phone in a quiet room; same cleanup chain |

**Decision (2026-10-30):** the user chose to **stay on the free edge-tts voice** (`hi-IN-MadhurNeural`). Use it for every video, with sections 6.2–6.4 applied. The options below are for later, only if the user asks.

**Option for later:** get a free Sarvam key (₹100 credit covers the first ~40 Shorts), run the same script with `--engine sarvam --voice shubh` (or `aditya`, `rahul`, `priya`, `kavya`), and A/B it against edge-tts on a phone speaker. Keep whichever wins and stay with **one voice** for the brand.

Gemini TTS snippet (from Google's docs; not yet wired into `build_voice.py`):
```python
from google import genai
client = genai.Client()  # reads GEMINI_API_KEY
r = client.interactions.create(
    model="gemini-3.8-flash-lite-tts",
    input=[{"type": "user_input", "content": [{"type": "text",
            "text": "सिर्फ़ आठ सौ लोग चाहिए। <short pause>",
            "annotations": [{"type": "speech_metadata", "style": "warm, confident, like telling a friend a secret"}]}]}],
    response_format={"type": "audio"},
    generation_config={"speech_config": [{"voice": "<a Hindi voice id from client.voices.list(language_code=['hi-IN'])>"}]},
)
```
Rule for Gemini: keep `style` short (a few words). Long "director's notes" make the voice drift between lines.

### 6.6 Voice listening test (before every upload)

Play it on a **phone speaker**, not headphones:
- [ ] Every number is said correctly (आठ सौ, not "eight-zero-zero").
- [ ] English words sound natural, not spelled out.
- [ ] There's a clear pause after the hook and before the closing line.
- [ ] The music never covers a word.

---

## 7. Music and sound

- Music: our own generated loops (`tools/make_music.py <mood>`; moods: `modern` money, `upbeat` self-growth, `calm` wisdom, `cinematic` heroes). No copyright risk.
- Or YouTube Audio Library tracks (free; log each in `brand/music/LICENSES.md`).
- Level: 0.20 in pauses, **0.09 under speech** (ducking), fade in 0.4 s and out 1 s.
- Optional next step: soft "pop" on each card entry and a "whoosh" on scene wipes, generated the same way as the music (short synth sounds).

---

## 8. The pipeline and ready-to-run commands

```
script JSON ──► build_voice.py ──► public/<id>/{voice.wav, music.wav, timeline.json}
                                          │
                                          ▼
                       Remotion studio (scenes + cast + cards + captions)
                                          │
                                          ▼
                               out/<week>/<NN> - <title>.mp4
```

### 8.1 One-time setup (already done on this Mac)
```bash
uv tool install edge-tts
```
```bash
cd /Users/nikhilkumar/Projects/AplhaMinds/channel/studio && npm install
```

### 8.2 Make one Short

1. Write `channel/scripts/<week>/<id>.json` (copy `scripts/week01/06-sat-money.json`). Each line needs `say`, `cap`, `scene`, `cast`, `show`, `mood`.
2. Build the voice and timeline:
```bash
cd /Users/nikhilkumar/Projects/AplhaMinds/channel && python3 -I tools/build_voice.py scripts/week01/06-sat-money.json
```
   With Sarvam instead (after `export SARVAM_API_KEY=...`):
```bash
cd /Users/nikhilkumar/Projects/AplhaMinds/channel && python3 -I tools/build_voice.py scripts/week01/06-sat-money.json --engine sarvam --voice shubh
```
3. Preview in the browser (live editing):
```bash
cd /Users/nikhilkumar/Projects/AplhaMinds/channel/studio && REMOTION_SHORT_ID=06-sat-money npx remotion studio
```
4. Quick half-size check render:
```bash
cd /Users/nikhilkumar/Projects/AplhaMinds/channel/studio && REMOTION_SHORT_ID=06-sat-money npx remotion render Short /tmp/preview.mp4 --scale=0.5 --concurrency=2
```
5. Final render:
```bash
cd /Users/nikhilkumar/Projects/AplhaMinds/channel/studio && REMOTION_SHORT_ID=06-sat-money npx remotion render Short "../out/week01/06 - 800 Log = 1 Crore v2.mp4" --concurrency=2
```
6. Copy the finished video to the Shorts folder:
```bash
cp "/Users/nikhilkumar/Projects/AplhaMinds/channel/out/week01/06 - 800 Log = 1 Crore v3.mp4" "/Users/nikhilkumar/Movies/AlphaMind - Shorts/800 Log = 1 Crore.mp4"
```
7. Contact sheet for QC (one frame from the middle of every line), then look at it:
```bash
cd /Users/nikhilkumar/Projects/AplhaMinds/channel && python3 -I tools/contact_sheet.py 06-sat-money "out/week01/06 - 800 Log = 1 Crore v3.mp4" /tmp/sheet.jpg
```

Machine rule: one of these heavy steps at a time. If the memory guard blocks, wait; don't work around it.

---

## 9. Tools and costs

| Tool | Job | Cost |
|---|---|---|
| Remotion 4 | Animation + render | **Free** for individuals and companies up to 3 people, commercial use included |
| Node 24, React 19 | Remotion runtime | Free |
| ffmpeg | Audio cleanup, checks | Free |
| edge-tts | Voice (current) | Free |
| Gemini 3.8 Flash-Lite TTS | Better voice | Free tier; paid $0.0015 per 10 s (through Dec 31, 2026) |
| Sarvam Bulbul v3 | Best Hinglish voice | ₹3 / 1,000 chars ≈ ₹2 per Short; ₹100 free on signup |
| ElevenLabs Starter | Premium voice (optional) | ~$5–6 / month; free plan is non-commercial |
| Rhubarb Lip Sync | Mouth shapes (upgrade) | Free, open source |
| whisper.cpp | Exact word timing (upgrade) | Free, already installed |
| make_music.py | Background music | Free (ours) |

**Monthly cost at 7 Shorts a week, all free tools:** ₹0. **With Sarvam:** about ₹60/month (30 Shorts × ~₹2), the first ~40 Shorts covered by the free ₹100.

---

## 10. QC checklist ("done" for every video)

**Look**
- [ ] Scene changes at least every 8 s; parallax visibly moving.
- [ ] Mitra (or the line's characters) on screen in every scene; mouth moves only while speaking.
- [ ] Every line with a number/thing/idea has a matching example card.
- [ ] Nothing important in the bottom 320 px or behind the right-side buttons.
- [ ] No characters or art from other channels.

**Captions**
- [ ] Hinglish Roman script only; word-for-word with the voice.
- [ ] 1–3 words per chunk; spoken word in gold; never runs off screen.

**Sound**
- [ ] Voice passes the phone-speaker test (section 6.6).
- [ ] Music ducked under speech; nothing clips (peaks below −1.5 dB).

**File**
- [ ] 1080×1920, 30 fps, under 60 s; saved to `channel/out/<week>/` **and** copied to `/Users/nikhilkumar/Movies/AlphaMind - Shorts/`.
- [ ] Closing line is clearly faster than the rest.
- [ ] Metadata written in `channel/metadata/<week>.md` (title, description with credits, hashtags).

---

## 11. Known gaps and next steps

| Gap | Effect | Next step |
|---|---|---|
| Voice uses free edge-tts (user's choice) | Better than v1, but still somewhat flat | Keep improving the script writing (6.2) and pacing (6.3); revisit Sarvam only if the user asks |
| Gemini TTS not wired in | Free premium option unused | Add `--engine gemini` to `build_voice.py` once a key exists |
| Mouth is open/close only | Fine at phone size; not true lip-sync | Rhubarb phonetic visemes (section 3.2) |
| Only 5 scenes and 4 characters | Scenes repeat across videos | Add scenes and characters per topic (heroes and wisdom need epic-era sets) |
| Hand-drawn SVG cast is simple | Less detailed than the reference | Optional: commission or AI-draw a richer layered cast once, then rig it |
| No sound effects | Card pops are silent | Add generated pop/whoosh sounds |

## Sources

- Reference video: [Valmiki vs Tulsidas — FaithvsFact](https://www.youtube.com/watch?v=gRsLj0SKWG8)
- [Rhubarb Lip Sync README](https://github.com/DanielSWolf/rhubarb-lip-sync): mouth shapes A–F (+G, H, X), `phonetic` recognizer for non-English
- [Sarvam API pricing](https://www.sarvam.ai/api-pricing) and [TTS API reference](https://docs.sarvam.ai/api-reference-docs/text-to-speech/convert): Bulbul v3 at ₹3 per 1,000 characters, voices, pace 0.5–2.0, code-mixed text
- [Sarvam credits and rate limits](https://docs.sarvam.ai/api-reference-docs/ratelimits): ₹100 free on signup (pricing page still says ₹1,000; docs and changelog say ₹100)
- [Indic TTS benchmark 2026 (caller.digital)](https://caller.digital/blog/indic-tts-benchmark-bulbul-elevenlabs-sarvam-google-ai4bharat-2026) and [Sarvam Bulbul v3 blog](https://sarvam.ai/blogs/bulbul-v3)
- [Gemini API speech generation](https://ai.google.dev/gemini-api/docs/speech-generation) and [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing): Flash-Lite TTS free tier, style field and inline tags
- [ElevenLabs billing docs](https://elevenlabs.io/docs/overview/administration/billing.md): free plan non-commercial with attribution
- [Kokoro-82M voices](https://huggingface.co/hexgrad/Kokoro-82M/blob/main/VOICES.md): Hindi voices graded C
- [Remotion license and pricing](https://www.remotion.dev/docs/license/pricing): free for individuals and companies up to 3 people
- Character consistency in AI cartoon pipelines: [DEV Community write-up](https://dev.to/joe1388888/how-i-handled-character-consistency-in-ai-cartoon-video-generation-1g6f), [n8n community post](https://community.n8n.io/t/fully-autonomous-ai-animation-studio-solving-character-consistency-ffmpeg-jitter/291814)
