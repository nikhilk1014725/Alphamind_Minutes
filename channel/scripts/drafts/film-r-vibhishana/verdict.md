# Verdict: film-r-vibhishana (single script, cold read 2026-11-15)

**FIX (chhote edits, dobara likhna nahi).** Kahani, hook, ladder aur loops mazboot hain. Sag re-hook real time mein 6:14 (374.4 s of 690.9 s = 54 percent): sahi jagah. Atakne wali cheezein: (1) chant TTS hai (PRINCIPLES 29), (2) YouTube chapter times galat hain, (3) ch03 ka handoff paid nahi hota, (4) kuch lines unverified, (5) 3 cap/say mismatch.

Honest limit: koi nahi jaanta kaun si script zyada views legi. Yeh rules + sunne mein kaisi lagti hai ka judgement hai. Draft ya JSON edit nahi kiya. Single script hai, isliye `winner.json` aur `script-picks.md` row nahi banaye (draft-wise ranking lagu nahi). `script_audit.py` draft-N.json maangta hai, yahan nahi chalaya.

## 1. Checklist (story-playbook 11 + section 12 + long-form)
| Check | Result |
|---|---|
| Viewer + theme sentence | pass |
| Pair locked first, cover test | pass |
| Hook 3 layers, 5 parts, levers | pass, lekin 18 s chant pehle (neeche) |
| Loop tracker, no unpaid loop | pass (A to N2 sab paid) |
| Re-hook 40 to 60 percent | pass, real 54 percent |
| Emotion curve, no 3 alike | pass |
| Handoffs har chapter | 11 of 12 pass, ch03 aur ch07 weak (neeche) |
| Mirror lines after proof | pass (02.09, 04.10, 08.12, 13.07) |
| Voice marks, breath gaps | pass (23 D lines, pauses 1.5 s) |
| Honest source aside | pass, par 3 lines unverified |
| Payoff rhymes with opening | pass (five sky > ground, unlit > lit diya, verse echo 13.09) |
| One CTA + next tease | pass (13.07 ask, 13.11 tease) |
| Lines over 14 Hindi words | none (max 12) |

## 2. Real timeline vs draft estimate
Draft ne 12:41 estimate kiya tha. Real: **690.9 s = 11:31** (target 8 to 12 min: pass).

`film-r-vibhishana-g.json` ke `chapters[].t` estimate hain, real nahi. **Edit (JSON `chapters`)**, real start (floor): 0:00, 1:08, 1:56, 2:37, 3:30, 4:06, 5:01, 6:20, 7:23, 8:33, 8:57, 9:37, 10:37. Abhi ch13 "11:38" video ke end ke baad padta hai. YouTube chapters galat jayenge.

Draft ke baaki times (sag "7:04") bhi purane hain. Real: 07.14 = 6:14, 07.15 = 6:16.

## 3. Chapter handoffs (real timeline)
| N > N+1 | Result |
|---|---|
| 01 > 02 (court mein kya kaha) | pass, 02.01 "लंका की सभा" |
| 02 > 03 (kaun se sanket) | pass, omens 03.04 to 03.06 |
| 03 > 04 (Ravan ka zehar jawab kya tha) | **FAIL.** 04.01 sirf "शब्द कड़वे थे" kehta hai, Ravan ka ek bhi shabd nahi. 04.04 to 04.05 Vibhishana ke shabd hain (6.16.21). |
| 04 > 05 (Sugriva kya karta hai) | pass |
| 05 > 06 (salahkaar kya bole) | pass |
| 06 > 07 (Ram ka faisla) | pass |
| 07 > 08 (kya gaddi ke liye bech diya?) | **WEAK.** 08.01 recap se khulta hai, sawal ka jawab nahi. |
| 08 > 09, 09 > 10, 10 > 11, 11 > 12, 12 > 13 | pass |

## 4. Exact line edits (ids)
1. **JSON chapters[].t**: upar ki real list.
2. **04.01.2 ke baad nayi line 04.01.3** (Ravan ka ek asli shabd): pehle valmikiramayan.net 6.16.1 se 20 padho, ek line chuno. Quote main nahi likh raha, kyunki maine page nahi padha. Agar confirm na ho, to 03.10 ko "और इस बार रावण ने उसे सबके सामने ठुकरा दिया" karo.
3. **08.01.1** "अगर पिछली कहानी देखी है," > "इस सवाल का जवाब अगली ही रात ने दिया।" 08.01.2 jaisa hai ("तो अगली रात तुम्हें याद होगी" ko "उस रात की याद दिलाता हूँ" se jodna ho to scripter tay kare).
4. **07.11** cap mein "My life is yours" hai, say mein nahi. Ya to cap se hata do, ya say mein "मेरा जीवन आपका है" jodo.
5. **11.02.1** cap "you deserved a royal bed" > "You used to sleep on a high royal bed." (say se match).
6. **11.04.2** "सबने सलाह ठुकराई।" kartaa saaf nahi (Indrajit ne to jung ki salaah di thi). > "सब रावण ने खो दिए।" cap "Ravana lost them all." (5 naam sab mare, yeh pakka hai). 6.109.5 dobara padho.
7. **11.06** kartaa nahi hai. say mein "विभीषण ने गिनाया:" jodo (cap mein "He counted" pehle se hai).
8. **01.00a** TTS chant, 18 s (0.3 se 18.5 s). Pehla Hindi sawal "मार दें?" 27.6 s par aata hai, viral guide check 1 (25 s) se 3 s upar. Fix: cold open mein sirf pehli aadhi line "सकृदेव प्रपन्नाय तवास्मीति च याचते" rakho (~9 s), poora shloka 07.04 par. Sawal ~19 s par aa jaata hai.

## 5. Facts (draft section 12 ke sources se)
| Claim | Status | Action |
|---|---|---|
| 6.18.33 chant, 6.18.34 "Ravan bhi" | pass (page padha) | none |
| 6.109.25 chant | pass | none |
| 5 baar "Sita lauta do" (6.9.16 to 22) | pass | none |
| Omens 6.10, "chup sab, isliye main bolta hoon" 6.10.25 | pass | none |
| "Sweet talkers" 6.16.21, "baan se marta nahi dekh sakta" 6.16.23 | pass | none |
| Hanuman ki "gaddi chahiye" 6.17.66 to 67 | pass | none |
| 6.19 sea-water coronation, 6.84 Nikumbhila, 6.87 teen dosh | pass | none |
| 6.109 lament, rites; 6.112 curd/rice/sweets/flowers | pass | 11.04 ka kartaa theek karo (upar) |
| **Laat (6.16)** | Valmiki page par nahi, draft sahi. Manas ka reference page se verify nahi. | 04.02 mein "कई कथाओं में" > "रामचरितमानस में" tabhi karo jab Sundar Kand ka doha dekh lo; warna jaisa hai rakho. 04.03.2 mein jodo "दोनों कथाएँ हमारी हैं" taaki Tulsidas ka maan rahe. Cut-1 candidate. |
| **Naabhi ka amrit (10.03 to 10.04)** | "Valmiki mein nahi" yaad se, 6.108 padha nahi | **Cut** jab tak 6.108 na padha jaaye. Cut-2. |
| **Brahmastra, gira rath se (10.01 to 10.02)** | yaad se, 6.108 padha nahi | Rakho (Valmiki mein Brahmastra Matali/Agastya se hai, mere yaad ke hisaab se sahi), par 6.108 padh ke confirm karo. |
| **Ghar ka bhedi (08.09)** | folk, "कहते हैं" laga hai | Rakho, theek hai. |
| 01.00c.2 "मार दें?" vs 05.07.2 "बाँध दीजिए" | thoda alag | 6.17.7 to 29 se ek line dekho jahan "वध" aaya ho; warna 05.07 mein "मार दो" jodo. |

## 6. Pehle 90 s
- **22 saal ka:** 0:00 se 0:18 sirf shloka aur ek diya, bina gloss. Mute par kuch nahi chalta. 0:19 se mid-action achha (5 parchhaiyan, vanar). Stake "अपने घर में कोई ग़लत था" 0:53 par, verdict sawal 0:58, bridge 1:01. Chhutne ka khatra pehle 18 s mein. Edit 8 se kam hoga.
- **65 saal ka:** shloka pehchaan lete hain, pahle 18 s unke liye achhe. "रावण का भाई आया है" aadar se. Ravan ke liye "भतीजे की मौत का रास्ता" thoda kadwa par tathya hai. Koi pankti aise nahi jo kisi pran ya maanyata ka apmaan kare.

## 7. Aadar check
Kisi character ya aastha ka apmaan nahi. Ravan ke gun gine hain (11.06), Ram uska antim sanskar maante hain (12.04 to 12.05), Hanuman ki "gaddi" wali line Valmiki ke hisaab se aur uske baad "हमारी नज़र में" se sambhali hai. Sirf 04.02 to 04.03 (laat): Tulsidas ka naam na lene se "baad ki katha" thoda kharij karne jaisa lag sakta hai (edit upar).

## 8. Chant (sabse zaroori, owner decision)
4 chant lines (01.00a, 07.04, 12.02, 13.09) `en-us-knox~chant` se bani TTS hain. PRINCIPLES 29: "AI text-to-speech is not a chant: never fake one." Sirf owner ko sunane ke liye theek. Publish se pehle: asli chanter ya licensed recording, warna cold open mid-action se kholo (b ya c of Decision 1).

## 9. Length: 11:31. Safe cuts agar chhota karna ho (order mein)
1. 10.03 to 10.04 naabhi ka amrit (9.9 s, unverified): sabse pehle.
2. 04.02 to 04.03.2 laat (7.8 s, kuch aur nahi tikta is par).
3. 11.04.1 to 11.04.2 paanch naam (9.4 s): ambiguous kartaa bhi chala jaata hai.
4. 03.05.1 to 03.06.2 teen omens (milk, elephants, horses, crows, vultures) mein se do rakho (~10 s). 03.04 (smoke, sparks) aur ek ya do rakho.
5. 06.01 to 06.04 mein se ek salahkaar (~3 s) ya 13.10 (6.6 s, five on the ground; payoff ka halka hissa).
Cut 1 + 2 + 3 = ~27 s, film ~11:04. Cut 1 aur 2 ke baad bhi koi loop unpaid nahi rehta.

## 10. Not checked
Winner draft ka hook-type (week) match; 6.108 aur 6.16.1 page; Manas Sundar Kand doha; real chanter recording; visuals (visual director ka kaam).

## Decisions
1. **Chant:** (a) real chanter se record / (b) licensed recording dhundo / (c) cold open mid-action se, chant hata do. Suggestion: ____
2. **Verdict edits 1 se 8:** (a) sab apply karo / (b) sirf JSON chapters + 04.01.3 + 08.01.1 / (c) Change. Suggestion: ____
3. **Naabhi + laat lines:** (a) dono cut / (b) sirf naabhi cut / (c) dono rakho. Suggestion: ____
4. **Ye file:** (a) Reviewed mark karo / (b) Open rakho. Suggestion: ____
