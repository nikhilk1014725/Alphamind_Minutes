# #68 `film-r-sita-agni-pariksha-s4` — Short Draft Package

Source film: `film-r-sita-agni-pariksha` (#64). Format: `kind: "short"`, 9:16, `related_film: "film-r-sita-agni-pariksha"`, no spoken `पिछली कथा` recap, unresolved peak pointing to the Related Video button (no "click here" / no goodbye).

---

## 1. Packaging

- **Title:** `Sab Jaan Kar Bhi Shri Ram Ne Pariksha Kyun Li? | Ramayan`
- **`title.py` score:** `80/100` (56 chars — inside 60-char desktop cut; Hinglish/Hindi-first adult drama/mystery; zero kids/cartoon words; zero overlap with Frame 0 plate).
- **Frame 0 / Cover (`01.01`):** Wide Lanka clearing: Sita stands left before the glowing pyre center, Shri Ram stands right with lowered gaze; bold plate `LANKA KA SACH`.
- **Description (Bilingual):**
  > श्रीराम सीता का सच जानते थे, फिर भी उन्हें आग में उतारा। 🪔
  > जब ब्रह्मा स्वयं लंका के मैदान में उतरे और पूरी वानर सेना खामोश थी, तब पहली बार श्रीराम ने अपना मौन तोड़ा—और बताया कि उन्होंने यह कठोर परीक्षा क्यों ली थी।
  >
  > Shri Ram always knew Sita was pure—yet why did he still test her in fire? Watch the moment Brahma descended, Shri Ram broke his silence on Lokapavada (the world's doubt), and King Dasharatha blessed them from heaven (Valmiki Ramayana, Yuddha Kanda 6.117–6.119).
  >
  > `#shorts #Ramayan #ShriRam #Sita #AgniPariksha`

---

## 2. Core Anchor, Twist & Mirror Close

- **Protagonist:** Shri Ram
- **Pivotal Deed:** Breaking his silence before Brahma and the army to confess why he let Sita walk through fire despite knowing her purity.
- **Central Motif (`motif: "pyre"`):** The glowing pyre (`01.01`, `03.03`, `05.01`).
- **Hook (`01.01`, 12 words):** `"श्रीराम सीता का सच जानते थे, फिर भी उन्हें आग में उतारा।"`
- **Twist (~53–65% mark, `02.02`–`03.02`):** Ram confesses `"मैं जानता था कि सीता पवित्र हैं..."`, explains *lokapavada*, and speaks Valmiki Ramayana 6.118.19 (`भास्करेण प्रभा यथा`).
- **Mirror Close (`05.01`, reuses `आग` + `सच`):** `"उस दिन आग ने सीता का सच नहीं परखा, दुनिया का संदेह जलाया।"`
- **Related Video Pointer (`05.02`, `part: "next"`, platform-neutral):** `"पर बेदाग़ सीता को वन क्यों भेजा गया, पूरी कथा नीचे जुड़े वीडियो में है।"`

---

## 3. Plant-and-Pay Table

| # | Plant | Where Planted | Payoff |
|---|---|---|---|
| 1 | The glowing pyre (`motif: "pyre"`) | `01.01` | `03.03` (golden dawn breaks over pyre), `05.01` (burns away the world's doubt) |
| 2 | Brahma reminds Ram he is Narayana | `01.02`–`01.03` | `02.02`–`02.04` (Ram answers as a king bound by *lokapavada*, not ignorance) |
| 3 | Entire army waiting in silence | `01.04`–`01.05` | `03.01` (army's eyes grow moist) & `04.02` (Dasharatha blesses them) |

---

## 4. Scene Table

| Scene | Start | हिंदी \| English Title | Theme | Hand-off | Est. Sec |
|---|---|---|---|---|---|
| `s1` | 0:00 | ब्रह्मा का आगमन \| Brahma's Arrival | `night`/`divine` | 12-word hook + Brahma reminds Ram he is Narayana | ~18 s |
| `s2` | 0:18 | राम का मौन टूटा \| Ram Breaks His Silence | `talk`/`love` | **Twist (~53%):** Silence → Ram confesses `"मैं जानता था..."` & *lokapavada* | ~32 s |
| `s3` | 0:50 | सूर्य और किरण \| Sun and Sunlight | `love` | Shloka 6.118.19 + gloss (`motif: "pyre"`) | ~19 s |
| `s4` | 1:09 | दशरथ का आशीर्वाद \| Dasharatha's Blessing | `divine` | King Dasharatha descends and blesses Ram, Sita, Lakshmana | ~8 s |
| `s5` | 1:17 | जला हुआ संदेह \| Doubt Burned Away | `love`/`night` | Mirror close (`motif: "pyre"`) + Related Video peak + 4.5 s outro | ~14 s |

---

## 5. Script Reference

Full timed/tagged JSON script: [`channel/scripts/drafts/film-r-sita-agni-pariksha-s4/script.json`](script.json)

---

## 6. Verified Sources

- **Valmiki Ramayana, Yuddha Kanda 6.118.19 (`03.02`):**
  `नेयमर्हति वैक्लव्यं रावणान्तःपुरे सती। अनन्या हि मया सीता भास्करेण प्रभा यथा॥`
- **Valmiki Ramayana, Yuddha Kanda 6.117–6.119:** Brahma's reminder, Shri Ram's *lokapavada* explanation, and King Dasharatha's descent and blessing.

---

## 7. Self-Audit Numbers & Checker Output

- **Command:** `python3 channel/tools/leela_script_check.py channel/scripts/drafts/film-r-sita-agni-pariksha-s4/script.json`
- **Result:** `17 lines, ~162 words, ~91 s incl. shloka, pauses and outro, 0 blockers, 0 warnings`
- **Picture mix:** `ACT 44%, CROWD 31%, TWO 25%, CU 25%, SYMBOL 19%, COSMIC 6%` (ACT > TWO satisfied).
- **Speech lines:** 1 (`02.02`, Shri Ram).

---

## 8. Decisions

- [ ] **Approve** `film-r-sita-agni-pariksha-s4` as written
- [ ] **Change** (specify line IDs)
- [ ] **Later**
