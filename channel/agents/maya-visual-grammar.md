# Maya visual grammar: what the screen shows for each kind of line

Owner, 2026-11-18: make our agents work like Maya Effects. Built by watching the Ravana film (`i60jgkHo4D0`, 596k views, 4.1x channel median) line by line against its Hindi captions (Kailash scene 3:45-4:35, death scene 8:45-10:00; frame sheets in the 2026-11-18 study) plus the earlier frame study of all 31 videos. Use it in the visual director's plan and the editor's build. We copy the **grammar**, never their drawings.
**v2, 2026-11-28 (owner: redo the study on the whole channel):** checked against all 51 videos, 2,497 lines timed by local whisper and coded by eye, 3 frames per line. Full catalogue with counts, timing rules and evidence: `channel/creative/maya-study-2026-11-28/visual-catalogue.md`; per video line tables: `.../visual/<id>.md`.

## The core rule: one line, one visual beat
Every narrated line gets its own visual beat. A beat is NOT always a hard cut: it can be a camera push, a new element appearing, an orb opening, a character moving, light changing. A 50-second scene had ~18 beats and only a few true cuts. Never hold the same picture across two lines with nothing new.
**Measured (v2):** picture changes 10 a minute in films, 18 in Shorts; hard cuts only 0.45 / 1.5 a minute. 92% of film lines and 89% of Short lines show **literally** what the words say. The allowed exceptions to "something new every line" are quiet lines: grief, silence, a held question, a diagram being explained (28% of film lines, 17% of Short lines have no change). Do not let quiet stretches run long: the slow explainers with half their lines unchanged all sit at or under the channel median.

## Timing rules (v2, measured)
1. **Change on the breath.** Put the picture change in the pause between lines, landing as the new line starts (Shorts: 63% of lines after a pause > 0.6 s start with a change; films 35%).
2. **The verb moves the puppet.** ACT (the figure does what the line says) is the top type in Shorts (38%) and tied first in films (31%). The move starts on the verb.
3. **Loud lines get one big move, not many cuts.** Intense lines carry double the motion but fewer separate changes: a push, a shake, a blast, then hold.
4. **Name later, obscured first.** In hooks, an unnamed person is shown obscured before the narration names them (the only place LEAD timing is used). Maya uses a black silhouette; **ours (PRINCIPLES 51): the full puppet stays visible, dimmed and cooled to about 70% brightness, back-lit or half in shadow, never a flat-colour fill**; full light comes on the name.
5. **The answer returns to the opening picture.** When the hook's question is answered, the first scene or symbol comes back.
6. **One home picture per Short.** A door, a lake, twin thrones, a moon window: it returns 2-4 times and carries the meaning.
7. **Do, don't talk.** Top-third Shorts: 52% of lines show action, 24% two-shots; bottom third: 30% action, 41% two-shots. When a line can be shown as a deed, show the deed.
8. **Last line = curtains.** Every film and 31 of 35 Shorts end with curtains closing on the final image or cast; in Shorts the curtain close is the outro.

## Line type → what the screen shows
| Line type (script) | Example shape | What Maya shows | Leela tool |
|---|---|---|---|
| A feeling in a face ("X की आंखें जल उठीं", "शिव मुस्कुराए") | emotion verb | **close-up** of that face; the expression changes on the word | camera push to the head, `mood` change |
| A curse, prophecy, threat about the future | "तेरी लंका जलाएंगे…" | **vision orb**: a glowing red/gold circle next to the speaker showing the future event in silhouette | `Orb` (`Set.tsx`) with a mini scene inside |
| A memory, a gift from long ago, a backstory reference | "वही बाण जो कभी अगस्त्य ने दिया था" | **memory orb** beside the present scene with the old moment (the giver and the gift) | `Orb` with sepia tint |
| A wish, a plan, an unfulfilled dream | "मैं स्वर्ग तक सीढ़ी बनाना चाहता था" | **dream orb** showing the wish (a stairway into the sky) | `Orb` |
| Payoff of an earlier curse or promise | "अनरण्य का श्राप पूरा हुआ" | **medallions**: small round icons of each earlier curse/promise light up around the character | `Orb` small, several, in a ring |
| A number ("20 भुजाएं", "100 बार", "24,000 श्लोक") | number as a punch | the number is **made visible**: push in on twenty arms, a counter of heads regrowing, verses filling the sky | camera push + repeat/count animation |
| Scale or power ("बस अंगूठा ज़रा सा दबाया") | small act, huge result | **macro insert** of the tiny act (a giant toe pressing down), then the wide result | extreme close-up shot of a prop/foot |
| A scream, a blast, a roar | "उसकी चीख से…" | **shockwave rings** from the character, screen shake | ring animation + shake |
| Abstract cosmic phrase ("तीनों लोक", "ब्रह्मांड") | big idea | a **literal diorama**: three stacked worlds (heaven clouds, earth huts, nagas below) | dedicated small set |
| Time passing ("हज़ार बरस तक") | duration | **sun and moon arc** across the sky, seasons change | sun/moon props moving |
| Chant, stuti, verse | shloka / hymn | **floating Devanagari words** drift in the sky around the scene; the shloka card with English meaning | text layer + shloka card |
| Source citation ("वाल्मीकि कहते हैं…") | the text speaks | **the author as a scene**: Valmiki writing at his hut with the event in an orb | sage preset + orb |
| Folk / later telling ("पीढ़ियों से सुनाई जाने वाली कथा कहती है") | tradition | **village storytellers** around a fire telling it | crowd presets + fire |
| Movement words ("सिरहाने खड़े हुए… फिर चरणों में आए") | blocking | the character **does exactly that move** on the words | walk/turn on line timing |
| An order or speech by a character | "जाओ, सीख लो" | **two-shot**, speaker gestures toward the target, mouth moves | `talk`, point/hand pose |
| Death, silence, grief | "रावण गिरा।", "रावण चुप रहा।" | **slow, still, low light**: the figure falls/lies, camera stops, dust floats, music drops | `grief` theme, spotlight |
| Place or time fragment ("कैलाश।", "सालों बाद।") | scene opener | **establishing wide** of the new set, slow pan | set + theme change |
| Mystery or question to the viewer | chapter-end question | **hold on the key face or object**, slight push, then cut on the answer | push + hold |
| (v2) Hook claim about someone not yet named | "एक ऋषि ने भगवान को लात मारी" | Maya: **silhouette** on a cream glow, held over the claims; name and colour come later | ours: full puppet **dimmed ~70%**, cooled, back-glow behind it (PRINCIPLES 51); full light on the name |
| (v2) Cost list in the hook | four costs in a row | **one new picture per cost**, in order (4 pictures in 14 s) | 3-4 s per item |
| (v2) Killing, war, cruelty | "बाण चला…", the brawl | Maya: **shadow-play screen** (black puppets on a lit cloth) | ours: same cloth-screen set, puppets **dimmed and cooled, still fully drawn** (PRINCIPLES 51); keep the violence off-frame or behind the cloth |
| (v2) Same soul in a new life | "त्रेता में वही लक्ष्मण बने" | **dissolve** from one figure into the next on the same spot | crossfade in place |
| (v2) Two figures easy to mix up | brothers, demon pairs | a **colour tag** kept the whole video (white vs green hood; purple vs blue) | fixed palette per character |
| (v2) A journey | "अयोध्या से लंका तक" | **map with a glowing route**, the camera flies to each place label as it is said; kanda names as small cards | map set + route line |
| (v2) A backstory told inside the story | "सभा में ऋषि ने कथा सुनाई" | **frame story**: return to the same lamp-lit circle or fire hall each time a flashback ends | fixed frame set |
| (v2) Shape change | Vishnu becomes Mohini | **transform on screen** (TRANS) | morph / glow swap |
| (v2) The hook's question is answered | the payoff line | the **opening scene or symbol returns** | reuse the hook set |

## Frame and look rules seen in every scene
- **Stage flats in layers**: sky, hanging clouds/sun on strings, far mountains or city line-art, mid props (huts, trees with red fruit, flags), ground band, characters. 3-4 depth layers always.
- **Warm back-glow** on every character and orb; floating dust; vignette; grain. Night scenes stay warm-brown, not black.
- **Characters are big**: the hero fills 40-70% of frame height in most shots; wide shots are short.
- **Subtitles**: one short English phrase at a time, small caps, one key word coloured.
- **(v2) Mix of picture types to aim for** (share of lines, Maya films / Shorts): action 31/38%, two-shot 31/34%, symbol 19/20%, establishing wide 18/19%, close-up 14/20%, silhouette 9/14% (ours: dimmed puppet, PRINCIPLES 51), crowd 8/7%, verse/title text 7/5%, cosmic diorama 6/4%, macro insert 6/7%, orbs 6/4%, shock 4/4%, curtains/stage 3/9%, grief 3/3%, time arc 3/4%, count 2/3%, medallions 2/1%, map 1/4%.
- **Opening**: closed stage → curtains open → shloka text at the top with English gloss → push into the scene. **Ending**: a shloka card over the opening tableau (callback), then curtains close on the channel name. (Ours: frame 0 must already show the characters — PRINCIPLES 43 — so we open on the scene, not on closed curtains. Films from the Ravana's Curses film on (owner, 2026-11-28): open on the hook scene; the shloka card comes after the hook, not first.)
