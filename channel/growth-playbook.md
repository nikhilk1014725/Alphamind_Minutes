# Growth playbook, AlphaMind Minutes

Researched 2026-10-30. Confidence tags: **[YouTube]** = YouTube's own help pages. **[3rd]** = third-party blogs, no official source: use as test ideas only.

## 0. The honest answer on "instant growth"
No legitimate way gives instant long-term growth. Shorts do give a new channel a fair chance, because the feed shows new Shorts to fresh viewers [3rd]. So the plan is: many small tests, keep what works, repeat. Expect it to take months. Anything promising instant results (buying views, sub-for-sub, fake titles) risks the channel.

## 1. What decides if a Short spreads
- Each Short is shown to a small group first. If that group watches instead of swiping away, it goes to more people [3rd, consistent across many guides].
- **Viewed vs swiped away** is the first gate. Guides say aim for 60-70%, and under 50% stops spreading. These thresholds are not from YouTube [3rd]. Use the channel's own median as the target.
- Average view duration and average % viewed matter next. Rewatching helps [3rd].
- No official best length. Compare against your own Shorts of similar length [3rd]. Shorts can be up to 3 minutes [YouTube]. Our limits by choice (audit.py, owner 2026-11-10): motivation and small videos under 50 s; story-type videos (epic, granth, Gen-Z spirituality) 50 to 72 s.
- Since 31 Mar 2025, a "view" counts every start or replay. The old measure is now called **Engaged views** in Analytics. Monetization uses Engaged views [YouTube]. So: judge by Engaged views and viewed-vs-swiped, not raw views.

Action: the first 2 seconds carry the most weight [3rd]. Every script opens with a hook (a question or a surprising line). The closing "Roz 1 minute. Kal se behtar." stays as our brand end.

## 2. Titles, descriptions, hashtags, tags
- Title: lead with the promise or question in the first ~40 characters, one idea, honest. Make 3 candidates per Short, log which style wins. [3rd]
- Title check: run every candidate through `python3 .claude/skills/yt-package/title.py --title "<title>"` (add `--thumb "<words>"` to also check the thumbnail does not repeat the title). It flags a missing number, name or date, length, vague words and a repeated thumbnail. Its word rules are English, so treat the score as a rough guide on Hinglish. **Ignore its 3-word thumbnail limit:** our thumbnail headline follows `PRINCIPLES.md` rule 12. Skill added 2026-11-01 (owner).
- Hashtags: 3-5, relevant, including #shorts. Claims such as "only the first 3 show" or "more than 15 and all are ignored" are unverified [3rd].
- Tags (hidden field): small set, accurate. They help with spelling and context, small effect [3rd]. Do not stuff.
- Description: first line repeats the hook in plain words; then the source credit; then "Roz 1 minute. Kal se behtar."
- Check YouTube Help before relying on any specific limit.

## 3. When to post
- No official answer. Third-party guides for India disagree (morning 7-9, afternoon 1-4, evening 6-10 PM IST) [3rd].
- Plan: start at **7 PM IST** (already in the plan). After about 2 weeks of data, open Studio > Analytics > Audience > "When your viewers are on YouTube" and move to the peak hour. Test one slot change at a time, 2 weeks each. Not confirmed: the exact chart label, check it in Studio.
- **Web check, 2026-11-01 (owner asked). Every source is a marketing blog, none is official platform data; some convert global peaks to IST.** Common advice:

| Platform | Main slot (IST) | Other slots to test later |
|---|---|---|
| YouTube Shorts | 7-9 PM (Wed and Fri named best by one guide) | 12-2 PM lunch; 7-9 AM |
| Instagram Reels | weekdays 7-9 PM (one guide: 7:30 PM; Sat 8:30 PM best weekend) | 12-1 PM |
| Facebook Reels | weekdays 8-10 PM (one source) | weekends 12-2 PM; mid-week mornings |

- **Rules for the publisher:** (1) Default for all three platforms stays **7 PM IST**. It sits at the edge of every common evening window; one source says an hour either side makes little difference. (2) Weeks 1-2 change nothing but hook type, so no other slot is used. (3) Slot test order, one at a time, 2 weeks each, the manager decides and the owner says yes: first YouTube 12-2 PM, then Instagram and Facebook 8:30 PM on Sat and Sun. (4) Own Studio and Insights numbers beat this table once they exist. (5) Log the exact post time of every upload on every platform (stats log Note column) or no slot can be compared.

## 4. Series and consistency
- Seven Shorts a week is the plan. Consistency helps only if each one gets better [3rd].
- Recurring named formats per lane (e.g. "Itihaas ka ek Hero", "Gita 1 Minute") with the same opening, so one liked Short leads to the next. Add playlists per lane.
- Keep the cast (Mitra and friends) constant: that is brand recall.

## 5. Monetization (YouTube Partner Program)
[YouTube, support.google.com/youtube/answer/72851]
- Path A: 1,000 subscribers + 4,000 qualified public watch hours in 12 months. Watch hours from the Shorts feed do not count here.
- Path B: 1,000 subscribers + 10 million qualified Shorts views in 90 days.
- Also needed: no active strikes, 2-Step Verification on, an AdSense account, an available country.
- Private, unlisted and deleted Shorts, and ad-campaign views, do not count.
- **Rule change from 1 Feb 2027 [YouTube, read 2026-10-31 at support.google.com/youtube/answer/12843009].** For creators who join after that date, the ads entry bar rises to 1,000 subscribers plus **8,000** qualified watch hours in 365 days, or **20 million** qualified Shorts views in 90 days. Creators already in YPP before then are not affected. So the 4,000 hours / 10 million numbers above only help a channel that is accepted before 1 Feb 2027. At 1 to 2 YouTube views per Short (log, 2026-10-30) that is not realistic, so plan for the new bar.
- **Shorts ad income from 1 Feb 2027 [YouTube, answer/12504220 and 12843009].** To earn from the Shorts Creator Pool in a month, a partner needs 10 million qualified Shorts views in the last 90 days. Missing it does not remove the channel from YPP.
- **Lower tier is real, for other features [YouTube, answer/12843009].** Fan funding, Creator Partnerships and YouTube Shopping stay at 500 subscribers plus 3,000 qualified watch hours in a year or 3 million qualified Shorts views in 90 days. This is not the ads tier.
- **Stay-active rule from 1 Feb 2027 [YouTube].** A partner channel counts as active with 1,000 qualified watch hours in 365 days, or 1 million Shorts views in 90 days, or 2 long-form videos or 5 Shorts uploaded every 90 days.
- Terms to accept in Studio by 31 Jan 2027 (only matters once we are a partner). Re-read the page before applying.
- **What it means for us:** YouTube ad money from Shorts is a long way off. Growth first. The owner decides whether to add long-form (it is the other route, 8,000 watch hours) or other earning paths (decision.md D5).

## 6. Risk: "inauthentic content"
**Read from YouTube's own pages on 2026-10-31** [YouTube: "YouTube channel monetization policies", support.google.com/youtube/answer/1311392, and "YouTube Shorts monetization policies", answer/12504220]. This replaces the earlier news-based note.

What the pages say (paraphrased; check the page before applying, the wording can change):
- **15 Jul 2025:** "repetitious content" was renamed "inauthentic content" to make clear it covers content that is repetitive or mass-produced. YouTube says such content was always ineligible. The separate "reused content" policy (clips, compilations, reactions) did not change.
- **Core test:** for monetization, content should be your original creation, and not mass-produced, generic, repetitive or manipulative. It should be made for viewers' enjoyment or education, not only for views.
- **What reviewers look at:** channel main theme, most viewed videos, newest videos, biggest share of watch time, video titles, thumbnails and descriptions, and the channel's About section. They do not watch every video.
- **Generic or repetitive content, not allowed to monetize (list is not complete):** content with minimal variation across videos; the same situation with the same outcome again and again; image slideshows, templated storylines or scrolling text with little narrative, commentary or educational value; AI-made content from generic templates that looks mass-produced and adds no original insight or view. The page says channels where content feels interchangeable from video to video are not allowed to monetize.
- **Allowed (list is not complete):** the same intro and outro when the bulk differs; a series following the same characters across episodes when each video has its own storyline, focus or concept. Substance must be materially varied.
- **Not banned:** faceless channels, AI voice or animation as such. What is judged is originality and variety of substance.
- **AI personas on sensitive topics:** channels using AI personas that present as a human expert giving health, legal, financial or political advice cannot monetize. Our cast is cartoon, not a human expert, so this is not a match today. Keep the Money lane to ideas and maths, not "invest here" advice.
- **Scope:** one channel-wide judgement. If videos violate, monetization can be removed for the whole channel.
- **Shorts views that do not count for pay:** non-original Shorts (re-uploads, unedited clips, compilations with nothing added), fake views, and views that break the advertiser-friendly guidelines.

How our channel lines up (our reading, not YouTube's verdict):
- **In our favour:** each Short has its own topic, script, facts and credit; the same cast and end card across videos is the allowed "same intro and outro, different bulk" pattern; the line-by-line topic-specific pictures rule (PRINCIPLES 1) is what makes the bulk differ.
- **Risks to watch, from our own files:** 11 of 15 videos credit one podcast (one source looks like one theme); videos 11 to 15 all open with a question and share a structure (single payoff at the end); one animation kit and one cast on every video; titles, thumbnails and descriptions are also reviewed, so they must differ too. The manager flags it when 3 Shorts in a row feel alike.
- **Before applying:** (1) at least 2 sources for ideas and a spread of lanes (the Research agent, `agents/research.md`); (2) hook type and structure varied (decision.md D2, D3); (3) re-read these two pages in January 2027; (4) check the Channel "About" text says what the channel really is; (5) check titles and descriptions read as different, not fill-in-the-blank.
- **Not checked:** how YouTube's reviewers actually score a small animated Hinglish channel (no public answer); the Studio "altered or synthetic content" disclosure question for our synthetic voice (video 13 was set to No; I did not read that policy page).

## 7. What to track (channel/stats/log.md)
Per Short, at 2 h, 48 h and 7 days: Engaged views, viewed vs swiped away %, average % viewed, subscribers gained, shares. Plus the variable tested (title style, hook, time, lane). Baseline = the channel's own median once there are 10 Shorts. Until then, say "no baseline yet".

## 8. First-90-days plan
1. Weeks 1-2: post all 7 per week at 7 PM IST, vary the hook style. Build the baseline.
2. Weeks 3-4: change post time (one slot), keep everything else.
3. Weeks 5-6: change title style.
4. Weeks 7-8: double down on the best lane, cut the worst.
5. Weeks 9-12: add the podcast-clip lane if permission arrives; start a monthly long-form "Is Mahine Ki Baatein" only if Shorts viewers ask for it.

## Sources
- YouTube Help, [YouTube channel monetization policies](https://support.google.com/youtube/answer/1311392) (read 2026-10-31)
- YouTube Help, [YouTube Shorts monetization policies](https://support.google.com/youtube/answer/12504220) (read 2026-10-31)
- YouTube Help, [Changes to the YouTube Partner Program](https://support.google.com/youtube/answer/12843009) (read 2026-10-31)
- YouTube Help, [YPP overview & eligibility](https://support.google.com/youtube/answer/72851)
- YouTube Help, [Get started creating Shorts](https://support.google.com/youtube/answer/10059070)
- [vidIQ, Shorts algorithm 2026](https://vidiq.com/blog/post/youtube-shorts-algorithm/) (3rd)
- [Bytecap, Shorts retention benchmarks](https://www.bytecap.io/research/youtube-shorts-retention-benchmarks) (3rd)
- [timetopost.co, YouTube India](https://timetopost.co/best-time-to-post/youtube/india/) (3rd, says its data is not India-specific)
- [WsCube Tech, best time to post](https://www.wscubetech.com/blog/best-time-to-post-on-youtube/) (3rd)
- [Hashtag vs tags guide](https://fluxnote.io/guides/youtube-shorts-tags-vs-hashtags-2026) (3rd)
- [TechCrunch, 9 Jul 2025, inauthentic content](https://techcrunch.com/2025/07/09/youtube-prepares-crackdown-on-mass-produced-and-repetitive-videos-as-concern-over-ai-slop-grows) (news)

## 9. Made for Kids (observed 2026-10-30, Studio's own page text)
Studio's audience section says videos set as Made for Kids are more likely to be recommended alongside other children's videos, and that personalised ads and notifications are not available. Our topics are for adults. Test running: video 03 uploaded with Made for Kids = No (01, 02, 05 are Yes). Compare 03's views with those at the same age; one video is a hint only. Owner decides any change to the setting.

## 10. CTA by goal (added 2026-11-01, owner yes)
Source: the owner's reel-structure notes (Hook, Value, Solution, CTA; "give ONE clear next action, match the reel goal"). Built to fit our own rules: the CTA lives in the caption or description, never in the script lines (manager rule 8), the closing line "Roz 1 minute. Kal se behtar." never changes, and the end card stays as it is (owner: per-platform end card NO, 2026-11-01).

**Each video has one `goal`:** `follow`, `comment`, `save`, `share` or `none`. It is set in the video's slot in `metadata/weekNN.md` (`- CTA goal: <goal>`), and the scripter copies it into the script JSON as `goal` and writes one `cta` line. **Default is `none`.** No CTA has been shown to work here yet (0 follows, 0 comments, 7 saves on video 01 at the last read), so a CTA is a test, not a habit.

| Goal | The CTA must | Pick it for | Example `cta` (Roman Hinglish; rewrite to the video's own topic) |
|---|---|---|---|
| follow | give a reason to follow | Instagram only for now; the I1 follow-line test videos | Kal ka 1 minute chahiye? Follow kijiye @alphamindminutes |
| comment | ask one easy question that people can answer in a line | question and objection videos (use `ideas/audience-bank.md` list 6) | Aapka sabse bada bahana kya hai? Ek line mein likhiye. |
| save | be worth coming back to | how-to and habit videos (steps worth re-reading) | Kal subah ye 3 kadam dobara dekhne ke liye save kar lijiye. |
| share | name who should get it | videos about a frustration (use `ideas/audience-bank.md` list 2) | Ye us dost ko bhejiye jo hamesha "kal se" kehta hai. |
| none | no line | baseline and every video in a hook-type test week | (nothing) |

**Rules**
1. **One action per CTA.** Not "follow and share".
2. **One variable at a time (I1 and I5 note).** A video with a CTA tests only the CTA. Do not stack two CTA goals on one video. Do not give a CTA to the videos that carry the week's hook-type test (decision D2), so hook type stays clean.
3. **Never in the video.** Not in the hook, the body or the end card. The CTA is one line in the Instagram caption or YouTube description, placed after the hook line and before `Roz 1 minute. Kal se behtar.`
4. **Honest and calm.** No income promise, no "sabko bhejiye", no begging ("please follow"). No "!" . Roman Hinglish only.
5. **Platform word.** Instagram and Facebook say "follow"; YouTube says "subscribe". Same sentence otherwise.
6. **Log it.** The publisher writes `cta: <goal>` in the `Variable tested` column (and the Instagram Note) so the manager compares the same age against a video with `cta: none`.
7. **Read the result before spreading it.** After 5 videos with a goal and 5 without, at the same age and platform, the manager reports which action moved (follows, comments, saves, shares) and by how much. Until then, never put a goal on more than 2 videos a week.

**Not checked:** whether any of the four actions moves numbers at our size (a few hundred to a few thousand Instagram plays per Reel). This section is the method, not a result.
