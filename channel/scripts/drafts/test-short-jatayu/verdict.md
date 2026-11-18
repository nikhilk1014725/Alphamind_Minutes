# Verdict: test-short-jatayu (Short)

**FIX, 19/20 craft score.** Craft Maya bar ke kareeb hai. FIX sirf ek audit-found blocker ki wajah se: length. Voice banane se pehle ~10 words cut karo, phir re-check mein PASS hona chahiye.

**Checker** (`leela_script_check.py`): 22 lines, ~183 words, ~1.5 min, 0 blockers, 0 warnings.

## Length blocker (checker ise nahi pakadta)
Checker 130 wpm par chalta hai aur chant + pauses ginta nahi. Maine script.json se gina: 170 narration words + 13 chant words, pauses 5.9 s, chant ~10.5 s, outro 4.5 s.

| Pace | Total (outro ke saath) | Target 85-98 s |
|---|---|---|
| 135 wpm (draft ka apna estimate) | 96.5 s | andar, par sirf 1.5 s margin |
| 130 wpm (checker ka pace) | 99.4 s | upar |
| 124 wpm (draft khud kehta hai Knox ka measured pace; maine verify nahi kiya) | 103.2 s | 100 s se upar, rule tootta hai |

Draft ka plan "pehle voice banao, phir cut karo" Knox credit jalayega (credit limited hai). Abhi cut karo.

## Score (0-2 each)
| Item | Score | Note |
|---|---|---|
| Hook | 2 | Line 1 = 10 words, claim = title ka pehla half, shloka hook ke baad (0:27, "at the turn" bible allow karti hai). Title ka dusra half ambiguous hai, row 2 |
| Rhythm | 2 | Mean 8.1, 1-3 word lines 2 of 22 (9%), "और" chain 0, 20+ words 0. ch05 sab medium-length hai, par theek |
| Scenes | 2 | 5 scenes, place opener (Panchavati), har line ka `see` hai |
| Hand-offs | 2 | Open loop, pointer, punch (the fall), final image; koi question nahi |
| Characters | 1 | Jatayu ki line shloka ka translation hai (kuch naya nahi), body beat `say` mein nahi, Ravana ka reply nahi. Rama ki line (05.17) body-first hai, achhi. Do speech lines hain, role file "one line at the choice" kehta hai |
| Plant and pay | 2 | "दस भुजाएँ" teen baar pay, "भुजाएँ" + "रावण" end mein wapas, "बूढ़ा", "दशरथ का मित्र", "राम दूर थे" sab pay |
| Narrator restraint | 2 | Viewer address 0, questions 0, simile 1, moral koi nahi |
| Emotion | 2 | Peak (04.13), soft drop (04.14), Rama ka quiet moment (05.17-05.18), tones match; closing line `dramatic` voice-playbook line 45 ke hisaab se sahi |
| Ending | 2 | Contrast close + hook ka callback + final image, koi moral nahi |
| Truth and mood | 2 | Draft ki Sources list sahi dikhti hai, par twist wali verse ka Baroda check open hai (row 4). Themes fit |

Do tarah se padha: 22 saal ka scroller (hook ruka leta hai, chant ke English caption se samajh aata hai) aur 65 saal ka katha-jaanne wala (verse asli hai, "बाईं भुजाएँ" 04.10 mein Ravana ki bees bhujaon ka confusion door karta hai).

## Fixes (worst first)
| Line id | Problem | Concrete suggestion |
|---|---|---|
| Whole script | Runtime 99-103 s at measured pace, hard rule 98 s tak | ~10-12 words cut: (a) 05.15 + 05.16 ko ek sentence banao ("राम पहुँचे तो उसने रुक-रुककर बताया, रावण दक्षिण गया है।", -6 words, "राम दूर थे" plant ab bhi "राम पहुँचे" par pay); (b) 03.07 ko ≤ 8 words karo (row 3); (c) 02.04 se "और" hatao ("आकाश में रावण का रथ, रथ में रोती सीता।", -1). Isse ~5 s bachta hai: 103 s se ~98 s (124 wpm), 95 s se ~90 s (130 wpm) |
| `title` (json) + draft.md section 1 | "...Ravana's arms, and he still lost it all": "he" ka sabse paas wala noun Ravana hai, to reader samjhega Ravana sab haar gaya. Title aur spoken line 1 bhi poora match nahi karte | Subject ek hi rakho: "An old vulture tore off 10 of Ravana's arms, and still lost everything" (70 characters, 67-72 range mein). Devanagari line aur description hook same rahe |
| 03.06 + 03.07 | Chant ke baad Jatayu wahi baat Hindi mein dohrata hai: 13 + 11 words, ~15 s (runtime ka ~16%) ek hi idea ke liye. Body beat sirf `see` mein hai (Ravana hansta hai) | 03.07 ko ≤ 8 words karo, e.g. "बूढ़ा हूँ, पर तू बचकर नहीं जाएगा।" (7 words, ek sentence). Agar jagah mile to pehle ek 2-word beat "रावण हँसा।" (calm), tab body-reaction-then-line shape banta hai. Ya line ko naya, source-backed bana do (3.50.28 ka "ठहर जा, दशग्रीव...") aur chant translation ka kaam English caption se karwao |
| 04.11 (twist) + Sources section | Poora twist 3.51.39 par tika hai (vulgate/Gita Press). Draft khud kehta hai Baroda mein confirm nahi hua. Mujhe bhi independent source nahi mila, maine sirf draft ki list padhi | Voice se pehle Decision 3A karo: verse confirm karo. Agar sirf vulgate mein hai, to description ke Source line mein "Gita Press/vulgate" likhna hai (already likha hai) aur script ki koi line "Valmiki ne kaha" ka overclaim na kare |
| 05.20 + 04.10 | Ending ka image (Rama ke hathon se chita) Maya ke Jatayu Short `1SX68` ka bhi closing image hai (corpus line 93: "अपने हाथों से उनकी चिता को अग्नि दी"). Hamara nayi flip (bhujaayein) sirf beech mein hai, ending mein nahi. Aur Jatayu ka vow "तू बचकर नहीं जाएगा" (03.06/03.07) kabhi pay nahi hota, jabki 05.16 ("रावण दक्षिण गया है") hi uska asli jawab hai, par wo ek plain fact ki tarah pada hai | Option: mirror close ko isi par rakho: "रावण की भुजाएँ लौट आईं, पर उसका रास्ता नहीं छिपा।" (contrast shape wahi, "भुजाएँ" + "रावण" wapas). Rama ke haath 05.19 mein final image bane. Owner ka decision hai (Decision 1), isliye "Change" option, "must" nahi |
| 02.01 | Sabse lamba line (14 words). "सोया था साठ हज़ार साल का जटायु": tez sunne wala pehle "60,000 saal soya" sunta hai, "का जटायु" baad mein aata hai | Do lines banao: "साठ हज़ार साल का बूढ़ा जटायु।" (6 words) aur "दशरथ का मित्र, पंचवटी के पेड़ पर सोया था।" (8 words). Number pehle Jatayu se jud jaata hai, "बूढ़ा" plant bhi mazboot. Total words ~same, to length par asar nahi |
| 01.00b | "पर कीमत उसे पूरी चुकानी पड़ी": "उसे" Ravana ya gidh? Title jaisi hi ambiguity | "पर बूढ़े गिद्ध को कीमत पूरी चुकानी पड़ी।" (+1 word) |
| 05.19 | Narrator report karta hai ("राम ने उन्हें ... पूज्य कहा"). Pronoun bhi badla: 02.03-05.18 mein "उसने/उसकी", yahan achanak "उन्हें" | Ek register chuno: "राम ने उसे पिता दशरथ के बराबर पूज्य कहा।" (उसे, baaki lines jaisa) ya poori script mein "उन्हें/उन्होंने". Ise Rama ki teesri speech line mat banao: speech pehle se 2 hain aur length badhegi |
| 04.09 -> 04.10 | "Ravana ground par aa gira. Phir bhujaayein noch li": compressed order. Maine verses nahi dekhe, par Sources section 51.19 aur 51.38 alag-alag cover karti hai, beech ka (51.20-37) nahi, to shak hai ki Ravana beech mein phir uthta hai | 51.20-37 dekho. Agar Ravana phir uthta hai to `see` mein picture sahi karo (sky/ground), script line mein "फिर" kaafi hai |
| draft.md housekeeping | Description blockquote ke andar "Pin a comment: ..." note hai (copy-paste mein leak ho sakta hai). Number audit "21 lines" kehta hai, script.json mein 22 hain. Chapter labels draft.md aur script.json mein alag hain (ch02 "सोया हुआ मित्र" vs "सोया हुआ पुराना मित्र", ch03 "ललकार और श्लोक" vs "ललकार", ch05 1:07 vs 1:06) | Pin-comment note blockquote se bahar karo; audit table 22 karo; script.json ko truth maanke draft.md ke chapter labels uske saath match karo |

## Teen best lines (keep)
- **04.11** "पर भुजाएँ फिर उग आईं, बाँबी से निकलते साँपों की तरह।" Twist, ek simile, aur visual jo number ko dikhata hai.
- **04.14** "बूढ़ा गिद्ध धरती पर गिरा।" Punch line + soft drop, aur "बूढ़ा" plant yahin pay.
- **05.17** "राम ने हाथ जोड़कर कहा, 'बोलिए, और बोलिए'।" Body pehle, line baad mein, aur ye quiet confession hai.

## Decisions
1. **Ending:** A) Rama ke haath wala close rakho (Maya se overlap maanke) · B) "रास्ता नहीं छिपा" wala close lo (hamari nayi flip + vow pay) · C) Later · Suggestion: ______
2. **Length:** A) Upar ke cuts abhi karo, phir re-check · B) Alag cuts (batao) · C) Kuch mat cuto, pehle voice banao · Suggestion: ______
3. **Title:** A) "...and still lost everything" · B) Apna title (67-72 characters, subject saaf) · C) Purana rakho · Suggestion: ______
4. **Source check (3.51.39 aur 51.20-37):** A) Voice se pehle verify · B) Gita Press par chalo · Suggestion: ______
5. **Next step:** A) Scripter fix kare, main re-check karoon · B) Main chat khud fix kare · C) Approve as is (length risk samajh ke) · D) Later

Ek seedhi baat: views koi predict nahi kar sakta. Ye audit script ki craft ko Maya bar aur hamare rules ke saamne tolta hai, bas.

**Not checked:** maine awaaz nahi suni, koi voice build nahi hai. Sanskrit verse numbers/ordering ko maine independently verify nahi kiya (sirf draft ki Sources list aur Maya corpus padha). 124 wpm draft ka claim hai, maine Vibhishana film se re-measure nahi kiya.
