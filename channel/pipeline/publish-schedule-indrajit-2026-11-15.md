# Publishing schedule: Indrajit film + 3 Shorts (written 2026-11-15)

Owner asked (2026-11-15) for one file with the whole plan, because Facebook and Instagram need the same times. Nothing here is posted without the owner's chat words; these posts were scheduled on the owner's request ("post ko schedule kr do ... next Sunday se pehle", "Auto-post tasks banao").

## 1. The film (already live)
| Platform | State | Where |
|---|---|---|
| YouTube | Public since 2026-11-14 | https://youtu.be/IE3d2c5_21A (11:33, thumbnail, 14 chapters, 24 tags, English subtitles) |
| Facebook Page "AlphaMind Minutes" | Posted 2026-11-14 (shows as a Reel, 11:32) | Content Library > Published |
| Instagram | Not posted (film is 11 min; the owner posts films on YouTube and Facebook only) | n/a |

## 2. The 3 Shorts (9:16, 1080x1920, Hindi, music + sfx, burned-in English subtitles)
All times IST, 19:00 (PRINCIPLES 24 slot). Gap of 2 days; all before Sunday 22 Nov.
| # | Short | Length | Voice | Date | YouTube | Facebook | Instagram |
|---|---|---|---|---|---|---|---|
| S1 | Whose Side Would You Take? / बाप ग़लत हो, तो किसके साथ? | 76 s | Cruz narration + Knox viewer lines | Mon 16 Nov | scheduled, Public | scheduled | task `ig-post-indrajit-short1` |
| S2 | Hanuman Saw Sita Die. It Was a Lie | 99 s | Cruz + Knox | Wed 18 Nov | scheduled, Public | scheduled | task `ig-post-indrajit-short2` |
| S3 | What Did Lakshman Put on the Arrow? / लक्ष्मण ने बाण पर क्या रखा? | 93 s | Knox only (dramatic + calm) | Fri 20 Nov | scheduled, Public | scheduled | task `ig-post-indrajit-short3` |

Files: `~/Movies/AlphaMind - Shorts/ready/film-r-indrajit-s1.mp4`, `-s2.mp4`, `-s3.mp4` (also `channel/out/shorts/`). Metadata: `channel/metadata/week08.md` entries 46 to 48. English SRTs: `channel/subs/film-r-indrajit-s{1,2,3}.en.srt` (NOT yet uploaded to YouTube; subtitles are burned in).

## 3. How each platform was set (so the next batch can repeat it)
- **YouTube Studio (Edge):** upload with the big-file route (`tools/bigfile_server.py` + `fetch` into the file input). Title, description, tags, Hindi language, "No, not Made for Kids", AI use "No". Visibility > Schedule > date, time 19:00 (GMT+0530). YouTube warns "still checking your content": normal, press Got it. No custom thumbnail for Shorts.
- **Facebook Page (Edge):** Page > Reel > helper-page trick (the injected LOAD FILE button, a real click opens `127.0.0.1:8765/__helper.html`, the blob is postMessaged back and set on the file input) > caption > wait for the upload badge to reach 100 percent > Next > Next > Reel settings > Scheduling options (date, time 19:00) > "Schedule for later" > blue Schedule button (never Save) > "Not now" on the Call Now popup. Check in Creator Dashboard > Content Library > **Scheduled** (scheduled reels are not shown on the Page timeline or the Reels tab). Lesson: if "Scheduling" spins for minutes, the upload never completed; start again from a fresh tab.
- **Instagram:** web composer has no scheduling. Three one-time scheduled tasks (Claude app must be open at 19:00, Edge signed in) do the upload at the slot: see `~/.claude/scheduled-tasks/ig-post-indrajit-short{1,2,3}/SKILL.md`. Crop Original, Reel, caption in the task prompt. Each task writes "Instagram: posted ..." or "FAILED ..." under its entry in `week08.md`.

## 4. Other scheduled jobs
- `indrajit-retention-check`: Mon 16 Nov 10:00. Reads the Studio retention graph of the film (not ready on 15 Nov: "up to two days"), runs retention-audit, writes `channel/stats/retention-audit-indrajit-2026-11-16.md`.

## 5. Day-of checklist (owner or next session)
1. 16 Nov 10:00: read the retention audit. 19:00: S1 live on YouTube, Facebook, then Instagram task. Confirm all three.
2. 18 Nov and 20 Nov: same for S2, S3.
3. After all three are live on all platforms: move the Short files `ready/` to `uploaded/`; add the English SRTs on YouTube (Content > video > Subtitles > English).
4. Next film is Vibhishana (promised in the Indrajit outro; tracker `ideas/epic-stories.md` R13; memory `project-next-film-vibhishana`).

## 6. Known gaps
- I did not play the finished Shorts on each platform; only Studio and Content Library listings and a Facebook scheduled-list check were read.
- The Instagram upload path was never run end to end on this machine; the first run (16 Nov 19:00) is the test.
- Gemini quota: Shorts used most of the 2026-11-14 free requests; new voice builds wait for the reset (about 12:30 IST).
