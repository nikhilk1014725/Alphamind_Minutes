# Visual upgrade plan: characters aur background, 2026-11-12

Status: **Needs a decision.** Sirf plan. Koi code nahi badla.
Goal (owner): hamare characters aur background Maya Effects se acche hon. Maya se *motivation* lo, copy mat karo.

## Maine kya dekha, kya nahi
- **Dekha:** Maya ki film (Ravana, 11:43) ke 6 still: 0:03, 1:50, 3:10, 4:20, 6:40, 9:00 ke aas-paas. Aur ek Short ka ek frame (Ayodhya, `kXiI9RG65YY`). Hamare #32 aur #33 ki contact sheets.
- **Nahi dekha:** movement, camera ki speed, awaaz, edit ki gati. Sirf 7 still. Isliye "motion" wala hissa meri soch hai, unka saboot nahi.

## Maya ka look (stills se)
| Cheez | Maya me kya dikha |
|---|---|
| Stage | Film me lal makhmal ke parde, sunehri jhalar, side ka khamba, lakdi ka frame. Yaani asli puppet theatre ka stage. Short me parde nahi, seedha vertical scene. |
| Rang | Gehra bhura / sepia andhera, sone jaisa glow, thoda lal aur teal. Kuch bhi sapat chamakdar nahi. |
| Roshni | Characters ke aas-paas halka glow, kone gehre (vignette), hawa me sunehri dhool aur taare, ek gol "roshni ka bubble" jisme doosre characters (flashback) dikhte hain. |
| Puppets | Sapaat cutout, jodon wale haath-pair. Kapdon par naksh (pattern). Ravana ke 10 sir mukut ke saath pankhe ki tarah. Rishi ki safed daadhi. |
| Background | 3 se 4 parat: door ke pahad, beech me ghar ya pedh (chamakte laal phal), aage diye jaise lampe. Aasman me dori se latke naksh wale baadal aur sooraj ki thali. Hindi labels scene ke andar likhe (jaise jagah ke naam). |
| Text | Chhota subtitle neeche. Bada caption tablet nahi. |
| Scene | Ek scene me kaafi der rukti hai, kai beats ek hi stage par (inferred: stills ek hi set ke andar badalte dikhe). |

## Hamara abhi ka look (#32, #33 contact sheet)
- Chamakdar flat vector. Har video ka sunset aasman ek jaisa (pink-orange).
- **Har script line ek naya card.** #33 me 13 card + end card, #32 me 17 + end card. Slideshow jaisa.
- Characters seedhe khade, kam harkat. Chehre bhaav dikhate hain (rule 19), par jodon ki harkat nahi.
- Bada caption tablet + phool wala border har card par.
- Sirf 1080x1920. 16:9 ka koi composition nahi.

## Fark ek line me
Maya: **ek andhere theatre ka stage, jisme puppets chalte hain.** Hum: **chamakte cards ki ek reel.** Yeh rang badalne se nahi sudhrega. Structure badalna hoga.

## Hamari direction: "Chhaya Mandap" (kaam ka naam, owner badal sakta hai)
Idea: ek mandir ke aangan jaisa raat ka stage. Sone aur diye ki roshni. Chamde ke puppet jaise cutouts, par **hamare apne design**.
**Rule (CLAUDE.md, 2026-11-05):** Maya ke characters, poses ya watermark kabhi copy nahi. Tholu Bommalata (Andhra ki chamde ki kathputli kala) ek purani virasat hai, uska style le sakte hain. Unke specific character designs nahi. Har naya character apni silhouette se pehchana jaaye.

### 1. Stage (ek shared wrapper)
- Ek `Stage` component: 16:9 me parde + jhalar + frame. 9:16 Short me sirf andar ka scene (parde hata do), camera usi set ka tall crop leta hai. Ek hi set, do shape. Naya set dobara nahi banega.
- Chapter badalne par parda khulta/band hota hai (transition).

### 2. Puppet rig (characters)
- Har character ke hisse alag: sar, dhad, upar-haath, neeche-haath, jaangh, pindli, mukut/gehne. Har joint par ghumav (pivot).
- Chamde jaisa: halke chhed wale naksh (perforation dots), bold kali outline, andar se garam roshni (translucent).
- Har character ki ek pehchaan: ek rang + ek silhouette (mukut, daadhi, dhanush, gada). Thumbnail size par bhi pehchaano.
- Chehra: bade almond aankhein, bhaav (rule 19 pehle se). Kuch aur: bhauhein ke 5 angle, aankh jhapakna, **bolte waqt munh awaaz ke hisaab se** (audio amplitude se).
- Harkat (Remotion `spring`/`interpolate` se): saans, haath jhulna, chalna (4 pose cycle), dhanush kheenchna, jhukna, haath jodna (mudra).
- Character list: abhi `ram, lakshman, sita, surp, ravan, minister` + #30 se #33 ke naye (Draupadi, Ekalavya, Drona, Dhritarashtra...). Pehle 3 ka rig banao, baaki unhi ke parts se.

### 3. Background sets (library)
Har set ke 3 parat (door/beech/aage) + roshni ka preset.
| Set | Kahaani jahan chahiye |
|---|---|
| Ayodhya sabha / mahal | Ramayan, Mahabharat ki sabha |
| Van (Dandaka) | Vanvaas |
| Kutiya / ashram | Panchavati, Drona ka ashram |
| Lanka (sone ka nagar) | Ravan |
| Parvat / Kailash | Shiv, tapasya |
| Yuddh bhoomi (Kurukshetra) | Mahabharat |
| Nadi ghat | Ganga, yamuna |
| Raat ka aasman | sab |
| Chita / agni | antim sanskar, yagya |
| Vaikuntha / swarg | dev ki sabha |
Roshni presets: bhor, dopahar, sandhya, raat, aag ki roshni.
Pehle 4 banao: sabha, van, kutiya, raat ka aasman. Baaki jab kahani maange.

### 4. Effects (har cheez ek component)
- Sunehri dhool aur taare (seeded random, har render me same).
- Diye ki lau ka flicker, chamak (bloom) lampe par.
- Pichhe se aati roshni ki kirnein (god-rays).
- Dori par latke naksh wale baadal, halke jhoolte.
- Vignette, halka grain.
- Roshni ka gol bubble flashback ke liye.
- Aag, angaare, dhuan.
- Zameen par parchhai.

### 5. Camera
- Dheere push-in, pan, parallax (door ki parat kam, aage ki parat zyada hilti hai). `CAMS` pehle se hai, usse badhao.
- Ek scene me kai beats. Card badalna ab "cut" nahi, camera aur characters ki harkat.

### 6. Text
- Subtitle chhota, neeche. Hindi labels scene ke andar (jagah ke naam, shlok ki line diye ke paas).
- Hamara caption tablet aur phool wala border hatao (Decision 3).

## Speed ka sawal (16 GB Mac)
- Glow (blur filter) mehnga hai. Film: 11 min x 30 fps = **19,800 frames**.
- Maine render ki speed napi nahi. Isliye **7f speed test pehle**: 10 s ka scene, sec/frame napo. Phir tay karo kaun sa effect rakhein.
- Ek baar me ek heavy render (PRINCIPLES rule 8). Film chapters me render ho, taaki beech me ruke to wahin se chale.
- Agar bahut dheema nikla: blur ko pehle se banakar image ki tarah lagao (glow sprite), live filter nahi.

## Build order (CP7 ke andar)
1. **7a** Style bible (rang, roshni, naksh) + ek hero still: Ravan ka darbaar jaisa koi scene, **hamare apne characters** se. Owner dekhe.
2. **7b** Rig + 3 characters.
3. **7c** 4 sets.
4. **7d** Effects.
5. **7e** Camera + parda transition.
6. **7f** Speed test.
7. **7g** 30 s pilot scene, 16:9 aur 9:16.

## Jo main nahi kar saka
- Maya ke motion ko dekhna. Sirf 7 still.
- Unke character designs ko "copy na karna" check karna: yeh tab hoga jab hamara hero still bane, aur owner dono ko saath rakh kar dekhe.
- Hamare rig me Person.tsx ke 682 lines padhna. Maine sirf file ka size aur README dekha. Rig banane se pehle Person.tsx padhna hoga, taaki naye parts purane se jud sake.

## Decisions
1. **Direction "Chhaya Mandap" (andhera stage, sunehri glow, chamde jaisa):** Approve / Change (batao kya) / Reject / Later. Suggestion: ____
2. **Pehle kya banayein:** Hero still (7a) pehle, phir baaki / Speed test (7f) pehle / Dono saath. Suggestion: ____
3. **Hamara caption tablet aur phool border:** Hata do / Rakho (sirf Shorts par) / Later. Suggestion: ____
4. **Purane #29 se #33 ke videos naye look me dobara banayein:** Nahi, aage ke naye hi / Sirf #33 / Sab / Later. Suggestion: ____
5. **Yeh file:** Mark reviewed / Keep open. Suggestion: ____
