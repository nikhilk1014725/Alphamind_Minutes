# #67 `film-r-sita-agni-pariksha-s3` — Short Draft Package

Source film: `film-r-sita-agni-pariksha` (#64). Format: `kind: "short"`, 9:16, `related_film: "film-r-sita-agni-pariksha"`, no spoken `पिछली कथा` recap, unresolved peak pointing to the Related Video button (no "click here" / no goodbye).

---

## 1. Packaging

- **Title:** `Agni Dev Sita Ko Jala Kyun Nahi Paye? | Ramayan`
- **`title.py` score:** `80/100` (47 chars — inside 60-char desktop cut; Hinglish/Hindi-first adult drama/mystery; zero kids/cartoon words; zero overlap with Frame 0 plate).
- **Frame 0 / Cover (`01.01`):** Wide night battlefield: Sita stands left facing the tall roaring golden pyre center-right, dimmed vanara crowd far back; bold plate `JALTI CHITA`.
- **Description (Bilingual):**
  > सीता धधकती चिता में चली गईं, पर आग उन्हें जला न पाई। 🔥
  > वाल्मीकि रामायण के युद्धकाण्ड की वह अद्भुत घड़ी — जब पूरी वानर सेना और लक्ष्मण की आँखों के सामने चिता की लपटें सुनहरी हो गईं, स्वयं अग्निदेव सीता को गोद में उठाकर बाहर आए, और श्रीराम के सामने सिर झुकाया।
  >
  > Sita walked straight into the blazing pyre, yet the fire could not burn her. Watch how Agni Dev himself rose from the flames holding Sita unharmed like the morning sun, and bowed to Shri Ram in Valmiki Ramayana, Yuddha Kanda 6.116–6.118.
  >
  > `#shorts #Ramayan #Sita #AgniPariksha #ValmikiRamayana`

---

## 2. Core Anchor, Twist & Mirror Close

- **Protagonist:** Maa Sita & Agni Dev
- **Pivotal Deed:** Sita vows by her unwavering devotion and steps fearlessly into the roaring pyre; Agni Dev parts the flames, lifts her unharmed, and testifies before Shri Ram.
- **Central Motif (`motif: "pyre"`):** Blazing pyre (`01.01`, `01.03`, `01.05`, `02.04`, `05.01`).
- **Hook (`01.01`, 12 words):** `"सीता धधकती चिता में चली गईं, पर आग उन्हें जला न पाई।"`
- **Twist (~56% mark, `03.01`–`03.02`):** The pyre parts down the middle and Agni Dev himself rises holding Sita unharmed like the morning sun.
- **Mirror Close (`05.01`, reuses `चिता` + `आग`):** `"उस दिन चिता की आग ने सीता को नहीं जलाया, उनका सच दिखाया।"`
- **Related Video Pointer (`05.02`, `part: "next"`, platform-neutral):** `"पर सब जानकर भी राम ने परीक्षा क्यों ली, यह पूरी कथा नीचे जुड़े वीडियो में है।"`

---

## 3. Plant-and-Pay Table

| # | Plant | Where Planted | Payoff |
|---|---|---|---|
| 1 | Blazing pyre (`motif: "pyre"`) | `01.01` | `01.05` (Sita enters), `02.04` (flames turn gold), `05.01` (soft embers) |
| 2 | Sita's vow to Agni Dev (Shloka 6.116.25) | `01.02`–`01.03` | `03.01`–`03.04` (Agni protects her; not a hair or flower wilts) |
| 3 | Ram standing calm as stone | `02.03` | `04.01`–`04.02` (Agni Dev bows and places Sita's hand in Ram's) |

---

## 4. Scene Table

| Scene | Start | हिंदी \| English Title | Theme | Hand-off | Est. Sec |
|---|---|---|---|---|---|
| `s1` | 0:00 | जलती चिता की प्रतिज्ञा \| The Vow Before the Pyre | `night`/`divine` | 12-word hook + Shloka 6.116.25 + vow | ~24 s |
| `s2` | 0:24 | चिता में प्रवेश \| Stepping Into the Flames | `grief` | Crowd gasps, Lakshmana weeps, Ram stands like stone | ~20 s |
| `s3` | 0:44 | अग्निदेव का चमत्कार \| Agni Dev's Miracle | `divine` | **Twist (~56%):** Flames turn gold, part open, Agni rises with Sita | ~23 s |
| `s4` | 1:07 | अग्नि की गवाही \| Fire's Testimony | `divine` | Agni bows and hands Sita to Ram (`~character` speech line) | ~11 s |
| `s5` | 1:18 | सच की रोशनी \| The Light of Truth | `love`/`night` | Mirror close (`motif: "pyre"`) + Related Video peak + 4.5 s outro | ~15 s |

---

## 5. Script Reference

Full timed/tagged JSON script: [`channel/scripts/drafts/film-r-sita-agni-pariksha-s3/script.json`](script.json)

---

## 6. Verified Sources

- **Valmiki Ramayana, Yuddha Kanda 6.116.25 (`01.02`):**
  `यथा मे हृदयं नित्यं नापसर्पति राघवात्। तथा लोकस्य साक्षी मां सर्वतः पातु पावकः॥`
- **Valmiki Ramayana, Yuddha Kanda 6.116–6.118:** Sita entering the pyre, Agni Dev rising with Sita unharmed (not a flower or hair wilted), and testifying to Shri Ram.

---

## 7. Self-Audit Numbers & Checker Output

- **Command:** `python3 channel/tools/leela_script_check.py channel/scripts/drafts/film-r-sita-agni-pariksha-s3/script.json`
- **Result:** `18 lines, ~165 words, ~93 s incl. shloka, pauses and outro, 0 blockers, 0 warnings`
- **Picture mix:** `ACT 41%, CU 29%, SYMBOL 29%, CROWD 29%, SHOCK 12%, TWO 12%` (ACT > TWO satisfied).
- **Speech lines:** 1 (`04.02`, Agni Dev).

---

## 8. Decisions

- [ ] **Approve** `film-r-sita-agni-pariksha-s3` as written
- [ ] **Change** (specify line IDs)
- [ ] **Later**
