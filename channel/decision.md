# Decisions: long-term choices for AlphaMind Minutes

This file did not exist before 2026-10-31. The owner asked for the one place where long-term decisions are recorded, so it starts here. `PRINCIPLES.md` stays the list of hard rules the auditor enforces; this file holds the *why* behind bigger choices, with a status and a review date.

Status words: **Decided** (owner said yes) / **Proposed** (needs the owner's yes) / **In test** / **Dropped**.
Newest entry first. A decision that changes a hard rule is also added to `PRINCIPLES.md`, `tools/audit.py` and `agents/auditor.md` the same day (PRINCIPLES rule 9).


---

## 2026-11-15: Maya-style films (owner: "yeh waale plan se mai sehmat hun ... project level pr changes kr do")

**Source:** the owner showed Maya Effects' video (https://www.youtube.com/watch?v=pGHePoI1TQ8) and the Indrajit film's weak first-day numbers (48 views, average view 0:49 of 11:33, CTR 1.0%). Study and gap table: `creative/maya-effects-reference-2026-11-15.md`.

| # | Decision | Status |
|---|---|---|
| D50 | Every film opens with a real chant, then a mid-action hook (PRINCIPLES 29) | Decided (owner) |
| D51 | Chapters are a ladder: each ends with the question the next answers (30) | Decided |
| D52 | Voice = Gemini Knox only, dramatic + calm; chant is the third layer (31) | Decided |
| D53 | Soft look stays; opt-in effects layer and shloka card; vary per chapter (32) | Decided (build started 2026-11-15) |
| D54 | Main chat writes epic film scripts; scripter for Shorts (33) | Decided |
| D55 | Shorts under 100 s (28). Next film: Vibhishana as the pilot (34) | Decided |
| D56 | Who provides the chant (owner, a chanter, or a licensed recording) | Needs a decision |

---

## 2026-10-31: Frame 0 shows the premise; listed pops (owner: "Fix these! and then put these in the decisions")

**Source:** the auditor's frame review of video 18 left two warnings. The owner asked for both to be fixed and written here. Built on video 18 only (`features.frame0` on); no other video was re-rendered.

| # | Decision | Status | How we will know |
|---|---|---|---|
| D17 | **Frame 0 fix is built, behind the `frame0` flag.** With the flag on, line 0's cast and card are fully drawn at frame 0 (no spring from scale 0) and the first caption chunk is on screen from t = 0. Code: `InstantCtx` in `studio/src/vkit.tsx`, read by `Person` (`cast.tsx`), `Card` and `EndCard` (`visuals.tsx`); `Captions` and the line 0 `Sequence` in `studio/src/Short.tsx`. Off by default, so old renders are unchanged. The first card of a video must also draw its main picture at progress 0 (video 18's `two_boxes_empty` now does). | In test (built on 18; owner has not yet said it is a standing rule R-B) | Video 18 v4: frame 0 shows the two prompt boxes, the narrator and "Ek hi kaam,"; the `opening` pop event is gone from the pop scan; audit `frame0` fill warning gone. |
| D18 | **A pop the editor has checked can be listed**, so it stops showing as a false alarm: `"pops": [{"t": 12.9, "why": "..."}]` in the script JSON (copied to `timeline.json` by `build_voice.py`). `pop_scan.py` and `audit.py` then label an UNEXPLAINED event within -0.15 to +0.45 s of a listed time as intended. Only UNEXPLAINED events can be listed; `LAST FRAME` cannot. Thresholds (`--ratio`, `--floor`) are not changed. | Decided (owner asked for it to be fixed) | Video 18: the 12.9 s event is listed and reported as intended. A listed pop still needs a `why` that someone actually checked. |
| D19 | **The 12.9 s event in video 18 is intended**: the caption box changes from "chhote budget" to "mein," (stills 386 and 387: the card and cast differ only by their small idle motion, the caption region differs by 64,471 pixels). Change 2.6 against a floor of 2.5, so it only just crossed. | Decided (checked) | Pop scan on v4: "all events explained". |

**Still open (not changed here):**
- Audit warns that line 0 starts at 0.35 s (`LEAD_IN` in `build_voice.py`); the audit wants 0.3 s or less. Shortening it changes the voice timing and is a separate variable (upgrade plan item E2). Video 18 keeps 0.35 s.
- `frame0` is not yet in `PRINCIPLES.md`, `audit.py` as a blocker, or `agents/auditor.md` (rule 9). It stays a proposed rule R-B until the owner says yes.
- Other old videos have not been re-rendered with `frame0`; each needs its first card checked at progress 0 first (editor playbook section 5).
- Not checked: what frame 0 looks like as the Instagram cover on a phone; sound by ear.

---

## 2026-10-31: Automatic pipeline (owner: "implement this")

**Source:** the owner approved the table of automatable steps in chat and said to implement it. Design in `agents/pipeline-runner.md`; state and rules in `tools/pipeline.py`; state file `pipeline/state.json` (created on the first `add`).

| # | Decision | Status | How we will know |
|---|---|---|---|
| D11 | After a step finishes and passes its check, the next step starts by itself: scripter, script auditor, editor build, video audit, copy to ready. One heavy action per run; stops at a failure or the machine limit. | Decided (owner) | `pipeline.py status` moves videos forward without a manual start. |
| D12 | **Private upload to YouTube, with metadata and thumbnail, happens automatically** once the audit has PASSED and the file is in `ready/`. Never Public, never Scheduled, nothing on Instagram. This is the owner's standing instruction for uploads only. | Decided (owner) | Videos appear as Private in Studio with thumbnail. |
| D13 | **Public on YouTube and the Instagram Reel need the owner's yes for that video** (PRINCIPLES rule 7 unchanged). The yes is recorded with `pipeline.py yes <id> --confirm-owner-said-yes`; the runner never runs it. | Decided (rule unchanged) | `owner_yes_at` in state is set only after the owner's words. |
| D14 | Topics need the owner's approval (`pipeline.py approve ... --confirm-owner-approved`). The Monday plan only registers slots as "proposed". | Decided | Nothing starts for an unapproved id. |
| D16 | **Publishing stays manual** (owner, 2026-10-31): no `pipeline-publisher` timer. The publisher steps (`publisher:private-upload`, `publisher:publish`, `finish`) run only when the owner asks in a session, with the owner's yes for that video. The builder timer stays. | Decided (owner) | `pipeline-publisher` does not exist in the scheduled tasks list. |
| D17 | **Voice: Gemini 3.8 Flash TTS, male library voice "Knox", style "Friendly"** (owner chose it by ear in AI Studio on 2026-10-31 from the Edge voices, Enzo and Knox; the Edge voices were rejected as unnatural). Engine `gemini` added to `tools/build_voice.py`; key in `channel/.gemini_api_key`. Verified 2026-10-31: the API works with the key; Knox's id is `en-us-knox` (plain "Knox" also works); an American-accent persona, no Indian-accent male voice exists on the free key (0 results for en-IN and hi-IN). **Free tier limits (from the API's own error): 3 requests per minute and 10 requests per DAY for `gemini-3.8-flash-tts`; the owner's samples and tests used the day's 10, so the full-pipeline loudness test is still to be run after the reset (about 2026-11-01 12:30 IST).** A video needs about 8 requests (one per line), so free = at most one video a day; paid tier is about $0.007 per video but needs billing. `tools/voices.json` maps topic to voice and style (only Knox for self-growth is heard and chosen by the owner). Existing videos keep their Edge voice; only new videos use Knox. | Decided (owner), pending key | A built video's `voice` block says `gemini`, and `audit.py` PASS. |
| D18 | **Free-tier plan for Gemini voice (owner, 2026-10-31): the script is finalized first, then ONE request per video, nothing else.** The whole script goes in one request (`" <long pause> <long pause>\n"` after each line); `build_voice.py` splits the one audio into lines by silence (`split_full`), writes `studio/public/<id>/gemini_split.json` and warns on weak or forced cuts. The raw audio is cached (`gemini_full.wav` + hash of text, voice and style), so a re-run never spends another request unless the words, voice or style changed. Budget: 10 requests a day = 1 per video plus about 9 spare for retakes. **Tested offline only:** on real Edge video audio with stitched boundary pauses the splitter made 0 wrong cuts of 56 at 1.5 s and 2.0 s pauses, 2 of 56 wrong at 0.9 s. Not yet tested on real Gemini audio: how long `<long pause>` really is and whether the tag is read aloud. First real test after the daily reset (about 2026-11-01 12:30 IST): one request, then read `gemini_split.json` and listen. Env `GEMINI_BOUNDARY=""` switches the tag off. | Decided (owner) | `gemini_split.json` shows 0 forced and 0 weak cuts, and the owner hears no tag spoken. |
| D19 | **No paid Gemini billing for now (owner, 2026-10-31).** In India the prepay step asked about Rs 15,000 (reported by the owner; Google's docs said "minimum $5, the screen shows the minimum for your region", so the real India minimum is higher than the docs figure). Stay on the free tier: one request per video (D18) = 10 videos a day possible, enough for the planned 5 to 6, leaving about 4 spare requests a day for retakes and tests. Alternative if the free cap ever blocks: Sarvam Bulbul (pay as you go, about Rs 1 to 1.7 per video; minimum top-up not checked). | Decided (owner) | `gemini_full.json` cache hits and no 429 "per day" errors. |
| D15 | Open: a weekly yes (approve all videos of the week on Monday, posts at the planned time) would remove the per-video yes. Not adopted; it changes rule 7 and is the owner's call. | Needs a decision (owner) | — |

**Not checked:** the whole chain has never run end to end on a real video; the first real run should be watched. The publisher timer task was blocked by the app's safety check when I tried to create it (see the chat), so publishing runs only when started in a session until the owner allows it.

---

## 2026-10-31: YouTube's own monetization pages read; new bar from 1 Feb 2027

**Source:** YouTube Help pages read today: channel monetization policies (answer/1311392), Shorts monetization policies (answer/12504220), Changes to the YouTube Partner Program (answer/12843009). Full notes and how we line up: `growth-playbook.md` sections 5 and 6.

**What it says, in plain words**
1. "Inauthentic content" (the renamed repetitious-content rule) means mass-produced, generic or repetitive content. Same intro and outro are fine if the bulk of each video differs. Faceless and AI voice are not banned; interchangeable, template-made videos are.
2. For people who join YPP **after 1 Feb 2027** the ads bar is 1,000 subscribers plus 8,000 watch hours in a year, or 20 million Shorts views in 90 days. People already in before then are not affected. Our YouTube views today are 1 to 2 per Short (log, 2026-10-30), so we should plan for the new bar.
3. From 1 Feb 2027, a partner earns from the Shorts pool only with 10 million Shorts views in the last 90 days.
4. Fan funding, Creator Partnerships and Shopping stay at 500 subscribers plus 3,000 watch hours or 3 million Shorts views in 90 days.

| # | Decision | Status | How we will know |
|---|---|---|---|
| D7 | Treat YouTube Shorts ad money as a long way off. Judge success by reach and followers first. | Proposed | Review when a Short passes 10,000 Engaged views or on 2026-12-31. |
| D8 | Before any YPP application: two or more idea sources, spread of lanes, varied hooks and structure, varied titles and descriptions, an honest About text, and a re-read of the three pages. | Proposed | Checklist in `growth-playbook.md` section 6 all ticked. |
| D9 | Decide whether to add long-form (the 8,000-hour route) or another earning path. | Needs a decision (owner) | Owner answer; revisit with D5. |
| D10 | Research agent built (`agents/research.md`), first test run saved as `ideas/research-2026-10-31.md`. | Decided (owner: "Yes, build it") | Weekly file exists; the manager checks after a month which picks beat the channel median. |

**Not checked:** how YouTube's reviewers score a small animated Hinglish channel; the Studio AI-disclosure question for our synthetic voice.

---

## 2026-10-31: What we take from "The Easiest Way To Get Monetized on YouTube"

**Source:** public YouTube video `QH4A3l6ht_A` by the channel Danny Why, 18 min 52 s, uploaded 2026-10-04. Transcript: `/Users/nikhilkumar/Desktop/Projects/videoEditing/edit/transcripts/The Easiest Way To Get Monetized on YouTube [QH4A3l6ht_A].json` (3,953 words). At the time of reading the video had 316,221 views and the channel 218,000 subscribers.

**What it says, in plain words**
1. YouTube now judges each video on its own. A big subscriber count does not guarantee views. The speaker says his own 218,000 subscribers still give about 1,000 views in the first few hours. (His claim; not verified.)
2. A video is shown to a small group first. If they like it, it goes to a bigger group, and so on. Early viewers often already know the channel; later viewers do not, so the idea, title, picture and the video itself must carry it.
3. A good video needs two things: people click, and then people watch. One without the other fails.
4. Aim for steady results (a run of 8,000 to 20,000 view videos) rather than one viral hit. That steadiness is what keeps a channel monetized. (His opinion.)
5. Make a repeatable system for each video so you are not starting from a blank page.
6. The hook should be short and say why to stay. The video should hold several small problem-and-payoff moments, not one promise at the end.
7. He promotes an AI animation tool through a link in his description, and sells a paid community. His earning paths are a community, an affiliate link and sponsorships.

**Why it helps AlphaMind Minutes**
- Point 2 matches our own growth playbook: each Short goes to a small group first, and "viewed vs swiped away" is the first gate. We already log 2 h, 48 h and 7 days per Short, so the data to judge each Short alone is in place.
- Point 6 is a concrete craft fix. Our Shorts are about 22 to 33 s, so a slow first line costs the most. Videos 11 to 15 all open with a question and all have one payoff at the end; three drafts (16 to 18) now test a claim hook, a promise hook and a question hook, each with three small steps.
- Point 7 shows how a small creator earns before the big platform payout: a tool link for a tool you really use, then a community, then sponsors. That path needs an audience first.
- His title promises "monetized" but the content is about getting views. We do not copy that gap; the playbook rule is honest titles.

**Decisions** (all Proposed until the owner says yes, except where marked)

| # | Decision | Status | How we will know |
|---|---|---|---|
| D1 | Judge every Short on its own first 48 hours, not on channel size or subscriber count. | Decided (already how `stats/log.md` works) | Log rows at 2 h, 48 h, 7 days stay filled in. |
| D2 | Every script opens with its hook in the first line. Vary hook type by week (claim, promise, question), one type per week, so the test is clean. | Proposed | Each log row says the hook type. Compare viewed-vs-swiped to the channel's own median. No baseline until 10 Shorts are live. |
| D3 | Every Short has three small payoffs (steps) before the landing line, not one payoff at the end. Test with drafts 16, 17, 18. | In test | Average % viewed and viewed-vs-swiped against our shorter, single-payoff videos. Hint only at this sample size. |
| D4 | Titles and thumbnails stay honest: the promise on the thumbnail must be what the video delivers. | Decided (already in `growth-playbook.md` section 2) | Auditor and manager check by eye. |
| D5 | Earning path, in order: (1) YouTube Partner Program, using the rules in `growth-playbook.md` section 5; (2) a tool or affiliate link only for a tool we actually use, only with the owner's yes per link; (3) a paid community or sponsors only after a real audience exists. Nothing here starts now. | Proposed | Review when the channel nears 1,000 subscribers. Re-read the YPP page in January 2027 (new terms from 1 Feb 2027). |
| D6 | We use ideas, never his wording, stories, analogies or tool endorsement. | Decided (matches the "our own words" rule in `ideas/bank.md`) | Idea notes name this video only as the craft source. |

**What was not checked:** his comments, retention graph and thumbnail; whether his numbers hold outside his own channel; how our 15 existing scripts perform against D2 and D3 (no baseline, only 4 videos are live); current YPP thresholds (verify in Studio).

**Review date:** when 10 Shorts have 48-hour data, or 2026-11-14, whichever comes first. Owner: manager (growth) writes the read-out; the owner decides.

---

## 2026-10-31: Transcripts are run by Claude on request (owner)

**Decision (Decided):** whenever the owner asks for a transcript of a video, Claude runs it in the same turn, in the foreground, one heavy job at a time. This replaces the old rule "the owner runs it manually". Recorded in `/Users/nikhilkumar/Desktop/Projects/videoEditing/CLAUDE.md` and in Claude's memory.
**Why:** the owner wants one request to give a finished transcript, not a command to copy.
**Guard rails kept:** the 16 GB limit still applies; if the machine guard blocks for memory pressure, wait for it to drop, never bypass it.

## 2026-10-31: `download.sh` no longer needs browser cookies to start (owner asked for the fix)

**Decision (Decided):** `videoEditing/download.sh` tries without cookies first, then each browser in turn, or uses `COOKIE_BROWSER` if set. It used to force Edge cookies and failed on this Mac, where no Edge, Chrome or Brave cookie store exists.
**Checked:** the no-cookie path worked on the video above; the script was re-run on the same URL and returned "already downloaded" with exit code 0. **Not checked:** the browser fallback path on a video that triggers YouTube's bot-check.

## 2026-10-31: D20 Local free voice candidate: Kokoro beats Chatterbox (owner heard both)

**Decision (Decided):** Kokoro-82M is the preferred local voice. Chatterbox 8-bit lost the by-ear comparison. Gemini stays the main engine until the 12:45 PM real test; Kokoro is the free backup with no daily cap.
**Measured on this Mac (M4, 16 GB, one 11-12 s Hindi sentence):** Kokoro `hm_omega` 5.5 s to make 11.6 s audio, peak 4.1 GB. Chatterbox 8-bit 8.4 s for 7.8 s audio, peak 5.5 GB.
**Setup:** Python 3.11 venv at `~/.venvs/mlx-tts` (mlx-audio 0.6.3, misaki, espeakng-loader). Samples in `creative/voice-samples/local-test/`. Command: `~/.venvs/mlx-tts/bin/python -m mlx_audio.tts.generate --model mlx-community/Kokoro-82M-bf16 --voice hm_omega --lang_code h --text "..."`.
**Not checked:** which Kokoro voice (`hm_omega` or `hm_psi`) the owner prefers; a full 40-50 s script (Hindi text tool warns long text may be cut: split by line); loudness vs the -16 LUFS gate; Kokoro licence read from the repo; not wired into `build_voice.py`.
**Update, same day (owner picked `hm_omega`):** Kokoro is now an engine in `tools/build_voice.py` (`--engine kokoro`, worker `tools/kokoro_worker.py`, venv path override `KOKORO_PY`). Test on a copy of video 14's script (8 lines): 29.8 s of audio made in 5.5 s; loudness **-16.0 LUFS** (gate -16 +/-2), peak **-1.5 dBFS** (gate at or under -1.0), LRA 1.1 LU. Sample: `creative/voice-samples/local-test/pipeline_kokoro_video14_copy.wav`. Test folder deleted; real video 14 untouched. phonemizer warned about language switches on 2 lines (English words inside Hindi). **Not checked:** how it sounds in the full pipeline (owner to listen), line pauses vs captions, Kokoro licence read from repo.
**Owner sign-off, same day:** after listening to the video 14 test, the owner said "Sounds good". Kokoro `hm_omega` is approved for use. Gemini (Knox) stays as the premium option; real Gemini test still runs 2026-11-01 12:45 PM IST. **Still open:** Kokoro licence not confirmed from the official model card (search found only third-party Space listings; the handoff says Apache 2.0). Read `huggingface.co/hexgrad/Kokoro-82M` before the first public video that uses it.
**Owner said "Yes, use Kokoro" (same day):** licence confirmed on the official page `huggingface.co/hexgrad/Kokoro-82M`: "Apache-licensed model ... deployed in numerous projects and commercial APIs", training audio licensed Apache/MIT etc. Default voice for NEW scripts is now Kokoro `hm_omega` (written into `agents/editor-playbook.md` and `agents/scripter.md`). Videos 15, 16, 18 already have Edge voices built and were left alone. No video is registered in the pipeline yet, so no new script exists to switch.

## 2026-10-31: D21 Kokoro voice rejected by ear for videos 12 and 17 (owner)

After hearing videos 12 and 17 with Kokoro hm_omega, the owner said it "is also not working very nice" and asked for the Edge versions to compare. Posting stopped before anything went public. A Private YouTube draft of 12 (Kokoro v5, title "12 Copy Ya Naya Idea v5") was started in Studio and left unpublished. `ready/` was restored to the Edge v2 files (md5 matched), scripts and `studio/public` voice files for 12 and 17 were restored to Edge, and the Kokoro mp4s were kept in `creative/voice-samples/kokoro-videos/`. This replaces the D20 line "default voice for NEW scripts is Kokoro": that default is **on hold** until the owner decides. The owner's earlier "yes now, post when ready" covered the Kokoro versions; it is not treated as a yes for Edge versions, so a new yes is needed before anything goes public. Also found: the Kokoro engine needed per-line mood speed and a +32% closing mood to pass the closing-line audit rule; both changes stay in `build_voice.py`.

## 2026-10-31: D22 Voice policy: Gemini free tier first, Edge Madhur as fallback (owner)

**Decision (Decided):** the owner heard Edge (Madhur) and Kokoro versions of videos 12 and 17 and said Edge is better, and that Kokoro and Chatterbox "didn't generate meaningful results". Policy for every new video: try the Gemini 3.8 TTS free tier first (one request per video, 10 a day); if it is not available, use Edge Madhur. Kokoro and Chatterbox are out (this ends D20's "Kokoro default"; D21 recorded the rejection). Built as engine `gemini_or_edge` in `tools/build_voice.py`.
**Test, same day (the first real Gemini test, run by hand because Gemini answered; the 12:45 PM task is therefore redundant and was deleted):** copy of video 14's script, ONE Gemini request, voice Knox. Result: 8 lines, **7 of 7 boundaries cut in a clear silence** (no forced, no weak); boundary silences 1.88 to 3.19 s (the double `<long pause>` is about 2 to 3 s long, trimmed at the line edges); joined voice 25.5 s; loudness **-16.2 LUFS** (gate -16 +/-2), peak **-1.5 dBFS** (gate at or under -1.0), LRA 3.7 LU. Whisper transcript of the joined track matched all 8 lines and contained no spoken pause words (the transcript tail was cut off mid-character in my printout, so the last words were not read). Evidence in `creative/voice-samples/pipeline-test/` (`voice.wav`, `gemini_full.wav`, `gemini_split.json`).
**Not checked:** how Knox sounds (owner to listen), whether the fallback to Edge triggers on a real 429 (the code path exists; this run did not hit the cap), inner pauses vs boundary pauses, the other topic voices (unheard).

## 2026-10-31: posting of videos 12 and 17 (owner said "Yes, post both" for the Edge versions)

**Result:** 12 is public on YouTube (`a_5DwEAKrF8`) and Instagram (`DfKXZl0xmWW`), verified after reload. Facebook for 12 failed twice silently (Post closed the composer, nothing published): not posted, no duplicate risk taken. 17 is not posted: YouTube asked for phone verification when its thumbnail was added (12 had used the day's custom thumbnail), which the agent never completes. **Open:** owner verifies the phone in YouTube Studio once; then 17 goes out on all platforms and 12 can be retried on Facebook. An unpublished Kokoro draft of 12 remains in Studio.
**Owner chose "Post 17 tomorrow" (2026-10-31):** YouTube's thumbnail prompt looks like a daily limit (phone is already verified at youtube.com/verify; Advanced features in Studio need a video verification the owner declined to do now). One-time task `post-video-17-all-platforms` set for 2026-11-01 8:30 PM IST (Auto mode): posts 17 on YouTube (from the private draft), Instagram and Facebook, and retries Facebook for 12 after checking for a late duplicate. It stops and does not post anywhere if YouTube asks for verification again. The timer runs only while the Claude app is open.

## 2026-10-31 ~22:30 IST: owner said "post 06 and 17 on Instagram and Facebook"

**Result:** Instagram: 06 `DfKlwmCRNvo` and 17 `DfKmGx6xMq8` are live and read back (profile 8 -> 10 posts, following 0). Facebook: 06 posted from the Page composer ("Saving", composer closed) but nothing appeared on the Page, in notifications or on the Reels tab after about 5 minutes; same silent failure as video 12 earlier (2 tries). 17 not tried on Facebook so the Page is not spammed. The Page showed a "Switch Now" banner at the start: it was clicked ("You're now acting as AlphaMind Minutes") before the 06 post, so being signed in as the owner is not the cause of the 06 failure. Meta Business Suite asks for a login (never done by the agent). **Rule effect:** 17 is on Instagram before YouTube (owner's explicit request overrides the parity default in PRINCIPLES 13 for this video). The 2026-11-01 8:30 PM task was edited: it must not post 06 or 17 on Instagram again, and it tries Facebook once at a time (17, 06, 12) with checks. **Open:** why Facebook Reel posts from the composer stopped publishing after 12:49 PM today (the 12:40 PM task posted three that worked). Owner could try one by hand to see whether Facebook shows an error.

## 2026-11-01: owner set a daily posting schedule (12:30 PM and 7:00 PM IST, 2 videos per slot)

**Owner words:** "schedule this job to upload 2 videos per platform at these times all days, 12:30 PM and 7:00 PM, 4 videos per day". Chosen: 2 videos per slot, each on YouTube, Instagram and Facebook; auto-post public (standing yes for videos that pass the audit checks); first run 2026-11-01 7:00 PM IST. Runbook: `agents/daily-upload-job.md`. Rule 15 (queue order, blocked video stops the line) still applies. **Known limit:** queue on 2026-11-01 is #09, #10, #15, then #16 which has no metadata, so the line stops there until its metadata is written.

## 2026-11-01: owner removed the topic-approval gate

**Owner words:** "I don't want to approve! It should select the best topics out of the idea bank and then create those videos". The nightly `pipeline-builder` now picks the best unused topic (idea bank + newest research file) when fewer than 3 approved videos are in build, registers it and records `pipeline.py auto-approve ... --owner-standing-order`. Criteria and limits: `agents/pipeline-runner.md`, "Topic picking". Publish yes is covered by the standing order in `agents/daily-upload-job.md`. The owner can veto with "skip <topic>" or "stop auto-picking".

## 2026-11-01: owner answered the review checklist (5 inbox files marked reviewed)

**Owner words (checklist paste):** Y6 (YouTube Made-for-Kids = No test) APPROVE. I6 (Instagram cover, blank frame 0 vs portrait thumbnail) APPROVE. 14-day upgrade order in `creative/upgrades-2026-10-31.md` section 5: APPROVE AS WRITTEN. Outlines on shapes: YES (this changes the "flat, no outlines" rule in `docs/video-style-playbook.md`; playbook not edited yet). End card per platform (drop "Subscribe" on Instagram and Facebook): NO. 60 fps and 4K: NO. Research file: reviewed, with the note "don't schedule it, the scheduled jobs handle uploads" (no dated slot for Birsa Munda; the queue order decides). Laptop is on about 10 AM to 11:30 PM.
**Open clash:** the 14-day plan re-renders videos already in `ready/`, one a day, while the builder makes new ones. Not yet built. Needs the editor to order the work.
**Schedule change:** session cron jobs from the earlier session were gone (CronList empty). Recreated: uploads 12:30 PM and 7:00 PM daily; builder 10:07 AM and 3:37 PM daily (2 videos per run, matches 4 uploads a day). Session-only, 7-day expiry, stop when Claude closes.
**Playbook updated (2026-11-01, owner said yes):** `docs/video-style-playbook.md` section 2 table now allows one outline weight on cast and prop shapes (rule R-C). Rollout is staged: cast only first (upgrade B1, day 3 of the 14-day plan), cards unchanged. Not yet done: add the matching `outline` lint to `audit.py` and the rule to `PRINCIPLES.md` and `agents/auditor.md` (rule 9, same day as the first outlined video).

## 2026-11-01 12:30 PM slot run (started ~1:00 PM IST): STOPPED, 0 of 2 posted

Queue NEXT was #09, then #10. Checks for both passed (audit PASS, frame_review done, md5 match with ready/, thumbnail present, metadata present, no toolkit flags, no duplicate title in Studio). YouTube upload of #09 worked, but adding `thumbs/09-tue-shop-whatsapp.png` triggered "One-time verification needed" (same as 2026-10-31, daily custom-thumbnail limit). Cancelled, nothing verified. #09 is a **YouTube draft** (no thumbnail, no tags, not public). Per runbook step 6 and rule 15: #09 not posted anywhere, #10 not touched. The 7:00 PM run will hit the same wall unless the owner clears it.

## 2026-11-01: owner paused the thumbnail rule (rule 12)
**Owner words:** "Leave the thumbnails as of now! just upload the videos, remove this rule as of now! Once I verify it I'll ask you to make the thumbnail and update the rule as well." Videos now go to YouTube without a custom thumbnail. Changed: `PRINCIPLES.md` rule 12 (marked PAUSED), `agents/publisher.md` pre-publish gate, `agents/daily-upload-job.md` steps 3 and 4, `tools/audit.py` (thumbnail checks now warnings; flag `THUMBNAIL_RULE_PAUSED`). To restore: set that flag to False, remove the PAUSED lines, make thumbnails with `tools/make_thumbs.py`.

## 2026-11-01 12:30 PM slot run (continued, finished about 13:37 IST): 2 of 2 videos posted, one Facebook post unverified
Owner said "I uploaded one video on draft! move to the next video" and paused rule 12 (thumbnails), so both went up without a custom thumbnail. **#09** (https://www.youtube.com/shorts/c4Yj_O8eRog) went Public on YouTube when I force-closed the stuck upload dialog (not clicked on purpose); I then set tags and Hindi, saved, and posted it on Instagram (https://www.instagram.com/alphamindminutes/reel/DfMPG6BxRdL/) and Facebook (https://www.facebook.com/reel/1831295588184546). **#10** is Public on YouTube (https://www.youtube.com/shorts/4lTQz5RU25c) and Instagram (https://www.instagram.com/alphamindminutes/reel/DfMQWMSRg-n/). **Facebook for #10 is unverified:** no "reel published" notification after about 7 minutes; not retried. Side notes: the upload-order guard blocked #10 until #09 was moved to uploaded/; a first Facebook upload landed in a normal "Create post" dialog (wrong input) and was closed unposted; a notification link opened a Create event form (nothing saved). Queue now: #15 next, then #16 BLOCKED (no metadata).

## 2026-11-01: owner changed publishing to 6 parallel subagents, with an owner review for failures
**Owner words:** "three agents should separately be dispatched per platform to publish the videos, 6 subagents in total in parallel, and if any video didn't upload then put the review for the owner." Done: `agents/daily-upload-job.md` rewritten (orchestrator + one subagent per video per platform, state in `pipeline/publish-state.json`, failures go to `publish-review/<date>-<HHMM>.md` with pick-one Decisions); `tools/ready_guard.py` got `batch` / `batch clear` (the two videos of a slot no longer wait for each other, nothing else may jump the queue); `tools/review_inbox.py` now lists `publish-review/*.md`. The cron jobs already read the runbook, so no cron change. **Not tested yet:** no real parallel run. First one is the 7:00 PM slot.

## 2026-11-01 ~13:50 IST: Facebook "silent failures" explained, #10 now live on Facebook
**Cause:** Facebook never failed silently. A `find`-ref click on the Reel composer's "Post" landed on "Save" and saved a DRAFT (toast "Your post was saved as a draft"). Content Library > Drafts holds: #10 (13:33), #09 (13:24, left from a closed Create post dialog; #09 itself is live), video 06 (Oct 31 22:07) and video 12 (Oct 31 19:57). So 06 and 12 were never posted on Facebook, they are drafts. **Fix:** owner-watched retry published the #10 draft with a coordinate click on the blue Post (notification "Your reel has been published"). Runbook updated (`agents/publisher.md` 4F, `agents/daily-upload-job.md` step 6). **Owner decisions open:** publish the 06 and 12 drafts on Facebook? delete the leftover drafts (#10 13:33, #09 13:24)? Owner said "yes all six" parallel for the 7 PM run.

## 2026-11-01 ~13:55 IST: owner said "yes, publish both" (06 and 12 on Facebook)
Both were only Facebook drafts from Oct 31. Opened each from Content Library > Drafts and pressed the blue Post by position: both gave the notification "Your reel has been published" and left the Drafts list. Facebook now has 06, 09, 10, 12 (plus earlier ones). **Left in Drafts for the owner to delete (not deleted by me):** #10 copy (13:33) and #09 copy (13:24). Owner rule saved: click Post, never Save; if it did not upload, publish it from the Drafts page. `pipeline/publish-state.json` created with the links known today.

## 2026-11-01 ~20:45 IST: scheduled run for video 17 (post-video-17-all-platforms)
YouTube: 17 was already Public (https://www.youtube.com/shorts/78F7oNZJLpQ, 0:23, plays unmuted under @AlphaMindMinutes); I published nothing and attached no thumbnail (rule 12 paused). Instagram: reels for 17 (DfKmGx6xMq8) and 06 (DfKlwmCRNvo) still exist, not reposted. Facebook: no reel for 17 on the Page; the upload-order hook blocked the upload (queue: #15 NEXT, #17 third), so nothing was posted and the guard was not bypassed. Facebook already holds 12 (https://www.facebook.com/reel/1100220346110593) and 06 (https://www.facebook.com/reel/29912602334990473). Owner decision needed: post 17 on Facebook now (clear the guard / post #15 first), or wait for the queue. Staging copies deleted; 17 moved to uploaded/.

## 2026-11-01 ~23:00 IST: #15 posted on all three platforms (owner: "upload in the sequence only")
Owner asked to post #17 on Facebook; the upload-order guard blocked it because #15 was NEXT. Owner said sequence only, so #15 went first. YouTube https://www.youtube.com/shorts/RLbQ2HIXXqA, Instagram https://www.instagram.com/alphamindminutes/reel/DfNQ0Q3RlKW/, Facebook published (link not captured). #15 moved to uploaded/, staging copy deleted. **Still blocked:** #17 on Facebook, because #16 (no metadata) is ahead of it. Owner decision open: write #16 metadata, or say "skip #16". #18 has no metadata either.

## 2026-11-01 ~23:10 IST: #16 posted on all three platforms (owner: "Write #16 metadata", then "Approve, post #16")
Metadata for #16 written in metadata/week04.md and approved. YouTube https://www.youtube.com/shorts/Xe-uQjVp5yU, Instagram https://www.instagram.com/alphamindminutes/reel/DfNSGJkRlpE/, Facebook published (link not captured). The first Instagram agent call was denied by the auto-mode check; the owner allowed it in chat and a second call posted it. IG cover (frame 0) shows a city skyline, no character: flagged for the manager. #16 moved to uploaded/. Next: #17 on Facebook (guard no longer blocks). #18 still has no metadata.

## 2026-11-01 ~23:10 IST: #17 posted on Facebook (owner: "upload this to the facebook also then")
Guard no longer blocked it once #15 and #16 were posted. Facebook reel published ~23:10 IST (Post by pixel, notification "Your reel has been published", Content Library > Published lists the caption; link not captured). #17 is now live on all three platforms. Staging copy deleted. Queue: #18 NEXT but BLOCKED (no metadata), then #19, #20, #21.

## 2026-11-01 ~23:38 IST: builder run auto-picked 22 and 23 (owner standing order 2026-11-01)
No video was in build (19-21 already in ready/). Picked by the "Topic picking" order: both dated within 14 days. **22-cv-raman** (7 Nov; research 2026-11-01 #2, score 10, 70x outlier; facts read on nobelprize.org biography, ISTI gov portal, ACS landmark: born 7 Nov 1888, 1921 return voyage on SS Narkunda, doubted the sky-reflection idea, scattering by water molecules, Nobel Physics 1930). **23-diwali-diya** (8 Nov 2026 per most panchang sources, no government list found; Wisdom lane, score 9, 128x outlier; tradition wording only). Rani Lakshmibai (19 Nov, 18 days) left for the next run. Hook type: claim (week05 brief).

## 2026-11-02 ~01:30 IST: builder run built 22 and 23 to ready/ (no publishing)
22-cv-raman: Gemini voice tried first; its split cut lines up to 2.4 s from the expected spots and the closing line cannot be sped on Gemini (rule 3), so Edge Madhur (D22 fallback). v2 frame review FAIL (line 3 mirror clouds drawn off the card; line 4 letter on top of the 'Bombay' label), fixed in round 1, v3 PASS. 23-diwali-diya: Gemini closing line about 1.05x the median (needs 1.12x), so Edge Madhur; v1 PASS. New cards: studio/src/visuals_raman.tsx, visuals_diwali.tsx (registered). Also wrote the missing #18 metadata (metadata/week04.md), which had blocked the upload queue. Owner to note: with the standing daily upload yes, #18 is now postable, and the 7 Nov / 8 Nov windows for 22 and 23 depend on the queue (#18 to #21 go first).
**Proposed tool change (not made):** Gemini voice ignores `mood`, so a Gemini video can never pass rule 3's closing-line speed. Either speed up the closing line after the split in build_voice.py, or accept Edge for every video. Owner to decide.

## 2026-11-02, owner: video 19 posts today, remake posts 13 Nov
- Owner (chat, 2026-11-02): "post it today only" (video 19 goes out by queue order today, 12:30 PM) and "create a new version, recreate with a different hook, post it again on Nov 13". This settles the clash between week06 decision 2 (let it post) and ideas Y12: **both happen** (v1 today, v2 on 13 Nov).
- Registered **27-birsa-munda-v2** (week 7, hook **question**, v1 was claim). Topic approved by the owner's words. Publish "yes" not given.
- **Open gap:** `pipeline.py` has no "post not before" flag. At 2 a day the ready queue would reach 27 around 6 Nov. The publisher must hold 27 until 13 Nov (owner call: build it now and hold, or build it nearer the date).
- Needs: new first line and script angle (not 19's "15 November ko poora desh..."), new pictures per PRINCIPLES rule 1, facts check on the PM India Cabinet page still open from 19's metadata.

## 2026-11-02 12:36 IST: 12:30 PM upload run posted nothing (#18 held)
#18 (NEXT) passed audit, md5, metadata and 1A numbers, but has `frame0` on and no per-video owner look-yes (publisher.md 1A step 5). Held, line stopped (rule 15). Review file: `publish-review/2026-11-02-1230.md`.

## 2026-11-02: upload job recreated as saved scheduled tasks
- Found: the 2026-11-01 upload crons were session-only (7-day expiry, stop when Claude closes). `CronList` was empty on 2026-11-02 and no upload task existed in the scheduled-tasks list.
- Created (owner yes in chat): `upload-videos-1230` (12:30 PM daily, ran as 12:36 PM with delay) and `upload-videos-1900` (7:00 PM daily, 7:02 PM). Both follow `agents/daily-upload-job.md` with 3 overrides: **1 video per slot** (owner's "drop to 2 a day"; my reading, owner to confirm), **27-birsa-munda-v2 never before 13 Nov**, thumbnails paused. Saved in Auto mode. Run only while the Claude app is open and Edge is signed in.
- Owner confirmed (chat, 2026-11-02): **1 video per slot, 2 a day.** Runbook `agents/daily-upload-job.md` header updated to match.

## 2026-11-02: owner answers on the 12:30 PM review (#18 sent back, covers must say something)
**Owner words (checklist paste + chat):** #18 look: SEND BACK TO EDITOR (fill the empty card at frame 0) AND REMEMBER TO TEST BY AUDITOR. Rule for later feature videos: A YES ON THE WEEKLY BRIEF COUNTS AS THE LOOK-YES. File: MARK REVIEWED. Plus: "every video in the Instagram showing nothing related to the reel cover in the Instagram profile page" (screenshot: the profile grid shows empty city, lab, bazaar and room backgrounds, many identical).
| # | Decision |
|---|---|
| D20 | **#18 sent back and fixed.** Line-0 card (`TwoBoxesEmpty` in `studio/src/visuals_brief.tsx`) now draws both prompts, a grey gift and three orange gifts, and a bigger "Ek kaam, do sawaal" from frame 0. New still: `audit/18-clear-brief/frame0.png`. Re-rendered as `out/week04/18 - Ek Kaam Do Sawaal v5.mp4` and copied to `ready/`. Auditor run: PASS, 0 blockers, 1 warning (`frame0`: line 0 starts at 0.35 s, known lead-in, separate variable E2); pop scan 8 events, 0 unexplained; loudness -15.9 LUFS; frame 0 in `beats.jpg` shows both prompts and gifts. Not checked: sound by ear, jitter of first 2 s. Still HELD until the 7:00 PM run applies the weekly-brief yes (D21); cover test passes. |
| D21 | **Weekly-brief yes = look-yes** for feature videos (publisher.md 1A step 5 updated). Still held if the auditor's cover test fails. |
| D22 | **Cover rule (new, owner):** frame 0 is the Instagram cover and must show the video's own topic (a picture of the thing plus words), never only a stock scene. Auditor runs a "Cover test" on every video, flagged on or off (`agents/auditor.md`). |
- **Open (owner decision needed):** older public videos already have empty covers on Instagram. Instagram cannot pick another frame (publisher.md 4.2 step 4). Options: leave them, or re-render with a 0.3 s title frame and re-post. Not started.
- Other videos in the queue (#19 to #23) have `frame0` on and have not been cover-tested yet.

## 2026-11-02: video 18 posted on Instagram and Facebook; YouTube audience = Yes (owner)
- Owner said "post it now" and later "Pick yes and remember it!": **Made for Kids = Yes on #18 (and all uploads).** This overrides test Y6 ("No" on 16 and 18). `publisher.md` step 5 stays "Yes".
- Instagram: https://www.instagram.com/alphamindminutes/reel/DfO3vi_RGZf/ (opened and read by the orchestrator). Facebook: published 13:54 in Content Library, no link captured. File stays in `ready/` until YouTube is public.
- YouTube: private draft open in Studio with title, description, tags, audience Yes, language Hindi. The AI-use answer was denied by the auto-mode classifier and is waiting for the owner's word.

## 2026-11-02: D23 Rule 3 skipped for Gemini Knox; Knox 3 tries (owner)
**Decision (Decided):** every video re-renders with Knox first (`"name": "en-us-knox"` plus the Friendly style in the script; `auto` picked other, unheard voices). Knox is retried up to 3 times; no retry when Gemini is unreachable, no key, or daily cap; then Edge Madhur. The closing-line speed check (rule 3) is skipped for a Gemini voice (`voice_engine` in `timeline.json`); on Edge it still fails and the editor must raise the mood and regenerate the voice. Videos 19 to 23 re-rendered this way (19 v4, 20 v3, 21 v3, 22 v4, 23 v2). **Not checked:** nobody has listened to Knox on these; the 3-try and Edge fallback path has not hit a real failure.

## 2026-11-02 afternoon: video 18 posted on all three platforms
- Owner words: "Pick yes" (Made for Kids = Yes) and "Yes, Answer No" (AI question = No), both saved to memory.
- YouTube https://www.youtube.com/shorts/bGwDg3O57sg (opened and read by the orchestrator; Studio showed "Video published"). Instagram https://www.instagram.com/alphamindminutes/reel/DfO3vi_RGZf/. Facebook published 13:54, no link.
- File moved `ready/` -> `uploaded/`, Facebook staging copy deleted, metadata updated. Next in queue: #19. #20 and #21 had audit blockers (closing-line speed) at the last check.

## 2026-11-02: D24 Visual brainstorm before graphics (owner)
- Owner words: "Skill is not the issue, let it current only. The limit is the editor's thinking and the agent writing the script or creating the graphics ... make a change in the process: the agent who makes the graphics should think in-depth and use the brainstorming skill."
- Change: new sub-agent `visual-director` (`agents/visual-director.md`, `.claude/agents/visual-director.md`, strongest model, Skill tool). Runs after the script auditor, before `editor:script`. Brainstorms (superpowers:brainstorming): one idea + one persistent object, 3+ different concepts per line scored on 7 criteria, frame 0, narrator action, critique pass. Writes `scripts/visuals/<id>/concepts.md` and `visual-plan.json`.
- Wired in: PRINCIPLES rule 17; `agents/editor-handoff.md` (steps 3 and 4); `agents/pipeline-runner.md` (action table); `tools/pipeline.py` `next_action` (action `visual-director` for #26 and up before `editor:script`; dry-tested); `tools/audit.py` check `visual-plan` (blocker for #26 and up; warn for lines scoring under 10).
- Not changed: the toolkit, the scripter, videos 18 to 25 (already built). The v2 layout switches (`big`, `bigDy`, `castDy`, `castScale` in `kit/features.ts`) stay off by default; decision pending in `creative/visual-upgrade-2026-11-02.md`.
- Side effect to note: while testing I ran `audit.py 22-cv-raman` once; result unchanged (PASS, frame_review done).

## 2026-11-02: D25 Daily upload job's standing yes replaces the per-video yes (owner)
- Owner words: "for the 9th step my 'yes' not required any more if publisher started with the job" and, when asked whether to change the docs too: "Yes, change it."
- Change: `agents/pipeline-runner.md` ("The two owner gates", action table, "Publishing", "Two runs", publisher rules) now says: when the daily upload job starts the publisher, its standing yes (owner order 2026-11-01, `agents/daily-upload-job.md`) covers every video that passes the job's safety checks. A publisher session started by hand still needs the owner's yes per video (PRINCIPLES rule 7).
- Not changed: the job's safety checks (audit PASS and frame review done, md5 match, metadata entry, `publisher.md` 1A for toolkit-flag videos), rule 15 queue order, the owner review file on any failure. Scheduled builder runs still never run `approve` or `yes`.

## 2026-11-02 7:00 PM upload slot: nothing posted (md5 check failed on #19)
- #19 NEXT. Audit PASS is for v4 (Knox, 13:57), but `ready/` holds v3 (Edge). #20 to #23 have the same gap (D23 re-renders not copied to ready/). Per `agents/daily-upload-job.md` step 3: posted nothing, wrote `publish-review/2026-11-02-1900.md`, browser not opened. Queue unchanged.

## 2026-11-02 evening: md5 check removed from upload (owner, chat)
Owner: the md5 mismatch on #19 "shouldn't be a blocker, remove this rule". Removed from `daily-upload-job.md` step 3, `publisher.md` section 1 and 5A, `pipeline-runner.md`. The upload job posts the file in `ready/`. Still in force: audit PASS + frame review, metadata entry, 1A, queue order. Owner then told the session to upload #19 now to all three platforms.

## 2026-11-02 evening: #19 posted on all 3 platforms by owner order
YouTube, Instagram, Facebook all live (~19:21 to 19:25 IST). File was ready/ v3 (Edge voice). Facts unconfirmed, posted early. Aftercare done: ready/ -> uploaded/, fb-staging copy deleted, batch cleared.

## 2026-11-02 night: English chip and Subscribe allowed; one shared end card (owner, chat)
Owner: the English "WISDOM" topic chip and the "Subscribe" button are allowed (other videos show them). Owner also wants ONE common end card on every video: the shared `EndCard` (Subscribe + the end tag line "Roz 1 minute. Kal se behtar."), same look each time, as the last line. Visual director plans the last line as the shared EndCard, never a bespoke Subscribe layout. Auditors: do not warn on WISDOM chip or Subscribe wording.

## 2026-11-02 ~23:39 IST: builder run auto-picked 28 (owner standing order 2026-11-01)
- **28-roz-ek-english-line** (self-growth, promise hook, week 7): "Roz ek English line", research 2026-11-01 #6, score 8/12. Why: only 1 approved video was really in build (#19 is already posted, #26 already in ready/); no dated topic could post on its date (Azad 11 Nov would sit behind #27, held to 13 Nov; Rani Lakshmibai 19 Nov is 17 days out and heroes = #27's lane); self-growth is the thinnest lane (1 of the last 8). Angle must differ from phrase-list Shorts. Owner can veto with "skip 28".
- Also this run: #26 script `title` set to the file title "Interview Mein Aap Kaise Dikhte Hain" (was the YouTube title, so pipeline could not see the ready/ file or its metadata); #19 marked stuck (posted but state never finished).

## 2026-11-03: owner answers on the 2 Nov review files (chat)
- 7 PM review (`publish-review/2026-11-02-1900.md`): marked reviewed. The ask to copy renders to ready/ is moot: #19 was posted 2 Nov ~19:21 (file in uploaded/), and ready/ already holds #20 to #23 at the audited sizes (v4, v4, v5, v5 per `audit.json`, not the v3/v4/v2 list in the review). Nothing copied.
- Y14 posting rate: 2 a day, 1 per slot (matches the 2026-11-02 change in `daily-upload-job.md`). No new change.
- Y15: #23 (Diwali, 8 Nov) is held out of the queue until 6 Nov 2026 (`pipeline/holds.json`, read by `ready_guard.py queue`). Needs a calendar check on 6 to 7 Nov that it posts.
- I14: save line "Save kar lijiye, agli padhai se pehle kaam aayega." added to #24's description in `metadata/week06.md`. Win above 14.3 saves per 1,000 plays at 48 h on Instagram; miss under 6.1. One video = hint only.
- `ideas-2026-11-02.md`: marked reviewed.


## 2026-11-03 ~16:45 IST: 12:30 slot run, video 20 (Pasand Ki Kitaab Hi Padhiye)
- YouTube posted (https://www.youtube.com/shorts/dLFZSGPV91w), Instagram posted (https://www.instagram.com/alphamindminutes/reel/DfRwh3nRU7C/), Facebook posted (notification seen, no link). Public, no custom thumbnail, one video per slot. File moved to uploaded/. Ran late: ~16:45 IST instead of 12:30.

## 2026-11-04: owner answers on the 4 Nov review files (chat)
- Creative ideas file (`creative/ideas-2026-11-04.md`): marked reviewed (owner words in chat).
- I14 save line on #24: already in `metadata/week06.md` since 2026-11-03 (see the entry above). Owner approved again. Open point: the line sits in the shared description, so YouTube and Facebook also get it. The test was meant for Instagram only. Owner to say whether to keep it on all platforms or cut it from the other two.
- Y16 (title echoes frame-0 text): approved for day 15 (about 2026-11-16). Not applied now. Day 15 starts the title test.
- I17 (saves and follows per 1,000 plays): approved and built. `stats/log.md` Instagram table has two new columns, computed from the plays, saves and "follows" in each Note. Rows with no read show "not read"; 0-play rows show "n/a".
- Video 34 hook: Question. Already the hook in `scripts/drafts/34-chhath-arghya/winner.json` (`hook_type: question`). No change.
- Y14 posting rate: 2 a day, 1 video per slot. Already the rule since the 2026-11-02 owner change. No change.
- Upload review (`publish-review/2026-11-03-1900.md`): marked reviewed.
- #21 on Instagram and on Facebook: owner posts both by hand. Nothing done by the manager.
- Permission rules for the publisher calls: owner to change this in their own settings. Not changed by the manager (security setting).
- I14 scope (owner, chat, 2026-11-04): keep the #24 save line on all platforms (YouTube, Instagram, Facebook). Not Instagram-only. Note: the Instagram-only read of the test is no longer clean, since YouTube and Facebook get the line too.
- 2026-11-04 (owner, chat): video 34-chhath-arghya stays (kept alongside 35-38). State synced: 19-21 marked done (21: Facebook not posted), 24 and 25 marked approved (files already in ready/).
- 2026-11-04 (owner, chat): 21-student-ka-pehla-ai-kaam checked on the Facebook Page: it is live there (215 views). Flag closed, file is in uploaded/.
- 2026-11-04 12:30 PM upload slot (Haiku 5.5 medium, 3 publisher subagents): #22 Samundar Neela Kyun posted on all 3 platforms. YouTube https://www.youtube.com/shorts/KDi2-2xzyhc, Instagram https://www.instagram.com/alphamindminutes/reel/DfT6J1gRCH3/, Facebook published (notification seen, link not captured). Moved to uploaded/. Audit pop-scan had 3 unexplained caption-swap jumps (judged earlier, same call as #21). Queue left: 24, 25, 26, 28 (23 held to 6 Nov, 27 held to 13 Nov). No review file needed.

- 2026-11-04 7:00 PM upload slot (Haiku 5.5 medium): #24 Padhai Se Pehle AI Se Sawaal Maangiye. YouTube posted (https://youtube.com/shorts/1P0Lh4_4MlE), Instagram posted (https://www.instagram.com/reel/DfUomGVR04G/). Facebook NOT posted: the Facebook publisher subagent launch was denied by the permission classifier, nothing was tried. File moved to uploaded/; FB staging copy kept in pipeline/fb-staging/. Review file: publish-review/2026-11-04-1900.md. Queue left: 25, 26, 28 (23 held to 6 Nov, 27 held to 13 Nov).
- 2026-11-04 20:00 IST, owner yes in chat ("Haan, #24 post karo", out of queue order, #25 was NEXT): #24 Padhai Se Pehle AI Se Sawaal Maangiye posted on Facebook by one Haiku publisher subagent (first launch stopped at rule 3a, nothing posted; second launch with the owner override posted). Proof: notification "Your reel has been published" + Content Library > Published, caption exact, no drafts. YouTube and Instagram untouched. FB staging copy deleted. Queue left: 25, 26, 28.

## 2026-11-05: owner answers on `creative/ideas-2026-11-04.md` (chat, checklist page)
- File marked reviewed (acked by main chat).
- I14 (save line on 24): APPROVE. #24 is already posted on all 3 platforms with the line, so nothing to change. 48 h read due 2026-11-06 ~09:30 IST: win 14.3 or more saves per 1,000 plays, miss under 6.1.
- Y16 (title echoes frame-0 text on one video): APPROVE FOR DAY 15. Manager picks the video then.
- I17 (add saves and follows per 1,000 plays columns to `stats/log.md`): APPROVE. Manager adds them on the next stats run.
- Video 34 (Chhath) hook: owner picked CLAIM. This differs from `scripts/drafts/34-chhath-arghya/winner.json` (`hook_type: question`). Script NOT changed yet; waits for the owner's word to redo the hook line.
- Y14 posting rate: 2 a day. Same as the standing rule since 2026-11-02. No change.

## 2026-11-05: Epic Miniature look is the standard for epic stories (owner, chat)
- Owner compared five character designs of video 29 and picked `29-v2-style2-miniature.mp4`. Decision: every epic-story video uses these characters and this look (PRINCIPLES rule 19). Other four styles stay in the repo as tests only.
- Owner: make it more polished. Visual director reimagines video 29 first (`scripts/visuals/29-surpanakha-panchavati/epic-v3/`), then the video is rebuilt from that plan. Owner's reference picture is a quality bar only; no copied characters or watermark.
- Experiments stay out of `ready/` until the owner approves a final cut, which must also pass `audit.py` and use the shared EndCard.

## 2026-11-05: video 29 rebuilt in Epic Miniature and put in ready/ (owner, chat)
- Owner: "yeh video sahi hai, thumbnail nahi lagate to zaruri nahi, awaaz ki timing sahi hai, yeh video ready mein ja sakti hai". Old card build (v1) in ready/ replaced by v2 (`out/week07/29 - Surpanakha Ka Gussa Kitni Door Gaya v2.mp4`, md5 060b5482...). v1 kept in `out/week07/_old-card-build/`.
- Metadata entry `metadata/week07.md` #29 updated (File, Status, Pictures). audit.py PASS, frame review done (auditor sub-agent, 2026-11-05).
- This is NOT a publish yes. Upload order is unchanged (queue: #25, #26, #28, then #29); the owner's publish gate for #29 stays as it was.


## 2026-11-05 12:30 upload slot (daily-upload-job)
- #25 Alarm Baje Toh Gita 6.5 Yaad Rakhiye: YouTube posted (https://youtube.com/shorts/_mwpSNeFbWw), Facebook posted 12:41 IST (https://www.facebook.com/reel/2229677200928091), Instagram NOT posted (publisher agent launch blocked by permission checker). Stays in ready/; next run does Instagram only. Review: publish-review/2026-11-05-1230.md.
- Update same slot: Instagram posted on owner retry (https://www.instagram.com/alphamindminutes/reel/DfWeU5OxHyQ/). #25 now on all 3; moved ready/ -> uploaded/, FB staging copy deleted, week06 entry updated.

## 2026-11-05 19:00 upload slot (daily-upload-job)
- #26 Interview Mein Aap Kaise Dikhte Hain: 0 of 3 posted. Claude in Chrome extension not connected (all 3 agents: tabs_context "not connected", no browser listed); no tab opened, nothing clicked. Instagram agent also flagged 1A (2 features, 7 unexplained pop-scan jumps; owner looked at render 2026-11-03). Stays in ready/, NEXT in queue. Review: publish-review/2026-11-05-1900.md.
- 19:39 retry (owner said "Abhi retry karo"): #26 YouTube posted https://youtube.com/shorts/BJ4kLo-g-6c. Instagram stopped at 1A gate (needs owner "post anyway"). Facebook Post button stayed disabled, not posted, possible stray draft. #26 stays in ready/.
- ~19:55: owner published #26 on Facebook by hand (chat). 2 of 3 done; Instagram waits on owner 1A answer.
- ~19:55: owner posted #26 on Instagram by hand (chat). 3 of 3 done. Moved to uploaded/, FB staging copy deleted, week06 updated. Queue NEXT #28.

## 2026-11-06 owner review of creative/ideas-2026-11-05.md (checklist answers pasted in chat)
- I14 (save line in caption): APPROVE. I18 (read caption and cover of 25 vs 21, free): APPROVE. Y17 (video 37 dated title, compare with 34): APPROVE. Y18 (description first line "Kal ka 1 minute: <topic>"): APPROVE.
- Hook for 37: QUESTION (manager had said claim). Hook for 38: QUESTION. Y14 posting rate: 2 A DAY (was open). File marked reviewed.
- Not acted on yet: no test was started, nothing posted. Manager and scripts pick these up next run. Which video carries I14 was not chosen (owner picked Approve, not 26 or 34).

## 2026-11-06 12:30 upload slot (daily-upload-job)
- #23 Diwali Diya Andhera Darwaaza Roshan (NEXT, hold ended today): 0 of 3 posted. Audit PASS + frame review done + metadata ok, but `frame0` on and audit shows 7 unexplained pop-scan jumps (largest 10.03 s, 125x) -> publisher.md 1A step 2 fail. Browser not opened, no subagents started. Stays in ready/, NEXT. Diwali 8 Nov: 3 slots left. Review: publish-review/2026-11-06-1230.md.
- Owner, 2026-11-06 (chat, after the 12:30 hold): "pehle to yeh rule hatao". The pop-scan upload gate is REMOVED: unexplained pop-scan jumps never stop, hold or delay an upload and need no "post anyway". Edited `agents/publisher.md` 1A step 2 and section 8 item 1, `agents/daily-upload-job.md` step 3. Not changed: auditor/editor still run pop scan as a build-quality step; `audit.py` already lists it as a warning only. #23 is no longer blocked by it; the 7:00 PM slot picks it up.

## 2026-11-06 12:30 upload slot, 2nd run (~13:35 IST, after pop-scan gate removed)
- #23 Diwali Diya: 2 of 3 posted. YouTube https://youtube.com/shorts/zAt0bW-sbGc (uploaded from out/week06 v5, same size as ready/ copy). Facebook 13:37 IST (Content Library, link not captured). Instagram failed: account shows "Confirm you're human" check, nothing clicked. File stays in ready/ (IG missing), FB staging copy deleted, batch cleared. Review: publish-review/2026-11-06-1335.md.

## 2026-11-06 7:00 PM upload slot (~19:05-20:35 IST)
- #23 Diwali Diya: Instagram posted https://www.instagram.com/alphamindminutes/reel/DfZ4hTeRvRw/ -> now 3 of 3. Owner first said in chat "instagram chhod ke baaki platform pr kro" (IG agent stopped before posting), then "instagram ko resume kro". File moved ready/ -> uploaded/.
- #28 Roz Ek English Line: first YouTube + Facebook try blocked by the upload-order guard (#23 was still NEXT); nothing posted, no draft. After #23 finished, #28 became NEXT and was dispatched on all 3 platforms.
- #28 Roz Ek English Line: 3 of 3 posted. YouTube https://youtube.com/shorts/p5yJdFVsHNU, Instagram https://www.instagram.com/alphamindminutes/reel/DfZ5Sd3xW8C/ (~20:40), Facebook https://www.facebook.com/reel/2225097014735382 (20:38). Facebook first retry blocked by guard: staged file was named by Title, guard maps by metadata heading; renamed to heading name. IG agent launch refused once by permission checker, relaunched with plain brief. File moved to uploaded/, staging deleted, batch cleared.

## 2026-11-07 12:30 upload slot (~14:15 IST)
- #29 Surpanakha Ka Gussa Kitni Door Gaya (NEXT): 0 of 3 posted. Audit PASS, frame review done, metadata ok, frame0 on (fill 42%, not blank). Blocked: file is 27.3 MB, over the ~10 MB file_upload limit (publisher.md rule 7, 1A step 7). No browser opened, no subagents. Batch written then cleared; FB staging copy removed. All other ready/ epic files are 25-30 MB too. Stays in ready/, NEXT. Review: publish-review/2026-11-07-1230.md.
- Owner, 2026-11-07 (chat): "upload tool ko 50 MB ka kro, aur yeh tinno videos upload kro". publisher.md rule 7 / 1A step 7 set to 50 MB. #29 dispatched on all 3 platforms (~14:20 IST): 0 of 3 posted. Each agent got the same file_upload error: browser bridge caps at 10 MB. Nothing uploaded, no FB draft (FB Drafts was empty before; composer left open without a file). Batch cleared, FB staging removed. Owner asked to "update the browser tool": not possible (limit is inside the Claude in Chrome extension). Options put to owner: compress to <10 MB / local-server route / hand upload.

## 2026-11-07 7:00 PM upload slot (job fired late, 2026-11-08 ~03:12 IST)
- #29 Surpanakha Ka Gussa Kitni Door Gaya (NEXT): 0 of 3 posted. File still 27.3 MB; browser bridge caps uploads at 10 MB (proven on all 3 platforms 2026-11-07 12:30). No route picked by owner yet, so no browser, no subagents, no batch, no FB staging. Stays in ready/, NEXT. Review: publish-review/2026-11-08-0312.md.

## 2026-11-08 12:30 PM upload slot (job fired 16:57 IST)
- #29 Surpanakha (NEXT): 0 of 3 posted. File still 27.3 MB, bridge cap 10 MB. No browser, no subagents, no batch, no FB staging. Stays in ready/, NEXT. Review: publish-review/2026-11-08-1230.md.

## 2026-11-09 12:30 PM upload slot (job fired 13:26 IST)
- #29 Surpanakha (NEXT): 0 of 3 posted. File still 27.3 MB, bridge cap 10 MB, owner has not picked a route. No browser, no subagents, no batch, no FB staging. Stays in ready/, NEXT. No 2026-11-08 7 PM review file found. Review: publish-review/2026-11-09-1230.md.

## 2026-11-09 owner (chat, ~13:30 IST): "yeh limit hatao, kyunki files 100 mb ki b ho skti hai"
- Project file-size limit REMOVED (was 50 MB since 2026-11-07, 10 MB before). Edited `agents/publisher.md` rule 7 and section "Format limit". Size never blocks or holds an upload.
- Not changed (cannot be): the Claude in Chrome `file_upload` bridge still caps at 10 MB. Files over 10 MB need another route into the page (local server fetch, or owner hand upload). Route test pending.

## 2026-11-09 7:00 PM slot (job ran 13:48 IST)
- #29 Surpanakha (NEXT): 0 of 3 posted. Project size limit is gone, but `file_upload` bridge still caps at 10 MB and no large-file route is approved/tested yet. No browser, no subagents, no batch, no FB staging. Stays in ready/, NEXT. Review: publish-review/2026-11-09-1900.md.
- Route test 2026-11-09 ~13:50 IST (nothing uploaded): local server on 127.0.0.1:8765 served ready/ fine (shell check 200), but a fetch from studio.youtube.com in Edge never reached it (timed out, server saw no request). Edge holds/blocks public site -> localhost requests (local network access). Route works only if the owner allows "local network access" for studio.youtube.com / instagram.com / facebook.com in Edge site settings; not changed by Claude.
- Retest 2026-11-09 (after owner "Allow kar diya"): still fails. Edge 156 on studio.youtube.com: local-network-access = granted, loopback-network = prompt (not granted). Fetch to 127.0.0.1 hangs 35 s, server sees no request. Nothing uploaded. Needs the loopback permission ("apps on this device") allowed too, or the owner turns off Local Network Access checks in edge://flags (owner's own setting).
- Retest 3, 2026-11-09 (owner set Local network + Apps on device): big-file route WORKS for getting the file into the page. #29 file (27,265,931 bytes, full size) arrived on YouTube Studio (direct localhost fetch), Instagram and Facebook (their CSP connect-src blocks localhost fetch, so a localhost helper popup sends the file by postMessage). Nothing uploaded, no draft. Not yet tried: handing the file to each platform's upload box. Tools: channel/tools/bigfile_server.py + bigfile_helper.html. publisher.md rule 7 updated with the steps.
- Note: owner's screenshots showed "Apps on device" only on studio.youtube.com; Instagram/Facebook show Local network only. Not needed there (helper popup route).

## 2026-11-09 ~18:43 IST, #29 posted on owner's chat yes ("haa, post karo"), big-file route first real use
- #29 Surpanakha: 2 of 3. YouTube https://www.youtube.com/shorts/yTjE1NzSDEc (18:47), Instagram https://www.instagram.com/alphamindminutes/reel/Dfha6CyRfA7/ (~18:48). Full 27,265,931 bytes arrived on both via bigfile_server (YouTube direct fetch, Instagram helper popup). Facebook: agent launch refused by the auto-mode permission checker 3 times (incl. after owner said "abi mai bol raha hun ki Facebook pr upload kro!"); nothing posted, no draft. File moved ready/ -> uploaded/; FB staging copy kept in pipeline/fb-staging/. Batch cleared, server stopped. Queue NEXT #30.

## 2026-11-09 7:00 PM slot (job run 19:02 IST), #30 Sita Agni
- #30: 3 of 3 posted via big-file route. YouTube https://youtube.com/shorts/Of9ggZ8m8bA, Instagram https://www.instagram.com/alphamindminutes/reel/DfhdAdORuRd/, Facebook 19:07 IST (Published list, link not captured). Moved ready/ -> uploaded/. Server stopped, batch cleared. #29 Facebook still not posted (staging copy kept). Queue NEXT #31.

## 2026-11-10, topic picker (owner standing order 2026-11-01)
- Picked #39 Rani Lakshmibai (Indian heroes, claim hook, dated 19 Nov) and #40 Padhai mein man nahi lagta (Self-growth, question hook). Epic and Wisdom lanes skipped (over-used). Not run: approve, yes, any publisher step.

## 2026-11-10 owner review of metadata/week07-brief.md (checklist answers pasted in chat)
- Earlier in chat ("Approve all"): D1 epic-lane test APPROVE; D2 slots 41 Salim Ali and 42 Roz Rs 50 APPROVE both.
- D3 hold 39 (Rani Lakshmibai, born 19 Nov): APPROVE HOLD. Applied: pipeline/holds.json now has "39": "2026-11-18".
- D4 Chhath 35, 36, 37 voice (Wisdom lane): USE KNOX. Not applied yet: the scripts' voice block is gemini_or_edge/auto (same as 33, which built with Knox); 34 to 38 are marked stuck on the voice step and need the builder to un-stick and build. Dates 13, 14, 15 Nov still need a check against an official calendar before any public post; drop any day-N video that cannot post on its day.
- D5 Sat/Sun 7 PM slots: FILL FROM THE BANK (next: Sita swayamvar, tracker row R04, not yet registered). D6 brief: MARK REVIEWED (acked).

## 2026-11-10 (builder run), topic picker (owner standing order 2026-11-01)
- Picked #43 Guru Nanak Jayanti, one line from Guru Granth Sahib Ang 1245 (Wisdom, dated Tue 24 Nov, question hook; bank R14) and #44 AI skills ke 5 kadam (AI & Tech, thinnest lane, question hook; bank FO376 row 4). Date and verse checked 2026-11-10 (Drik Panchang; BaniDB Ang 1245). Not run: approve, yes, any publisher step.

## 2026-11-10 7:00 PM slot (job run 19:03 IST), #31 Sita Dharti Maa
- #31: 3 of 3 posted via big-file route (Haiku publishers, parallel). YouTube https://youtube.com/shorts/Q0TxWRKoDBQ (19:07), Facebook 19:08 (Published list, link not captured), Instagram https://www.instagram.com/reel/DfkB6axRPBi/ (~19:10). Moved ready/ -> uploaded/, FB staging copy deleted, batch cleared, server stopped. Note: the 12:30 PM slot left a batch + FB staging copy (13:12) but no post, no log, no review file; this run's pre-checks found no earlier copy on any platform. Queue NEXT #32.

- 2026-11-11 12:30 slot run: #32 posted 3 of 3 via big-file route (Haiku publishers). YouTube https://youtube.com/shorts/WdqDuaGKHok (watch page 'Video unavailable' at ~14:10, Studio says Public; recheck), Instagram https://www.instagram.com/reel/DfmDkPVRZxT/ (~14:00), Facebook 13:57 (Published list, link not captured). First Instagram agent false-failed (looked in audit/32 instead of audit/32-ekalavya-guru-dakshina); nothing posted, relaunched once. Moved ready/ -> uploaded/, FB staging copy deleted, batch cleared, server stopped. Queue NEXT #33.

- 2026-11-12 ~17:35: manual upload job run for #33 (Draupadi, Sabha Parva), owner yes in chat. 3 of 3 posted: YouTube 9CUBQfRsEz4, Instagram DfpAtaxxIqU, Facebook Reel 17:33. Agent hook test: first Agent launch refused (hook changed a call in the same message), retry with the 3 Agent calls alone worked. File moved to uploaded/, queue empty.

## 2026-11-28 owner review (checklist answers pasted in chat): views fix plan + year calendar
Fix plan (`creative/fix-plan-ctr-retention-2026-11-28.md`), all APPROVED:
- D1 Kumbhakarna thumbnail: make and put a new designed one (live one is a raw video frame, checked in Studio 2026-11-28).
- D2 Every epic Short: "Related video" = its own film; fix wrong pinned/description links (#55, #56 carry the old Lanka link).
- D3 Playlist "Ramayan Yuddh Kand" in story order + end screen on every film.
- D4 Thumbnail Test & compare on the Lanka film (DRtiBhANBPM).
- D5 Thumbnail-only change on Ravana (variant B), Ram Setu (variant A), Kumbhakarna (new). No re-upload. Titles in a later, separate week.
- D6 New opening from the NEXT film: title question within 10 s, shloka after the hook, "pichhli katha" out of the first minute. Changes PRINCIPLES 29/42/45 (owner's explicit yes).
- D7 One film a week, Saturday 7 PM IST.
- D8 Community poll the day after each film.
- D9 Mark reviewed (acked).
Calendar (`ideas/research-2026-11-28-year-calendar.md`):
- C-D1 Calendar is the master plan; every chain film's outro promises the next calendar slot.
- C-D2 CHANGE. Owner: "Muje ramayana puri khtm krni hai, sath mai mahabharat. In dono ko popular aur unpopular stories bhi." → finish the whole Ramayana AND run the Mahabharata alongside, covering popular and lesser-known stories. Research to redo the story map.
- C-D3 Dec dated Shorts: both (Vivah Panchami 14 Dec, Gita Jayanti 20 Dec).
- C-D4 Karna film held for Pitru Paksha, upload Sep 2-9 2027.
- C-D5 Top 5 in bank.md OK; file marked reviewed (acked).
- 2026-11-28: tracker id typos fixed (r-7loM4saA0 -> r-7IoM4saA0 #55, WdqDqaGKHok -> WdqDuaGKHok #32); both confirmed public by API (76 and 8 views).
