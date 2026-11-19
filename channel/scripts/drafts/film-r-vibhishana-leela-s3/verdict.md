# Verdict: film-r-vibhishana-leela-s3 (Short 3), cold read, 2026-11-19

**PASS 18/20.** Koi blocker nahi, koi item 0 nahi. Voice se pehle ek chhota revision chahiye: 4 must-fix (neeche rows 1-4) + 2 optional (rows 5-6). Revision ke baad ek re-check.

Checker: `python3 channel/tools/leela_script_check.py channel/scripts/drafts/film-r-vibhishana-leela-s3/script.json` = 24 lines, ~162 words, ~92 s, **0 blockers, 0 warnings.**

Padha: sirf `draft.md` + `script.json`, role file ke hisaab se `maya-script-bible.md`, `analysis-shorts.md` section 9, `corpus/Short-ksD1Gqz0ApQ.md`. Aapke kehne par extra: film ka `studio/public/film-r-vibhishana-leela/timeline.json`, s2 ka `script.json` (sirf hook/template ke liye), aur sa.wikisource sarga 109 + 111 (source check). Script ko chhua nahi.

## Tumhare 7 sawaal, ek line mein
| Check | Result |
|---|---|
| Length 85-98 s, asli shloka ke saath | **OK.** Film timeline mein chant `13.13` = 536.781 s se 552.091 s = **15.31 s** (scripter sahi). Same-as-film lines ka measured time + nayi lines film ki tone-speed pe (calm 140, dramatic 165, soft 122 wpm) + shloka + outro 4.5 s (`SHORT_OUTRO_SEC` = 4.5 in `Bookends.tsx`): **89.6 s** (script ke apne gaps), **92.5 s** (0.35 s gap), 96.1 s (0.5 s gap; film ka asli mean gap 0.26 s). Sab 85-98 ke andar. Shloka ~17% runtime. Hook ~8.8 s pe khatam. |
| Claim <= 12 words, phir shloka | **OK.** 01.01 = 11 words, 01.02 ke baad shloka ~0:09 (Maya `atQF` pattern). |
| NEW contrast mirror | **OK, nayi hai.** 05.01 "छोड़ा -> चिता जलाई" aur 05.02 "मारा -> बैर छोड़ा" hook ka copy nahi, ulta-seedha crossed contrast hai; verse (बैर मृत्यु पर ख़त्म) se bada claim nahi. Sirf grammar hook jaisi hai (row 2). |
| 4.5 s outro | **OK.** Script mein outro line nahi (shared `LeelaShortOutro`), model mein 4.5 s joda hai. |
| Young + elder | 22 saal wala: claim, ask aur mirror turant samajh aata hai, verse ka meaning screen pe. 65 saal wala: "घर का भेदी", "संस्कार", Rama ki narmi sab jaanta hai; **ek jagah bhatkega: Vibhishana pehle mana karta hai (row 1).** |
| Source: 6.109.25 | Shloka ka text sa.wikisource 109.25 se **akshar-ba-akshar sahi**. Numbering edition pe nirbhar (row 1). |
| "आग दी" | **Verified.** sa.wikisource sarga 111, shloka 120: "स ददौ पावकं तस्य विधियुक्तं विभीषणः" (Vibhishana ne agni di). Chandan ki chita: 111.113. Verses 20-25 mein nahi hai, par source mein hai. |
| Vibhishana ka inkaar | **Source mein hai, draft mein nahi.** sarga 111 mein Rama pehle kehte hain "संस्कारः क्रियतां भ्रातुः" (111.92); Vibhishana mana karta hai "नाहमर्हामि संस्कर्तुं ... नृशंस इति मां राम वक्ष्यन्ति" (111.93-95); phir Rama ka verse (111.100-101, do shlokon mein bata hua). Film ka order (Vibhishana maangta hai, Rama aadesh deta hai) sarga 109.20-25 ka hai: wo bhi source hai, galat nahi. |
| Hook template vs s2 | Real overlap. **Recommendation: s3 badlo, s2 nahi** (row 2). |

## Score (0-2)
| Item | Score | Note |
|---|---|---|
| Hook | 2 | Claim 11 words = title; known figure; "पर" loop; 24 words ~8.8 s; frame 0 = characters + title. Template note: row 2 |
| Rhythm | 1 | Mean 6.6 words, 1-3-word sentences 17%, koi 20+ nahi: theek. Par "जिसने/जिसके ... उसी/उसने" 24 mein se 5 lines mein (01.01, 01.02, 03.09, 05.01, 05.02): tic ban gaya. 03.09 peak pe 12-word sentence |
| Scenes | 2 | 6 scenes, har line ka picture, place openers ("रणभूमि", "चंदन की चिता", "भोर का समय"), 03.03-03.05 ek slow shot |
| Hand-offs | 2 | planted detail (भाई), punch ("घर का भेदी"), mid-action (हाथ जोड़े), mirror; koi question nahi |
| Characters | 2 | 3 speech lines (~1.9/min); body reaction pehle ("बहुत देर चुप रहा" -> "भैया, मैंने कहा था"). Bonus plant-pay jo draft table mein nahi: 02.02 "सुनी नहीं" -> 03.07 "मैंने कहा था" |
| Plant and pay | 2 | "मारा", "चिता", "भाई", संस्कार, joined hands, palm: sab Short ke andar pay. Kamzori: "घर का भेदी" ka pay sirf picture mein (row 5) |
| Narrator restraint | 2 | Viewer address 0, questions 0, similes 0, moral sirf mirror |
| Emotion | 2 | 03.09 dramatic -> 03.10-03.11 soft; 04.04 dramatic -> 04.05 calm; soft 22% (ceiling pe, aur soft mat jodo) |
| Ending | 2 | Contrast-form mirror + frame-0 tableau ka split-frame callback + koi extra moral nahi |
| Truth and mood | **1** | Verse aur "आग दी" sahi. Par fork (inkaar) description/cap mein marked nahi, aur description ki Source line mein **process text** hai (row 1). Themes fit |

## Rewrite notes (worst first)
| line id | problem | concrete rewrite |
|---|---|---|
| Description "Source:" + 01.03 `cap` | Source line mein andar ki baat likhi hai: "(numbering of sa.wikisource, which the film's draft says valmikiramayan.net also uses ...)": ye public text nahi hai, aur valmikiramayan.net ka claim maine verify nahi kar paya (site 500 deti hai). Fork (Vibhishana ka pehle inkaar) kahin marked nahi: Maya rule = source tab batao jahan katha fork ho. 6.109.25 sirf ek edition ka number hai (sarga 111 mein wahi verse 111.100-101 hai; kuch editions 6.112) | Description: "Source: Valmiki Ramayana, Yuddha Kanda 6.109.25 (verse numbers differ by edition; in some editions Vibhishana first refuses and Rama's verse is his answer)." + Hindi line. `cap` 01.03: "Rama's words. Valmiki Ramayana, Yuddha Kanda 6.109.25 (numbering differs by edition) — ..." Bolne wali line mein kuch nahi badalna |
| 01.01 | "जिसने X, उसी ने Y" wahi shape jo s2 01.01 ("जिसने साथिन छीनी, कबूतर ने उसी को ...") ka hai, aur s3 ke andar 5 baar aati hai: 01.01, 01.02, 03.09, 05.01, 05.02. Mirror ki taazgi hook ki grammar ne pehle hi kharch kar di. s2 mein ye ek hi baar hai, s1 mein zero: isliye s3 badlo | "राम ने रावण को मारा, फिर कहा, इसका अंतिम संस्कार करो।" (11 words, Rama ka naam, "मारा" rakha taaki 05.02 se checker ka mirror-word rule pass ho). Contradiction ab juxtaposition + cover + title se aata hai. 01.02 jaisa hai rakho. Cover/title ki Devanagari "जिसने छोड़ा, उसी ने जलाई चिता" rakho: wo 05.01 ka payoff hai, hook nahi. Description line 1 bhi naye 01.01 se milao |
| 03.09 | 12-word sentence peak pe, wahi "जिसके ... उसी" shape; "आज्ञा माँगी" sirf film wale edition ka order | 2 lines mein todo: 03.09 calm "भाई राम के बाण से गिरा था।" (7 words) + 03.09b dramatic "संस्कार की आज्ञा भी उन्हीं से माँगनी थी।" (8 words). Bina "जिसके/उसी" ke, short-then-medium |
| 05.01 | "जिसने छोड़ा" ka object nahi, aur agli line mein "बैर छोड़ा" (alag matlab) turant: 22 saal wala "छोड़ा, छोड़ा" sunega | "जिसने भाई को छोड़ा, उसने ही चिता जलाई।" (8 words, +0.7 s). 05.02 jaisa hai rakho |
| 04.05 (optional) | "घर का भेदी" (02.03) ka pay sirf picture mein; line film se wahi hai | "आसपास वही लोग चुप खड़े थे, जो उसे भेदी कहते थे।" (11 words, +1.3 s). Time ke liye 03.02 kaato (-2.5 s, wahi pehla fallback). Mix: soft 22% mat chhedo |
| 03.02 (optional) | "उसके दस सिर चुप थे" atmosphere hai, story nahi badhati | Row 5 le to kaato; warna rakho (draft ka Decision 3 fallback) |
| 04.01 / 04.04 / 04.05 `see` | Rama chita ke paas khada dikhaya hai. Source mein Vibhishana Lanka ke andar purohit aur Lanka ke logon ke saath chita jalata hai (111.103-120) aur baad mein Rama ke paas lautta hai (111.122). Film mein bhi aisa hi hai, isliye chhota | Rama ko bahut chhota aur frame ke kone mein door rakho. Split frame 05.02 symbolic hai, theek |
| Voice plan (Decision 4) | "same as film" 11 lines sirf timing hint hain | Option (c) sahi (sirf shloka `13.13` read-only reuse, baaki ek nayi continuous reading style groups mein, phir `voice_speed.py 1.1`). PRINCIPLES 36 ka seam-rule bachta hai. Voice ke baad length dobara naapo, <= 98 s |

**Edits ka scratch test** (script ko chhua nahi; copy mein): rows 2, 3, 4, 5, 6 saath lagake `leela_script_check.py` = 24 lines, ~167 words, ~94 s, **0 blockers, 0 warnings**. Mera model: 90.5 s (script gaps) / 93.3 s (0.35 s gap) / 96.9 s (0.5 s gap): 98 ke andar. Agar asli voice lamba nikle: 04.05 film wali line pe lauta do, phir 03.08 kaato.

## Teen sabse achhi lines (rakho)
- **03.11** "“वह जितना तुम्हारा है, उतना मेरा भी है”।": verse ka literal (ममाप्येष यथा तव), asli twist. Film wala "भाई" hata ke sahi kiya (Rama Ravana ko "bhai" nahi kehte).
- **05.02** "जिसने मारा, उसने बैर छोड़ा।": verse ka matlab ek line mein, source se bada claim nahi.
- **03.03-03.05** "विभीषण दौड़ा। रुका। फिर धीरे-धीरे पास गया।": 1-2-word sentences, body pehle, ek slow shot.

## Note (fix nahi)
Shloka ~0:09 pe English meaning screen pe dikhata hai ("Enmity ends at death..."), yaani "kyun" ka jawab 1:02 se 40 s pehle aa jata hai. Owner ka standard (claim ke turant baad shloka) hai, s1 ke saath same, isliye (a) rakho. 03.10-03.11 restatement hai par kirdaar ki awaaz mein: theek.

## Decisions
1. **Source/description (row 1):** Approve (hedge cap + clean Source line) / Change / Later. Suggestion: Approve. Owner: ____
2. **Hook template (row 2):** (a) s3 ka 01.01 badlo, s2 jaisa hai / (b) s3 jaisa hai, s2 badlo / (c) dono rakho, 2+ din ke gap pe post karo / (d) Change. Suggestion: (a). Owner: ____
3. **03.09 split + 05.01 object (rows 3-4):** Approve / Change / Later. Suggestion: Approve. Owner: ____
4. **04.05 pay + 03.02 cut (rows 5-6):** Approve / Reject / Later. Suggestion: Approve. Owner: ____
5. **Draft ke apne Decisions 2-7:** Decision 2 (a), 3 (a), 4 (c), 5 (a), 6 (a), 7 (a). Suggestion: jaisa scripter ne suggest kiya. Owner: ____
6. **Agla step:** (a) scripter ek revision kare, phir meri re-check, phir main-chat cold read / (b) Change. Suggestion: (a). Owner: ____

Koi bhi views predict nahi kar sakta; ye audit Maya bar aur hamare rules ke against craft judge karta hai.
