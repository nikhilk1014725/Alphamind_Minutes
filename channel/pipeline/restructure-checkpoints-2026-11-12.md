# Restructure checkpoints, 2026-11-12 (owner: "restructure karo, sirf 7 points rakho")

Status: **Needs a decision.** Kuch badla nahi gaya. Yeh sirf plan hai. Owner ke yes ke bina koi rule, script ya tool nahi badlega.
Kyun: Maya Effects (270K subs, 23 videos, 18,078,759 views, 19 Shorts ka median 243K views) vs hamare 13 views, 10 Shorts par. Detail: pichhli chat ki comparison.
Visual plan alag file me: `channel/creative/visual-upgrade-plan-2026-11-12.md`.

## Pehle ek warning
- **Yeh folder git me nahi hai.** Koi undo nahi. CP0 pehle, bina isse kuch mat badlo.
- Kya check nahi hua: render ki speed 1920x1080 par, Hindi TTS ki quality, YouTube API se upload chalega ya nahi.

## Chaar baatein jo 7 points rakhne se badalti hain
1. **Channel ka naam "AlphaMind Minutes" aur tagline "Roz 1 minute. Kal se behtar." motivation ke liye bane the.** Epics-only channel par yeh fit nahi baithte. Rename ya nahi: owner ka faisla (Decision 1).
2. **Rule 2 (sirf Roman Hinglish) point 4 se takrata hai.** Titles me Devanagari aayega. Rule 2, audit.py, scripter.md, publisher.md, aur memory note, sab ek din me badalne honge (PRINCIPLES rule 9).
3. **Rule 18 (story 50 se 72 s)** point 3 se takrata hai: Shorts 85 se 140 s.
4. **Rule 13 (har video dono platform par, same din)** ab film + Shorts par kaise lagega, yeh tay karna hai (Decision 3).

---

## CP0. Safety (pehle, 30 min)
- [ ] `channel/` ka poora backup (zip) Desktop ya external par. Git nahi hai.
- [ ] Scheduled jobs (daily stats, ideas, research, Monday brief, Sunday report, daily upload) ko **pause** karo, jab tak naya format na bane. Warna woh purane rules par chalte rahenge. Owner ka yes chahiye.
- [ ] Inbox ke 3 files pending rahenge. Ack sirf owner ke bolne par.
- **Done when:** zip khul jaata hai, jobs ki list likhi hai (naam + paused ya nahi).

## CP1. Posting pipeline theek karo (point 7)
Pehle yeh, kyunki #33 abhi tak live nahi hai (2 slot miss: Nov 11 19:00, Nov 12 12:30).
- [ ] **Hook block:** context-mode ka "prompt append" hook Agent calls par band karo (inbox file 2026-11-12-1230.md ka Decision 2, abhi pending). Fir ek test Agent call chalao.
- [ ] **10 MB:** upload ka asli rasta tay karo. Options: (a) YouTube API se upload (`tools/yt_api.py` dekho, kya woh upload kar sakta hai; maine nahi dekha), (b) `bigfile_server.py` wala rasta, jo pehle se hai. Long film 100 MB se upar ja sakti hai.
- [ ] **Test:** #33 teen platform par post karo. Yahi proof hai.
- **Done when:** #33 ke 3 links (YouTube, Instagram, Facebook) review file me hon. Owner ka yes #33 par pehle se hai ya nahi, woh `publish-state.json` me dekho.

## CP2. Purane queue ka faisla
`ready/` me ~11 se 13 videos intezaar me (Nov 10 ki state; aaj ka number nahi gina). Kuch epic, kuch wisdom/Chhath.
- [ ] List banao: epic vs non-epic.
- [ ] Non-epic ko ya to post kar do (purana format, aakhri baar) ya archive karo. Owner decide kare.
- **Done when:** har video ke saamne ek hi label: Post / Archive / Hold.

## CP3. Niche lock: sirf Indian epics (point 1)
- [ ] `PRINCIPLES.md`: lane wale rules (13, 18) ko epic-only likho. Motivation ka "50 s se kam" path hatao.
- [ ] `tools/audit.py`: `MAX_SECONDS`/`MIN_SECONDS` wali non-story branch hatao.
- [ ] `agents/manager.md`, `creative-manager.md`, `research.md`, `scripter.md`: lane-balance wali checking hatao. Sirf epic tracker (`ideas/epic-stories.md`) backlog rahe.
- [ ] `ideas/bank.md`, `hook-bank.md`, `audience-bank.md`: `archive/` me (delete nahi).
- [ ] `CLAUDE.md` ka epic section update.
- **Done when:** `python3 channel/tools/audit.py --all` purani videos par chale aur naye rule se nayi epic spec par pass/fail de.

## CP4. Format spec: long film + Shorts (point 3)
- [ ] **Film:** 8 se 12 min, 1920x1080, 30 fps, 14 ke aas-paas chapters. (Maya ki film: 703 s, 14 chapters. Hamari tay karo.)
- [ ] **Shorts:** 85 se 140 s, 1080x1920, usi film ke 2 se 3 hisse, end me film ka pointer (shared EndCard badlo).
- [ ] `studio/src/Root.tsx`: nayi composition `EpicFilm` 1920x1080.
- [ ] `tools/audit.py`: film mode (length, 1920x1080, chapters file), short mode (85 se 140 s). `STORY_MIN/MAX_SECONDS` badlo.
- [ ] `tools/pipeline.py`: ek film ke saath uske Shorts jodna (parent id).
- [ ] `agents/scripter.md`: ek story = 1 film script + 2 se 3 Short cut-downs, ek hi source se.
- **Done when:** ek dummy film aur uska Short audit me sahi blocker/pass dete hain.

## CP5. Bhasha aur metadata (point 4 + 5)
- [ ] Narration Hindi, subtitles English (Decision 2: voice kaun).
- [ ] **Title format:** `English ek line ka twist | देवनागरी`. Hook type ek nahi: question, claim, promise, twist, sab mix.
- [ ] **Description template:** pehli line Hindi + English hook, kahani ka saar, **chapters** (dono bhasha), shlok aur source (Valmiki Ramayana, kaand), ek sawaal, hashtags.
- [ ] English subtitles ko asli caption file (.srt) ki tarah YouTube par upload karo, sirf video me jalna kaafi nahi hai (search ke liye).
- [ ] `PRINCIPLES.md` rule 2, `audit.py` ka Devanagari blocker, `agents/scripter.md`, `agents/publisher.md`, `yt-package` skill ka note, aur memory file `feedback-hinglish-only.md` ek hi din me.
- **Done when:** ek test metadata entry audit pass kare, Devanagari title ke saath.

## CP6. Playlists, thumbnail, audience (point 6)
- [ ] 3 playlists: Full-Length Films, Gods and Avatars (ya hamara naam), Ramayan/Mahabharat Untold (naam owner ka).
- [ ] **Thumbnail wapas chalu** (rule 12 pause hatao). Long ke liye 1280x720. `tools/make_thumbs.py` abhi 1080x1920 banata hai.
- [ ] **Made for Kids = No.** `agents/publisher.md` line 68 aur memory `feedback-made-for-kids-yes.md` badlo.
- [ ] AI-disclosure sawaal ka jawab YouTube ki apni policy se dobara padho (abhi har upload par "No"). Voice AI ki hai.
- **Done when:** publisher.md ka audience step "No" kehta hai aur test upload par "Made for Kids" No dikhta hai (private upload par).

## CP7. Visual engine v2 (characters + background)
Poori detail: `creative/visual-upgrade-plan-2026-11-12.md`. Yahan sirf gates.
- [ ] 7a style bible + ek hero still, owner ka yes.
- [ ] 7b puppet rig + 3 characters.
- [ ] 7c background sets (pehle 4).
- [ ] 7d light aur effects.
- [ ] 7e camera aur curtain transitions.
- [ ] 7f **speed test:** 10 s render, sec/frame napo. Isse film ka total render time nikalta hai.
- [ ] 7g 30 s ka pilot scene, dono shapes me (16:9 aur 9:16).
- **Done when:** owner pilot scene dekh kar kahe "yeh Maya jaisa ya usse accha hai".

## CP8. Pilot film (ek poori)
- [ ] Story owner chunta hai (Maya ka topic nahi, apna). Tracker `ideas/epic-stories.md` se.
- [ ] Chain: scripter > script-auditor > visual-director > editor > auditor > fix > ready > owner yes > publisher (memory: `feedback-chain-order`).
- [ ] Ek heavy command ek baar (16 GB Mac). Render chapters me, taaki beech me ruke to wahin se chale.
- **Done when:** film ready/ me, audit PASS, owner ka yes.

## CP9. Publish + measure
- [ ] Film + uske Shorts post. Order: film pehle, Shorts agle 1 se 3 din me.
- [ ] 48 ghante par numbers: film views, Shorts views, subs. Baseline: hamare 10 Shorts, 13 views.
- [ ] Win/Miss pehle likho (Decision 5). Maya ke numbers target nahi, woh alag size ka channel hai.
- **Done when:** report file me numbers baseline ke saath.

## CP10. Rhythm aur jobs
- [ ] Hafta: 1 film + 2 se 3 Shorts. Kaun sa din kya (script, voice, render, upload).
- [ ] Scheduled jobs naye format par dobara likho, phir resume.
- **Done when:** ek poora hafta bina haath lagaye chala.

---

## Kaun si file kis point se badlegi (ek jagah)
| Point | Files |
|---|---|
| 1 Epics only | PRINCIPLES 13/18, audit.py, manager.md, creative-manager.md, research.md, scripter.md, ideas/*, CLAUDE.md |
| 2 Ek look, ek awaaz | studio/src/epic/* (v2), tools/voices.json, build_voice.py |
| 3 Film + Shorts | Root.tsx, audit.py, pipeline.py, scripter.md, editor-playbook.md, EndCard, PRINCIPLES 5/13/15/18 |
| 4 Hindi + English | PRINCIPLES 2, audit.py, scripter.md, publisher.md, yt-package, memory |
| 5 Title twist | scripter.md, script-auditor.md, yt-package, hook-bank |
| 6 Playlists, thumbnail, Kids | publisher.md, make_thumbs.py, PRINCIPLES 12, memory |
| 7 Pipeline | hook config, bigfile_server.py / yt_api.py, publisher.md, daily-upload-job.md |

## Decisions
1. **Channel ka naam aur tagline:** Rename (naya naam) / Naam rakho, tagline badlo / Jaisa hai waisa / Later. Suggestion: ____
2. **Hindi voice:** AI voice (Gemini ya aur) / Owner khud record kare / Pehle 3 voice ka test suno, phir tay / Later. Suggestion: ____
3. **Film aur Instagram/Facebook:** Film sirf YouTube, Shorts teeno par / Film teeno par / Later. Suggestion: ____
4. **Purana queue (CP2):** Epic post karo, baaki archive / Sab post karo / Sab hold / Later. Suggestion: ____
5. **Pilot ka Win/Miss:** Film 48 h me hamare 10 Shorts ke 13 views se upar / Owner apna number de / Later. Suggestion: ____
6. **Scheduled jobs abhi pause karein:** Haan / Nahi / Later. Suggestion: ____
7. **Yeh file:** Mark reviewed / Keep open. Suggestion: ____


---
## Status, 2026-11-12 evening (what was done and what was not)
| CP | Status | Evidence |
|---|---|---|
| CP0 backup | Done | git repo, commit d90b54c then 5cea63a, pushed to the private repo `Alphamind_Minutes` |
| CP1 pipeline | Partly done | Agent hook removed from the context-mode plugin (backups `hooks.json.bak-2026-11-12`; takes effect in a NEW session; plugin update may bring it back). `ready_guard.py batch` fixed for a single video. **#33 NOT posted**: the Agent launch was refused again in this session (old hook still loaded) and running the upload job was denied by auto mode. Needs the owner (see Decisions below). |
| CP2 queue | Done | 11 non-epic videos moved to `archive-non-epic/`, held in `holds.json`; only #33 in `ready/` |
| CP3 epics only | Done | PRINCIPLES 20 to 27, `pipeline.py add` refuses other lanes, agents updated |
| CP4 film + Shorts | Partly done | `audit.py` kinds `film` and `epicshort` (length, size, film pointer), compositions `EpicFilm`, `EpicFilmShort` exist. Not tested on a real film. |
| CP5 Hindi + English | Partly done | audit allows Devanagari for new kinds, bilingual title, Source and Chapters checks, `make_srt.py`, `metadata/TEMPLATE-film.md`. No Hindi voice chosen yet. |
| CP6 playlists, thumbnail, Kids | Partly done | Made for Kids = No in publisher.md, `FilmThumb` composition (1280x720, test image made). Playlists not created on YouTube. |
| CP7 visual engine | Started | `studio/src/stage/` (stage, 3 original puppets, sabha set, lamps, clouds, dust, curtains); hero stills in both shapes; speed test 60 frames in 6.7 s. Not done: more sets, walk and bow poses, lip-sync from audio, camera library. Owner has not approved the look yet. |
| CP8 pilot film | Not started | needs the story and voice decision (`weekly-rhythm-2026-11-12.md`) |
| CP9 post and measure | Not started | nothing to measure yet |
| CP10 rhythm | Plan written | `pipeline/weekly-rhythm-2026-11-12.md`; jobs still paused, prompts not rewritten |
