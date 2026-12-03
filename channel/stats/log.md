# Stats log

Fill per Short at 2 h, 48 h and 7 days after it goes public (read from Studio, never estimate). Baseline = channel median once 10 Shorts exist; until then write "no baseline yet".

## YouTube
| Date | Short id | Hours since post | Engaged views | Viewed vs swiped % | Avg % viewed | Subs gained | Shares | Variable tested | Note |
|---|---|---|---|---|---|---|---|---|---|
| 2026-10-30 | 05 | ~6 (2 h slot; exact post time not shown in Studio) | 1 | 50 / 50 | n/a (retention still processing) | n/a (Studio shows "—") | n/a (not on basic tabs) | Hook type not set in brief | Views 1; avg view duration 0:24; Studio list shows 2 views. Read 21:35-21:45 IST |
| 2026-10-30 | 02 | ~3.5 (2 h slot) | 1 | 100 / 0 | n/a (retention still processing) | n/a (Studio shows "—") | n/a (not on basic tabs) | Hook type not set in brief | Views 1; avg view duration 0:10 |
| 2026-10-30 | 01 | ~3 (2 h slot) | 1 | 100 / 0 | n/a (retention still processing) | n/a (Studio shows "—") | n/a (not on basic tabs) | Hook: Question | Views 1; avg view duration 0:04 |
| 2026-11-01 | 01 | 51.6 (48 h) | n/a (not shown) | n/a (not shown) | n/a ("Not enough information") | n/a (Studio shows "—") | n/a (not on overview) | Hook: Question | Studio overview: views 1 since published. Reach tab did not render. Read ~22:10 IST |
| 2026-11-01 | 02 | 52.0 (48 h) | n/a (not shown) | n/a (not shown) | n/a ("Not enough information") | n/a (Studio shows "—") | n/a (not on overview) | Hook type not set in brief | Studio overview: views 1 |
| 2026-11-01 | 05 | 54.5 (48 h, late) | n/a (not shown) | n/a (not shown) | n/a ("Not enough information") | n/a (Studio shows "—") | n/a (not on overview) | Hook type not set in brief | Studio overview: views 1 (API also 1) |
| 2026-11-04 | 18 | 43.2 (48 h) | n/a (not shown) | n/a (not shown) | n/a ("No audience retention data available") | n/a (Studio shows "—") | n/a (not on overview) | not read from metadata | Studio overview and Reach: views 5, all from Shorts feed (100%). Read ~09:30 IST |
| 2026-11-04 | 19 (w3jS9q2kqu0) | 50.3 (48 h) | n/a (not shown) | n/a (not shown) | n/a (retention: "Not enough information"; Engagement tab did not render) | n/a (Studio shows "—") | n/a (not shown) | not read from metadata | Studio overview: "2 views since published" while the API says 3 (not averaged; check later). Reach and Engagement tabs did not render text. Read ~21:50 IST |
| 2026-11-05 | 20 (dLFZSGPV91w) | 52.8 (48 h) | n/a (not shown) | n/a (Reach tab did not render) | n/a ("Not enough information") | n/a (Studio shows "—") | n/a (not on overview) | not read from metadata | Studio overview: views 1 since published, 0 in last 48 h. Read ~21:40 IST. No 2 h row, so no baseline yet |
| 2026-11-12 | Q0TxWRKoDBQ (31) | 43.6 (48 h) | 1 | 50 / 50 (too few to read) | n/a ("No audience retention data available" yet) | n/a (Studio shows "—") | n/a (not shown) | Hook: question (metadata/week07.md) | Studio read ~14:50 IST. Overview: 4 views (Shorts feed 75%, Notifications 25%). Engagement tab: Engaged views 1, unique viewers 1, average view duration 1:21, hype 0. Baseline: no 48 h Studio row yet for other Shorts |

## YouTube (API, public counts)
Read with `python3 channel/tools/yt_api.py ours --md` (`channel/tools/yt_api.py`). Public data only: no Studio-only numbers. "Views (API)" is the public view count, not Engaged views, so never compare it with the table above. A Short missing from the API list is not public.

| Date | Short id | Hours since post | Views (API) | Likes | Comments | Variable tested | Note |
|---|---|---|---|---|---|---|---|
| 2026-10-31 | f5ytg1UsLyA (01) | 14.7 | 1 | 0 | 0 | Hook: Question | First API read, 09:2x IST |
| 2026-10-31 | zBEcw-JnjE8 (02) | 15.2 | 1 | 0 | 0 | Hook type not set in brief | First API read |
| 2026-10-31 | uSjVIVss77M (05) | 17.6 | 2 | 0 | 0 | Hook type not set in brief | First API read |
| 2026-10-31 | d0bATps9j5o (14) | 9.3 | 0 | 0 | 0 | Caption follow-line test (Instagram); Hook: Question | First API read |
| 2026-10-31 | z4p_FmMg9P0 (13) | 1.0 | 1 | 0 | 0 | Control for the follow-line test; Hook: Question | First API read |
| 2026-10-31 | 03ZABjLs3_c (11) | 0 (posted ~16:26 IST, not read yet) | not read yet | not read yet | not read yet | fx: none; no follow line (Instagram and Facebook); Hook type not set in brief | Posting row only, no numbers. Studio list showed 0 views at posting. 2 h read due ~18:30 IST, 48 h ~16:30 IST on 2026-11-02 |
| 2026-10-31 | 03ZABjLs3_c (11) | 5.1 | 3 | 0 | 0 | fx: none; no follow line; Hook type not set in brief | 2 h checkpoint (read late, ~21:35 IST, scheduled run) |
| 2026-10-31 | a_5DwEAKrF8 (12) | 1.7 | 1 | 0 | 0 | fx: none; no follow line | 2 h checkpoint, ~21:35 IST |
| 2026-10-31 | PsVqAt6vn0Q (06) | 5.2 | 0 | 0 | 0 | not in metadata | 2 h checkpoint, ~21:35 IST. Public per API (since 10:52 UTC = 16:22 IST) but metadata/week01.md has no posted status for 06 |
| 2026-10-31 | 78F7oNZJLpQ (17) | 0.9 | 0 | 0 | 0 | not in metadata | 2 h checkpoint (early side), ~21:35 IST. Public per API (since 15:11 UTC = 20:41 IST) but metadata/week04.md says "NOT posted anywhere" |
| 2026-11-01 | f5ytg1UsLyA (01) | 51.6 | 1 | 0 | 0 | Hook: Question | 48 h checkpoint, ~22:05 IST. Baseline: 1 view at 14.7 h, so no change |
| 2026-11-01 | zBEcw-JnjE8 (02) | 52.0 | 1 | 0 | 0 | Hook type not set in brief | 48 h checkpoint. Baseline: 1 view at 15.2 h, so no change |
| 2026-11-01 | uSjVIVss77M (05) | 54.5 | 1 | 0 | 0 | Hook type not set in brief | 48 h checkpoint, 0.5 h past the window. Baseline: 2 views at 17.6 h; API now says 1 (Studio also says 1) |
| 2026-11-01 | d0bATps9j5o (14) | 46.2 | 0 | 0 | 0 | Caption follow-line test (Instagram); Hook: Question | 48 h checkpoint. Baseline: 0 views at 9.3 h. Studio read skipped: 0 views to measure |
| 2026-11-01 | c4Yj_O8eRog (09) | 8.9 | 0 | 0 | 0 | not read from metadata | Late 2 h read (0.9 h past the 8 h window; no earlier row). No baseline yet |
| 2026-11-01 | 4lTQz5RU25c (10) | 8.5 | 0 | 0 | 0 | not read from metadata | Late 2 h read (0.5 h past the window; no earlier row). No baseline yet |
| 2026-11-02 | PsVqAt6vn0Q (06) | 53.2 | 1 | 0 | 0 | not in metadata | 48 h checkpoint, ~21:35 IST. Baseline: 0 views at 5.2 h. Studio read not done: browser not connected |
| 2026-11-02 | 03ZABjLs3_c (11) | 53.1 | 3 | 0 | 0 | fx: none; no follow line; Hook type not set in brief | 48 h checkpoint. Baseline: 3 views at 5.1 h, so flat. Studio read not done: browser not connected |
| 2026-11-02 | a_5DwEAKrF8 (12) | 49.8 | 1 | 0 | 0 | fx: none; no follow line | 48 h checkpoint. Baseline: 1 view at 1.7 h, so flat. Studio read not done: browser not connected |
| 2026-11-02 | 78F7oNZJLpQ (17) | 48.9 | 1 | 0 | 0 | not in metadata | 48 h checkpoint. Baseline: 0 views at 0.9 h. Studio read not done: browser not connected |
| 2026-11-02 | bGwDg3O57sg (18) | 7.4 | 5 | 0 | 0 | not read from metadata | 2 h checkpoint, read late (inside the 8 h window). No baseline yet |
| 2026-11-02 | w3jS9q2kqu0 (19) | 2.2 | 1 | 0 | 0 | not read from metadata | 2 h checkpoint. No baseline yet. Uploaded file was v3 (Edge voice) per metadata/week05.md |
| 2026-11-04 | bGwDg3O57sg (18) | 43.2 | 5 | 0 | 0 | not read from metadata | 48 h checkpoint (inside window), ~09:25 IST. Baseline: 5 views at 7.4 h, so flat |
| 2026-11-04 | 24 1P0Lh4_4MlE | 2.0 | 0 | 0 | 0 | Hook type in metadata/week06.md | 2 h checkpoint (inside window). No baseline yet |
| 2026-11-04 | 22 KDi2-2xzyhc | 8.8 | 1 | 0 | 0 | Hook: claim (metadata/week06.md) | Late 2 h read (0.8 h past the 8 h window; no earlier row). No baseline yet |
| 2026-11-04 | 19 w3jS9q2kqu0 | 50.3 | 3 | 0 | 0 | not read from metadata | 48 h checkpoint (inside window). Baseline: 1 view at 2.2 h, so up 2. Studio read in the YouTube table above |
| 2026-11-05 | BJ4kLo-g-6c (26) | 1.8 | 0 | 0 | 0 | Hook: promise (metadata/week06.md) | 2 h checkpoint (inside window). No baseline yet |
| 2026-11-05 | _mwpSNeFbWw (25) | 8.9 | 1 | 0 | 0 | Hook: question (metadata/week06.md) | Late 2 h read (0.9 h past the 8 h window). No baseline yet |
| 2026-11-05 | dLFZSGPV91w (20) | 52.8 | 1 | 0 | 0 | not read from metadata | 48 h checkpoint (inside window). No 2 h row, so no baseline yet |
| 2026-11-05 | buu7va9kRPQ (21) | 49.6 | 0 | 0 | 0 | not read from metadata | 48 h checkpoint (inside window). No 2 h row, so no baseline yet. Studio read skipped: 0 views to measure |
| 2026-11-06 | zAt0bW-sbGc (23) | 7.9 | 1 | 0 | 0 | Hook: claim (metadata/week06.md) | 2 h checkpoint (inside window, near the 8 h edge). No baseline yet |
| 2026-11-06 | 1P0Lh4_4MlE (24) | 49.9 | 0 | 0 | 0 | Hook: question (metadata/week06.md) | 48 h checkpoint (inside window). Baseline: 0 views at 2.0 h, so flat. Studio read skipped: 0 views to measure |
| 2026-11-06 | uSjVIVss77M (05) | 174.0 | 1 | 0 | 0 | Hook type not set in brief | 7 d checkpoint (on the 6 h edge). Baseline: 1 view at 48 h, so flat |
| 2026-11-06 | zBEcw-JnjE8 (02) | 171.6 | 1 | 0 | 0 | Hook type not set in brief | 7 d checkpoint. Baseline: 1 view at 48 h, so flat |
| 2026-11-06 | f5ytg1UsLyA (01) | 171.2 | 3 | 0 | 0 | Hook: Question | 7 d checkpoint. Baseline: 1 view at 48 h, so up 2 |
| 2026-11-06 | d0bATps9j5o (14) | 165.7 | 0 | 0 | 0 | Caption follow-line test (Instagram); Hook: Question | 7 d checkpoint. Baseline: 0 views at 46.2 h, so flat |
| 2026-11-09 | bGwDg3O57sg (18) | 167.3 | 5 | 0 | 0 | not read from metadata | 7 d checkpoint (inside window). Baseline: 5 views at 43.2 h, so flat |
| 2026-11-09 | w3jS9q2kqu0 (19) | 162.1 | 4 | 0 | 0 | not read from metadata | 7 d checkpoint (at the 6 h edge, 162.1 h). Baseline: 3 views at 50.3 h, so up 1 |
| 2026-11-09 | yTjE1NzSDEc (29) | 2.8 | 1 | 0 | 0 | Hook: question (metadata/week07.md) | 2 h checkpoint (inside window). Public 18:47 IST. No baseline of its own; channel 2 h API reads of 14 earlier Shorts: median 1 view (range 0 to 5). Instagram 2 h not read (browser not connected) |
| 2026-11-09 | Of9ggZ8m8bA (30) | 2.5 | 2 | 0 | 0 | Hook: question (metadata/week07.md) | 2 h checkpoint (inside window). Public 19:07 IST. Baseline: channel 2 h median 1 view (as above), so about level. Instagram 2 h not read (browser not connected) |
| 2026-11-10 | Q0TxWRKoDBQ (31) | 2.5 | 4 | 0 | 0 | Hook: question (metadata/week07.md) | 2 h checkpoint (inside window). Public 19:07 IST. No baseline yet. Studio not read (no 48 h checkpoint yet) |
| 2026-11-10 | dLFZSGPV91w (20) | 172.8 | 1 | 0 | 0 | not read from metadata | 7 d checkpoint (inside window, 4.8 h past 168 h). Baseline: 1 view at 52.8 h, so flat |
| 2026-11-10 | buu7va9kRPQ (21) | 169.6 | 0 | 0 | 0 | not read from metadata | 7 d checkpoint (inside window). Baseline: 0 views at 49.6 h, so flat |
| 2026-11-12 | Q0TxWRKoDBQ (31) | 43.6 | 4 | 0 | 0 | Hook: question (metadata/week07.md) | 48 h checkpoint (inside window). Baseline: 4 views at 2.5 h, so flat. Studio numbers in the YouTube table above |
| 2026-11-12 | BJ4kLo-g-6c (26) | 163.0 | 0 | 0 | 0 | Hook: promise (metadata/week06.md) | 7 d checkpoint (inside window, API only). Baseline: 0 views at 1.8 h, so flat. No 48 h row |
| 2026-11-12 | _mwpSNeFbWw (25) | 170.1 | 1 | 0 | 0 | Hook: question (metadata/week06.md) | 7 d checkpoint (inside window, API only). Baseline: 1 view at 8.9 h, so flat. No 48 h row |

Video 03 (`FaGnXcasUQY`, Kalam, Made for Kids = No test) is **not in the API's public list** on this read, although `metadata/week01.md` says it went public on 2026-10-31. Check its visibility in Studio. API channel totals (subscribers 0, total views 0) lag the video counts; use the per-video rows.

## Instagram (@alphamindminutes)
Read from the Reel's Insights and the Professional dashboard. Write "not shown" for a metric Instagram does not show; never estimate. Which metrics the web shows is unverified: note them here on the first read.

| Date | Short id | Hours since post | Plays / views | Likes | Comments | Shares | Saves | Followers (total) | Following (must be 0) | Note | Saves per 1,000 plays | Follows per 1,000 plays |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-30 | 05 | ~5 (IG says "5 hours ago"; 2 h slot) | 161 (profile grid count; Insights shows "--") | 3 | 0 | 0 | 1 | 1 | 0 | Insights views/viewers/accounts engaged = "--" on this read. Caption shows "Edited · 40m" (not by this job). Posts = 3 | 6.2 | not read |
| 2026-10-30 | 02 | ~3.5 (2 h slot) | 128 (Insights; grid showed 126) | 2 | 0 | 0 | 1 | 1 | 0 | Viewers 112, accounts engaged 2, follows 0, 100% non-followers | 7.8 | 0.0 |
| 2026-10-30 | 01 | ~3 (IG says "3 hours ago") | 433 | 3 | 0 | 0 | 7 | 1 | 0 | Viewers 319, interactions 10, accounts engaged 11, follows 0, 100% non-followers | 16.2 | 0.0 |
| 2026-10-31 | 11 | 0 (posted ~16:29 IST, not read yet) | grid showed 0 at posting | not read yet | not read yet | not read yet | not read yet | 6 (profile text at posting) | 0 | fx: none; no follow line. Posting row only, no numbers. Posts 6 to 7. 2 h read due ~18:30 IST, 48 h ~16:30 IST on 2026-11-02 | not read | not read |
| 2026-10-31 | 11 | ~5.1 (2 h slot, read late ~21:35 IST) | 113 (Reels grid, DfJ_2e7xpCX) | not read | not read | not read | not read | 6 | 0 | Profile: 8 posts. Grid only, no Insights (not a 48 h checkpoint) | not read | not read |
| 2026-10-31 | 12 | ~1.7 (2 h slot) | 125 (Reels grid, DfKXZl0xmWW) | not read | not read | not read | not read | 6 | 0 | Profile: 8 posts. Grid only. Videos 06 and 17 not on Instagram (8 Reels on grid) | not read | not read |
| 2026-11-01 | 14 | ~46 (48 h; hours = YouTube age, IG post time not recorded) | 140 (Insights; grid 140) | 0 | 0 | 0 | 2 | 5 | 0 | Follow-line test. Viewers 128, accounts engaged 2, follows 0, 98.6% non-followers. Miss on the file's rule (300+ views and 1+ follows). Baseline: 140 at ~22 h on the 2026-10-31 snapshot, so flat. Reel DfIONKLR7UL (mapping inferred) | 14.3 | 0.0 |
| 2026-11-01 | 01 | ~52 (48 h) | 1,315 (Insights) | 16 | 0 | 4 | 13 | 5 | 0 | Viewers 1,141, interactions 33, accounts engaged 34, follows 0, 100% non-followers. Baseline: 1,314 at ~27.5 h (2026-10-31 snapshot), so flat. Reel DfHon4GRiCM | 9.9 | 0.0 |
| 2026-11-01 | 02 | ~52 (48 h) | 460 (Insights) | 5 | 0 | 1 | 6 | 5 | 0 | Viewers 414, interactions 12, accounts engaged 11, follows 1, 100% non-followers. Baseline: 459 at ~27.9 h, so flat. Reel DfHloGzR4-j | 13.0 | 2.2 |
| 2026-11-01 | 05 | ~54 (48 h, late) | 165 (grid; Insights views = "--") | 3 | 0 | 0 | 1 | 5 | 0 | Insights views, viewers, interactions, accounts engaged = "--"; follows 0. Baseline: 165 at ~30.4 h, so flat. Reel DfHV6BBRcxQ | 6.1 | 0.0 |
| 2026-11-01 | 09 | ~8.9 (late 2 h read) | 165 (Reels grid, DfMPG6BxRdL) | not read | not read | not read | not read | 5 | 0 | Grid only. Profile 15 posts. No baseline yet | not read | not read |
| 2026-11-01 | 10 | ~8.5 (late 2 h read) | 113 (Reels grid, DfMQWMSRg-n) | not read | not read | not read | not read | 5 | 0 | Grid only. No baseline yet | not read | not read |
| 2026-11-04 | 18 | ~43 (48 h; hours = YouTube age) | 131 (Insights; grid also 131) | 0 | 0 | 0 | 0 | 5 | 0 | Viewers 118, interactions "--", accounts engaged "--", profile activity 0, follows 0, 100% non-followers. Reel DfO3vi_RGZf. Baseline: no earlier Instagram read for 18. Profile: 21 posts | 0.0 | 0.0 |
| 2026-11-04 | 24 (DfUomGVR04G) | ~2 (2 h slot, YouTube age) | 125 (Reels grid) | not read | not read | not read | not read | 5 | 0 | Grid only, no Insights (2 h checkpoint). Profile: 23 posts | not read | not read |
| 2026-11-04 | 22 (DfT6J1gRCH3) | ~8.8 (late 2 h read, YouTube age) | 122 (Reels grid) | not read | not read | not read | not read | 5 | 0 | Grid only, late 2 h read (no earlier row). No baseline yet | not read | not read |
| 2026-11-04 | 19 (DfPdROGxuaU) | ~50.3 (48 h, YouTube age) | 146 (Insights; grid 146) | 1 | 0 | 0 | 0 | 5 | 0 | Viewers 127, interactions 1, accounts engaged 2, profile activity 0, follows 0, 99.3% non-followers. No Instagram row at 2 h, so no baseline yet | 0.0 | 0.0 |
| 2026-11-05 | 26 (DfXPf_BxWOj) | ~1.6 (posted ~19:55 IST by owner) | 144 (Reels grid, mapped by order, newest first; reel page not checked) | not read | not read | not read | not read | 7 | 0 | Grid only, 2 h checkpoint. No baseline yet | not read | not read |
| 2026-11-05 | 25 (DfWeU5OxHyQ) | 8.8 (posted ~12:46 IST) | 1,361 (Reels grid) | not read | not read | not read | not read | 7 | 0 | Grid only, late 2 h read (0.8 h past the 8 h window). No baseline yet | not read | not read |
| 2026-11-05 | 20 (DfRwh3nRU7C) | 52.7 (posted 16:50 IST 2026-11-03) | 267 (Insights: Views 267; viewers 226) | 3 | 0 | 1 | 1 | 7 | 0 | 48 h Insights read. Accounts engaged 4; profile activity 1; follows 1; followers share of viewers 0%, non-followers 100%. No 2 h row, so no baseline yet | 3.7 | 3.7 |
| 2026-11-05 | 21 (DfSG1jzRjlY) | 50.6 (7 PM slot 2026-11-03, exact time not captured) | 133 (Insights: Views 133; viewers 110) | 0 | 0 | 0 | 0 | 7 | 0 | 48 h Insights read. Accounts engaged 0; follows 0; followers share of viewers 0%. No 2 h row, so no baseline yet | 0 | 0 |
| 2026-11-06 | 24 (DfUomGVR04G) | ~50 (48 h; posted ~19:35 IST 2026-11-04 per metadata/week06.md) | 130 (Insights; grid 130) | 1 | 0 | 0 | 0 | 8 | 0 | 48 h Insights read. Viewers 109; interactions 1; accounts engaged 1; profile activity 0; follows 0; 100% non-followers. Page also shows "0:05" beside Views (label not clear, not logged as watch time). Baseline: 125 at ~2 h, so up 5. Followers up 1 from 7 on 2026-11-05 | 0.0 | 0.0 |
| 2026-11-06 | 05 (DfHV6BBRcxQ) | ~174 (7 d; YouTube age, exact IG time not recorded) | 165 (grid) | not read | not read | not read | not read | 8 | 0 | 7 d grid read only. Baseline: 165 at ~54 h, so flat | not read | not read |
| 2026-11-06 | 02 (DfHloGzR4-j) | ~171.6 (7 d; YouTube age) | 461 (grid) | not read | not read | not read | not read | 8 | 0 | 7 d grid read only. Baseline: 460 at ~52 h, so up 1 | not read | not read |
| 2026-11-06 | 01 (DfHon4GRiCM) | ~171.2 (7 d; YouTube age) | 1,321 (grid) | not read | not read | not read | not read | 8 | 0 | 7 d grid read only. Baseline: 1,315 at ~52 h, so up 6 | not read | not read |
| 2026-11-06 | 14 (DfIONKLR7UL) | ~165.7 (7 d; YouTube age) | 141 (grid) | not read | not read | not read | not read | 8 | 0 | 7 d grid read only. Baseline: 140 at ~46 h, so up 1 | not read | not read |
| 2026-11-09 | 18 (DfO3vi_RGZf) | ~167 (7 d; YouTube age, IG post time not recorded) | 132 (grid; link matched) | not read | not read | not read | not read | 8 | 0 | 7 d grid read only. Profile: 27 posts, following 0. Baseline: 131 at ~43 h (48 h Insights), so flat | not read | not read |
| 2026-11-09 | 19 (DfPdROGxuaU) | ~162 (7 d; posted ~19:25 IST 2026-11-02 per metadata/week05.md) | 148 (grid; link matched) | not read | not read | not read | not read | 8 | 0 | 7 d grid read only, at the 6 h edge. Profile: 27 posts, following 0. Baseline: 146 at ~50 h (48 h Insights), so up 2 | not read | not read |
| 2026-11-10 | 31 (DfkB6axRPBi) | ~2.4 (posted ~19:10 IST, YouTube 19:07) | 939 (grid; link matched) | not read | not read | not read | not read | 10 | 0 | 2 h grid read only. Profile header: 30 posts, 10 followers, 0 following (OK). No baseline yet | not read | not read |
| 2026-11-10 | 20 (DfRwh3nRU7C) | ~172.8 (7 d; posted 16:50 IST 2026-11-03) | 269 (grid; link matched) | not read | not read | not read | not read | 10 | 0 | 7 d grid read only. Baseline: 267 at ~52.7 h (48 h Insights), so up 2 | not read | not read |
| 2026-11-10 | 21 (DfSG1jzRjlY) | ~169.6 (7 d; 7 PM slot 2026-11-03, exact time not captured) | 135 (grid; link matched) | not read | not read | not read | not read | 10 | 0 | 7 d grid read only. Baseline: 133 at ~50.6 h (48 h Insights), so up 2 | not read | not read |
| 2026-11-12 | 31 (DfkB6axRPBi) | ~43.6 (48 h, YouTube age; IG post ~19:10 IST 2026-11-10) | 1,533 (Insights) | 22 | 0 | 0 | 2 | 11 | 0 | 48 h Insights read. Viewers 1,295; interactions 24; accounts engaged 26; profile activity 1; follows 1; followers 0%, non-followers 100%. Profile: 31 posts, 11 followers (10 on 2026-11-10), 0 following (OK). Baseline: 939 grid at ~2.4 h (not same-age), so no 48 h baseline yet | 1.3 | 0.7 |
| 2026-11-12 | 26 (DfXPf_BxWOj) | ~163 (7 d, YouTube age; IG post ~19:55 IST 2026-11-05) | 1,227 (Reels grid; link matched) | not read | not read | not read | not read | 11 | 0 | 7 d grid read only. Profile: 31 posts, 11 followers, 0 following (OK). Baseline: 144 at ~1.6 h (2 h grid); no 48 h read, so no same-age baseline | not read | not read |
| 2026-11-12 | 25 (DfWeU5OxHyQ) | ~170 (7 d, YouTube age; IG post ~12:46 IST 2026-11-05) | 1,385 (Reels grid; link matched) | not read | not read | not read | not read | 11 | 0 | 7 d grid read only. Baseline: 1,361 at ~8.8 h (grid), so up 24; no 48 h read, so no same-age baseline | not read | not read |

First read 2026-10-30, web Reel Insights shows: Views, Viewers, Followers/Non-followers split, Interactions, Likes, Comments, Saves, Shares, Accounts engaged, Profile activity, Follows. Not shown on web: average watch time, skip rate. Professional dashboard (last 30 days) shows Views, Viewers, Interactions, Accounts engaged, Profile visits, Total followers; on this read its account totals lagged (Views 1) while top content showed 450 and 127.

## Snapshot 2026-10-31 (all uploaded videos, owner request)
One-time read of every public video, ~21:54-22:00 IST on 2026-10-31. Read only. Not a checkpoint: older tables and rows untouched. YouTube by API, Instagram grid and Facebook Reels tab via owner's Edge (no Insights opened). Likes/comments/shares/saves on Instagram and Facebook = "not read".

### YouTube (API, public counts): 9 public, 9 read
| Video | YouTube id | Public since (IST) | Hours since | Views (API) | Likes | Comments |
|---|---|---|---|---|---|---|
| 05 Ek video paanch hook | uSjVIVss77M | Oct 30 15:32 | 30.4 | 2 | 0 | 0 |
| 02 Interview rehearsal AI se | zBEcw-JnjE8 | Oct 30 17:59 | 27.9 | 1 | 0 | 0 |
| 01 2 Minute Rule | f5ytg1UsLyA | Oct 30 18:25 | 27.5 | 1 | 0 | 0 |
| 14 Mood ka intezaar | d0bATps9j5o | Oct 30 23:52 | 22.0 | 0 | 0 | 0 |
| 13 Ek bada ya kai chhote | z4p_FmMg9P0 | Oct 31 08:09 | 13.7 | 1 | 0 | 0 |
| 06 800 log = 1 Crore | PsVqAt6vn0Q | Oct 31 16:22 | 5.5 | 0 | 0 | 0 |
| 11 AI generalist kai skills | 03ZABjLs3_c | Oct 31 16:26 | 5.5 | 3 | 0 | 0 |
| 12 Copy ya naya idea | a_5DwEAKrF8 | Oct 31 19:49 | 2.1 | 1 | 0 | 0 |
| 17 Akele mat seekhiye | 78F7oNZJLpQ | Oct 31 20:41 | 1.2 | 0 | 0 | 0 |

Missing from the API list: **video 03 Kalam (FaGnXcasUQY)**. metadata/week01.md says it went public on Oct 31; the API does not list it (same on the 9:35 PM read). Not public per the API: owner to check visibility in Studio. Videos 04, 07, 08, 09, 10, 15, 16 are not public (no post recorded).

### Instagram (@alphamindminutes): 8 Reels on grid, 8 read
Profile header: **8 posts, 6 followers, 0 following (OK, still 0)**. Grid order is newest first; Reel-to-video mapping for 13, 14, 03, 01, 02, 05 is by post order (inferred), except 11 and 12 whose links are in metadata. Hours are approximate (YouTube age of the same video; exact Instagram post time not recorded except 11 and 12).
| Video | Reel link | Plays | Hours since (approx) |
|---|---|---|---|
| 12 | /reel/DfKXZl0xmWW/ | 131 | ~2 |
| 11 | /reel/DfJ_2e7xpCX/ | 113 | ~5.4 |
| 13 | /reel/DfJHWqlxqcU/ (inferred) | 1,646 | ~13.7 |
| 14 | /reel/DfIONKLR7UL/ (inferred) | 140 | ~22 |
| 03 | /reel/DfIK0iDxOw_/ (inferred) | 176 | not recorded (posted Oct 31) |
| 01 | /reel/DfHon4GRiCM/ (inferred) | 1,314 | ~27.5 |
| 02 | /reel/DfHloGzR4-j/ (inferred) | 459 | ~27.9 |
| 05 | /reel/DfHV6BBRcxQ/ (inferred) | 165 | ~30.4 |
Not on Instagram: videos 06 and 17. Reel 05 caption "Edited" flag: not checked (grid shows no captions; would need opening the Reel).

### Facebook Page (AlphaMind Minutes): 6 Reels on Reels tab, 6 read
Page shows 0 followers. Mapping by post order (inferred) except 11 and 01 whose links are in metadata. Hours from metadata post times.
| Video | Reel link | Views | Hours since (approx) |
|---|---|---|---|
| 11 | /reel/1097432579837481/ | 7 | ~5.3 |
| 14 | /reel/1849080026094121/ (inferred) | 248 | ~9.2 |
| 13 | /reel/4456130421368665/ (inferred) | 182 | ~9.2 |
| 05 | /reel/2083566728951262/ (inferred) | 25 | ~9.2 |
| 02 | /reel/1542613101219568/ (inferred) | 97 | ~11.5 |
| 01 | /reel/1139018695479455/ | 120 | ~11.7 |
No Facebook reel: video 12 (failed twice today, not retried), videos 03 and 06 (never posted), video 17 (not posted anywhere per metadata, but it is public on YouTube per the API).

### Comparison (reach per platform; hours since post beside each number)
No channel median: fewer than 10 Shorts with same-age reads, so "no baseline yet". Counts are not same-age across videos.
| Video | YouTube views (h) | Instagram plays (h) | Facebook views (h) | Voice |
|---|---|---|---|---|
| 01 | 1 (27.5) | 1,314 (~27.5) | 120 (~11.7) | Edge |
| 02 | 1 (27.9) | 459 (~27.9) | 97 (~11.5) | Edge |
| 03 | missing from API | 176 (n/r) | none | Edge |
| 05 | 2 (30.4) | 165 (~30.4) | 25 (~9.2) | Edge |
| 06 | 0 (5.5) | none | none | Edge |
| 11 | 3 (5.5) | 113 (~5.4) | 7 (~5.3) | Edge |
| 12 | 1 (2.1) | 131 (~2) | none | Edge |
| 13 | 1 (13.7) | 1,646 (~13.7) | 182 (~9.2) | Edge |
| 14 | 0 (22.0) | 140 (~22) | 248 (~9.2) | Edge |
| 17 | 0 (1.2) | none | none | Edge (Madhur, v2) |
Read: Instagram has the highest number on 7 of the 8 videos it carries (113 to 1,646 plays vs YouTube 0 to 3 views). The exception is video 14: Facebook 248 (~9.2 h) vs Instagram 140 (~22 h). Facebook beats YouTube on 6 of 6 videos where both exist. Reach is 2 to 3 orders of magnitude higher on Instagram and Facebook than on YouTube, but plays and views are counted differently per platform.

## Snapshot 2026-11-01 (Sunday report, ~19:10 IST, read only)
- YouTube (API): 14 public Shorts, 11 views in total (0 to 3 each), 0 likes, 0 comments. Video 03 Kalam still missing from the list. Detail in `report-2026-11-01.md`.
- Instagram (profile + Reels grid): 15 posts, **5 followers (was 6)**, 0 following (OK). Grid plays, newest first, 12 of 15 loaded: 113, 158, 282, 128, 405, 100, 147, 134, 136, 2,191, 140, 180. Not mapped to video numbers (order no longer matches the 2026-10-31 mapping). Likes, comments, shares, saves: not read.

## Snapshot 2026-11-21 (manager run, YouTube + Facebook, Instagram skipped by owner)
Read only. Instagram skipped by owner ("Insta ko chhod ke chalo"), not opened. YouTube by API (`tools/yt_api.py ours --md`): 38 public, 38 read. Facebook Page via owner's signed-in Edge (Reels grid + Videos tab), one tab. Older rows untouched. Facebook numbers are the counts shown on the Reels grid (label not checked, not Insights). Facebook hours = YouTube age of the same video (Facebook post time not checked per video).

### YouTube (API, public counts): 38 public, 38 read
Totals: 2,055 views, 61 likes, 1 comment across 38 public videos. Films 3 (312 views). Shorts 35 (1,743 views). 9 videos have 0 or 1 view.

Films (long, YouTube + Facebook only):
| # | Title | YouTube id | Length s | Hours since | Views | Likes | Comments |
|---|---|---|---|---|---|---|---|
| 45 | He Knew His Father Was Wrong | IE3d2c5_21A | 693 | 175.7 | 77 | 2 | 0 |
| 49 | Why Vibhishana Left His Brother | 8LCWQSZSguA | 715 | 91.0 | 58 | 1 | 0 |
| 50 | Who Was the Stain on the Lanka? | DRtiBhANBPM | 633 | 47.7 | 177 | 5 | 0 |

Shorts, Ramayan wave:
| # | Title | YouTube id | Length s | Hours since | Views | Likes | Comments |
|---|---|---|---|---|---|---|---|
| 51 | Ravana called Vibhishana a stain | nTCI_v0Pkj4 | 98 | 2.5 | 196 | 2 | 1 |
| 48 | What Did Lakshman Put on the Arrow? | V_KD1u6trnQ | 94 | 22.9 | 177 | 2 | 0 |
| 47 | Hanuman Saw Sita Die. It Was a Lie | gSCa-n6zfl8 | 100 | 70.9 | 180 | 1 | 0 |
| 46 | Whose Side Would You Take? | gjf7u6xXnX4 | 77 | 118.9 | 102 | 2 | 0 |

Shorts, earlier (number from publish-state / week08 where known):
| # | Title | YouTube id | Hours since | Views | Likes | Comments |
|---|---|---|---|---|---|---|
| 33 | Draupadi ne teesra vardaan | 9CUBQfRsEz4 | 216.3 | 1011 | 16 | 0 |
| 32 | Ekalavya ne mitti ke guru se | WdqDuaGKHok | 244.0 | 8 | 1 | 0 |
| 31 | Sita ne dharti maa se kya maanga | Q0TxWRKoDBQ | 262.8 | 7 | 1 | 0 |
| 30 | Sita ne aag mein kadam kyun rakha | Of9ggZ8m8bA | 286.8 | 2 | 1 | 0 |
| 29 | Surpanakha ka gussa | yTjE1NzSDEc | 287.1 | 5 | 1 | 0 |
| 28 | Teen kadam: roz ek English line | p5yJdFVsHNU | 357.3 | 2 | 1 | 0 |
| 26 | Interview mein aap kaise dikhte hain | BJ4kLo-g-6c | 382.2 | 1 | 1 | 0 |
| 25 | Alarm baje toh Gita 6.5 | _mwpSNeFbWw | 389.2 | 1 | 1 | 0 |
| 24 | Padhai se pehle AI se sawaal | 1P0Lh4_4MlE | 406.3 | 1 | 1 | 0 |
| 23 | Diwali par diya kyun | zAt0bW-sbGc | 364.3 | 2 | 1 | 0 |
| 22 | Samundar neela kyun? C. V. Raman | KDi2-2xzyhc | 413.0 | 2 | 1 | 0 |
| 21 | Student ka pehla chhota kaam | buu7va9kRPQ | 429.9 | 1 | 1 | 0 |
| 20 | Padhne ki habit | dLFZSGPV91w | 433.1 | 2 | 1 | 0 |
| 19 | 15 November: Janjatiya Gaurav Divas | w3jS9q2kqu0 | 454.5 | 5 | 1 | 0 |
| 18 | Ek kaam, do sawaal: AI | bGwDg3O57sg | 459.7 | 6 | 1 | 0 |
| 17 | Akele mat seekhiye | 78F7oNZJLpQ | 501.2 | 2 | 1 | 0 |
| 16 | Chhoti problem, bada mauka | Xe-uQjVp5yU | 474.9 | 1 | 1 | 0 |
| 15 | AI seekhna hai? Paanch level | RLbQ2HIXXqA | 475.0 | 2 | 1 | 0 |
| 12 | Copy ya naya idea | a_5DwEAKrF8 | 502.1 | 2 | 1 | 0 |
| 11 | Sirf ek skill kaafi nahi | 03ZABjLs3_c | 505.5 | 4 | 1 | 0 |
| 14 | Mood ka intezaar | d0bATps9j5o | 522.0 | 1 | 1 | 0 |
| 13 | Ek bada business ya kai chhote | z4p_FmMg9P0 | 513.8 | 2 | 1 | 0 |
| 10 | AI ko lamba text yaad kyun nahi rehta | 4lTQz5RU25c | 484.4 | 1 | 1 | 0 |
| 09 | Dukaan hai? WhatsApp Channel | c4Yj_O8eRog | 484.8 | 1 | 1 | 0 |
| 06 | 1 Crore ke liye 800 log | PsVqAt6vn0Q | 505.5 | 2 | 1 | 0 |
| 05 | Ek video, paanch hook | uSjVIVss77M | 530.4 | 2 | 1 | 0 |
| 02 | Interview se pehle AI se grill | zBEcw-JnjE8 | 527.9 | 2 | 1 | 0 |
| 01 | Naya habit tikta nahi? Two Minute Rule | f5ytg1UsLyA | 527.5 | 4 | 1 | 0 |

Not numbered in metadata (found by id only): SELJxCSxfvs "Result ki tension? Gita 2.47" (489.4 h, 1 view, 1 like); F4oQIAVzbiI "Is hafte ki 4 badi baatein" (489.3 h, 3 views); dnzGAhT1mHU "Degree ya kaam ka saboot?" (489.2 h, 2 views). Not in week08.

Not in the API list: video 03 Kalam (FaGnXcasUQY). week01 has conflicting lines (private upload 2026-10-30; later note says public 2026-10-31). Visibility not checked in Studio.

### Facebook Page (AlphaMind Minutes): read today
Page header: 2 followers, 0 following (log on 2026-10-31: 0 followers). Reels grid: 20 reel counts shown. 11 mapped to a title (via Videos tab or publish-state link). 9 not mapped (titles not read).

Side by side, YouTube vs Facebook (same video, hours = YouTube age):
| # | Video | YouTube views (API) | YouTube hours | Facebook (grid count) | Instagram |
|---|---|---|---|---|---|
| 51 | Ravana called Vibhishana a stain (Short) | 196 | 2.5 | 107 (reel 1459084696417840) | skipped (owner) |
| 50 | Who Was the Stain on the Lanka? (film) | 177 | 47.7 | 207 (reel 2317850952328790, 10:33 long) | not on IG (film) |
| 48 | Lakshman arrow (Short) | 177 | 22.9 | 169 (reel 1134802702515179) | skipped (owner) |
| 47 | Hanuman saw Sita die (Short) | 180 | 70.9 | 4 (reel 895580523581094) | skipped (owner) |
| 46 | Whose Side Would You Take? (Short) | 102 | 118.9 | 235 (reel 1812527643318209) | skipped (owner) |
| 49 | Why Vibhishana Left (film) | 58 | 91.0 | 209 (reel 2209071093819503, 11:55 long) | not on IG (film) |
| 45 | He Knew His Father Was Wrong (film) | 77 | 175.7 | 176 (reel 2559709821216866, 11:33 long) | not on IG (film) |
| 33 | Draupadi teesra vardaan | 1011 | 216.3 | 222 (reel 1877257993292965) | skipped (owner) |
| 32 | Ekalavya | 8 | 244.0 | 273 (reel 40273601895586606) | skipped (owner) |
| 28 | Teen kadam | 2 | 357.3 | 157 (reel 2225097014735382) | skipped (owner) |
| 25 | Alarm baje toh Gita 6.5 | 1 | 389.2 | 74 (reel 2229677200928091) | skipped (owner) |

Facebook reels not mapped to a title (grid counts only): 725, 277, 274, 246, 217, 217, 99, 65, 38. The 725 is the largest Facebook count on the grid; its title was not read.

### Comparison notes
- Shorts posted 2026-11-02 to 2026-11-06 (10 Shorts, nos. 18-28 group): 23 YouTube views now, at 15 to 19 days old. Owner's baseline figure was 13. Not matched; source of 13 not checked.
- No channel median yet (fewer than 10 Shorts with same-age reads on Facebook too). "no baseline yet" for every channel-level comparison.
- Monetization: subscribers not read (API list does not return them). Watch hours not read. Shorts views total 1,743 of 10,000,000 (about 0.02%) for the Shorts goal.

### Mismatches (tracker vs what was read today; nothing edited)
- publish-state 51 facebook = reel 2317850952328790, which is titled "Who Was the Stain on the Lanka?" (film 50). Short 51's own Facebook reel is 1459084696417840 (107). Fix needed.
- publish-state 50 facebook says "live status not verified". Read today: live, 207 views.
- publish-state 45, 46, 47, 48 facebook say "link not captured" (or similar). Read today: links found (see table).
- publish-state 46-48 instagram "posted 2026-11-20 by hand" vs week08 block 47/48 "Instagram NOT scheduled". Not checked today (Instagram skipped).
- Video 03 Kalam: week01 conflicting lines; not in API public list.
- Three YouTube videos (SELJxCSxfvs, F4oQIAVzbiI, dnzGAhT1mHU) are public but week08 does not list them. Their numbers are not in metadata by id.

### Not checked
Instagram (owner skipped). Studio numbers (retention, traffic source, subscribers, watch hours). Facebook per-video post times. Facebook reel titles for 9 grid items.

## Snapshot 2026-11-28 (manager run, ~08:20 IST, YouTube only; Instagram skipped by owner; Facebook views not read)

### YouTube films (API views + Studio reach, since publish)
| Film | Published | Hours | Views (API) | Impressions | CTR | Avg view | Unique viewers |
|---|---|---|---|---|---|---|---|
| He Knew His Father Was Wrong | 14 Nov | 334 | 77 | not read | not read | not read | not read |
| Why Vibhishana Left | 17 Nov | 249 | 59 | not read | not read | not read | not read |
| Who Was the Stain on the Lanka? | 19 Nov | 206 | 265 | 5.9K | 2.1% | 1:52 of 10:33 | 127 |
| How Ravana Really Fell | 23 Nov | 120 | 8 | 19 | 0.0% | 0:00 | 1 |
| Why Ram Prayed 3 Days to the Sea | 25 Nov | 62 | 6 | 13 | 0.0% | 0:00 | 3 |
| Why Kumbhakarna Slept 6 Months | 27 Nov | 13 | 4 | not read | not read | not read | not read |

Channel, long videos, last 28 days: 12.4K impressions, 1.5% CTR, 1:38 avg view. Shorts, last 28 days: 47.2% stayed / 52.8% swiped, 92.1% from Shorts feed, subscribers +0 (Studio card).
Lanka film traffic: 61.1% suggested (next to big Krishna/Ramayana channels), 35.1% browse.
Settings checked by API, same on all 6 films: not made for kids, category 22, Hindi, no region block, no restriction in Studio. Not a settings fault.

### Shorts (API views, newest)
Lakshman spear 76 at 20 h, chariot 40 at 14 h, chita 16 at 68 h, dove 24 at 90 h. Earlier epic Shorts at 7-10 days: 179-275. Guru Nanak 1,159; Draupadi 1,011.

### Reading (updated after the Lanka retention read)
Lanka film had only 5 views at 48 h; 260 of its 265 came later, mostly suggested (162) and browse (93). So a film starting near 0 is normal here; Ram Setu (6 at 62 h) is at the same point Lanka was.
Lanka viewers: 97% new, 2% casual, 0% regular; avg view 2:02 (19%); +1 subscriber. The channel has no returning audience, so a new film gets no first push and waits for a random suggested pickup.
Weak signals when YouTube does test: CTR 2.1% (Lanka), 1.5% (all long videos, 28 days); about 19% watched. Not proven: YouTube does not say why.

### Not checked
Facebook views of the newest films. Retention graph of the Lanka film (where people leave). Studio reach of Kumbhakarna (13 h old, too early). Instagram (owner).
