# Fix plan: CTR + retention (films) — 2026-11-28

Creative manager. Asked by owner: "plan banao jo better understandable ho".
Data: manager snapshot 2026-11-28 (`stats/log.md` end), thumbnails in `thumbs/`, titles in `metadata/week08.md`, film timelines in `studio/public/film-r-*/timeline.json`.
Instagram: skipped (owner).
Brainstorming skill used (non-interactive). Assumptions are written below instead of questions.

---

## Ek screen mein (pehle yeh padhiye)

**Verdict:** Video ki quality problem nahi hai. Problem 3 jagah hai:
1. **Packet (thumbnail + title) click nahi dilwata.** Jab YouTube dikhata hai, 100 mein se sirf ~2 log click karte hain (Lanka 2.1%, sab films 1.5%).
2. **Pehla 1 minute log ko rokta nahi.** Log average 2:02 dekh ke chale jaate hain (10:33 mein se, yaani ~19%).
3. **Koi lautne wala darshak nahi.** Lanka ke 97% viewers naye the, 0% regular. Isliye nayi film ko pehla dhakka nahi milta (Ravana film: 120 ghante mein 19 impressions).

**Sabse bada seedha bug:** Kumbhakarna film ka thumbnail file asal mein **video ka ek frame hai** — subtitle ki line ("Nearby, a heavy iron spear...") aur AM logo ke saath, koi title text nahi. Studio mein check karke turant badalna chahiye.

**Top 5 kaam (order mein):**
1. Kumbhakarna ka sahi thumbnail lagao (bug fix).
2. Har epic Short par "Related video" = uski film + galat pinned links theek karo.
3. Playlist "Ramayan Yuddh Kand" (kahani ke order mein) + har film par end screen.
4. Agli film ka pehla 30 second naya: hook pehle (title wala sawaal 10 sec ke andar), shloka uske baad, "pichhli katha" line pehle minute se bahar.
5. 3 kam chali films ka sirf thumbnail badlo (ek hafte ek cheez), re-upload nahi.

**Kya NAHI hoga:** turant growth ka vaada nahi. Views kharidna nahi. Jhootha title nahi. Video, script, live channel ya setting is file se nahi badle — sab aapke "haan" ke baad.

**Realistic ummeed:** 3 hafte mein CTR 2% se ~3% aur pehle 30 sec mein zyada log ruke, to YouTube har film ko zyada log dikhayega. Yeh hafton ka kaam hai, dinon ka nahi.

---

## Assumptions (koi jawab dene wala nahi tha, isliye likh diye)
- Lanka film ka **retention graph nahi dekha**. Neeche ka "opening audit" script + timestamps se hai, graph se nahi. Isliye har drop "andaza" hai, saboot nahi.
- Maan liya ki week08 mein likhe thumbnail files hi Studio mein lage hain. Studio mein dobara check nahi kiya.
- Playlists aur end screens: week08 mein "channel has no playlists" likha hai (14 Nov) aur end screen set hone ki koi line nahi. Maan liya ki abhi bhi nahi hain.
- YouTube "Test & compare" is channel par dikhta hai ya nahi, check nahi kiya. Title testing sab channels par hai ya nahi, pakka nahi.

---

## Part 1 — Kya kamzor hai (asli files dekh ke)

### 1a. Thumbnails (chhote size par bhi dekha, ~210 px chauda, jaisa phone par dikhta hai)

| Film | Live thumbnail | Kya theek | Kya kamzor |
|---|---|---|---|
| Lanka (DRtiBhANBPM) — 5.9K impressions, CTR 2.1% | Rawan ka gussa vs Vibhishan ka shaant chehra, bade chehre, "कलंक कौन?" | Bade chehre, 2 shabd, tez contrast. **Channel ka sabse accha thumbnail.** | Text title ko **dohraata** hai ("Who Was the Stain" = "कलंक कौन?"). Naam ki pattiyan (रावण / विभीषण) chhote size par padhi nahi jaati. |
| Ravana ka ant (XQupdvKr5IU) — 19 impressions | Ram aur Rawan chhote, upar "आख़िरी दिन" + "HOW RAVANA REALLY FELL" | Rang tez. | Chehre chhote. English line spaced letters mein hai, chhote size par **padhi nahi jaati**. Title ko dohraata hai. Variant B (bade chehre, Lanka jaisa) **bana pada hai, lagaya nahi**. |
| Ram Setu (gFjZZSNAYow) — 13 impressions | Pul, Ram aur Nal, "राम सेतु" + "100 YOJANA BRIDGE" | Saaf scene. | Yeh sirf **topic ka naam** hai, sawaal nahi. Title "3 din ki vinti" kehta hai, thumbnail pul dikhata hai — 3 din ka sawaal thumbnail mein nahi. Variant A ("तीन दिन की विनती") bana pada hai. |
| Kumbhakarna (tg0yG87SwH4) — 4 views at 13 h | **Video ka frame**: subtitle line, AM logo, koi title nahi | — | **Bug.** Kumbhakarna sota hua ya jaagta hua nahi, bas khada hai; koi sawaal nahi; chhote size par andhera. |
| Indrajit / Vibhishana (purana look) | Purane soft style | — | Purana look; abhi inko chhedna zaroori nahi. |

Seekh: jo thumbnail sabse accha chala (Lanka) usme **2 bade chehre + takraav + 2 shabd** the. Baaki mein chhote figure + lamba text.

### 1b. Titles

| Film | Title | Problem |
|---|---|---|
| Lanka | Who Was the Stain on the Lanka? | "the Lanka" English mein ajeeb. Thumbnail wahi baat kehta hai. |
| Ravana | How Ravana Really Fell | Sabko kahani pata hai. "Really" ka raaz (sir wapas ug aaye, Brahmastra seene mein) title mein dikhta nahi. |
| Ram Setu | Why Ram Prayed 3 Days to the Sea | Theek sawaal hai. Thumbnail se jodi tooti hai (upar dekhiye). |
| Kumbhakarna | Why Kumbhakarna Slept 6 Months | Sawaal accha. Par film iska jawab **2:31 se 3:15** par de deti hai; uske baad 7 minute ke liye koi naya "kyon" title mein nahi. |

### 1c. Pehle 2 minute — retention-audit (Lanka film, opening)
Graph nahi mila, isliye yeh **andaza** hai (skill: "no graph, no audit" — hypothesis label).

| Samay | Kya chalta hai | Problem |
|---|---|---|
| 0:00–0:17 | Kaala stage, ek diya, Sanskrit shloka (6.18.33, sharan ka vachan) | Naya darshak (97% naye) title "kalank kaun?" ke liye aaya. 17 second tak **title wali baat nahi**. Shloka ka matlab film mein bahut baad (ch07) khulta hai. Suggested se aaye log yahin sabse zyada jaate hain (andaza). |
| 0:17–0:31 | "Lanka ki sabha. Bhor ka samay. Ek bhai haath jode..." | Chhote jagah/samay ke tukde. Dheemi shuruaat. |
| 0:31–0:41 | "Tu hamare kul par kalank hai!" → "To kalank kaun tha?" | **Asli hook yahan hai — 31 sec par.** Pehle aana chahiye. |
| 0:48–0:58 | "Pichhli katha mein Indrajit gira..." | 97% naye log ko lagta hai "yeh part 2 hai, part 1 nahi dekha" → jaane ka bahana. |
| 0:58–1:44 | "Lanka. Ek raat pehle." mantri hans rahe hain | Kahani peeche chali gayi; title ka sawaal dobara nahi kaha. |
| ~2:00 | "Bhor. Yagya shala." shakun | Yahin ke aas-paas average viewer chala jaata hai (avg view 2:02). |

**Wahi pattern baaki films mein bhi (timelines se):**
- Ravana: shloka 0:00–0:14, sawaal 0:31, "pichhli katha" 0:54–1:05.
- Ram Setu: shloka 0:00–0:14, sawaal "patthar kaise taire?" 0:44, "pichhli katha" 0:51.
- Kumbhakarna: shloka 0:00–0:15, sawaal 0:41, "pichhli katha" 0:51.

Matlab: **har film mein title ka sawaal 30–45 sec par aata hai, aur 50 sec par "pichhli katha" aati hai.** Yeh do owner rules se aata hai (PRINCIPLES 29/45: film shloka se khule; 42: hook → pichhli katha). Isliye neeche jo badlaav hai, woh aapke "haan" ke bina nahi hoga.

Pichhla saboot bhi yahi kehta hai: Indrajit film avg view 0:49 of 11:33 (PRINCIPLES 33).

---

## Part 2 — Plan: 10 kaam

Har kaam: kya badalna · kyon (aaj ka number) · kaun · mehnat (S chhota / M beech / L bada) · jeet kaise napenge.
Niyam: **ek test mein ek hi cheez badlegi.** Bug fix aur setup (playlist, links) test nahi hain, woh seedha ho sakte hain.

### A1. Kumbhakarna ka sahi thumbnail (bug fix)
- **Kya:** Studio mein dekho kaunsa thumbnail laga hai. Agar woh video-frame wala hai, to naya banao: bada Kumbhakarna chehra, aankhein khulti hui, 2 shabd (jaise "6 महीने नींद") — title ko na dohraaye.
- **Kyon:** Abhi ka file ek subtitle wala frame hai. Film: 4 views at 13 h.
- **Kaun:** visual-director (design brief) → editor (banaye) → publisher (Studio mein lagaye, aapki haan ke baad).
- **Mehnat:** S.
- **Jeet:** 7 din par impressions CTR ≥ 2% (channel ka 28-din average 1.5%).

### A2. Shorts → film ka raasta (Related video + pinned comment)
- **Kya:** Har epic Short par YouTube ka "Related video" = uski poori film. Pinned comment mein sahi film link. Galat link theek: #55 aur #56 ke block mein purana Lanka link (DRtiBhANBPM) hai, sahi Ravana film (XQupdvKr5IU) hai.
- **Kyon:** Shorts 28 din mein 92% Shorts feed se, +0 subscribers. Top Shorts 1,159 (Guru Nanak) aur 1,011 (Draupadi), epic Shorts 179–275 — yeh log film tak pahunch hi nahi rahe.
- **Kaun:** publisher.
- **Mehnat:** S.
- **Jeet:** 7 din par har film ke traffic source mein Shorts se aaye views dikhen (aaj ~0, label Studio mein check karna hai). Lakshya: film views ka 10%+ Shorts se.

### A3. Playlist "Ramayan Yuddh Kand" + end screens
- **Kya:** Ek playlist, kahani ke order mein: Vibhishana → Lanka → Ram Setu → Kumbhakarna → Indrajit → Ravana ka ant (order scripter check kare). Har film ke end screen par: "agli katha" film + subscribe (Leela outro mein yeh frame pehle se bana hai, sirf Studio mein lagana hai). Playlist ko channel page ke upar rakho.
- **Kyon:** Lanka ke 97% viewers naye; ek film dekhne ke baad agli film ka raasta nahi. Rule 25 wali playlists bhi abhi nahi bani (week08).
- **Kaun:** publisher (owner haan ke baad); naam owner ka.
- **Mehnat:** S.
- **Jeet:** 7 din par end screen element CTR Studio mein padho (aaj: set nahi, baseline 0). Lakshya: har film par end screen se kuch clicks; playlist se views dikhne lagen.

### A4. Thumbnail A/B — "Test & compare" (Lanka film par)
- **Kya:** Lanka film par 2–3 thumbnail Studio "Test & compare" se chalao. A = abhi wala. B = wahi chehre, text badla jo title na dohraaye (jaise "भाई ने कहा कलंक"). C = Vibhishana-leela variant A (pehle se bana).
- **Kyon:** CTR 2.1%. Sirf yahi film impressions pa rahi hai (5.9K); 13–19 impressions wali films par test ka koi result nahi aayega.
- **Kaun:** visual-director + editor (variants), publisher (Studio, owner haan ke baad).
- **Mehnat:** S–M.
- **Jeet:** YouTube jo winner bataye (watch time share). Lakshya: CTR 2.1% → 3%+. Padho: 7 din, test khatam hone par. Agar Studio mein "Test & compare" nahi dikhta: ek hafte B lagao, 7 din padho, phir faisla.

### A5. Pehle 30 second ke niyam (agli film se)
- **Kya:** Scripter ke liye 5 niyam:
  1. 0–10 sec: title ka **wahi sawaal** bolo aur dikhao (thumbnail wale do chehre). "Confirm the click."
  2. Shloka hook ke **baad** aaye (10–25 sec ke beech), pehle nahi. Shloka zaroori rahega (rule 45).
  3. "Pichhli katha" line pehle minute se bahar: ya hata do, ya 3–4 minute baad ek chhoti line. Naye darshak ko film akeli poori lagni chahiye.
  4. 30 sec ke andar ek **bada sawaal** jo film ke ant mein khule (bookend), aur ek chhota sawaal jo 2–3 min par khule.
  5. Pehle minute mein "jagah. samay." wale chhote tukde 2 se zyada nahi.
- **Kyon:** Avg view 2:02 (19%); har film mein title ka sawaal 31–44 sec par aata hai; "pichhli katha" 48–54 sec par.
- **Kaun:** scripter (script-auditor check kare).
- **Mehnat:** M. **Owner ki haan zaroori** — rule 29/45 (shloka pehle) aur 42 (hook → pichhli katha) badalte hain.
- **Jeet:** agli film par Studio retention graph: 0:30 par ≥ 65% ruke (skill ka healthy level); avg view % 19% → 25%+. Padho 48 h aur 7 din.

### A6. Title ka vaada aakhir tak zinda rakho (beech ka re-hook)
- **Kya:** Title ka jawab film ke ant ke paas mile, ya beech mein ek naya bada "kyon" khule (40–60% par). Kumbhakarna mein jawab 3:15 par mil gaya tha; uske baad film ko kheenchne wala sawaal nahi.
- **Kyon:** Wahi 19% retention. Skill: "never close a loop without opening the next".
- **Kaun:** scripter.
- **Mehnat:** S (likhne mein), agli script se.
- **Jeet:** retention graph mein 40–60% par girawat kam; avg view % badhe. 7 din par padho. A5 ke saath ek hi film mein mat jodo — pehle A5, ek film baad A6 (ek variable).

### A7. 3 kam chali films ka re-packaging (sirf thumbnail, re-upload nahi)
- **Kya:** Ravana film → variant B (bade chehre, takraav, pehle se bana). Ram Setu → variant A ("तीन दिन की विनती", title se juda). Kumbhakarna → A1 wala naya. **Pehle hafte sirf thumbnail.** Title badalna (jaise Ravana: "Ravana's Heads Kept Growing Back. Then One Arrow…" — scripter pehle Valmiki se check kare) agle hafte, alag test.
- **Kyon:** Ravana 19 impressions / 8 views / 1 unique viewer in 120 h; Ram Setu 13 / 6 in 62 h. Lanka ne bhi 48 h par 5 views ke baad hi utha — to yeh films "khatam" nahi, bas packet kamzor hai.
- **Kaun:** visual-director + editor; publisher Studio mein. **Owner ki haan zaroori** (live video badalna).
- **Mehnat:** S.
- **Jeet:** 7 din par impressions aur CTR, pichhle 7 din se compare. Dhyaan: numbers abhi bahut chhote hain; 50 se kam impressions par CTR ka matlab nahi — "abhi pata nahi" bolenge.

### A8. Fixed din, fixed samay
- **Kya:** Film hafte mein **ek**, fixed din aur samay (sujhaav: Shanivaar 7 PM IST). Uske 3 Shorts agle 3 din (sab Related video ke saath, A2).
- **Kyon:** 14 Nov se 27 Nov tak 13 din mein 6 films — har nayi film pichhli ka dhyan baant leti hai, aur koi regular darshak nahi banta (0% regular). Samay abhi alag-alag: Ram Setu 18:30, Kumbhakarna 19:00, baaki ka samay likha nahi.
- **Kaun:** owner (faisla), publisher.
- **Mehnat:** S.
- **Jeet:** 3 hafte baad: returning viewers 0% se upar; har film ke pehle 48 h ke views pichhli film se zyada. Samay ka test baad mein (playbook section 3: ek slot, 2 hafte).

### A9. Community post (film ke agle din)
- **Kya:** Film ke 1 din baad ek poll: "Kumbhakarna sahi tha ya galat?" (2 option) + film link. Har hafte ek. Agar Community tab channel par na dikhe, to Short ke pinned comment mein wahi sawaal.
- **Kyon:** Subscribers ko yaad dilana; aaj kuch nahi hota. Shorts se +0 subscribers.
- **Kaun:** publisher (text owner approve kare).
- **Mehnat:** S.
- **Jeet:** 7 din par poll votes aur Community se film views (traffic source). Baseline 0.

### A10. Har film ke 48 h baad retention graph padhna (aadat)
- **Kya:** Manager har film ka retention graph 48 h aur 7 din par padhe: 0:30, 1:00, 2:00 par kitne % bache. Lanka ko baseline banao. Result agli script ke plan mein (rule 34).
- **Kyon:** Aaj kisi film ka graph log mein nahi. Bina graph sab andaza hai.
- **Kaun:** manager.
- **Mehnat:** S.
- **Jeet:** har film ka 0:30 / 1:00 / 2:00 number `stats/log.md` mein.

---

## Part 3 — Hafta-wise (ek hafte ek test)

| Hafta | Kya karna (setup + bug fix) | Ek test (sirf ek cheez) | Kya padhna (48 h / 7 din) |
|---|---|---|---|
| **Week 1** (29 Nov – 5 Dec) | A1 Kumbhakarna thumbnail; A2 Related video + pinned links; A3 playlist + end screens; A10 shuru | **Thumbnail:** A4 Lanka par Test & compare + A7 teen films ke naye thumbnail | CTR har film ka; Shorts se film views; end screen clicks |
| **Week 2** (6 – 12 Dec) | A8 fixed din/samay shuru; A9 pehla community poll | **Opening:** agli film A5 ke 5 niyam ke saath (owner haan ke baad) | Nayi film: 0:30 par % ruke, avg view %; Lanka se compare |
| **Week 3** (13 – 19 Dec) | Week 1 winner thumbnail style aage ke liye fix | **Title:** 3 kam films mein se ek par title badlo (ya A6 re-hook agli film mein) | CTR before/after; returning viewers; 3 hafte ka faisla: kya rakhna, kya chhodna |

Har hafte ke ant mein manager ek line likhe: kya jeeta, kya haara, kya pata nahi chala.

---

## Kya check nahi kiya
- Lanka film ka asli retention graph (kahan log chhodte hain) — audit andaze par hai.
- Studio mein kaunsa thumbnail sach mein laga hai (khaaskar Kumbhakarna).
- "Test & compare" aur title testing is channel par available hai ya nahi.
- Community tab channel par khula hai ya nahi.
- Playlists / end screens 14 Nov ke baad bane ya nahi.
- Ravana aur Lanka film ka publish samay (week08 mein nahi).
- Facebook numbers (is plan mein sirf YouTube).
- Instagram: skipped (owner).

---

## Decisions

**D1. Kumbhakarna thumbnail fix (A1)**
- [ ] Approve — Studio check karo, galat ho to naya lagao
- [ ] Change — main khud design bataunga
- [ ] Later
- Suggestion: ______

**D2. Shorts par Related video + pinned links theek (A2)**
- [ ] Approve
- [ ] Reject
- [ ] Later
- Suggestion: ______

**D3. Playlist "Ramayan Yuddh Kand" + end screens (A3)**
- [ ] Approve (naam yahi)
- [ ] Change — naam: ______
- [ ] Later
- Suggestion: ______

**D4. Lanka film par thumbnail Test & compare (A4)**
- [ ] Approve
- [ ] Change — sirf 2 variant
- [ ] Reject
- Suggestion: ______

**D5. 3 kam films ka sirf thumbnail badalna, re-upload nahi (A7)**
- [ ] Approve — teeno
- [ ] Change — sirf: Ravana / Ram Setu / Kumbhakarna
- [ ] Reject
- [ ] Later
- Suggestion: ______

**D6. Opening ke niyam: hook pehle, shloka baad mein, "pichhli katha" pehle minute se bahar (A5) — rules 29/42/45 badlenge**
- [ ] Approve — teeno badlaav agli film se
- [ ] Change — sirf shloka hook ke baad; "pichhli katha" jaisi hai
- [ ] Reject — opening jaisi hai waisi rahe
- [ ] Later
- Suggestion: ______

**D7. Hafte mein ek film, fixed din/samay (A8)**
- [ ] Approve — Shanivaar 7 PM IST
- [ ] Change — din/samay: ______
- [ ] Reject — abhi jaisa chal raha hai
- Suggestion: ______

**D8. Community poll har film ke agle din (A9)**
- [ ] Approve
- [ ] Reject
- [ ] Later
- Suggestion: ______

**D9. Yeh file**
- [ ] Mark reviewed
- [ ] Keep open
- Suggestion: ______
