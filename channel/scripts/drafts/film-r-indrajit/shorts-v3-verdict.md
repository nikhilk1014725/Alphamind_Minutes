# Shorts v3 verdict (script-auditor, cold read, 2026-11-14, updated for the owner's new cap: under 100 s, 85 to 98 s target, 190 words or fewer)

**Verdict: teeno Short FIX. Koi blocker nahi. Hook, caption (max 14 words), Latin/digits (zero), film_pointer, mirror lines theek. Kaam baaki: (1) S1 aur S3 mein lagbhag 55 words kaatne hain, (2) S2 aur S3 mein ghatnayein film se ulti jud gayi hain, (3) boon wali line mein "baad ki katha" nahi likha.**

Honest limit: koi nahi jaanta kaunsa Short zyada chalega. Ye rules ke hisaab se check hai. `script_audit.py` nahi chalaya: ye `.md` hai, JSON nahi; uska kaam 3 drafts of one ke liye hai. Valmiki verse numbers film draft se liye, dobara nahi kholi.

## Length now and after the fixes
Words = `say` column only. Time = words / 2.0 + pause_after. The owner's "170 to 190 words = 85 to 98 s" counts words only. Pauses add about 14 to 17 s on top, so words alone understate the real take.

| Short | Words now | After fixes | Time at 2.0, no pauses | Time at 2.0 with pauses |
|---|---|---|---|---|
| S1 | 243 | 188 | 94 s | about 108 s |
| S2 | 189 | 184 | 92 s | about 108 s |
| S3 | 237 | 183 | 92 s | about 109 s |

**Warning:** at 190 words all three still land near 108 s once the pauses are counted, and at 1.7 words/s about 125 s. To be really under 100 s, do the fixes below and then ONE of: (a) set `pause_after` to 0.25 on every line except hook lines, the re-hook line and the last 3 lines (saves about 7 s), or (b) cut the optional lines listed under each Short (about 12 words each, saves about 8 s). Measure the real Gemini take before the render.

## SHORT 1: FIX (243 to 188 words)
Delete 9 lines (58 words): **S1.04, S1.06, S1.07, S1.14, S1.15, S1.18, S1.21, S1.22, S1.27.**
Edit 3 lines:
- S1.16 now `तो उन्होंने उसका साथ छोड़ दिया।` New: `रावण नहीं माना, तो उन्होंने उसका साथ छोड़ दिया।` (cap: "Ravana would not listen, so he left his side.") 8 words, needed because S1.14 and S1.15 are gone.
- S1.19 now `आग पूरी होने से पहले उठा, तो वहीं मारा जाएगा।` New: `बाद की कथा: आग पूरी होने से पहले इंद्रजीत उठा, तो मारा जाएगा।` (cap: "A later telling: if Indrajit rose before the fire was done, he would die.") 12 words. Reason: the boon condition is Uttara Kanda, so the spoken line must say "later layer".
- S1.26 now `विभीषण बोले, मैंने रावण को छोड़ा है, अपने भाई को।` New: `विभीषण बोले, मैंने रावण को छोड़ा, अपने भाई को।` (9 words, saves 1.)

Kept: hook S1.01 to S1.05 (S1.04 is the only hook line removed; the name still arrives at S1.12, after second 20), loop (a) whose side: opens S1.03, paid S1.28 and S1.30; loop (b) the fire: opens S1.17, left open at S1.31 to S1.32; re-hook S1.23 "फिर वह उठ खड़ा हुआ।" (now about line 15 of 24, about 62 percent); mirror lines S1.11 and S1.29; last line S1.33.
Also: S1.18 held "अमरता". The film itself (03.02) says Brahma refused immortality; fix film line 12.03 the same way (use "अजेयता" or cut).
Optional extra trim (about 11 words): S1.02, S1.08.
Facts checked against the film: S1.09, S1.10, S1.12, S1.13, S1.24 to S1.26 match 06.04 to 06.05 and 12.09 to 12.11; S1.25 to S1.26 are Yuddha 6.87.

## SHORT 2: FIX (189 to 184 words)
Fact error: S2.06 to S2.07 join two nights. In the film the snake night ends with Garuda (05.03 to 05.05); Hanuman's mountain belongs to the later sky-arrow night (07.13 to 07.15).
Edit 3 lines:
- S2.06 now `रात की लड़ाई। साँप बाण बनकर बरसे।` New: `रात की लड़ाई। आसमान से बाण बरसे।` (cap: "A night battle. Arrows rained from the sky.") 6 words.
- S2.20 now `साँपों से नहीं टूटे, ख़बर से टूट गए।` New: `बाणों से नहीं टूटे, ख़बर से टूट गए।` (cap: "He had not broken under the arrows. One piece of news broke him.") same length.
- S2.29 now `उसमें क्या था, जो उसे अजेय बनाता?` New: `बाद की कथा कहती है, उसमें कुछ था, जो उसे अजेय बनाता।` (cap: "A later telling says it held something that made him unbeatable.") 11 words, so the boon is worded as a later layer.
Delete 1 line: **S2.26** (8 words, repeats S2.25). Net 184 words.
Fix cap on S2.21: drop "raised a hand and" (the `say` does not have it).
Kept: hook S2.01 to S2.05, loops (a) the lie, opens S2.04, paid S2.23 and S2.25; (b) the fire, opens S2.24, left open at S2.28 to S2.29; re-hook S2.22; mirror S2.27; last line S2.30.
Optional extra trim (about 11 words): S2.07, S2.16.

## SHORT 3: FIX (237 to 183 words)
Fact error: S3.09 to S3.14 put "धर्म कहीं नहीं दिखता" and the swan vow right after the snake night. In the film "dharma nowhere" comes after the news of Sita's death (09.05 to 09.06), and the swan vow comes later, at the march (11.04), after Vibhishana's secret.
Delete 8 lines (55 words): **S3.07, S3.09, S3.15, S3.17, S3.18, S3.19, S3.20, S3.24**. With the three edits below the total is 183.
Edit 3 lines:
- S3.10 now `ग़ुस्से और दुख में, लक्ष्मण बोले,` New: `सीता की मौत की ख़बर सुन, लक्ष्मण बोले,` (cap: "Hearing news of Sita's death, Lakshman said:") 7 words.
- S3.12 now `फिर उन्होंने एक वचन दिया।` New: `बाद में उन्होंने वचन दिया।` (cap: "Later, he gave a vow.") 4 words.
- S3.34 now `क्योंकि उसकी एक आग, अधूरी रह गई थी।` New: `बाद की कथा कहती है, उसकी एक आग अधूरी थी।` (cap: "A later telling says one of his fires was left unfinished.") 9 words. This also keeps the two reasons for his death (dharma, and the fire) honest.
Kept: hook S3.01 to S3.05; loop (a) what was on the arrow: opens S3.01, paid S3.25 and S3.26 to S3.28; loop (b) the fire: opens S3.16, set up S3.34, left open at S3.35; re-hook S3.23 (after the S3.22 breath, now about line 15 of 27, about 56 percent: still before the 70 percent mark); mirror S3.31; last line S3.35.
S3.25 loses its "वही लक्ष्मण" lead-in (S3.24 is cut) but still pays S3.11. If the build wants it back, swap S3.24 in and cut S3.21 instead.
Optional extra trim (about 13 words): S3.08, S3.32.

## Not checked
Hook type of the week, Gemini real take length, Valmiki verse text (taken from the film draft). Nothing in the script was edited.
