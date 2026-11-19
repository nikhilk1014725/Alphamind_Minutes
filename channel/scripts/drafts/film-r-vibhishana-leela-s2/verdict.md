# Verdict: film-r-vibhishana-leela-s2 (Short 2), cold read, 2026-11-19

**PASS 17/20.** Koi blocker nahi, koi item 0 nahi. Voice se pehle ek chhota revision chahiye (rows 1-4 zaroori), phir ek re-check. Shloka ka jawab: **6.18.34 mat lo. 6.18.33 hi rakho.**

Checker: `python3 channel/tools/leela_script_check.py channel/scripts/drafts/film-r-vibhishana-leela-s2/script.json` = 19 lines, ~173 words, ~96 s, **0 blockers, 0 warnings**. (Ye 96 s bharose ka nahi, neeche dekho.)

Maine padha: `draft.md`, `script.json`, `maya-script-bible.md`, `analysis-shorts.md` section 9, `corpus/Short-ksD1Gqz0ApQ.md`. Length ke liye film ka `studio/public/film-r-vibhishana-leela/timeline.json` (sirf measured durations). Tulna ke liye s1 ka `script.json` (sirf uska shloka) aur s1 `verdict.md`. s3 nahi dekha. Gemini nahi chalaya, script edit nahi kiya. Sanskrit text online nahi kholi: shloka numbers aur Mahabharata ki baat meri yaad se hain (neeche "Source").

## Length (asli shloka 16.58 s ke saath)
- Film `07.08` = 282.451 se 299.031 = **16.58 s** (checker 7.2 s maanta hai, 9.4 s kam).
- 10 identical lines ka film ka measured time + 9 nayi lines film ki tone-speed pe (calm 140, dramatic 165, soft 122, character 148 wpm) + script ka `pause_after` (4.5 s) + outro 4.5 s: **~91 s**. Scripter ka 91.6 s sahi nikla.
- Agar voice plan (c) se poori narration nayi continuous reading ho (138-146 wpm, 164 words): **93-97 s**. Yaani **85-98 ke andar, par upar ka margin 1-5 s hi**. Pehle 9 s mein hook (22 words, claim 11), shloka ~0:09 se ~0:26. Theek.
- Isliye: revision mein net words 0 ya kam. Rows 3 aur 5 milkar ~6 words kam karte hain (~2.5 s), row 4 ~1 s jodta hai. Net ~90-95 s.
- Outro `LeelaShortOutro` 4.5 s: theek.

## Score (0-2)
| Item | Score | Note |
|---|---|---|
| Hook | **1** | Claim 11 words, paradox, "पर" open loop, shloka hook ke baad, frame 0 = characters + title. Kam: claim ka "figure" kabootar hai, jaana-pehchana nahi; Rama 4 s baad aata hai. Aur "परोस दिया" source se bada (row 1) |
| Rhythm | 2 | Mean 9.1; 1-3-word sentences 3/18; koi 20+ nahi. Peak 03.03-03.04-04.01 lagatar 13-15 words (rows 3, 5) |
| Scenes | 2 | 6 scenes, har line ka picture note, place opener "समुद्र का किनारा।". Chhoti lines ke shots: row 11 |
| Hand-offs | 2 | pointer, mid-action cut, pointer, punch, ek shabd ("सन्नाटा।"), mirror. Koi question nahi |
| Characters | **1** | 3 quotes in ~90 s = ~2 turns/min, band mein. Par dono quote speech verb se shuru ("चिल्लाया", "कहा"): bible law 6 body reaction pehle chahta hai |
| Plant and pay | 2 | माँस + कबूतर hook se mirror tak lautte hain; shloka ka vow 04.04 aur 05.04 mein seedha pay hota hai (s1 se behtar). Ek jhoothi entry: row 9 |
| Narrator restraint | 2 | Viewer address 0, questions 0, similes 0, moral 1 (mirror) |
| Emotion | 2 | Peak 03.04/04.01 dramatic, drop 04.02 soft, Rama ke soft quotes = quiet confession. Tones line type se milte hain |
| Ending | 2 | Naya mirror (hook ki copy nahi): माँस aur कबूतर naye roop mein, final image bina moral ke. Contrast form "माँस बनाम वचन". Kamzori row 8 (optional) |
| Truth and mood | **1** | Verses sahi. Hook/title/description "परोस दिया / fed" bolte hain, source "invited / offered" bolta hai (row 1). Themes sab fit |

## Shloka ka faisla: 6.18.33 rakho, 6.18.34 nahi
**Mera pick: (a) 6.18.33 jaisa hai. (b) 6.18.34 ko main reject karta hoon.**
1. **Spoiler.** Shloka 0:09-0:26 par chalta hai aur English meaning screen par: "Bring him, Sugriva... whether Vibhishana or Ravana himself." Short ka asli punch 04.04 par 1:10 mein hai, wahi baat. Jawab 0:20 par khul jaata hai, hook ka open loop mar jaata hai, aur 02.03 (Sugriva ka "maar do") ka tension bhi. Bible: jawab aakhri 15-25% mein.
2. **Echo.** 04.04 phir shloka ka Hindi tarjuma ban jaata hai: wahi sentence 50 s mein do baar.
3. **Anjaan naam.** Verse mein "Sugriva" 0:09 par aata hai, jabki wo 02.03 mein pehli baar milta hai.
4. **Role galat.** 6.18.34 ek order hai, kahani ke beech ka. Film mein (08.03) uske pehle lead-in hai, isliye wahan chalta hai. Short ke 0:09 slot ko framing vow chahiye, aur 6.18.33 wahi hai.
5. **Fit.** 6.18.33 Rama ki apni awaaz mein vow hai (bible: moral kirdaar bole). Isko 04.03, 04.04, 05.04 "वचन" pay karte hain. Bade-buzurg isi shloka ko pehchante hain ("सकृदेव प्रपन्नाय").
6. **Kharcha.** (b) ka fayda sirf free hai (koi naya Gemini request nahi). Wo fayda spoiler ke saamne chhota hai.

s1 ke saath duplicate: asli kami hai, par yahan sahan-yogya. Film khud ye shloka do baar chalata hai. s2 ko ye shloka sabse zyada chahiye kyunki yahan wo seedha pay hota hai. s1 mein uska pay sirf picture mein tha (mere s1 verdict, row 3). **Agar owner variety chahe, to s1 ka shloka badlo, s2 ka nahi.** Agar s2 ka hi badalna ho, to akela theek vikalp **(c) 6.18.27** (Kandu: "shatru ko bhi mat maaro jo haath jodkar sharan maange"): hook ke "शत्रु" aur 02.02/05.02 ke joined hands se judta hai, spoiler kam. Par naya chant request chahiye (owner ka credit), cap mein "a sage's rule that Rama quotes" likhna padega (Kandu anjaan naam), aur voice check phir se.

## Rewrite notes (worst first)
| line id | problem | concrete rewrite |
|---|---|---|
| 01.01 + title + `cap` + description line 1 + 05.03 | "अपना माँस **परोस** दिया" / "A dove **fed**" = hunter ne khaya. Valmiki 6.18.24 "स्वैश्च मांसैर्निमन्त्रितः" = apne maans se **nyota diya / offer kiya**. Mahabharata (Shanti Parva 146, meri yaad se, is run mein verify nahi): kabootar aag mein kood jaata hai, shikari pighalkar pashchatap karta hai, khata nahi. Film ki apni 03.04 "दे दिया" hai, offer jaisi | 01.01: "जिसने साथिन छीनी, कबूतर ने उसी को अपना माँस **दे दिया**।" (11 words) ya "…कबूतर उसी को अपना माँस **देने चला**।" (10). `cap`: "The dove **offered** his own flesh to the very man who had taken his mate." Title (72 chars, wahi): "A dove **offered** his flesh to the man who took his mate. \| शत्रु को भी शरण" ("Rama remembered" chhoot jaata hai; search word Rama pinned comment/description mein rahe). Description line 1 aur 2 mein bhi "परोस"/"served" hatao |
| 02.03 | "**इन्हें** बाँध लो..." bahuvachan, par 02.02 audio mein sirf ek naam (विभीषण). 04.04 "उसे", 05.01 "विभीषण नीचे उतर आया" ekvachan. Sunne wale ko "ye kaun?" | "**इसे** बाँध लो, या वहीं ख़त्म कर दो।" (net 0 words). Chaar saathi sirf picture mein (02.02 `see` jaisa) |
| 04.01 (twist) | 13 words ek saans mein, "और" ke saath. Twist chhota aur chubhne wala hona chahiye | 2 sentences, 8 words: "शिकारी ने साथिन छीनी थी। रावण ने सीता।" (-5 words, ~-2 s). Tone dramatic, beech mein 0.4 s pause |
| 04.02 "सन्नाटा।" | 1 shabd ~0.5 s + 0.4 s pause = ~1 s, par `see` mein teen cheezein (mutthi neeche, Rama sthir, split frame fade). Chup sunai nahi degi | `pause_after` 0.4 se 1.2 s (sound ko chhupa kar rakho, music uthao mat). +0.8 s. Line ka text wahi |
| 03.04 | 15 words, peak ki sabse lambi sentence, "और" se jodi. Peak ko todna chahiye | 2 lines: "कबूतर ने उसका आदर से स्वागत किया।" / "अपना शरीर तक भोजन में दे दिया।" (-1 word). Plan (c) mein nayi reading hai hi, to ye free hai; film ka audio reuse karoge to 03.04 jaisa rehne do |
| 02.03 / 04.03 intro | Dono quote speech verb se: "चिल्लाया,", "कहा," | Body pehle, jaise Maya ("दशग्रीव हंसा।"): "सुग्रीव ने मुट्ठी उठाई। 'इसे बाँध लो...'" aur "राम ने हाथ उठाया। 'जब एक कबूतर...'" Ek-ek short sentence, ~+3 words total. Row 3 ke bachat mein samaa jaata hai. Optional (owner ko calm/film-wording chahiye to chhod do) |
| 02.01-02.04 clarity | 22 saal wale ko "सुग्रीव" aur "राम का kaun sa camp" nahi pata | `see` mein hi hal: 02.01 par Rama ka camp saaf, Sugriva ke peeche vanara. Text mein sirf agar +1 word chahiye: "**वानर** सुग्रीव चिल्लाया" |
| 05.03-05.04 (mirror) | Theek hai, rakho. Par "शत्रु के भाई" 04.04 ke "रावण ख़ुद" se chhota claim hai, aur hook ki "साथिन छीनने wala" aur Sita close mein nahi | Optional shape (+2 words, ~+0.8 s): "कबूतर ने साथिन छीनने वाले को माँस दिया।" / "राम ने सीता छीनने वाले के भाई को वचन।" Hook ka noun laut-ta hai aur Sita ant mein aati hai. Scripter ka (a) bhi pass hai |
| plant table row 4 | "05.02 he says 'I am yours'": kisi line ya `see` mein ye nahi hai (sirf sar charanon par) | Table se hatao, ya 05.02 `see` mein likho "hont hilte hain, awaaz nahi". Text nahi badalta |
| 04.01 `see` | Sita "grove mat" par, par Ravana ke **sitThrone** ke saamne: Ashoka vatika aur darbaar mix | Ravana vatika mein Sita ke saamne khada (ek ped), singhasan nahi. Valmiki mein Sita vatika mein thi |
| Shots (visual director) | 02.01 (1.5 s), 03.01 (1.3 s), 05.01 (1.8 s) ki apni alag shot nahi ban sakti (Leela 6-10 s hold) | 02.01+02.02 ek pan; 03.01+03.02 ek push; 05.01+05.02 ek shot |
| Voice plan | (a) 10 film lines + 9 nayi = ~9 seams, PRINCIPLES 36 ke khilaaf | Scripter ka (c): sirf shloka reuse, baaki 18 narration lines nayi continuous reading style groups mein, phir `voice_speed.py 1.1`. Gemini credit owner ka faisla |
| Source note | Valmiki sirf 2 lines (6.18.24-25) deta hai; "ठंड, भूख, पिंजरा" Mahabharata ki baat hai. Bible: source tabhi bolo jahan katha fork hoti hai | Description ki source line mein ye already hai (accha). Audio mein kuch mat jodo; chaahe to `cap` 03.03 ke baad chhota "(Mahabharata's telling)" bina awaaz ke |

## Source check (meri yaad se, online nahi kholi)
- **6.18.24-25** (dove): "श्रूयते हि कपोतेन शत्रुः शरणमागतः। अर्चितश्च यथान्यायं स्वैश्च मांसैर्निमन्त्रितः॥ स हि तं प्रतिजग्राह भार्याहर्तारमागतम्। कपोतो वानरश्रेष्ठ किं पुनर्मद्विधो जनः॥" Text aur arth draft ke mutabik. **भार्याहर्ता** verse ke andar hai, isliye 04.01 ka parallel sach hai. "निमन्त्रित" = offered, na ki serve kiya: row 1.
- **6.18.33** (vow) aur **6.18.34** (bring him): theek, aur 04.04 ka Hindi 6.18.34 ka sahi arth. Edition ke hisaab se ek ka farq ho sakta hai.
- **Mahabharata Shanti Parva 143-146**: pinjra, thand, aag, shikari ka pashchatap meri yaad se yahi hai. Scripter ne ise "search summaries" se padha, aur "cage" ko sabse kam pakka bataya. Re-check mein Ganguli text se confirm karo ki shikari khata nahi (row 1 ka aadhar). Agar confirm na ho, to bhi "दे दिया / offered" wording surakshit rehti hai.
- 04.01 narrator ka parallel hai, Rama ka nahi: Short kahin nahi kehta ki Rama Sita ke baare mein soch raha tha. Theek.

## Young aur elder
- **22 saal wala:** hook seedha chubhta hai ("साथिन छीनी", "माँस"), "पर राम ने..." 4 s par. "सन्नाटा।" ke baad Rama ka soft quote saaf. Dikkat: "इन्हें" (row 2) aur "सुग्रीव" kaun (row 7). Shloka ka English arth pehle 3 s mein screen par chahiye (script ke `see` mein hai).
- **65 saal wala:** kabootar-shikari katha, "शरणागत", "सकृदेव..." sab jaane-pehchane. "कबूतर और शिकारी" ka Valmiki mein sirf 2 lines hona kuch ko naya lagega, par description mein likha hai. Mirror "माँस बनाम वचन" unko Raghukul ki reet jaisa lagega.

## Teen best lines (rakho)
1. **01.02** "पर राम ने यही कथा रावण के भाई के लिए सुनाई।" Hook ke turant baad khula sawaal, famous figures aa gaye.
2. **04.04** "उसे ले आओ, चाहे वह विभीषण हो, या रावण ख़ुद।" Punch, vow ka pay, aur "उसके/ख़ुद" mein sab kuch.
3. **05.03-05.04** mirror "कबूतर ने शत्रु को अपना माँस दिया। राम ने शत्रु के भाई को अपना वचन दिया।" Naya, hook ki copy nahi, bina naseehat ke.

## Decisions
1. **Is draft ka faisla:** Approve (revision ke saath) / Fix (aur kuch) / Change (batao) / Later. Meri suggestion: PASS 17/20, rows 1-4 zaroori, baaki optional, ek re-check, phir main chat cold read. Aapki: ____
2. **Shloka (scripter ka Decision 1):** (a) 6.18.33 rakho / (b) 6.18.34 / (c) 6.18.27. Meri suggestion: **(a)**; (b) nahi (spoiler + echo). Variety chahiye to s1 ka verse badlo. (c) sirf tab jab naya chant credit dena ho. Aapki: ____
3. **"परोस / fed" fix (row 1):** (a) "दे दिया" + title "offered" (72 chars) / (b) "देने चला" / (c) jaisa hai. Suggestion: (a). Aapki: ____
4. **Mirror (scripter ka Decision 2):** (a) jaisa hai / (b) Sita wala shape (row 8, +2 words) / (c) scripter ka (b) ya (c). Suggestion: (a), ya (b) agar margin bachta hai. Aapki: ____
5. **Voice (scripter ka Decision 4):** (a) film se 10 lines + 9 nayi / (b) poori nayi reading / (c) sirf shloka reuse, baaki nayi continuous. Suggestion: (c). Gemini credit lagega: owner ka faisla. Aapki: ____
6. **Hook ka known figure:** (a) kabootar-pehle hook rakho / (b) Rama pehle ("राम ने रावण के भाई को…") — claim 12 words ke andar nahi ghusega. Suggestion: (a). Aapki: ____

Ek imaandaar line: koi nahi bata sakta ki kitne views aayenge; ye audit Maya ke craft aur humare rules ke hisaab se kaam ki gunwatta jaanchta hai.
