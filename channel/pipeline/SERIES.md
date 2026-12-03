# Series ledger: which film is next, and what gets reused

**Read this first when asked to "make the next video".** It is the one place that says which long film comes next,
which uploaded video its intro points back to, and which intro/outro pieces are reused as they are.
Rules behind it: `PRINCIPLES.md` 62 (next film = previous film's promise), 73 (two outros), 74 (recap-hook intro), 75 (this ledger).

Last updated: 2026-12-02. Update this file the same day a film is scripted, built, uploaded or promised.

## NEXT FILM

| Field | Value |
|---|---|
| Id | `film-r-ram-sarayu-jal-samadhi` (next after #74 `film-r-sita-dharti-mein-samaa`) |
| Number | #79 (next free number after #74-#78 in `metadata/week08.md`) |
| Topic | Shri Ram Sarayu Nadi Mein Kyun Samaa Gaye? | Valmiki Ramayan |
| Why this one | #74 `film-r-sita-dharti-mein-samaa` ends on the promise: "सीता तो धरती की गोद में लौट गईं, पर उसके बाद श्रीराम ने खुद गहरी सरयू नदी में क्यों कदम रख दिया?" (`scripts/drafts/film-r-sita-dharti-mein-samaa/script.json` lines 12.01-12.03). Rule 62: the promise is the next film. |
| Previous uploaded film (for the recap-hook intro) | #74 Sita Dharti Mein Kyun Samaa Gayi? (ready in `ready/`; #69 is `https://youtu.be/nnoCOnSBIUU`) |
| Recap-hook idea (rule 74) | "पिछली कथा में सीता धरती में समा गईं… फिर श्रीराम ने खुद सरयू नदी में अंतिम पग क्यों रखा?" |
| Status | #79 long film built & ready in `ready/` (`-yt.mp4` + `-fb.mp4`). Shorts #80-#83 scripts approved; waiting for 01:30 PM IST Gemini quota reset to build voices + render |

## Film chain (oldest first)

| # | Film id | Title (short) | Promised next | State (from `pipeline/publish-state.json`) |
|---|---|---|---|---|
| 49 | `film-r-vibhishana` | Why Vibhishana Left His Brother | Ravan's end | live YouTube + Facebook since 17 Nov |
| 50 | `film-r-vibhishana-leela` | What Ravana Said to Vibhishana Before He Left (Leela remake of #49) | Ravan's end | see publish-state #50 |
| 54 | `film-r-ravana-end` | How Ravana Really Fell | Ram Setu | see publish-state #54 |
| 57 | `film-r-ram-setu` | Why Ram Prayed 3 Days to the Sea | not checked (Kumbhakarna came next) | scheduled YouTube + Facebook 25 Nov 18:30 IST |
| 58 | `film-r-kumbhakarna` | Why Kumbhakarna Slept for 6 Months | Ravana's old curses | scheduled YouTube + Facebook 27 Nov 19:00 IST |
| 59 | `film-r-ravana-curses` | Ravana Ke 4 Shraap | **Sita's agni pariksha** | YouTube public 29 Nov; Facebook scheduled 29 Nov |
| 64 | `film-r-sita-agni-pariksha` | Shri Ram Ne Sita Ko Aag Mein Kyun Utara? | Lav-Kush and Ashwamedha (#69) | YouTube + Facebook published 2026-12-01 (`https://youtu.be/-w6PfbFpxMg`) |
| 69 | `film-r-lav-kush` | Lav-Kush Ne Ashwamedha Ghoda Kyun Roka? | Sita Dharti Mein Kyun Samaa Gayi? (#74) | YouTube public 2026-12-02 (`https://youtu.be/nnoCOnSBIUU`); Facebook posted 2026-12-02 (link not captured). Shorts #70-#73 still in ready/ (not uploaded) |
| 74 | `film-r-sita-dharti-mein-samaa` | Sita Dharti Mein Kyun Samaa Gayi? | Next film after #74 (not set) | scheduled YouTube + Facebook 3 Dec 2026 20:00 IST (`https://youtu.be/YaxhFVfRapw`); Shorts #75-#78 scheduled 4 Dec 12:30-22:30 IST |
| 74 | `film-r-sita-dharti-mein-samaa` | Sita Dharti Mein Kyun Samaa Gayi? | Sarayu Ka Antim Pag (#79) | ready in ready/ (`-yt.mp4` + `-fb.mp4` + Shorts #75-#78) |

Shorts #60-#63 are the four Shorts cut from #59 (`film-r-ravana-curses-s1..s4`).

## Reused pieces (never rebuilt per video)

| Piece | Where | Platform | Reuse rule |
|---|---|---|---|
| Film outro voice, like + share | `scripts/leela-outro.json` line 01 → `studio/public/leela-outro/` | YouTube + Facebook | reuse as is, never regenerate |
| Film outro voice, subscribe + comment | line 02 | **YouTube only** | reuse as is |
| Film outro voice, follow + comment | `scripts/leela-outro-fb.json` line 04 → `studio/public/leela-outro-fb/` | **Facebook only** | build ONCE with Knox `~outro`, then reuse forever |
| Short outro voice, like/share/subscribe | line 03 | **YouTube only** | reuse as is |
| Short outro voice, like/share/follow | `scripts/leela-outro-fb.json` line 05 → `studio/public/leela-outro-fb/` | **Facebook + Instagram** | build ONCE, then reuse forever |
| Outro picture (`LeelaOutro` / `LeelaShortOutro`) | studio components | both | same curtains + medallions; YouTube shows Subscribe 🔔 badge + next-video box; Facebook shows Follow badge + "अगली कथा: <title>" text (no clickable box on Facebook) |
| Recap-hook intro | written new per film (rule 74) | both | NOT reused: each film names its own previous film. Only the frame-0 chip style "भाग N · पिछली कथा: <title>" is shared |

## Open work (not done yet)

0. Facebook outro wording: never ask Facebook viewers to "click the screen" (#59 line 12.03 does; Facebook has no end-screen cards). The `next` line in the script stays platform-neutral ("अगली कथा में…"); the click/subscribe/follow ask lives only in the shared outro.

1. DONE 2026-11-29: voice lines 04/05 built once (Gemini Knox) in `studio/public/leela-outro-fb/`; `voice.wav` = cached line 01 + new line 04. Owner still to listen (line 05 pitch is higher than line 03; check "पेज").
2. DONE 2026-11-29: `platform` prop (`yt` default / `fb`) on `LeelaOutro` + `LeelaShortOutro` (`studio/src/leela/Bookends.tsx`), threaded through current films/Shorts and `Root.tsx`. Two files from one render: `studio/render_two_outros.py` (body once, outro twice, `-c copy` join, -14 LUFS). Outro-only proof in `studio/out/outro-platform-test/`. Its full-film path is NOT run yet: test it on the first real film.
3. DONE 2026-11-29: `tools/audit.py` check `two-outros` (blocker for new films/Shorts; everything up to #63 is exempt via `TWO_OUTRO_EXEMPT`).
4. Before re-rendering old films: RamSetu, Kumbhakarna, RavS1, RavS2 are not registered in `Root.tsx` (since commit 0047799).
