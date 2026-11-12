# AlphaMind Minutes — YouTube Channel Design

Date: 2026-10-30
Channel: https://www.youtube.com/@AlphaMindMinutes
Status: Approved

## Goal

A company-owned YouTube channel that helps viewers grow on a personal level.
Fully separate from the AlphaMind app — no app mentions.
Main long-term goal: the long-form podcast. Shorts grow the audience and send viewers to it.

## Decisions

| Topic | Decision |
|---|---|
| Format | Faceless. Nobody on camera in originals. |
| Language | Hindi voiceover for originals. Hinglish subtitles on podcast clips. |
| Voice | One consistent AI Hindi voice for all originals. |
| Topics | Self-growth & habits · Indian heroes & nation · Wisdom & philosophy · Money & career |
| Podcast clips | Licensed / permitted footage. Posted as-is (no dubbing). |
| Approach | Two lanes: podcast clips + faceless originals. |

## 1. Brand

- Name: **AlphaMind Minutes**. Promise: "1 minute a day to grow."
- Same AI voice, same font, same color set, same 1-second logo sting at start and end of every video.
- Closing line on every video: "Roz 1 minute. Kal se behtar."

## 2. Weekly Calendar (7 Shorts / week)

| Day | Lane | Topic |
|---|---|---|
| Mon | Original | Self-growth & habits |
| Tue | Podcast clip | Business / AI |
| Wed | Original | Indian heroes & nation |
| Thu | Original | Wisdom & philosophy (Gita, Chanakya, Kalam, Vivekananda) |
| Fri | Podcast clip | Business / AI |
| Sat | Original | Money & career |
| Sun | Original | Best idea of the week, or a reply to a viewer comment |

Every podcast clip ends with "Full episode on the channel."

## 3. Production Pipeline (on this Mac, one step at a time)

**Originals**
1. Hindi script, 45–60 sec: hook in the first 2 seconds, one lesson, closing line.
2. AI Hindi voiceover.
3. Free stock b-roll + on-screen text.
4. Burned-in captions.
5. Export 1080×1920 vertical.

**Podcast clips**
1. Start from the licensed cut (source: `/Users/nikhilkumar/Movies/VN`).
2. Trim to the strongest 30–60 sec.
3. Add Hinglish subtitles.
4. Add the logo sting at start and end.

**Every video** ships with a title, description and hashtags.

Originals v1 use animated text on the approved topic backgrounds (`channel/brand/designs.html`, section 2; no stock downloads). Stock b-roll is added later, from a source the user approves.

**Idea source: long podcasts (e.g. Raj Shamani's Figuring Out)**
- The user runs the transcription. Claude pulls out ideas, checks every fact against a second source, and writes a new Hindi script in our own words.
- Never copy or closely rewrite the guest's or host's wording, personal stories or jokes. Ideas yes, words no.
- When an idea clearly comes from one guest, the description credits them: "Idea from <guest> on <podcast>".
- Each idea is logged once, with its episode and timestamp, in `channel/ideas/bank.md` so it isn't reused twice.

**Background music**
- Royalty-free only: YouTube Audio Library (inside YouTube Studio). No popular songs.
- One mood per topic: self-growth upbeat, Indian heroes cinematic, wisdom calm, money light/modern, an occasional funny track.
- Mixed quietly under the voice and automatically lowered while the voice speaks ("ducking"). The voice must stay easy to hear.
- Every track used is logged with its name and license note in `channel/brand/music/LICENSES.md`.

**Rules**
- The user signs in to YouTube Studio in the built-in browser themselves. Claude never types the password.
- Claude uploads each video as **Private** with its title, description and hashtags. It goes **Public or Scheduled only after the user says yes for that video** in chat.
- Claude reads YouTube Studio stats weekly and logs them. It never changes channel settings.
- Clip lane reuses the existing pipeline in `/Users/nikhilkumar/Desktop/Projects/videoEditing` (download, user-run transcription, `render.py` captions) and follows its `CLAUDE.md` rules.
- Every podcast source needs written permission on file before its clips are uploaded.
- Hero and history facts are checked against real sources. No made-up quotes.
- Money videos teach basics only. No personal investment advice.
- Heavy jobs (ffmpeg, whisper, renders) run one at a time, never in parallel (16 GB Mac limit).
- Delete large temp files (WAVs, intermediate video) after each video.

## 4. Growth Targets (first 90 days)

- Post daily.
- Week 4 review: which topic gets the most views and the highest share of viewers watching to the end. Make more of what works, drop what doesn't.
- Goal: 1,000 subscribers.
- Monetization: long podcast episodes count toward 4,000 watch hours. Shorts count toward the other route instead, 10 million Shorts views in 90 days.

## Existing Material

3 licensed vertical clips (2160×3840, English titles), all business / AI:

| File | Length |
|---|---|
| AI replaced a 40-person pre-sales team. using Jerry.mp4 | 92 sec |
| Ten ₹1M businesses are easier than one ₹10M business..mp4 | 87 sec |
| The next 3-4 years will be a massacre..mp4 | 64 sec |

These cover the Tue/Fri clip slots for week 1 and half of week 2.

## Out of Scope (for now)

- Posting to Instagram, Moj or other platforms
- Thumbnails for long episodes
- Paid ads
- Mentioning the AlphaMind app

## Open Items

- Logo (A–D) and banner (1–2): parked by the user on 2026-10-30, decide later.
- Pick the AI Hindi voice tool and the exact voice (to be chosen in the implementation plan).
- Confirm the podcast license covers adding subtitles, trimming and re-editing.
