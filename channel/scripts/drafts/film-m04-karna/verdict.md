# Verdict: M04 Karna pilot (film + 3 Shorts), Script Auditor, 2026-11-12

**Verdict: PASS, voice ke liye ready, 6 chhote fixes ke baad.** Koi blocker nahi. Film 11/12, teeno Shorts 11/12 (teeno bahut paas hain, in mein "winner" nahi chunna, teeno banenge). Fact-check Ganguli (Adi Parva) se kiya: Kripa ki last line, Bhima ka kutta-taunt, dono text mein hain. Honest limit: koi nahi jaanta kaunsi script zyada views legi; yeh score sirf rules + "bolne mein kaisi lagti hai" ka hai.

Kind: `film` + 3 `epicshort` (PRINCIPLES 20 to 27). Purana `script_audit.py` in par "No drafts" deta hai (sirf purana Short format padhta hai), isliye apne checks kiye.

## Scores (0 to 2 har item, max 12; fixes ke baad)
| Item | Hook | Payoffs | Flow | Sayable | Drawable | Fresh+honest | Total |
|---|---|---|---|---|---|---|---|
| Film (635 s est.) | 2 | 2 | 1 | 2 | 2 | 2 | **11** |
| Short 1 question (113 s) | 2 | 1 | 2 | 2 | 2 | 2 | **11** |
| Short 2 claim (107 s) | 2 | 2 | 1 | 2 | 2 | 2 | **11** |
| Short 3 twist (97 s) | 2 | 2 | 1 | 2 | 2 | 2 | **11** |

Neeche ke notes score ke saath padhein:
- **Film Flow 1:** title ka "sawaal" 6:23 par aata hai (kul 10:37 mein se). Karna ka entry 4:14 par. Pehle 3.6 minute (ch 2 se 6) tayyari aur backstory hai. Ch 3 (arena banna) aur ch 5 (juloos) sabse patle hain. Cold open ka wada (char cheezein) ch 10 to 13 mein poora hota hai, to dikkat sambhalne layak hai, par "trim list" (draft.md section 6) pehle ch 3 se kaatna.
- **Short 1 Payoffs 1:** ek saaf payoff (jawab darj nahi) + cliffhanger; baaki film ke liye chhoda gaya hai.
- **Short 2 Flow 1:** L16 (Adhiratha ke aage jhukna) se L17 (Duryodhan ka dar) par chhalaang. Chalega, par thoda jhatka.
- **Short 3 Flow 1:** L14 peak hai, L15 to L16 uske baad dheemi utarai.

## Rule check (sab pass, fixes ke baad)
| Check | Result |
|---|---|
| Hook (film) | Pass. Scene-first: gate ki gooNj ~10 s par (01.03). Line 07 par chaar cheezon ka wada. Sacchi, clickbait nahi. |
| Length film | Pass. Model 637 s (586 se 700 s). Rule 480 to 720 s mein; target 600 to 660 se upar ja sakta hai sirf slow end par (700 s). Model ka calibration: sample 74 shabd = 38.1 s (maine ffprobe se naapa), model 37.4 s deta hai. |
| Length Shorts | Pass. 113 / 107 / 97 s; slow aur fast dono ends 85 se 140 s ke andar (Short 3 ka fast end 89 s, patla margin). |
| Hindi `say` Devanagari | Pass. Latin letter 0, digit 0, "!" 0, quote 0, har `say` 21 shabd ya kam. |
| English `cap` | Pass. Har cap 18 shabd ya kam, cap mein Devanagari 0. |
| Title `English \| देवनागरी` | Pass. 76 / 58 / 97 / 76 characters (limit 100; Short 2 ka 97 tang hai). |
| Aakhri Short line film ki taraf | Pass. S1 L19, S2 L19, S3 L17 sab "lambi film, link neeche". |
| "Roz 1 minute" | Nahi hai. Theek (rule 27). |
| Made for Kids No | Pass. Film aur teeno Shorts. |
| Chapters | Pass. 14, 0:00 se shuru, har ek 35 s se upar. |
| Source line + Description structure | Pass. Hindi + English hook, summary, Source, ek sawaal, hashtags. |
| Naye numbers/quotes na banaye | Pass. Panch teer, ikkis teer, teen tarah ke raja, chaar cheezein: sab text ya apni ginti. Har direct bolti line Ganguli mein milti hai. |
| Verses (4 shlok, description) | Pass. Sanskrit se maine milaaya: 1.126.33, 1.126.35, 1.126.38 aur 1.127.11 (shlok ka text aur number, dono). Kunti-pehchaan 1.127.22, dar mitna 1.127.23, Yudhishthir 1.127.24 bhi sahi number par. |

## Scripter ki teen "unverified" cheezein: faisla
1. **Kripa ki aakhri line** (film 10.05, Short 1 L14: "राजाओं के बेटे हीन कुल वालों से नहीं लड़ते"). **KEEP, par kaaran likh do.**
   - Ganguli (SriPedia copy) aur ek doosri Ganguli copy (wisdomlib) dono mein hai: "Sons of kings never fight with men of inglorious lineage."
   - Scripter sahi tha: jo Sanskrit text (enjoylearningsanskrit, 1.126.30 se 33) humne shlok number ke liye liya, usme yeh line nahi hai (shlok 32 sirf "माता, पिता, कुल batao; phir Partha laRega ya nahi"). Yeh line vulgate/Ganguli ke sanskaran mein hai.
   - Sense Sanskrit se bhi tikta hai: Duryodhan ka shlok 1.126.35 "agar Arjun ek non-king se nahi larna chahta", yaani wahi niyam.
   - Hamara source Ganguli hai (Source line mein likha), isliye rule 6 pass. Sujhav (apply nahi kiya): film aur Short 1 ke Source line mein ek line jodo: *"Kripa's last sentence is in Ganguli's translation; some Sanskrit editions omit it."* Short 1 ko is line ke bina bhi Short 2 L04 jaisa reason ("taaki Arjun tay kar sake") mil jata hai.
2. **Bhima ka kutta-taunt** (film 13.04). **KEEP as written.** Ganguli CXXXIX mein hai ("a dog doth not deserve the butter placed before the sacrificial fire") aur Sanskrit mein bhi (1.127.7: श्वा ... पुरोडाशमिवाध्वरे). Yahi taunt Duryodhan ke jawab ko wazan deta hai, aur hook ne "ek taunt" ka wada kiya hai. Gaali nahi, epic ki apni upma hai. Owner chahe to "dog" wali pankti hata sakta hai (decision 3).
3. **Short 2 L17 to L18.** **KEEP dono.**
   - L17 text ki baat hai (1.127.23, "fears banished"), "kathaa batati hai" se shuru: theek.
   - L18 ("dosti, ya zaroorat, ya dono") ek khula sawaal hai, raay nahi thopti; description mein bhi yehi sawaal hai. Yeh Short ka teesra payoff hai.
   - L01 ka "बस दोस्ती" thoda interpretive hai (text mein Karna khud kehta hai "I only long for thy friendship", Duryodhan kehta hai "I eagerly wish for thy friendship"). L17 to L18 us ko santulit karte hain, isliye rakha. Option decision 5 mein.

## Fixes jo maine kiye (6, sab chhote)
1. **Film 04.07** (bird test ka kram galat tha). Ganguli CXXXV: Arjun "sirf sir dikhta hai" kehta hai, tab Drona ke **rongte khade hote hain**, *phir* tir chalta hai. Draft mein tir pehle tha.
   - Pehle: `उसका तीर सीधा लगा, और द्रोण के रोंगटे खड़े हो गए।`
   - Ab: `यह सुनकर द्रोण के रोंगटे खड़े हो गए, और अर्जुन का तीर सीधा लगा।` (cap bhi badla, 16 shabd).
2. **Film 05.05** ("उन्होंने" pichhli line ke Drona + Ashwatthama ko ishara karta tha, jabki ghode dauDane wale rajkumar hain).
   - Ab: `राजकुमारों ने घोड़े दौड़ाए, निशाने भेदे, और लोग कह उठे, वाह, वाह।` (cap: "The princes rode...").
3. **Film 10.08** aur **Short 1 L17**: yeh scripter ki apni raay thi, par seedhe tathya ki tarah likhi thi (rule 6: raay ko raay likho). Dono ke shuru mein `हमारी नज़र में,` / cap `In our view,` joda.
4. **Short 1 L18** ("ek aadmi uth khada hua": text mein Duryodhan "bola", uth ne ka zikr us jagah nahi). Ab: `तभी उसी सभा में, एक आदमी बोल उठा।` (cap "spoke up"). Angle line aur stage note ("rises" se "steps out") bhi badle.
5. **metadata-draft.md, film ke hidden tags**: 30 tags = 568 characters (quotes ginke) / 512 bina quotes, YouTube ki 500 ki seema se upar. 6 doharaaye tags hata kar 24 tags, 450 characters.
   - Hataye: `mahabharat karna`, `sambhava parva`, `drona pupils display`, `ganguli mahabharata`, `महाभारत आदि पर्व`, `hindi epic film`.
6. **Counts**: draft.md aur shorts.md ke header/table mein naye shabd-ginti (film 1269 Hindi / 1192 English, Short 1 223 / 205). Chapter table ke ch 4, 5, 10 bhi.

Koi draft ka rewrite nahi, kisi cheez ka rukh nahi badla.

## Maine nahi badla par dekhna (chhote sujhav)
- **Short 1 L01:** "आप ... तुम्हारा कुल क्या है?" mein "आप" aur "तुम्हारा" ka mel nahi. Sujhav: `...सभा पूछे, आपका कुल क्या है?` (cap wahi).
- **Film 14.08 to 14.09:** line 14.07 ("शायद उसके मन में रह गया") bahut achha ending hai; uske baad "subscribe kar lijiye" thoda utaarta hai. Option decision 7.
- **Film 04.08** ("द्रोण को यक़ीन हो गया"): Ganguli mein yeh yaqeen thoda pehle (CXXXIV) hota hai, bird test ke baad Drona sirf gale lagate hain. Kram halka dhundhla, galat nahi. Rakha.
- **Visual director ke liye:** NEW cheezein abhi bani nahi (walk, bow, embrace, faint pose; nadi kinara; buzurg Adhiratha; alag chehre wale do yoddha; Bhima ka alag look). Ch 2 ke liye `sabha-night` fallback scripter ne likha hai. Stage look abhi owner ne approve nahi kiya (rule 26).
- **Voice test:** pehle ch 4 sirf ek chapter bana kar naap lo, phir poori film. Agar 660 s se upar ho to trim list (section 6) se kaato; kam ho to "add back" list.

## Maine kya nahi dekha
- Asli voice ka naap (sirf 38 s ke sample se model; tolerance +/- 10%).
- Edge Madhur ka Devanagari uchchaaran, "सब्सक्राइब", "श्वा" jaise shabdon par.
- Ganguli ke alawa kisi doosre Sanskrit sanskaran (Gita Press vulgate) mein number aur line ka mel (Kripa wali line ke alawa).
- "Hook type of the week" lagu nahi hota (rule 22: hook type fixed nahi).
- Thumbnail, visuals, subtitle file, YouTube caption upload: abhi bane hi nahi.
- Maine Ganguli ki do copy (SriPedia, wisdomlib) padhi. Doosri sirf Kripa, dog, three classes, friendship waali panktiyon ke liye kholi; baaki sab SriPedia se.
- Koi `winner.json` nahi: yahan ek hi film draft hai (3 draft ka mukabla nahi), aur draft `.md` hai, JSON nahi. Editor JSON section 9 ke fields se banayega.

## Decisions (owner ke liye, har ek mein ek chuno)
1. **Film script:**
   - Approve, voice banao (Recommended)
   - Approve, par ch 3 pehle chhota karo
   - Change (kya): ____
   - Reject
2. **Kripa ki aakhri line (film 10.05, Short 1 L14):**
   - Rakho + Source line mein "Ganguli mein hai, kuch Sanskrit sanskaran mein nahi" jodo (Recommended)
   - Sirf Shorts se hatao, film mein rakho
   - Dono jagah hatao
3. **Bhima ka kutta-taunt (film 13.04):**
   - Jaisa hai rakho (Recommended)
   - Narm karo: `अंग का राज्य भी तुम्हें नहीं सजता, सूतपुत्र।` (kutta wali upma hatao)
   - Poori line kaat do
4. **Short 2 L17 to L18:**
   - Dono rakho (Recommended)
   - Sirf L18 hatao
   - Dono hatao
5. **"बस दोस्ती" / "only friendship" (film 12.02, Short 2 L01, L13 aur Short 2 ka title):**
   - Rakho (Karna ne khud "only friendship" kaha, L17 to L18 santulan dete hain) (Recommended)
   - "eagerly wish" jaisa shabd lo: "मुझे तुम्हारी मित्रता की बहुत चाह है", title mein "बस" hatao
6. **Film ki gati (ch 2 se 6 mein 3.6 min tayyari):**
   - Jaisa hai (Recommended; voice ke baad naap ke hisaab se trim list se kaato)
   - Abhi ch 3 aur ch 5 chhote karo
   - Kunti ka backstory (ch 2) baad mein le jao
7. **Film ka aakhri "subscribe" line (14.08):**
   - Rakho (Recommended; owner ka shared EndCard bhi hai)
   - Hata do, 14.07 par khatam karo
8. **Short 1 L01 ka "आप / तुम्हारा" mel:**
   - `आपका कुल क्या है?` kar do (Recommended)
   - Jaisa hai
9. **Yeh file:**
   - Mark reviewed
   - Keep open

Suggestion box: ____

_Kuch publish nahi hua, inbox mein kuch ack nahi kiya, koi draft ka rukh nahi badla._
