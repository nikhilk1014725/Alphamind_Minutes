# Script audit: `film-r-lav-kush` (#69, long film, Lav and Kush stop the Ashwamedha horse)

VERDICT: FIX — 12/20

Cold re-audit after the scripter's 2026-12-02 revision. 0 of 7 hard-fail gates tripped, 0 checker blockers. FIX only because the score is under 17. The old verdict (9/20, G2 and G6 failed) is out of date: identity now sits at 05.05a (about 2:50, outside the hook), the narrator's core lines are cut, and Lav and Kush speak the close.

## 1. Checker (exact stdout)

```
/Users/nikhilkumar/Projects/AplhaMinds/channel/scripts/drafts/film-r-lav-kush/script.json: 109 lines, ~1078 words, ~578 s incl. shloka, pauses and outro, 0 blockers, 3 warnings
  warn    -          tone mix: character 13% (aim 0%-12%)
  warn    -          only 2 peak→soft drops (aim one per chapter)
  warn    -          15 narrator questions outside the hook (Maya 4-5)
  info    -          picture mix: TWO 36%, CU 24%, ACT 23%, EST 22%, CROWD 21%, SYMBOL 6% | Maya films ACT 31% TWO 31% SYMBOL 19% EST 18% CU 14%
```

Runtime: 578 s by checker. The draft itself expects 10 to 10.5 min after voice (slow chant). In the 8-12 min band, above the 8-10 target.

## 2. Hard-Fail Retention Gates

| # | Gate | Result | Evidence |
|---|---|---|---|
| 1 | 0-3 s launch | PASS | 01.01 "सेना की तलवारें खिंच चुकी थीं।" swords drawn, mid-action |
| 2 | No early spoiler | PASS | Hook (0:00-0:45) answers nothing. Identity "Sita's sons" at 05.05a (~2:50) is outside the hook, dramatic irony. Motive answered 11.02-11.03 (~8:30, inside last 90 s) |
| 3 | 2026-11-28 opening | PASS | Title Hinglish-first, no banned words. Title question in 01.02 at ~3 s (by 0:10). Shloka 01.05 at 20.6 s. One `prev` line 01.02 (14 words, 3.05 s), allowed by rule 74 |
| 4 | No dead-stop chapters | PASS | All 11 chapter ends are questions (01.07, 02.07, 03.08, 04.08, 05.08, 06.12, 07.08, 08.12, 09.11, 10.11, 12.02). Re-hook 06.12 at ~4:30 (~48%) |
| 5 | No redundant explanation | PASS | Identity stated once (05.05a). Motive in 11.02, 11.03 restates it as fear (see note). Narrator core lines 11.01 and 11.04 already cut |
| 6 | Earned climax by a character | PASS | 11.02 Lav, 11.03 Kush, story-specific. No narrator moral |
| 7 | Binge bridge, zero goodbye | PASS | 12.01-12.03 causal, zero farewell. End-screen click ask sits in the shared outro (rule 73, SERIES open item 0), so the script stays platform-neutral by design |

Notes on the gates:
- Gate 3 wording in `agents/script-auditor.md` ("zero पिछली कथा before 1:00") predates rule 74 (2026-11-29). Judged by rule 74.
- Dependency, not a script fail: rule 74 says "previous uploaded film". SERIES names #64, which is still in `ready/`. Before #69 goes live, either upload #64 first, or change 01.02 to name #59 (live on YouTube).
- Gate 7 text says "cues the end-screen click". Under rule 73 that cue lives in the shared voiced outro. Accepted.

## 3. Maya 51-video checks

1. Undrawable lines: none. Every line has a drawable `see`.
2. Long still stretch: none. Checker shows no hold warning. (Silence stacking is a craft issue, item 2.)
3. Talk-heavy Short: n/a (film).
4. Home picture: n/a (film). Tree and swords motifs return anyway (11.06, 11.07).
5. Hook figure: boys dimmed about 70%, back-lit (01.01), unnamed through 02.01. PASS.
6. Weak patterns: none (no menu cold open, no "Episode N", no trailer card; shloka comes after the hook).

## 4. Score breakdown (0-2 each)

| # | Item | Score | Blunt note |
|---|---|---|---|
| 1 | Hook & Curiosity Gap | 2 | Action at 0 s, title question by ~10 s, shloka 20.6 s, loop 01.06 |
| 2 | Escalation & Hold | 1 | Silence stack in Naimisha: 08.06a, 08.07, 08.08, 09.08a, 09.09, 09.10, 10.02, 10.03a. 09.01 repeats 09.02 |
| 3 | Chapter Glue | 1 | ch08 about 77 s (rule: none over 75 s). 08.07 filler. Handoffs themselves are good |
| 4 | Rhythm & Spoken Hindi | 1 | Fragments about 8% (8 of 109 lines at 3 words or fewer; target 10%). Long sentences in ch08 |
| 5 | Dramatization & Voice | 1 | 14 character quotes, about 1.5 per minute (target 1.6-2.2) |
| 6 | Plant & Pay | 1 | Gold (08.09) pays in 08.10, same scene, not 2 min later. 11.07 has no gold in frame |
| 7 | Restraint & Anti-Cliché | 1 | No moral lines, no viewer address. 10 narrator questions outside the hook (Maya 4 or fewer). Kept for the owner's handoff rule |
| 8 | Emotion & Pacing | 1 | 2 peak-to-soft drops. Freeze lines 10.02 and 10.03a stack before the peak |
| 9 | Closing & Binge Outro | 2 | Lav and Kush truth (11.02-11.03), swords and tree callbacks, paradox bridge 12.01-12.02, zero goodbye |
| 10 | Source Truth & Visuals | 1 | Shlokas checked on mirror only (printed edition pending). Who gave the gold (08.09 says सभा) is disputed by S4. 10.02-10.03a theme "love" on grief/shock lines |

Total: 12/20. Verdict rule needs 17+. FIX.

## 5. Drop-off & Fix table (worst first)

| line id | retention / craft problem | concrete fix |
|---|---|---|
| 10.02 + 10.03a | Two freeze lines stacked before the Ram hand-beat (dip) | Cut 10.02 and 10.03a. Keep 10.03 "सन्नाटा।" as the one hold |
| 08.07 | Fire-crackle filler; dead dip; keeps ch08 at 77 s | Cut |
| 08.01 | Establishing filler before the assembly | Fold into 08.02 or cut |
| 09.01 | Same question as 09.02, narrated then quoted | Cut 09.01; 09.02 carries it |
| 08.08 | Third hush line after 08.06a | Merge into 08.06a or cut |
| 09.10 | Silence filler (runtime) | Cut |
| 11.07 | Gold plant never comes back on screen | Put the gold tray in frame at 11.07, or drop the gold plant |
| 10.02, 10.03, 10.03a | Theme "love" on grief/shock lines | Set theme to "grief" |
| 07.07 | "सुबह की धूप" filler (runtime) | Cut |
| 02.02a | "आश्रम शांत था।" filler | Merge into 02.02 |
| 10 narrator questions | Maya 4 or fewer; owner rule wants a question at each chapter end | Owner decides. Keep chapter-end questions, cut any mid-chapter ones |
| 06.10a | Not in script (open item) | Optional. Add only if a fragment is needed |

## 6. Scripter's open items: judged

- 08.01 and 08.07 cut: do BEFORE voice. Not a gate, but it is the dip and the 77 s chapter. After voice it costs Gemini quota (about 10 requests a day).
- 06.10a fragment: not written. Optional, can wait.
- Runtime trims 07.07 and 09.10: do in the same edit. 09.08a: keep (peak beat after 09.08). Trim only if runtime still needs it.
- S2 shloka fight-link weak: a Short issue, not a film blocker. Fix before S2 voice.
- S4 title "श्रीराम का सोना" vs film 08.09 (सभा offered): consistency BLOCKER. Check printed Valmiki sarga 85 for the giver, then align film 08.09, S4 title and S4 01.01 before any voice build.

## 7. Three best lines (keep untouched)

- 01.01 "सेना की तलवारें खिंच चुकी थीं।"
- 06.08 "फिर पहला तीर हवा में सनसनाया।"
- 11.02 "हमने घोड़ा इसलिए रोका, ताकि आप उसी द्वार तक आएँ, जहाँ आपने माँ को छोड़ा था।"

## 8. Not checked

- Printed Gita Press / Baroda numbering (mirror only).
- Real voice timing (checker estimate only).
- SERIES.md still shows #69 as next. The "sita dharti" next film is not in it yet (main chat task).

## 9. Decisions

- [ ] **Fix**: scripter cuts the section 5 list, settles the S4 gold giver, re-audit once.
- [ ] **Change**: owner decides the narrator-question count (handoffs vs Maya 4 or fewer).
- [ ] **Later**: keep in drafts. The Shorts s1-s4 wait with it.
- Suggestion: ______________________

Honest line: nobody can predict views. This judges retention craft against our rules and the Maya bar.
