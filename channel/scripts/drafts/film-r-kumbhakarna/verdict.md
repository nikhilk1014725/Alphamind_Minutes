# Verdict: PASS — 18 / 20

**Checker result (`leela_script_check.py`):** `channel/scripts/drafts/film-r-kumbhakarna/script.json: 139 lines, ~1328 words, ~710 s incl. shloka, pauses and outro, 0 blockers, 0 warnings`

**Scorecard (Maya bar, 0–2 each):**
- Hook: **2/2** — Shloka `6.61.2`, 1–10 word picture/shock (`01.01`–`01.07`), contradiction + question by ~0:40 (`01.08`), no promo.
- Rhythm: **2/2** — 135 spoken sentences, mean 9.57 words, 10.4% 1–3 word punches (14 lines), 0 sentences >20 words, 0 "और" chains, saaf spoken Hindi.
- Scenes: **2/2** — 16 scenes (`ch01`–`ch16`), sab 18–55 s ke beech (koi ~90 s ke upar nahi), har line par visual `see` beat hai.
- Hand-offs: **2/2** — Chapters pointers, mid-action cuts, punch lines aur soft drops par end hote hain; sirf `ch03` (character dialogue) aur `ch16` (next story) par question hai.
- Characters: **1/2** — Body reaction before line achha hai, par total 12 speech turns hain (~1.02 turns/min vs 1.5–2.3 target) aur quiet climax (`ch14`) par 60–75 words ki lambi speech nahi hai; saath hi 7 quote lines par `~character` ki jagah `~soft` tag laga hai.
- Plant and pay: **2/2** — 6-month sleep, closed eyes, heavy iron shula, Brahma's warning, aur Vibhishana's ignored counsel >= 2 min baad pay hote hain (3 plants 3-3 baar pay hue).
- Narrator restraint: **2/2** — Viewer address 1 (`02.01`), narrator questions 3, morals 3–4 (zyadatar late aur characters ke zariye), aur source fork (`04.02` Valmiki vs `04.09` later telling) bilkul sahi jagah marked hai.
- Emotion: **1/2** — Peaks aur soft drops (`ch03`, `ch05`, `ch11`, `ch13`→`ch14`) bahut strong hain, par `07.06`, `11.03`, `11.06`–`11.08`, aur `14.05`–`14.06` par `en-us-knox~character` ki jagah `en-us-knox~soft` tag use hua hai.
- Ending: **2/2** — Contrast-form closing truth (`15.02`), opening sleep aur shula ka callback (`15.01`, `15.04`), moral-free final image (`15.05`), aur `अगली कथा` loop close hone ke baad (`16.01`–`16.02`).
- Truth and mood: **2/2** — Valmiki Yuddha Kanda 6.60–67 ke verses aur facts sahi hain, Saraswati wala Uttara Kanda telling marked hai, aur har scene ka `theme` mood se match karta hai.

---

## Fixes / Polish Suggestions (optional, worst first)

| line id | problem | concrete rewrite suggestion |
|---|---|---|
| `02.10` | Factual/spatial slip: `"गुफा के बाहर सोता हुआ पहाड़"` likha hai, jabki `ch03` mein sainik gufa ke *andar* jaate hain (`03.02`) | `"गुफा के बाहर"` ko `"गुफा के अंदर"` kar dein taaki `ch03` se continuity match kare |
| `07.06`, `11.03`, `11.06`–`11.08`, `14.05`–`14.06` | Direct character dialogue par `en-us-knox~soft` laga hai, jabki `gstyles` mein `~character` tender grief ke liye defined hai | Voice delivery consistent rakhne ke liye in 7 quote lines ka `gv` tag `en-us-knox~character` kar dein (ya `~soft` intentional hai toh `gstyles` note update rakhein) |
| `15.01` | Grammar slip: `"पूरे लंका ने"` (लँका feminine hai) | `"पूरे लंका ने"` ko `"पूरी लंका ने"` kar dein |
| `06.07` | Hindi-English mismatch: Hindi mein `"छोटे भाई की तरह मुझे उपदेश मत दो"` hai, English caption mein `"like a teacher"` likha hai | Ya toh Hindi mein `"गुरु की तरह"` karein, ya English caption mein `"like an elder"` / `"don't preach to me"` rakhein |
| `14.05`–`14.06` | Quiet climax par Vibhishana ki speech sirf 22 words ki hai (Maya bar: 60–75 words ki ek lambi quiet speech) | Chahein toh 1–2 chhote lines aur add kar dein jahan Vibhishana yaad dilaye ki unhone sabha mein kya kaha tha aur Kumbhakarna ne tab bhi sach bola tha |
| `15.03` | `15.02` ke contrast-form truth ke turant baad ek aur narrator moral (`"सच जानना काफ़ी नहीं होता..."`) thoda repeat lagta hai | `15.03` hata kar seedha `15.02` se `15.04` (shula in red dust) par cut karein, ending aur tight lagegi |
| `10.04`–`10.06` | Teen 12–14 word sentences lagatar aate hain aur teeno mein `"और"` se clause joda gaya hai | `10.05` ko 2 chhote sentences mein tod dein (jaise 5 aur 6 words) taaki action tez lage |

---

## 3 Best Lines (Keep Them)
1. `01.05`–`01.06`: `"पर उसकी बंद आँखें हिलती तक नहीं। सन्नाटा।"` — Hook mein turant stillness aur curiosity banata hai.
2. `11.04`–`11.06`: `"कुंभकर्ण रुका। उसका क्रोध पल भर में शांत हो गया। “तुमने सही रास्ता चुना, छोटे भाई”।"` — Yuddh ke shor ke beech ekdum dil chhoone wala soft drop.
3. `15.02`: `"कुंभकर्ण को उसकी नींद ने नहीं, गलत के साथ खड़े रहने की ज़िद ने हराया।"` — Crisp contrast-form closing truth jo poori katha ka saar pakadta hai.

---

## Decisions
- **Approve:** Script `film-r-kumbhakarna` **PASS (18/20)** hai — upar ke 3 chhote typo/tag polish (`02.10`, `15.01`, `06.07`) karke voice + visual plan shuru karein
- **Fix:** Agar quiet climax (`14.05`–`14.06`) aur `~character` tags (`07.06`, `11.03`, `11.06`–`11.08`, `14.05`–`14.06`) abhi revise karwana ho
- **Change:** Koi specific line, shloka ya title/thumbnail badalna ho
- **Later:** Abhi hold pe rakhein
- **Suggestion:** ________________________

*Honest note: Koi bhi audit views predict nahi kar sakta; yeh score sirf Maya bar aur hamare rules ke hisaab se craft ko judge karta hai.*
