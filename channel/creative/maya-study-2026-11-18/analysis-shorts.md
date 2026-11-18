# Maya Effects: how the Shorts..." to the end as /Users/nikhilkumar/Projects/AplhaMinds/channel/creative/maya-study-2026-11-18/analysis-shorts.md (about 480 lines).

Two deviations from your brief, both on purpose:
1. Quotes. To respect a copyright limit on reproducing another channel's scripts, I give an English gloss plus id@time for each example line, and Devanagari only for marker words and for our own skeletons. Full lines are in corpus/Short-<id>.md at the cited time. Titles are quoted in full.
2. Eight Shorts (not seven) have whisper-only transcripts: 3nSA6cCnwqY, FbgOEMUtTpE, aw78sDnPXgk, bc1MtloRh8o, kXiI9RG65YY, misfT2rHxKs, pF3auKouPsY, vfAuFU9p6Ek. They hold only 25-115 words each, so pace and beat stats cover the 17 caption-based Shorts only.

10-LINE SUMMARY
1. Winners lead with ONE sentence of 5-15 words (top-6 median 10; bottom-10 median 17, one is 47) that puts two facts about a known figure in contradiction (never slept / death could not reach him / one mother, two fates). Paradox openers median 1.07M views vs 91k for label, disclaimer, list or chant-first openers. Bare-question openers 257k.
2. The title and the first spoken sentence are the same claim in the 14 best-matched Shorts (median 541k vs 100k for 5 non-matches). All three 20x+ Shorts match.
3. Beat map of an 85-98 s Short: hook 0-8 s (17-27 words), setup to 22 s, escalation to about 50 s, twist at 47-71% of runtime (all six checked have one; two have a spoken re-hook at 66-68%), payoff, then a 8-15 word mirror closing line, then a fixed 5-6 s "follow" outro. About 25 words per 10 s, one sentence every 4.6 s. Winners are 80-103 s and 175-210 words.
4. 15 of 18 standalone Shorts end by looping the last sentence back to line 1. Unresolved endings (4 film trailers + 3 series) have median 94k vs 264k for standalone Shorts of the same period.
5. CAUTION on the Shiva-Shakti episodes: they are only 3, 2 and 1 day old. By views per day they sit mid-pack for 9-17 Nov. Re-pull at day 7-10 before calling the series a failure. What holds regardless: label spoken in the first 12 s, 123-130 s runtime, "next episode" ending, 84-100 char titles, no comment question, and a "subscribers-only" like/comment signature (4.9-5.1% likes, 0.37-0.61 comments per 1k vs 3.4-3.7% and 0.11-0.19 for feed-driven hits).
6. Chant: the top 3 Shorts have no shloka. Chant-first or silence-first Shorts (vfAu, FbgO, rCc5) are 0.7-0.8x. The one that works puts the chant at 0:09 AFTER the claim (atQF, 5.2x). This bears on our "shloka in every Short" rule: keep it, but never as the first sound.
7. Topics: Ramayana-universe Shorts median 542k (12), Vishnu/Puranic 272k (8), Shiva/Devi 58k (4). Winners flip a familiar fact (who carried his sleep; the ring was dropped on purpose; the delay was the call). Festival and modern-anchor Shorts median 164k.
8. Packaging: Shorts titles median 68 chars, 22 of 25 English-only; the best (3.85M) is the only Hindi-first one. Longs are all "English | Devanagari", 9-18 chapters "Hindi | English" about 1 per minute. Every Long ends its description with a pick-one comment question. Maya pins a comment with a link (Alys@0:11).
9. Maya bugs to avoid: an unfilled "RAVANA_LINK" placeholder in the qO9j description; a 100-char series title; Long descriptions cut at 2,500 chars in the corpus.
10. Output fell over the month: median 1.21M (25 Oct-2 Nov, 100 s) to 264k (3-8 Nov, 89 s) to 94k (9-17 Nov, 130 s). Age, length creep, trailers and series are tangled; the doc says which claims are safe.

====================== DOCUMENT TEXT STARTS HERE ======================

# Maya Effects: how the Shorts are written and how every video is packaged

Study date: 2026-11-18. Text work only (no render, no whisper). Written for the scriptwriting agent and the packaging/publishing agent.
Sources: `corpus/Short-*.md` (25), `corpus/Long-*.md` (6; titles, descriptions, chapters, caption stats), `videos.csv` (views, likes, comments, upload date).
All numbers come from small scripts run over those files.

## 0. Read this first (data limits and quoting)

**Headline numbers.** Channel median 145,549 views (equals Short `bwcylAdhrTc` exactly, 1.0x). Shorts median 256,988 (= `pF3auKouPsY`). Of 25 Shorts: 3 are 20x+, 8 are 5x+, 14 are 1x+, 11 are below 1x. The top 3 Shorts hold 51% of all Short views (20.2M), the top 6 hold 78%. The channel lives on a few hits, so this recipe is about what those hits share.

**Limits (they change how far to trust each claim):**
1. **Eight Shorts, not seven, have only whisper transcripts**: `3nSA6cCnwqY`, `FbgOEMUtTpE`, `aw78sDnPXgk`, `bc1MtloRh8o`, `kXiI9RG65YY`, `misfT2rHxKs`, `pF3auKouPsY`, `vfAuFU9p6Ek`. Each holds only 25-115 words (a real Short has 170-300), so the music-heavy middle is missing. For these eight I use only the first line, the last line, the title and the description. They are marked `*`. Word counts, pace and sentence stats cover the **17 caption-based Shorts** only.
2. YouTube auto-captions are rolling two-line cues; each line shows twice. Cue times are good to about +/- 2 s. Names are sometimes misspelled. Hindi word counts are whitespace tokens.
3. **Views are not age-normalised.** Shorts are 1 to 24 days old (scrape 18 Nov). The three Shiva-Shakti episodes are 3, 2 and 1 day old. This matters in section 6.
4. Long descriptions in the corpus are cut at exactly 2,500 characters. Everything after (rest of verses, credits, hashtags, links) is invisible.
5. No retention graph, no CTR, no comment text. Every "why" is an inference from public numbers, n = 25 Shorts of one channel in one month. Read "evidence" as "pattern, not proof".
6. My labels (opening type, ending type, topic) are my own judgement. Counts are only as good as the labels.

**Quote policy.** This is a competitor's script text. I give a short English gloss of each example plus `id@time`, so the exact words can be read in `corpus/Short-<id>.md`. Devanagari is used only for marker words and for our own skeletons (sections 9 and 10). Titles are quoted in full because they are the public labels.

**Output fell over the month.** Shorts uploaded 25 Oct to 2 Nov (n=10): median 1.21M views, median length 100 s. 3 to 8 Nov (n=6): median 264k, 89 s. 9 to 17 Nov (n=9): median 94k, 130 s. Age explains part of this, not all (sections 3 and 6).

---

## 1. All 25 Shorts

`x med` = views / 145,549. `age` = days from upload to 18 Nov. `words` and `w/s` = body words (outro excluded) and words per second of the whole video; caption-based only.

### 1A. Numbers

| # | id | uploaded (age) | views | x med | dur s | words | w/s | like % | cmt/1k | title (full) |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | T4RDqy23f9U | 30 Oct (19) | 3,851,488 | 26.5 | 85 | 175 | 2.07 | 3.71 | 0.11 | शेषनाग और वासुकि: एक माँ के दो बेटे 🐍 Sheshnag & Vasuki, the Serpent Brothers |
| 2 | nAdRUD-l0Vc | 28 Oct (21) | 3,512,675 | 24.1 | 90 | 209 | 2.33 | 3.69 | 0.17 | Even death could not reach Rama, because Hanuman stood at his door. |
| 3 | ksD1Gqz0ApQ | 26 Oct (23) | 2,947,226 | 20.3 | 80 | 207 | 2.60 | 3.59 | 0.16 | For fourteen years, Lakshmana never slept. So who carried his sleep? |
| 4 | 3nSA6cCnwqY* | 1 Nov (17) | 2,283,991 | 15.7 | 103 | n/a | n/a | 3.59 | 0.13 | How Rahu and Ketu Drank the Nectar of Immortality \| The Eclipse Story in Puppets |
| 5 | oGI5oaPvKV4 | 31 Oct (18) | 1,837,545 | 12.6 | 101 | 207 | 2.04 | 3.57 | 0.15 | An elephant fought death for a thousand years... and God never came. Why? |
| 6 | kXiI9RG65YY* | 4 Nov (14) | 1,395,013 | 9.6 | 98 | n/a | n/a | 3.42 | 0.19 | The bow that brought down Ravana was once aimed at Rama's own sons. |
| 7 | atQF06RYekY | 5 Nov (13) | 756,058 | 5.2 | 104 | 192 | 1.84 | 3.61 | 0.15 | Valmiki's first verse was a curse. Read it again, and it blesses Rama. |
| 8 | 1SX68MS6bHc | 12 Nov (6) | 749,220 | 5.1 | 168 | 352 | 2.10 | 5.41 | 0.19 | Shri Ram could not light his own father's pyre, yet he lit a vulture's. |
| 9 | bc1MtloRh8o* | 2 Nov (16) | 581,007 | 4.0 | 102 | n/a | n/a | 4.00 | 0.20 | The bow that burned three cities... a little girl lifted it in play. |
| 10 | misfT2rHxKs* | 25 Oct (24) | 502,182 | 3.5 | 78 | n/a | n/a | 2.84 | 0.23 | The golden Lanka never belonged to Ravana. 🪔 |
| 11 | ovn2FkDxUlM | 13 Nov (5) | 273,142 | 1.9 | 149 | 317 | 2.13 | 3.27 | 0.27 | The Universe Was Born From a Golden Egg? \| सोने के अंडे से जन्मा ब्रह्मांड |
| 12 | aw78sDnPXgk* | 8 Nov (10) | 270,757 | 1.9 | 91 | n/a | n/a | 3.14 | 0.14 | Only his own mother could kill him. She didn't know she was his mother. |
| 13 | pF3auKouPsY* | 7 Nov (11) | 256,988 | 1.8 | 87 | n/a | n/a | 3.77 | 0.35 | Vishnu's ten avatars read like the story of evolution, told centuries before Darwin. |
| 14 | bwcylAdhrTc | 14 Nov (4) | 145,549 | 1.0 | 125 | 260 | 2.08 | 4.21 | 0.25 | Every ant in this line was once Indra, the king of the gods. |
| 15 | FbgOEMUtTpE* | 3 Nov (15) | 116,945 | 0.8 | 48 | n/a | n/a | 2.78 | 0.27 | What did Ravana tell Lakshmana as he died? |
| 16 | rCc5-Q5dPUc | 10 Nov (8) | 106,630 | 0.7 | 134 | 285 | 2.12 | 4.52 | 0.44 | She had nothing to give her hungry children, so she gave her own head. |
| 17 | fnnWDqjz3rw | 27 Oct (22) | 100,711 | 0.7 | 98 | 247 | 2.52 | 4.12 | 0.19 | 🔱 Hanuman was a lifelong celibate. And yet, he had a son. |
| 18 | vfAuFU9p6Ek* | 6 Nov (12) | 100,407 | 0.7 | 57 | n/a | n/a | 2.77 | 0.34 | The Demon Whose Life Mirrored Hanuman's \| वो राक्षस कौन था? |
| 19 | 0IHU5uRB08o | 11 Nov (7) | 93,985 | 0.65 | 142 | 298 | 2.10 | 3.96 | 0.30 | Snakes Bound Rama. Garuda Saved Him, Then Doubted Him. |
| 20 | dh_yw_a_VL4 | 29 Oct (20) | 81,321 | 0.56 | 106 | 279 | 2.63 | 4.72 | 0.39 | The enemy who blessed his own destroyer. 🔱 |
| 21 | cGplvFjI2Pk | 15 Nov (3) | 72,768 | 0.5 | 127 | 265 | 2.09 | 3.90 | 0.37 | Shiva-Shakti, Episode 01. Before she was even born, Sati told her father the day she would leave him |
| 22 | aQpZi_3kBLk | 1 Nov (17) | 72,161 | 0.5 | 119 | 230 | 1.93 | 3.69 | 0.37 | Why does India's Param Vir Chakra carry four Vajras, Indra's weapon? |
| 23 | b8dPBFeK1Is | 9 Nov (9) | 46,585 | 0.32 | 86 | 178 | 2.06 | 5.20 | 0.43 | Death came for her husband. She kept him listening till dawn. |
| 24 | Y2X57R2gK6E | 16 Nov (2) | 42,750 | 0.29 | 123 | 245 | 1.99 | 5.06 | 0.61 | Shiva-Shakti, Episode 02. The man who would insult Shiva once gave him his own daughter, gladly. |
| 25 | R2wmWFGFzmE | 17 Nov (1) | 38,102 | 0.26 | 130 | 263 | 2.08 | 4.93 | 0.47 | Shiva-Shakti, Episode 03. Sati took Sita's form to test Rama, and lost Shiva for it. |

Pace, caption-based Shorts: median 2.09 words/s over the whole video, 2.21 over the spoken part (range 1.94 to 2.80), about 125 to 135 Hindi words a minute. The top 3 run 2.07, 2.33, 2.60.

### 1B. Opening, structure, shloka, ending

Opening codes: PARA = paradox/irony/scale contrast about a known fact; CLAIM = bold or myth-correcting claim; DYK = "did you know"; Q = question; SCENE = scene/picture description; DISC = disclaimer/label; LIST = name-drop run-on; CONSEQ = consequence/prophecy statement; CHANT = chant then a generic line.
Ending codes: MIRROR = closing line that turns the hook into a two-part contrast; ANSWER = answers the opening question; QUESTION = question left to the viewer; PROVERB = a saying; ANCHOR = ties to today (ritual, medal, dawn); TEASE-FACT = new fact pointing forward; TEASE-FILM = cliffhanger plus "click for the full film"; TEASE-EP = "next episode"; IMAGE = closes on a picture.
Shloka: CHANT-OPEN = real chant before or at the start; CHANT-AFTER = chant after the hook; VERSE = a verse or prayer line inside the story; N = none seen.

| # | id | first spoken line (my gloss, time) | open | structure | shloka | ending |
|---|---|---|---|---|---|---|
| 1 | T4RDqy23f9U | One mother, two sons: one became Vishnu's bed, the other Shiva's necklace (0:00) | PARA | two parallel arcs, then reunion | N | MIRROR: one brother held the earth, the other was held by Mahadev (1:12) |
| 2 | nAdRUD-l0Vc | Rama's time was over, but death could not reach him, Hanuman stood at his door (0:00) | PARA | quest, then reveal that reframes it (ring dropped on purpose) | VERSE at close (Hindi saying, 1:18) | PROVERB: hari is endless, his story is endless (1:18) |
| 3 | ksD1Gqz0ApQ | In 14 years of exile Lakshmana did not sleep once. But sleep does not just vanish (0:00) | PARA | hidden payer (who carried the cost) | N | QUESTION looping to line 1 (1:06) |
| 4 | 3nSA6cCnwqY* | Rahu and Ketu are not two, they are one (0:00) | CLAIM | origin myth, then "what it means in us" | N seen | meaning line: both live inside us (whisper, garbled) |
| 5 | oGI5oaPvKV4 | An elephant fought death a thousand years and God did not come. Why? (0:00) | PARA + Q | trial, surrender, past-life reveal, answer | VERSE: the elephant's one-line prayer (0:35) | ANSWER: God was not late, the call was (1:29) |
| 6 | kXiI9RG65YY* | Even after beating Ravana, Rama and Sita could not stay together (0:00) | PARA (irony) | folk tragedy chain | N seen | IMAGE: a golden statue of Sita (garbled) |
| 7 | atQF06RYekY | Did you know? Valmiki's very first shloka was a curse (0:00) | DYK | origin story, then a second reading | CHANT-AFTER (0:09-0:20) | MIRROR: one verse, curse for the hunter, blessing for Rama (1:32) |
| 8 | 1SX68MS6bHc | Rama could not light his father's pyre, but he lit a vulture's. Who was this vulture? (0:00) | PARA + Q | one family relay (loss, then return) | VERSE: Rama's Sanskrit words (1:35) | ANCHOR: every dawn glow is Aruna, Jatayu's father (2:35) |
| 9 | bc1MtloRh8o* | This bow burned three cities, and a small girl lifted it in play (0:00) | PARA (scale) | biography of an object | N seen | MIRROR: burned three cities, in the end joined two hearts |
| 10 | misfT2rHxKs* | Golden Lanka was never Ravana's (0:00) | CLAIM | ownership twist | N seen | QUESTION: so what was ever Ravana's? |
| 11 | ovn2FkDxUlM | When nothing existed, what was there? Even the Rigveda sage could only ask (0:00) | Q | cosmic origin, stops on Brahma's question | N (Rigveda cited, not chanted) | TEASE-FILM: what did Vishnu answer? click (2:20) |
| 12 | aw78sDnPXgk* | A day before Diwali, a mother shot an arrow at her own son (0:00) | PARA (shock) | festival origin | N seen | ANCHOR: why lamps burn on Choti Diwali |
| 13 | pF3auKouPsY* | Centuries before Darwin, was the story of evolution hidden in the Puranas? (0:00) | Q | idea argument, no story | N | QUESTION: coincidence or insight, you tell us |
| 14 | bwcylAdhrTc | Every ant in this line was once Indra (0:00) | CLAIM | humbling parable | N | TEASE-FACT: the next Indra is already chosen, Bali (1:53) |
| 15 | FbgOEMUtTpE* | chant, then "what did Ravana tell Lakshmana as he died?" (whisper garbled) | CHANT | film trailer | CHANT-OPEN (Mandodari verse from the film, inferred) | TEASE-FILM ("click here" heard) |
| 16 | rCc5-Q5dPUc | One hand a sword, the other her own head, three streams of blood (0:05; nothing spoken 0:00-0:05) | SCENE | iconography explained, then moral | CHANT-OPEN (credited chant, no words) | MIRROR: with nothing to give, a mother gives herself (2:04) |
| 17 | fnnWDqjz3rw | Hanuman was a lifelong celibate. Yet he had a son (0:00) | PARA | folk legend, father-son duel | N | MIRROR: loyalty set him against his father, the same loyalty made him king (1:25) |
| 18 | vfAuFU9p6Ek* | chant, then "every great warrior meets one hardest battle" | CHANT | film trailer | CHANT-OPEN (Valmiki verse, in description) | TEASE-FILM ("click here") |
| 19 | 0IHU5uRB08o | The battlefield of Lanka. Meghnad rained arrows from his magic chariot, each became a snake (0:00) | SCENE | trailer built as a quest chain | N | TEASE-FILM: what did the crow see in Rama's mouth? click (2:12) |
| 20 | dh_yw_a_VL4 | Warning: this story is not in Valmiki's Ramayana or any major text, it is a folk tale (0:00) | DISC | folk legend (priest paradox) | N | IMAGE: the fee was paid (1:38) |
| 21 | cGplvFjI2Pk | Before she was even born, Sati told her father the day she would leave him (0:00) | CONSEQ | serial ep 1 | N | TEASE-EP: both warnings were about to come true (1:52) |
| 22 | aQpZi_3kBLk | India's highest gallantry award... bears four of Indra's vajras (0:00, one 40-word sentence) | LIST | object origin, then sacrifice | N | ANCHOR: the medal today (1:43) |
| 23 | b8dPBFeK1Is | At Diwali one lamp burns facing south. Know for whom? For Yama (0:00) | Q + instant answer | festival origin, clever-bride story | N | MIRROR: even death pauses at a home full of light (1:16) |
| 24 | Y2X57R2gK6E | The same Daksha who later insulted Shiva once gave him his daughter gladly (0:00) | PARA (irony) | serial ep 2 | N | TEASE-EP (1:54) |
| 25 | R2wmWFGFzmE | Once Sati took Sita's form, and that one moment took Shiva away from her (0:00) | CONSEQ | serial ep 3 | N | TEASE-EP (2:01) |

**Counts from this table (25 Shorts):**
- Opening: PARA 10, CLAIM 3, DYK 1, Q 3 (counting b8dP), SCENE 2, CONSEQ 2, DISC 1, LIST 1, CHANT 2.
- Shloka: 7 of 25 (28%) have any real chant or verse: CHANT-OPEN 3 (`rCc5`, `vfAu`, `FbgO`), CHANT-AFTER 1 (`atQF`), VERSE 3 (`nAdR` closing saying, `oGI5` prayer, `1SX68` Rama's words). The other 18 have none. The top 3 Shorts carry none (only `nAdR`'s Hindi saying at the close).
- Ending: MIRROR 7, QUESTION 3, ANCHOR 3, TEASE-FILM 4, TEASE-EP 3, IMAGE 2, ANSWER 1, PROVERB 1, TEASE-FACT 1 (= 25).
- Outro: 17 Shorts confirmed end on the same fixed outro asking the viewer to follow the channel (`aw78` is cut off in the transcript and probably does too); 3 swap in "full series, follow"; 4 swap in "click here for the full story". The fixed outro is about 10 words and 5 to 6 s.

---

## 2. First line and first 3 seconds

### 2.1 Opening patterns ranked by median views (my labels, small n)

| Opening pattern | n | median views | x med | ids |
|---|---|---|---|---|
| Paradox / irony / scale contrast about a known figure | 10 | 1,072,000 | 7.4 | T4RD, nAdR, ksD1, oGI5, 1SX68, kXiI, bc1M, aw78, fnnW, Y2X5 |
| Bold claim or myth-correction ("never X's", "not two but one", "did you know") | 4 | 629,000 | 4.3 | 3nSA, atQF, misfT, bwcy |
| Pure question with no claim first | 3 | 257,000 | 1.8 | ovn2, pF3a, b8dP |
| Scene or picture description | 2 | 100,000 | 0.7 | 0IHU, rCc5 |
| Disclaimer, list run-on, chant-then-generic | 4 | 91,000 | 0.6 | dh_yw, aQpZ, vfAu, FbgO |
| Consequence statement (episode style) | 2 | 55,000 | 0.4 | cGpl, R2wm |

Read: a line that makes two facts about a known figure clash beats a bare question, a picture, a label or a disclaimer by 4x to 20x in this sample.

### 2.2 What the 20x+ Shorts (`T4RD`, `nAdR`, `ksD1`) and the next three share

1. **One sentence, 5 to 15 words, carries the whole premise.** First-sentence length: T4RD 6, nAdR 9, ksD1 15 (two clauses), 3nSA 7, oGI5 13 (then "Why?"), kXiI 11. Median of the top 6: 10 words. For the 10 Shorts under 110k views the median is 17 and the range 5 to 47 (`aQpZ` 47, `R2wm` 21, `0IHU` 21, `cGpl` 20, `Y2X5` 18).
2. **A contradiction or reversal sits inside the first two sentences in 9 of the top 10** (`atQF` is a surprise fact instead). Examples: `ksD1@0:00-0:07` (never slept, but sleep does not just vanish), `nAdR@0:00-0:06` (time is up, but death could not come in), `T4RD@0:00` (one mother, two opposite fates), `1SX68@0:00-0:08` (could not light a father's pyre, lit a vulture's).
3. **A familiar name is spoken within about 5 s** (Vishnu/Shiva, Rama, Lakshmana, Rahu-Ketu). This does not separate winners from losers (the Shiva-Shakti episodes name Shiva and Sati at once). It is a floor, not a driver.
4. **The title is the same claim as the first spoken line.** 14 Shorts match closely (median 541k), 6 partly (194k), 5 not at all (100k). All top 3 match: `nAdR`, `ksD1`, `oGI5` (title equals 0:00). Not matched: `kXiI` (title is the bow aimed at his sons, line 1 is "even after winning, they could not stay together"), `rCc5`, `0IHU`, `dh_yw`, `vfAu`.
5. **The claim is a statement; the question is implied or comes second.** Questions per Short in the top 6 caption-based Shorts: 0, 0, 1, 2, 2, 1 (mean 1.0). The explicit question comes after the claim (`oGI5@0:05`, `1SX68@0:08`) or as an open loop (`ksD1@0:07`: somebody had to go and find that sleep).
6. **Numbers and plain nouns, not abstractions.** "14 years" (ksD1), "a thousand years" (oGI5), "two sons", "a bed", "a necklace" (T4RD). The abstract title `dh_yw` ("The enemy who blessed his own destroyer") got 0.56x.
7. **Nothing stands before the claim**: no intro, no label, no source name, no chant. The exception is `atQF`: claim first, chant at 0:09.
8. **The first 8 s are dense.** Words in the first 8 s: ksD1 27, nAdR 26, atQF 20, T4RD 19, oGI5 17. In 3 of the top 4 the first 10 s hold 15-17% of all words.

### 2.3 What the bottom Shorts do instead

- **Label first**: `cGpl@0:07-0:12`, `Y2X5@0:08-0:13`, `R2wm@0:09-0:14` say "Shiva-Shakti, Episode N" (plus an episode name) aloud before the story. About 4-5 s of a 123-130 s Short.
- **Disclaimer first**: `dh_yw@0:00-0:05` warns that the tale is not in Valmiki. Honest, and it is also in the description. Spoken first, it kills the hook.
- **A long name-heavy first sentence**: `aQpZ@0:00-0:13` lists the award names in one 40-word run before the claim.
- **Picture, not claim**: `0IHU@0:00` sets the battlefield. `rCc5` has 5 s with no speech, then describes the goddess's image; the question ("why would a mother cut her own head?") arrives at 0:21.
- **Chant, then a generic line**: `vfAu`, `FbgO`.
- **Counter-example, to stay honest**: `fnnW` has a textbook paradox opener and still got 0.7x; `Y2X5` has an irony opener and got 0.29x at 2 days old. The opening is necessary, not enough. Topic freshness and age matter too (sections 6, 7).

### 2.4 First 3 seconds: audio

- Speech starts at 0:00 in 22 of 25 Shorts (for the 8 whisper-only Shorts this rests on the transcript starting at 0:00). The 3 exceptions are `rCc5` (first words 0:05), `vfAu`, `FbgO` (chant first).
- All three Shorts that start with a chant or silence are below 1x (0.7, 0.8, 0.7). The one chant that works comes after the hook: `atQF`, 5.2x.
- The first caption cue usually holds about 9 words (`T4RD@0:00`, `nAdR@0:00`, `ksD1@0:00`). Pictures were not viewed in this study.

---

## 3. Beat structure of a Short

### 3.1 Typical shape (caption-based Shorts, 80 to 104 s)

Typical seconds for a 90 s Short (outro of about 5.5 s included):

| Beat | % of runtime | seconds | words | what happens | example (id@time) |
|---|---|---|---|---|---|
| Hook | 0 to 9% | 0:00-0:08 | 17-27 | 1-2 sentences, a contradiction about a known figure | ksD1@0:00, nAdR@0:00 |
| Setup | 9 to 25% | 0:08-0:22 | 30-40 | who, where, stakes; legend frame ("they say"); first number | nAdR@0:08, ksD1@0:09 |
| Escalation | 25 to 55% | 0:22-0:50 | 60-75 | 4-6 sentences, one picture each; one line of direct speech; obstacle, then choice | nAdR@0:21, ksD1@0:25, oGI5@0:28 |
| Twist | 47 to 71% | 0:44-1:05 | 30-40 | reveal that flips line 1 ("then he understood", "but") | oGI5@0:48, ksD1@0:48, T4RD@0:47, nAdR@1:03 |
| Payoff | 70 to 87% | 1:05-1:18 | 25-35 | the cost or result in pictures | nAdR@1:11, ksD1@0:57, T4RD@1:04 |
| Closing line | 85 to 93% | 1:18-1:24 | 8-15 | one mirror sentence reusing the hook's key noun | T4RD@1:12, oGI5@1:29 |
| Outro | 93 to 100% | last 5-6 s | 10 | fixed follow line | all |

Anchor times (cue starts):
- `T4RD` (85 s): hook 0:00; conflict 0:16; reward 0:26; parallel arc 0:36; twist 0:47 (56%); direct address to the viewer 0:56; closing line 1:12; outro 1:19.
- `nAdR` (90 s): hook 0:00; quest 0:15; reveal (mountain of rings) 0:39 (44%); rule stated 0:46; twist 1:03 (71%); payoff 1:11; closing saying 1:18; outro 1:24.
- `ksD1` (80 s): hook 0:00, open loop 0:07; Sleep goddess 0:22; choice 0:36; twist (Indrajit's boon) 0:48 (60%); closing question 1:06; outro 1:14.
- `oGI5` (101 s): hook 0:00, "Why?" 0:05; surrender 0:28; rescue 0:41; twist (past lives) 0:48 (47%); moral picture 1:16; answer 1:25; outro 1:36.
- `atQF` (104 s): hook 0:00; chant 0:09-0:20; story 0:20; curse 0:37; **spoken re-hook "but a secret is hidden in this curse" 1:11 (68%)**; second reading 1:14; closing 1:32; outro 1:39.
- `1SX68` (168 s): hook 0:00; saga; **spoken re-hook "but the story does not end here" 1:51 (66%)**; payoff 2:07; closing 2:35; outro 2:43.

**Every one of these six has a turn between 47% and 71% of runtime.** Two make it an explicit spoken re-hook (66-68%).

### 3.2 Words and pace

- Words (caption-based, outro excluded): `T4RD` 175, `nAdR` 209, `ksD1` 207, `oGI5` 207. Median of all 17: 247 (175 to 352). The three Shorts over 140 s have 298-352.
- Words per second: median 2.09 overall, 2.21 over the spoken part. The three biggest: 2.07, 2.33, 2.60.
- Words per 10 s window: T4RD 26, 28, 23, 25, 18, 18, 24, 13; nAdR 34, 25, 33, 19, 26, 20, 25, 24; ksD1 35, 25, 25, 33, 24, 28, 25, 16; oGI5 17, 26, 24, 15, 27, 25, 26, 16, 26. About 25 words per 10 s and no dead air. The first window is densest in `nAdR` and `ksD1`.
- Sentences per Short: 16 to 34; one sentence every 4.6 s (median; range 3.5 to 6.3 s). In puppet scenes that is one picture per sentence.
- **Word budget for our 85 to 98 s Short.** Body time = runtime minus a 4.5-5.5 s outro minus any chant. At 2.1-2.3 words/s, a 90 s Short with no chant carries 175 to 205 words. With a 10 s chant, plan 150 to 180. Our 170-190 target is fine for either, but top of the range is safer without a chant.
- **Runtime sweet spot: 80 to 104 s.** All six Shorts over 9x are 80-103 s. Median views by length: 48-57 s (2 trailers) 109k; 60-90 s (n=6) 1.72M; 91-105 s (n=7) 756k; 106-125 s (n=3) 72k; 125 s and over (n=7) 107k. Spearman rank correlation of length vs views: -0.31 (n=25). Upload date correlates +0.53 and the long Shorts are all late, so length is not the only cause.

---

## 4. Endings

### 4.1 How the 25 close

| Ending | n | notes |
|---|---|---|
| MIRROR (two-part contrast reusing the hook's noun) | 7 | `T4RD`, `atQF`, `bc1M`, `rCc5`, `fnnW`, `b8dP`, `3nSA` (last is whisper-based) |
| QUESTION left to the viewer | 3 | `ksD1` (emotional), `misfT` (rhetorical), `pF3a` (comment bait) |
| ANCHOR ("that is why, today...") | 3 | `aw78`, `aQpZ`, `1SX68` |
| TEASE-FILM ("click for the full story") | 4 | `ovn2`, `0IHU`, `vfAu`, `FbgO` |
| TEASE-EP (next episode) | 3 | `cGpl`, `Y2X5`, `R2wm` |
| IMAGE (picture or payment line) | 2 | `kXiI`, `dh_yw` |
| ANSWER (answers the opening question) | 1 | `oGI5` |
| PROVERB (a scripture saying) | 1 | `nAdR` |
| TEASE-FACT (new fact pointing forward) | 1 | `bwcy` |

### 4.2 Findings

- **15 of the 18 standalone Shorts loop back to the first idea in their last sentence** (closing sentence reuses a key noun or the opposite of line 1; the five whisper-based ones judged from partial text). The three that do not: `kXiI` (ends on an image), `bwcy` (forward tease), `dh_yw` (ends on "the fee was paid").
- **The last sentence is short**: 4 to 16 words, median about 12 (caption-based, standalone). The strongest are two-part: `oGI5@1:29` (God did not come late. The call did.), `T4RD@1:12` (one brother held the earth, the other was held by Mahadev), `atQF@1:32` (one verse: curse for him, blessing for Rama).
- **Closing question as emotional turn**: `ksD1@1:06` reverses line 1 ("everyone remembers the brother who never slept, who remembers the wife who slept for him?"). It is the only top-3 Short that ends on a question, and it reuses line 1's words.
- **A "full story" pointer exists in 4 of 25**, all film trailers (`ovn2`, `0IHU`, `vfAu`, `FbgO`), median 109k (0.75x). No standalone Short points to a film inside the audio.
- **Unresolved endings (4 trailers + 3 series = 7) vs standalone (18):** median 94k (0.65x) vs 541k (3.7x). Both groups are skewed by period, so check within it: of the 15 Shorts uploaded 3 Nov or later, the 8 standalone have median 264k (1.8x) and the 7 unresolved have 94k (0.65x). The gap holds at about 2.8x.
- **Audience asks live in the description, not in the audio.** Only `pF3a` ends by asking the viewer to answer aloud ("you tell us"). The other spoken endings are the truth line plus the fixed follow outro.
- The fixed outro is identical in the Shorts that use it: same 10 words, last 5-6 s, about 6% of runtime. It works as a brand signature.

---

## 5. Sentence craft: Shorts vs films

Caption stats (17 Shorts, 413 sentences; 6 films, 1,115 sentences; sentence = text between ।?!, auto-punctuated, so a guide only):

| Measure | Shorts | Films |
|---|---|---|
| words per second (spoken part) | 2.21 median (1.94-2.80) | 1.98 (1.83-2.10) |
| mean sentence length | 10.4 words (8.4-13.2) | 8.75 (7.6-10.0) |
| median sentence | 9 words | 8 words |
| sentences of 6 words or fewer | 31% | 37% |
| questions per 100 sentences | 7.3 (30) | 4.4 (49) |
| speech verbs (said/asked) per 100 words | 0.59 (25 in 4,219 words) | 0.51 |
| legend frame ("they say", "folk tale") per 100 words | 0.31 | 0.30 |
| sentences starting with but/then/and-then per 100 | 9.2 | 9.0 |
| seconds per sentence | 4.6 | 4.5 |
| verses | 7 of 25 have any; top 3 none | 5 of 6 descriptions list a "Verses chanted" block (Alys hidden by the cut) |

Findings:
1. **Same cadence.** Both run about one sentence per 4.5 s, so picture rate matches. Shorts speak about 11% faster with slightly longer sentences (a twist packed into one line).
2. **The big Shorts ask few questions**: top caption-based 6 average 1.0 per Short, the bottom 9 (under 110k) average 1.8. Questions cluster in weaker Shorts.
3. **Short beats, then one long sentence for the twist.** Typical: three or four 5-8 word sentences, then one 15-20 word sentence carrying the reveal (`ksD1@0:48-0:57`, `T4RD@0:47-0:52`).
4. **Dialogue is sparse and placed at the choice.** Speech verbs: 0-4 per Short (this undercounts, because quoted lines often have no verb). One or two lines per Short: `nAdR@0:21` (Rama asks Hanuman to fetch the ring), `ksD1@0:25` (Lakshmana folds his hands to Sleep), `oGI5@0:35` (the elephant's prayer), `aQpZ@0:55` (Indra asks the sage for his body). Never an exchange of three or more lines.
5. **Legend frame is how folk material is told honestly**: 1-2 times in 8 of 17 caption-based Shorts (`nAdR@0:08`, `ksD1@0:18`, `b8dP`, `dh_yw`, `fnnW`, `rCc5`, `atQF`, `ovn2`), always early. Source status goes in the description.
6. **Films**: in four films the first caption comes at 0:06-0:07 (consistent with a chant or card first); in `IWAi` the hook question is at 0:03 and a 15 s caption gap follows (0:05-0:20, likely a chant after the hook, the same order as `atQF`); `Alys` speaks at 0:02. Captions do not show chants, so this is inference.
7. **Films end** on a thesis line or a "that story, next time" promise, then a subscribe outro (Shorts say "follow"). `Alys` and `IWAi` end by promising the next story; `ekgQ`, `i60j`, `qO9j`, `pGHe` end on a thesis line.
8. **Films open with a claim ladder, then three questions** (`ekgQ@0:06-0:42` stacks about nine claims, then three questions in a row). A Short cannot afford that; it gets one claim and one hidden question.

---

## 6. Why the Shiva-Shakti episodes (01 to 03) sit at the bottom

### 6.1 Check the age before blaming the format

| id | age (days) | views | views per day | like % | cmt/1k |
|---|---|---|---|---|---|
| cGpl (Ep 01) | 3 | 72,768 | 24.3k | 3.90 | 0.37 |
| Y2X5 (Ep 02) | 2 | 42,750 | 21.4k | 5.06 | 0.61 |
| R2wm (Ep 03) | 1 | 38,102 | 38.1k | 4.93 | 0.47 |
| *same-period Shorts for reference* | | | | | |
| bwcy | 4 | 145,549 | 36.4k | 4.21 | 0.25 |
| ovn2 | 5 | 273,142 | 54.6k | 3.27 | 0.27 |
| 1SX68 | 6 | 749,220 | 124.9k | 5.41 | 0.19 |
| 0IHU | 7 | 93,985 | 13.4k | 3.96 | 0.30 |
| rCc5 | 8 | 106,630 | 13.3k | 4.52 | 0.44 |
| b8dP | 9 | 46,585 | 5.2k | 5.20 | 0.43 |

The episodes are days old. By views per day they are mid-pack for 9-17 Nov, not clearly last, and Ep 03 is a one-day count. Early views per day run higher than a lifetime average (the old low Shorts `fnnW`, `dh_yw`, `aQpZ` average only 4-5k a day over 17-22 days), so this table cannot say where they will end. **Re-pull `Y2X5` and `R2wm` at day 7-10 and compare at equal age before calling the series a failure.** The rest is what the data support regardless.

### 6.2 Signals that do not depend on age

1. **The viewer signature says "subscribers", not "the feed".** The big Shorts the feed pushed to strangers have like rate 3.4-3.7% and 0.11-0.19 comments per 1,000 views (`T4RD` 3.71/0.11, `nAdR` 3.69/0.17, `ksD1` 3.59/0.16, `kXiI` 3.42/0.19). The three episodes show 3.9-5.1% and 0.37-0.61; so do other low Shorts (`b8dP` 5.2/0.43, `dh_yw` 4.7/0.39, `rCc5` 4.5/0.44). Median like rate: top 6 = 3.59%, bottom 10 = 4.32%. Correlation of like rate with log views is -0.35. Reading: low reach, loyal viewers; the feed is not showing them to new people. (Inference; YouTube does not publish shown-vs-swiped.)
2. **The openings are decent**, so the opening is not the whole answer. Ep 01 opens on a prophecy, Ep 02 on an irony (`Y2X5@0:00`), Ep 03 on a consequence (`R2wm@0:00`). But all three then spend 4-5 s on the series label before the story starts.
3. **Each episode is a long Short with no payoff of its own.** Runtime 127, 123, 130 s (winners 80-103 s). Words 265, 245, 263 (winners 175-210). Each ends on "next episode". Unresolved Shorts (7) have median 94k vs 264k for standalone Shorts of the same period.
4. **The title spends its first 25 characters on a label.** "Shiva-Shakti, Episode 0N." then a long claim. Lengths 100, 96, 84 characters; the two longest titles in the whole set are episodes; median 68. Winners are 67-80.
5. **A series assumes the viewer saw the last one.** Ep 02 starts "the same Daksha who later insulted Shiva" and Ep 03 "once Sati took Sita's form". The strong Shorts assume only what everyone knows (Rama, Lakshmana, Hanuman).
6. **The engagement ask is missing.** None of the three has a comment question or the follow line in the description. Of the 22 other Shorts, 12 have a comment question (many from the early weeks, so this alone proves little).
7. **Topic prior is low.** Shiva- or Devi-centred Shorts (3 episodes + `rCc5`) have median 58k (0.40x); the 12 Ramayana-universe Shorts 542k (3.7x); the 8 Vishnu/Puranic ones 272k (1.9x). Romance and Tantric iconography did not travel here (section 7).
8. **Series itself is plausible, not proven.** The decay across episodes (72.8k, 42.8k, 38.1k) is a normal series shape, but the age gap alone could explain most of it.

### 6.3 What this means for us

- Every Short must pay off alone in 85-98 s with its own twist and mirror line. If a series is wanted, put "Part N" on the last card and in a playlist, not in the title or the first spoken line.
- Do not launch Part 2 until Part 1 has reached 1x of the channel median at day 7.
- Series Shorts need the same hook rules: one claim of 12 words or fewer before any label.

---

## 7. Topic selection: what gets the big numbers

### 7.1 The top 6

| id | x med | main figure | bond at the centre | the flip |
|---|---|---|---|---|
| T4RD | 26.5 | Shesha and Vasuki | two brothers | same mother, opposite seats (bed vs necklace), then reunion |
| nAdR | 24.1 | Hanuman, Rama, Vasuki | servant and lord, death at the door | guarding the door keeps death out; the lost ring is a trick |
| ksD1 | 20.3 | Urmila, Lakshmana | husband and wife | the sleepless brother's sleep was carried by his wife |
| 3nSA | 15.7 | Rahu and Ketu | one body cut in two | two planets, one being, "inside all of us" |
| oGI5 | 12.6 | Gajendra | devotee and God | the delay was the call, not God |
| kXiI | 9.6 | Rama, Luv, Kush | father and sons | the bow that killed Ravana turned on his own boys |

### 7.2 Patterns

1. **A close human bond is at the centre of all 6, but it is also in most weak ones** (spouses in `b8dP` and the three episodes, father-son in `fnnW`, mother in `rCc5`). It is common ground, not a differentiator.
2. **Most winners spotlight a secondary figure of a famous story** (Urmila not Sita, Vasuki, Shesha, Rahu, Gajendra, the twins). Known, never explained. Rama and Hanuman appear in `nAdR`, but the twist belongs to someone else (Vasuki, Death).
3. **Somebody unseen pays the cost** (Urmila sleeps, a sage gives his bones in `aQpZ`, a mother gives her head in `rCc5`). Sacrifice wins only when it flips a familiar fact (`ksD1`); pure sacrifice (`aQpZ`, `rCc5`) got 0.5x and 0.7x.
4. **Vaishnava and Ramayana material beats Shaiva and Shakta material in this sample.** Medians: Ramayana-universe (12) 542k; Vishnu/Puranic (8) 272k; Shiva/Devi (4) 58k.
5. **Festival and modern anchors did not beat pure myth flips.** `aQpZ` (Param Vir Chakra) 72k, `pF3a` (Darwin) 257k, `aw78` (Diwali) 271k, `b8dP` (Dhanteras) 47k: median 164k (1.1x). Timing may play in: Diwali 2026 fell on or about 8 Nov (from my own calendar knowledge, please check); `aw78` went up that day, `b8dP` the day after.
6. **Folk tales work only with a fresh twist.** `nAdR` (a scholar's retelling of a folk legend) and `ksD1` (a Telugu folk retelling) won; `fnnW` (Makardhwaj) and `dh_yw` (Ravana as priest), both widely circulated, got 0.69x and 0.56x. Unverified: those two may be saturated topics.
7. **Cosmic or abstract topics sit in the middle as Shorts** (`ovn2` 1.9x, `pF3a` 1.8x) and low as a film (`IWAi` 0.6x).
8. **One long Short did well on length alone**: `1SX68` (168 s, 5.1x). A family saga with a strong first paradox and a re-hook at 66% can carry length. Its like rate (5.4%) is the highest in the top 8, which suggests a keener rather than broader audience.
9. **A question title worked for a film and not for its trailer**: `i60j` film 4.1x, its 48 s trailer `FbgO` 0.8x.

### 7.3 Topic score for the scriptwriter's pick step (0-2 each, start at 7 or more of 12)

1. A famous figure the viewer can name now.
2. A fact the viewer thinks they know, in one line.
3. A flip: someone else paid, the delay was the call, the owner was another, the weapon turned on its own.
4. A close bond at the centre.
5. A concrete number or object (14 years, a ring, a bow, a necklace).
6. Can pay off fully in 85-98 s with no "next time".

---

## 8. Packaging for all 31 videos

### 8.1 Titles

Shorts titles are in table 1A. Long titles:

| id | views | x med | chars | title | Hindi half is |
|---|---|---|---|---|---|
| i60jgkHo4D0 | 596,356 | 4.1 | 62 | What Ravana Told Lakshmana Before He Died \| रावण की पूरी कहानी | a generic label ("Ravana's full story") |
| ekgQ1ic1xn4 | 257,868 | 1.8 | 57 | The Sage Who Kicked Vishnu \| जब ऋषि ने विष्णु को लात मारी | a literal translation |
| qO9j2jI8_wA | 120,355 | 0.8 | 49 | Who Made Hanuman Bleed? \| हनुमान का सबसे कठिन दिन | a different angle ("Hanuman's hardest day") |
| pGHePoI1TQ8 | 99,906 | 0.7 | 94 | The Crow Who Saw Every Ramayana Inside Rama's Mouth \| राम के मुँह में काकभुशुंडि ने क्या देखा? | a different question |
| AlysRm7R-jI | 94,263 | 0.65 | 76 | The Ramayana Hero Who Walked Into the Mahabharata \| राम के बाद, कृष्ण के साथ | a different angle ("after Rama, with Krishna") |
| IWAi7fWyQZ4 | 83,935 | 0.6 | 74 | The Universe Was Born From a Golden Egg? \| सोने के अंडे से जन्मा ब्रह्मांड | a literal translation |

**Counts**
- Shorts (25): median 68 characters (42 to 100), median 13 words. English-only 22; with Devanagari 3 (`T4RD` Hindi first, `ovn2` and `vfAu` as "English | Hindi"). Emoji in 4. Question mark in 6. Ellipsis in 2. Two or more sentences in 10 (7 standalone, 3 series). Series label in 3.
- Longs (6): all "English | Devanagari" with a pipe; 49-94 characters; 3 questions, 3 statements. The best film has 62 characters; the longest (94) is below the median.
- The top-8 Shorts titles are 67-80 characters. The two longest titles in the set (100, 96) are episodes.
- 4 of 6 Long titles use "The [noun] Who [verb]" or "Who ...?" (`ekgQ`, `pGHe`, `Alys`, `qO9j`). The other two are "What Ravana Told Lakshmana Before He Died" and a statement-as-question ("...Golden Egg?").

**Title formulas (best example each)**
1. `[Known figure] could not / never [verb], because / so [unexpected agent].` (`nAdR` 24x; `ksD1` 20x: statement, then a 4-word question)
2. `[Big feat]... [tiny agent or twist].` with an ellipsis (`bc1M` 4.0x; `oGI5` 12.6x ends on "Why?")
3. `[Famous thing] never belonged to [famous name].` (`misfT` 3.5x)
4. `[Fact]. Read it again, and [reversal].` (`atQF` 5.2x)
5. `[Hindi hook] [one emoji] [English subtitle]` (`T4RD` 26x; the only Hindi-first title)
6. `How [A] [verb] [B] | [genre tag]` (`3nSA` 15.7x; whisper-based, so its opening is unchecked)
7. `[Person]'s [hard feeling]. [One short result sentence].` (`b8dP`, `rCc5`: 0.3x and 0.7x, low prior)
8. `[Label], Episode N. [claim].` (series: 0.26-0.5x). **Avoid.**
9. Long: `[Hook as question or "The X Who Y"] | [Devanagari angle]` (all six).

**Curiosity devices across the 31 titles:** contradiction with never / yet / even (about 8), tiny agent vs big feat (3), hidden identity ("who carried his sleep", "a vulture"), a number (fourteen years, thousand years, three cities, ten avatars, four vajras), a sacrilege (kicked Vishnu), "Read it again", a modern anchor (Darwin, Param Vir Chakra), an explicit "Why?".

### 8.2 Descriptions, Shorts

Counts over 25 Shorts:
- Length: median 834 characters (471 to 2,248).
- Devanagari anywhere: 11. A bilingual hook (Hindi line and its English translation): 9 (`T4RD`, `misfT`, `oGI5`, `bc1M`, `fnnW`, `FbgO`, `vfAu`, `0IHU`, `ovn2`).
- Audience question: 12 (8 of the first 10 Shorts, 4 of the other 15). 10 use the pointing finger; "Tell us in the comments" or the Hindi equivalent in 9.
- Style line "Told in the style of Tholu Bommalata...": 14 (9 of the first 10; 5 of the later 15).
- Sources: 24 of 25 give some source; about 20 name a book, kanda, parva or chapter; 3 say "not in Valmiki / popular legend" (`dh_yw`, `fnnW`, `FbgO`).
- Credit block from 4 Nov: "Script, translation & narrative adaptation: written by Jayanth, based on [text]" and "Visuals & puppet staging: designed, textured and animated in Maya Effects Studio" in 13; "Music: original score" in 7; "Chant: Vagdhenu (Prof. Prathosh A.P., IISc)" in 3 (`atQF`, `1SX68`, `rCc5`).
- "Hindi narration with English subtitles": 6 (from 3 Nov).
- Channel line "Follow Maya Effects for more intriguing stories": 19 (the three episodes have none; film trailers say "Subscribe").
- Hashtags: 3 in 19 Shorts (`#shorts` plus two topic tags), 5 in 5, 4 in 1. `#shorts` appears in 19; `#MayaEffects` in 4. YouTube shows the first three hashtags above the title.
- Film pointer ("The full story is in the full video. The link is at the bottom of this Short.", Hindi and English): 3 (`vfAu`, `0IHU`, `ovn2`).

**Era note.** The first ten Shorts (25 Oct-2 Nov) share one template. From 3-4 Nov the credit block is added; the style line and comment question fade in the later period together with views (confounded).

**Short description structure (early template, used by the biggest hits):**
1. Line 1 (about 90 characters): the title claim, Hindi then English, one emoji.
2. Synopsis: 3-6 sentences, names and one number, ending on the unanswered tension (not the twist).
3. One audience question with a pointing finger and "Tell us in the comments".
4. Style line.
5. Source line with kanda or parva.
6. Channel line plus hashtags.

### 8.3 Descriptions, Longs (first 2,500 characters)

Common structure (all six):
1. English one-sentence hook (the line search shows).
2. "Watch next / prequel:" link (4 of 6): `Alys` links the prequel Short `nAdR`; `IWAi` links `pGHe`; `pGHe` links `i60j`; `qO9j` has an **unfilled placeholder "RAVANA_LINK"** (a live bug).
3. Hindi hook paragraph (2-3 sentences) with an English translation right below.
4. English synopsis, 100-190 words, a chain of beats ("Then... Then..."), ending on the last twist unrevealed.
5. Style and credit line: "Hindi narration with English subtitles, told in the style of Tholu Bommalata... verses chanted in Sanskrit" (4 of 6).
6. Hindi comment question with a pointing finger, then English "Tell us in the comments".
7. "Chapters" block repeated in the text, 9-18 entries.
8. "Verses chanted in the film": Devanagari verse, English meaning, source (kanda or purana number); visible in 4 of 6, cut in the others.

All six comment questions ask for a **pick or a choice**: `i60j` which of Ravana's two lessons stays with you; `ekgQ` who was right in Vaikuntha, Vishnu or Lakshmi; `qO9j` Hanuman or Kumbhakarna; `pGHe` which of four Ramayanas surprised you most; `IWAi` what surprised you most about this clock; `Alys` which of these links you already knew.
Comments per 1,000 views (films): 0.36 (`i60j`), 0.41 (`ekgQ`), 0.55 (`qO9j`), 0.68 (`pGHe`), 0.58 (`Alys`), 1.31 (`IWAi`). That is about 2 to 9 times the big Shorts (0.11-0.19).

The links form a chain: Short `nAdR` to film `Alys`; film `IWAi` to `pGHe` to `i60j`. `Alys@0:11-0:16` also tells viewers the link is "in the pinned comment", so Maya pins a comment with the related link.

### 8.4 Chapters (films only; Shorts have none)

| film | duration | chapters | per min | avg chapter | first chapter | views x med |
|---|---|---|---|---|---|---|
| i60j | 11:43 | 14 | 1.19 | 50 s | 33 s | 4.1 |
| ekgQ | 12:22 | 18 | 1.45 | 41 s | 44 s | 1.8 |
| qO9j | 12:39 | 16 | 1.26 | 47 s | 71 s | 0.8 |
| pGHe | 15:02 | 13 | 0.87 | 69 s | 78 s | 0.7 |
| Alys | 15:31 | 9 | 0.58 | 103 s | 75 s | 0.65 |
| IWAi | 15:23 | 12 | 0.78 | 77 s | 24 s | 0.6 |

- Chapter titles are bilingual "Hindi | English" (all six), 2-6 words, written as story beats: nouns and events ("गाय और कुल्हाड़ी | The Cow and the Axe"), a few questions ("भृगु कौन थे? | Who Was Bhrigu?", "भगवान को कौन जगाए? | Who Can Wake God?", "आपको किसने बनाया? | Who Made You?").
- Chapter 1 is at 0:00 and is the hook beat. The last chapter is the closing thought ("कर्ज़ आज भी | The Loan, Still Unpaid", "फ़र्क़ बस इतना था | The Only Difference", "सौ करोड़ रामायणें | A Hundred Crore Ramayanas").
- The three most-watched films have the three highest chapter rates and the three shortest runtimes (703, 742, 759 s). Rank correlation of chapters per minute with views: +0.77, but n = 6 and the oldest films also did best. Treat it as "do not go below about 1 chapter a minute", not as a cause.
- Film views fall as runtime rises: 11:43 596k, 12:22 258k, 12:39 120k, 15:02 100k, 15:23 84k, 15:31 94k (same confounds).
- Likes: films 1.1-2.2% (Shorts 2.8-5.4%). Fewer likes per view, more comments.

---

## 9. Maya Short recipe for a scriptwriter (our own words, never theirs)

### 9.1 Step by step (85 to 98 s; runtime includes the outro)

| Step | Time | Words | Job |
|---|---|---|---|
| 0. Pick | before writing | | Score the topic (7.3). Write the one-line flip. If it will not fit in 12 words, stop. |
| 1. Packaging first | before writing | | Title = the claim. The first spoken sentence = the same claim in Hindi. Title 67-72 characters. |
| 2. Hook | 0:00-0:08 | 17-27 | Sentence 1: 12 words or fewer, a contradiction about a known figure, with a number or plain noun. Sentence 2 (optional): the "but" or the open loop. No label, source, disclaimer or chant first. |
| 3. Setup | 0:08-0:22 | 30-40 | Who, where, stakes. Legend frame ("they say") if the tale is folk. First number. One picture per sentence. |
| 4. Shloka (our rule) | 0:09-0:20 or at the turn | 0 spoken | After the hook (the pattern that worked) or at the turn (the elephant's prayer pattern), never the first sound. It costs 8-12 s, so cut words to 150-180. |
| 5. Escalation | 0:22-0:50 | 60-75 | 4-6 steps, one sentence and one picture each. One line of direct speech at the choice. |
| 6. Twist | 0:44-1:05 | 30-40 | A "but / then he understood" line at 47-71% of runtime that flips sentence 1. Over 100 s, add a spoken re-hook at about 65%. |
| 7. Payoff | 1:05-1:18 | 25-35 | The cost or result in pictures; one concrete image. |
| 8. Closing line | 1:18-1:24 | 8-15 | A two-part mirror that reuses the hook's key noun. |
| 9. Outro | last 4.5-5.5 s | 10 | The fixed brand outro. No second pointer. |
| 10. Description | after | | Hook line HI + EN, synopsis, one question, source with kanda/parva, 3 hashtags (10.2). |

### 9.2 Twelve do's, each tied to evidence

1. **Put the whole premise in sentence 1, 12 words or fewer.** Top 6 median 10; bottom 10 median 17 (2.2).
2. **Make line 1 a contradiction about a figure the viewer knows.** Paradox openers median 1.07M vs 91k for label/disclaimer/list/chant-first (2.1).
3. **Say the title as the first sentence.** 14 matching Shorts median 541k vs 100k for non-matching (2.2).
4. **Name a concrete number or object early.** 14 years, a thousand years, a bed and a necklace (2.2).
5. **Close the mirror.** 15 of 18 standalone Shorts loop to line 1 in the last sentence (4.2).
6. **Hold the answer to the last 15-25%.** Twist at 47-71%, answer at 84-91% in the top Shorts (3.1).
7. **One sentence, one picture, about 4.6 s each.** Same as the films (3.2, 5).
8. **Use the legend frame for folk tales in the first 40%.** `nAdR@0:08`, `ksD1@0:18`; keep source status in the description (5).
9. **Add one line of direct speech at the choice.** `nAdR@0:21`, `ksD1@0:25`, `oGI5@0:35` (5).
10. **Put the chant after the hook.** `atQF` (hook, chant at 0:09) 5.2x vs three chant-first or silent-first Shorts at 0.7-0.8x (2.4).
11. **Stay at 80-104 s and, without a chant, 175-205 words.** All six 9x+ Shorts are 80-103 s (3.2).
12. **Make the Short stand alone.** Standalone median 264k vs unresolved 94k in the same period (4.2, 6.2).

### 9.3 Twelve don'ts, each tied to evidence

1. **Don't open with a label, "Episode N", a disclaimer or a list.** `cGpl`, `Y2X5`, `R2wm`, `dh_yw`, `aQpZ`: all 0.56x or below (2.3).
2. **Don't start with a sentence over about 15 words.** `aQpZ` 47 words 0.5x; `0IHU` and `R2wm` 21 words (2.2).
3. **Don't let a chant or 5 s of silence be the first sound.** `vfAu`, `FbgO`, `rCc5` 0.7-0.8x (2.4).
4. **Don't run past about 105 s without a strong re-hook.** Shorts 125 s and over: median 107k; `1SX68` is the exception, with a re-hook at 66% (3.2).
5. **Don't make serial Shorts or end on "next episode".** 3 of 3 below 0.5x at 1-3 days old; the 7 unresolved Shorts median 94k (4.2, 6).
6. **Don't use a Short as a pure film trailer.** 4 trailers median 109k (0.75x); only the long, claim-led `ovn2` got 1.9x (4.2).
7. **Don't open on a bare question.** Pure-question openers median 257k vs 1.07M for claim-first (2.1). Claim first, "why" second.
8. **Don't use an abstract nickname as a title.** `dh_yw` ("The enemy who blessed his own destroyer") 0.56x (8.1).
9. **Don't post a festival story after the festival.** `b8dP` (Dhanteras tale) the day after Diwali: 0.32x (7.2; hypothesis, check the date).
10. **Don't retell a saturated folk tale without a new flip.** `fnnW` and `dh_yw` 0.7x and 0.56x despite good openers (7.2; unverified).
11. **Don't build a Short on iconography or romance with no paradox.** `rCc5` (picture first, 0.7x) and the Shiva-Shakti set (7.2).
12. **Don't ship placeholders.** `qO9j`'s description shows `RAVANA_LINK` (8.3). Lint for ALL-CAPS tokens before publish.

### 9.4 Five fill-in-the-blank Hindi skeletons for Short openings (generic; do not reuse their sentences)

1. **Twin fates.** `एक ही [परिवार / माता / गुरु] के दो [भाई / पुत्र / शिष्य]। एक [पहला भाग्य], और दूसरा [उलटा भाग्य]।`
   Sample fill (check facts): एक ही माता के दो भाई। एक ने लंका छोड़ी, दूसरे ने लंका के लिए प्राण दिए।
2. **Boon with a loophole.** `[नायक] को कोई नहीं [मार / हरा] सकता था। कोई भी नहीं, सिवाय [अजीब शर्त पूरी करने वाले] के।`
   Sample fill: रावण को कोई नहीं मार सकता था। कोई भी नहीं, सिवाय उसके जिसे वो तिनका समझता था।
3. **Known fact, then "but".** `[संख्या] [साल / रात] तक [नायक] [एक बात] नहीं [कर सका]। पर [वो चीज़] यूँ ही [ग़ायब] नहीं होती। किसी को तो [उसकी क़ीमत] चुकानी थी।`
   Sample fill: चौदह साल तक भरत राजा होकर भी सिंहासन पर नहीं बैठे। पर ख़ाली सिंहासन यूँ ही ख़ाली नहीं रहता। किसी को तो उसकी रखवाली करनी थी।
4. **Scale reversal.** `जिस [वस्तु / दरबार / योद्धा] में [सब हार गए], वहाँ [एक छोटे / अनपेक्षित] ने [साधारण ढंग से] [रोक दिया / झुका दिया / उठा लिया]।`
   Sample fill (Angada's foot; check the source version): जिस दरबार में कोई योद्धा एक पैर नहीं हिला सका, वहाँ एक वानर-कुमार ने पैर जमाकर सबको चुनौती दे दी।
5. **Name-correction.** `[मशहूर नाम] [मशहूर व्यक्ति] को उसके अपने [पिता / लोगों] ने कभी दिया ही नहीं था। वो नाम [किसी अनसुने] ने [एक वजह से] दिया।`
   Sample fill (check facts): इंद्रजीत नाम उसे उसके पिता ने नहीं दिया था। ये नाम उसे ब्रह्मा ने दिया था।

Each skeleton keeps sentence 1 under 15 words with the contradiction inside it. The same claim in English becomes the title.

---

## 10. Packaging recipe (title, description, comment, pin)

All of this follows the owner's rules in `CLAUDE.md` (Hindi narration, English subtitles; Devanagari allowed in titles and descriptions of new videos; films titled `English | देवनागरी`). Do not copy the "Tholu Bommalata" claim: our look is the Leela puppet theatre, and the style line must describe our own work. Do not copy their credit names.

### 10.1 Title templates

**Short (one sentence, 67-72 characters, no label):**
- `[Known figure] [could not / never / was never] [verb phrase], [because / so / yet] [unexpected agent or twist].`
- Allowed two-sentence form, each part under 8 words: `[Fact]. [One-line question or consequence].` (`ksD1`, `b8dP` pattern).
- Optional Hindi-first form (the single best performer): `[Hindi hook phrase] [one emoji] [English subtitle]`.
- Never in the title: "Episode", "Part", a bare question, an abstract epithet.

**Film:** `[Hook as "The X Who Y", "Who ...?" or "What X Told Y Before ..."] | [Devanagari hook with a different angle, not a word-for-word copy]`. English half 60 characters or under (the best film title has 62).

### 10.2 Description template: Short (Hindi + English)

```
[Hindi hook = the same claim as the title] [one emoji]
[English hook, one sentence]

[Synopsis: 3-5 English sentences. Names, one number, one image. End on the open tension. Do not give the twist.]

[Hindi question: A-or-B / "did you know" / "would you have..."] 👇
[English version]. Tell us in the comments.

Hindi narration with English subtitles, told as [our own puppet-theatre style line].
Source: [text] ([kanda / parva / adhyaya]). [If folk: "A popular legend; it is not in the Valmiki Ramayana."]
Verse: [Devanagari line] - [English meaning] ([source cite])

Follow [channel name] for more stories.
#shorts #[Character] #[Epic or story]
```
Rules: the first 125 characters carry the hook; 3 hashtags, `#shorts` included; one question only; if the Short teases a film, add the pointer line in both languages and put the link in the pinned comment (10.5).

### 10.3 Description template: film

```
[English one-sentence hook, the line search shows]
Watch next: [URL of the linked video]

[Hindi hook: 2-3 sentences with the story's strongest contrast]
[English translation of the Hindi hook]

[English synopsis: 100-190 words as a chain of beats. Spoiler-light. End on the last twist, unrevealed.]

Hindi narration with English subtitles, told as [our style line], with verses chanted in Sanskrit.

[Hindi A-or-B question] 👇
[English question]. Tell us in the comments.

Chapters
0:00 [Hindi 2-5 words] | [English]
... (12-18 chapters, about 1 a minute, last chapter = the closing thought)

Verses chanted in the film
- [Devanagari verse] ([kanda or purana ref])
  [English meaning]
```
Check: no placeholder tokens; the "Watch next" link is real; chapters start at 0:00.

### 10.4 Comment-question templates (each asks for a pick, not an essay)

1. **A or B:** `[A] या [B]: आपको किसकी कथा ज़्यादा छूती है? 👇` / `[A] or [B]: whose story stays with you?`
2. **Verdict:** `[किरदार] सही था या ग़लत? कमेंट में बताइए।`
3. **Would you:** `अगर आप [किरदार] होते, तो क्या [फ़ैसला] करते?`
4. **Recognition:** `क्या आप [छुपी बात] के बारे में पहले से जानते थे?`
5. **Number guess:** `आपके हिसाब से [संख्या] कितनी होगी?`
6. **Version:** `आपके घर में ये कथा कैसे सुनाई जाती है?`
Evidence: the six films use pick-one or A/B questions; "would you" appears in `fnnW`, `dh_yw`, `0IHU`, `ovn2`; a number guess in `nAdR`; recognition in `T4RD` and `ksD1`; two stances in `oGI5` ("do you agree, or read the thousand years another way").

### 10.5 Pinned comment ideas

- **Film:** pin the chapter list plus the link to the prequel or the Short that came first. `Alys@0:11-0:16` shows Maya already sends viewers to a pinned comment for a link.
- **Short that teases a film:** Maya says "the link is below this Short". Back it with the film URL in the description and a pinned comment the same day (one line: "the full story, 12 minutes").
- **Standalone Short (untested, no Maya evidence):** pin your own comment at upload with the source (kanda/parva) and a second question with a clear A or B ("Which version did your family tell?"). It seeds first replies and answers factual challenges early.
- **Reply rule (untested):** answer the first 10 comments in the first hour.

### 10.6 Pre-publish lint (for the packaging agent)

1. Title: 67-72 characters for a Short; no "Episode" or "Part"; English half of a film title 60 or under.
2. The title's claim is the first spoken sentence of the Short.
3. Description first line = the hook, Hindi then English; the 125-character window checked.
4. One audience question, pick-one or A/B.
5. Source with chapter or verse; folk status stated if the tale is not in the text.
6. 3 hashtags, `#shorts` included.
7. Credits and style line describe our own work.
8. No placeholder tokens (grep for ALL-CAPS words with underscores).
9. Film: chapters start at 0:00, 9 or more, about 1 a minute, Hindi | English.
10. Teaser Short: film link in the description and the pinned comment.
11. Re-pull views for any series or new format at day 7-10 and compare with same-age Shorts, not the lifetime median.

---

## Not checked / open questions

- Retention, CTR, subscriber share, swiped-away rate, traffic source: all private. The "subscribers" reading in 6.2 is inferred from like and comment ratios.
- Comment text and pinned comments are not in the corpus. The pinned-comment point rests on one spoken line (`Alys@0:11`).
- The eight whisper-only Shorts lack their middles, so beat and pace stats exclude them.
- Frames and thumbnails were not viewed.
- Whether the October hits owe part of their numbers to the first weeks of a new format or to feed luck is unknown. A repeat pull in 7-10 days shows how fast the 9-17 Nov Shorts catch up.

====================== DOCUMENT TEXT ENDS HERE ======================

Working scripts (stats only, not needed in the repo) are in the session scratchpad under shorts-analysis/.
