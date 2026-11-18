# Maya visual grammar: what the screen shows for each kind of line

Owner, 2026-11-18: make our agents work like Maya Effects. Built by watching the Ravana film (`i60jgkHo4D0`, 596k views, 4.1x channel median) line by line against its Hindi captions (Kailash scene 3:45-4:35, death scene 8:45-10:00; frame sheets in the 2026-11-18 study) plus the earlier frame study of all 31 videos. Use it in the visual director's plan and the editor's build. We copy the **grammar**, never their drawings.

## The core rule: one line, one visual beat
Every narrated line (2.5-5 s) gets its own visual beat. A beat is NOT always a hard cut: it can be a camera push, a new element appearing, an orb opening, a character moving, light changing. A 50-second scene had ~18 beats and only a few true cuts. Never hold the same picture across two lines with nothing new.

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

## Frame and look rules seen in every scene
- **Stage flats in layers**: sky, hanging clouds/sun on strings, far mountains or city line-art, mid props (huts, trees with red fruit, flags), ground band, characters. 3-4 depth layers always.
- **Warm back-glow** on every character and orb; floating dust; vignette; grain. Night scenes stay warm-brown, not black.
- **Characters are big**: the hero fills 40-70% of frame height in most shots; wide shots are short.
- **Subtitles**: one short English phrase at a time, small caps, one key word coloured.
- **Opening**: closed stage → curtains open → shloka text at the top with English gloss → push into the scene. **Ending**: a shloka card over the opening tableau (callback), then curtains close on the channel name. (Ours: frame 0 must already show the characters — PRINCIPLES 43 — so we open on the scene, not on closed curtains.)
