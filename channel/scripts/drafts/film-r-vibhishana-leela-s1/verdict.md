# Verdict: film-r-vibhishana-leela-s1 (Short 1), cold read, 2026-11-19

**PASS 18/20.** Koi blocker nahi, koi item 0 nahi. Voice banne se pehle ek chhota revision chahiye: 3 fixes neeche (mirror line, shloka cap, voice plan). Revision ke baad ek re-check.

Checker: `python3 channel/tools/leela_script_check.py channel/scripts/drafts/film-r-vibhishana-leela-s1/script.json` = 23 lines, ~170 words, ~94 s, **0 blockers, 0 warnings**.

Maine sirf draft.md + script.json padhe, aur role file ke hisaab se bible, `corpus/Short-ksD1Gqz0ApQ.md` (Maya ka Short), `analysis-shorts.md` section 9. Aapke kehne par length ke liye film ka `studio/public/film-r-vibhishana-leela/timeline.json` (sirf measured durations) aur shared outro ke files (`Bookends.tsx`, `leela-outro/timeline.json`) bhi dekhe. Gemini nahi chalaya, script edit nahi kiya.

## Length, dobara nikaala (asli shloka 16.6 s ke saath)
- Film ka shloka: `01.00a` = 0.345 s se 16.925 s = **16.58 s**. Checker 9 words x 0.8 = 7.2 s maanta hai (9.4 s kam).
- Film ki 15 identical lines ka measured time + 8 nayi lines film ki apni tone-speed pe (calm 140 wpm, dramatic 165, soft 122): bolna + shloka = **85.3 s**.
- Lines ke beech gap 0.24 s x 22 = 5.3 s, outro 4.5 s: **kul ~95 s** (gap 0.15 se 0.35 s lo to 93 se 97.5 s). Script ke apne `pause_after` (4.4 s) lo to 94.2 s. Draft ka 94 s sahi hai. **85-98 ke andar, par upar ka margin sirf 2-4 s.**
- Checker ka 94 s ittefaq se sahi hai: shloka 9.4 s kam ginta hai, par bolna 124 wpm pe ginta hai (asli film 142 wpm, 1.1x ke baad), yaani ~10 s zyada. Dono cancel ho gaye. Shloka ya speed badle to checker bhatka dega. (Tool ko maine chheda nahi.)
- Shloka ~0:09 se ~0:25.5 tak. Hook (12 + 9 words) ~8.5 s mein khatam, shloka uske baad hi: Maya ka `atQF` pattern. Shloka poore runtime ka ~17% hai (Maya ka 11 s). Rakhna hai (owner rule), bas screen par English meaning shuru ke 3 s mein aur motion chahiye.
- Outro: `LeelaShortOutro` = 4.5 s (135 frames), uski Knox line 03 = 3.41 s, 1.1 s bachta hai. Theek.
- Hook sentence 1 = **12 words, limit par**. Edit karte waqt ek bhi word mat jodna.
- Rule: fixes ke baad net word count 0 ya kam rahe. Agar jode, to 03.01 kaato (~2.4 s, draft ka option b, ~92.6 s).

## Score (0-2)
| Item | Score | Note |
|---|---|---|
| Hook | 2 | Claim 12 words = title; "पर ... गदा भी थी" open loop; shloka hook ke baad; 21 words pehle 9 s mein; frame 0 = characters + title |
| Rhythm | 2 | Mean 7.3 words; 1-3-word sentences 3/22 (14%); koi 20+ nahi; "और" chain nahi |
| Scenes | 2 | 6 scenes, har line ka picture note, place opener "लंका की सभा।". Visual note: row 9 |
| Hand-offs | 2 | gada plant, pointer "तीसरी बार", mid-action "गदा उठा ली", punch "किसी पर उठी नहीं"; koi question nahi |
| Characters | 2 | 3 direct quotes (Ravana 1, Vibhishana 2) = ~2 turns/min, band mein. Recipe "ek line at the choice" se ek zyada, par 04.02+04.03 hi confession hai: rakho. Body reaction pehle ("अंगारे", "गुस्सा नहीं था") |
| Plant and pay | 2 | gada 0:05 -> 0:55 -> 1:08; कलंक/पिता, joined hands, "दो बार... तीसरी बार" sab Short ke andar pay. Kamzori: shloka ka pay sirf picture mein (row 2, 3) |
| Narrator restraint | 2 | Viewer address 0, questions 0, similes 0, moral 1 |
| Emotion | 2 | Peak 03.03-03.05, soft drop 04.01-04.04, quiet confession. 05.01 phir dramatic (film jaisa), theek |
| Ending | **1** | Mirror 05.04 hook ka lagbhag copy hai aur "पिता कहना नहीं छोड़ा" source se bada claim hai (row 1) |
| Truth and mood | **1** | Shloka sahi; par cap mein bolne wale (Rama) ka naam nahi; "पिता" claim vs source "पिता जैसे" (rows 1, 2, 11). Themes sab fit (divine shloka, war insult, love plea, grief exit) |

## Rewrite notes (worst first)
| line id | problem | concrete rewrite |
|---|---|---|
| 05.04 (mirror) | 01.01 "रावण ने विभीषण को कलंक कहा, पर उसने रावण को पिता माना" aur 05.04 "भाई ने उसे कलंक कहा, पर उसने भाई को पिता कहना नहीं छोड़ा" ek hi shape: sunne wale ko wahi sentence do baar milta hai, naya kuch nahi. Maya ka mirror hook ka noun naye roop mein lautata hai. "पिता कहना नहीं छोड़ा" bhi zyada bolta hai: story mein wo ek hi baar "पिता जैसे" kehta hai (04.02; source 6.16.19 "equal to a father") | 2 chhote sentences, ~10 words, contrast form, कलंक + पिता dono wapas, hook se alag shabd: "उसे कलंक मिला। उसने बदले में भी पिता का मान रखा।" Final image (joined hands, no words) waisa hi. Nayi audio line hai hi, to tone `~soft` (quiet landing) ya `~dramatic` (hook ki goonj): scripter chune |
| 01.03 `cap` | Cap mein sirf "This is my vow": "my" kaun? 22 saal wale ko Sanskrit + anjaan "me". Aur shloka Rama ne 6.18 mein, is kahani ke BAAD, kaha hai (aage ka plant) | Cap ki shuruaat: "Rama's vow. Valmiki Ramayana, Yuddha Kanda 6.18.33 — Whoever comes to me even once and says 'I am yours', I give him safety from all beings." Sirf text, audio nahi badalta |
| 05.01 + 05.03 `see` | Shloka ka pay sirf picture mein, aur 04.04 mein gada zameen par rakh di; source mein wo gada haath mein liye (gadapani) uthta hai | 05.01: gada mutthi mein, bina uthaye, aasman mein. 05.03: shloka wale orb ka Rama ka uthaya hua haath wapas dikhao. Text nahi badalta, length nahi badhti |
| Voice plan (draft Decision 3) | Option (a) = film ke 15 cut lines + 8 nayi lines = 8 seams (01.02->01.03, 02.03->02.04, 02.05->02.06, 02.07->03.01, 03.02->03.03, 04.03->04.04, 04.04->05.01, 05.03->05.04). PRINCIPLES 36 "piece-per-line mat" ke khilaaf, aur alag sessions ki Knox pitch/pace behti hai | (c)+(b): sirf shloka reuse karo (chant mein flow ka khatra nahi). Baaki 22 narration lines ek nayi continuous reading, style groups mein (calm / dramatic / soft / character), phir `voice_speed.py 1.1`. Gemini credit lagega: owner ka faisla. Agar (a) liya, har seam kaan se check karo |
| 02.05 | "लौटा दीजिए" ka object nahi, 02.04 par tika hai | "विभीषण दो बार कह चुका था, सीता को लौटा दीजिए।" (9 words, +0.6 s) |
| 04.03 | Calm tone, 10 words: confession ka dil, par peak ke baad "soft" ki jagah calm | Draft ka option (a) theek: calm rakho (reuse), jab tak voice plan (c)+(b) na ho. Agar nayi reading ho to `~soft` |
| 03.02 | "वह बोला," speech verb, aur 7 s mein Ravana do baar dhamki deta hai (indirect phir direct) | Chalega. Agar seconds chahiye to yehi line pehle kaato, 03.01 nahi (ye line dhamki ka kaaran hai) |
| Shots (visual director ke liye) | 02.06 "तीसरी बार।" 1.3 s, 02.07 "भरी सभा।" 1.4 s, 03.04, 03.05 itni chhoti ki apni apni picture nahi sambhal sakti; Leela rule: 6-10 s holds | 02.05-02.07 ek hi slow push (teen flames jalti hain, ~6 s); 03.04-03.05 ek shot |
| Source staging | Valmiki mein Vibhishana gada haath mein, 4 rakshason ke saath aasman mein uthkar wahin se bolta hai; Short court ki zameen par bulwata hai (film v3 jaisa, owner-approved). Tulsidas wale elders "laat" yaad karenge | Script nahi badalna. Description ki source line mein "Valmiki's telling" saaf likho |
| Title | 80 characters vs Maya Short band 67-72; "called Ravana father" bolne wali "पिता माना"/"पिता जैसे" se bada | Optional, 72 chars: "Ravana called Vibhishana a stain. He saw a father. \| कलंक कहा, पिता माना". Agar bolne wali pehli line se match rakhna hai to rehne do |
| 01.01 | 12 words, limit par | Bilkul mat chhedo |

Source check: shloka "सकृदेव प्रपन्नाय तवास्मीति च याचते। अभयं सर्वभूतेभ्यो ददाम्येतद्व्रतं मम॥" mere gyaan se Valmiki Yuddha Kanda 18.33 (kuch editions mein 18.32) ka Rama ka vachan hai, text aur English arth theek. "कलंक" = कुलपांसन ("कुल का dag") ka sahi roop, "कोई और होता तो..." usi shlok mein (6.16.16). Is run mein maine koi online Sanskrit text nahi kholi: draft ke source notes aur film ke pehle audit par aur apni yaad par bharosa hai. Verse numbers edition ke hisaab se ek ka farq ho sakta hai.

Young aur elder: 22 saal wale ko hook, gada, "तीसरी बार" aur mirror seedhe samajh aate hain; shloka ka arth screen par chahiye (row 2). 65 saal wale ko "हर लाया", "सभा", "भैया" aur Valmiki ka kram theek lagega; sirf Rama ka naam shloka mein dikhana hai.

## Teen best lines (rakho)
1. **01.02** "पर उस दिन उसके हाथ में गदा भी थी।" Ek object, ek khula sawaal, hook ke baad turant.
2. **04.04** "गदा उसके हाथ में रही, पर किसी पर उठी नहीं।" Plant ka pay aur peak se drop ek hi line mein.
3. **02.06-02.07** "तीसरी बार।" / "भरी सभा।" 2-word punches, ginti ko picture banati hain.

## Decisions
1. **Is draft ka faisla:** Approve (revision ke saath) / Fix (aur kuch) / Change (batao) / Later. Meri suggestion: PASS 18/20, ek revision (rows 1-3, optional 5) aur ek re-check, phir main chat cold read. Aapki suggestion: ____
2. **Mirror line (05.04):** (a) naya do-sentence mirror, jaise upar / (b) sirf "कहना नहीं छोड़ा" ko "का मान रखा" se badlo / (c) jaisa hai. Suggestion: (a). Aapki: ____
3. **Shloka jagah (draft Decision 1):** (a) hook ke baad ~0:09, abhi jaisa / (b) 0:05 par / (c) mod par. Suggestion: (a). Aapki: ____
4. **Length margin (Decision 2):** (a) 95 s rakho, net words <= 0 / (b) 03.01 kaato (~92.6 s) / (c) editor build mein trim kare. Suggestion: (a); agar fixes mein words judte hain to (b). Aapki: ____
5. **Voice (Decision 3):** (a) film se 15 lines + 8 nayi (8 seams) / (b) poori nayi continuous reading / (c) sirf shloka reuse, baaki nayi continuous reading. Suggestion: (c). Gemini credit lagega: aapka faisla. Aapki: ____
6. **04.03 tone (Decision 4):** (a) calm, reuse / (b) soft, nayi audio. Suggestion: (a) agar reuse, (b) agar nayi reading. Aapki: ____
7. **Title:** (a) abhi wala 80 char / (b) chhota 72 char, upar jaisa. Suggestion: (b), par bolne wali line se match zaroori ho to (a). Aapki: ____

Ek imaandaar line: koi nahi bata sakta ki kitne views aayenge; ye audit Maya ke craft aur humare rules ke hisaab se kaam ki gunwatta jaanchta hai.
