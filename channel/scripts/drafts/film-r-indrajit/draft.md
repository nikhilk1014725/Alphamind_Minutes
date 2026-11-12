# Film draft: R-Indrajit, Lakshman and Indrajit (Meghnad) at Nikumbhila, id `film-r-indrajit`

Status: draft for the script auditor. Written 2026-11-12 by the Scripter. Kind: `film`. Epic: Ramayana (Valmiki, Yuddha Kanda; birth, name and boon from the Uttara Kanda). Nothing is voiced, built or posted.
Only the Scripter wrote this file. Written to `channel/agents/viral-style-guide.md` (the owner's engagement rules) and `channel/agents/scripter.md`. The Karna draft (`film-m04-karna`) was read once as the example NOT to follow; the reference transcript was studied for craft only (cold open at the end, one question, short hit lines, planted seeds, a villain made human, a loop that closes). No word, order of events or picture idea comes from it, and the story is a different one.

## 1. Title, numbers, voice
- **Title (English | Devanagari):** How One Unfinished Fire Killed Indrajit | एक अधूरी आहुति, और इंद्रजीत का अंत
  - Why: the answer to the question in the first 25 seconds is a fire left unfinished (Valmiki 6.85.14: he can be killed by an enemy who strikes him before the oblation is offered). One line, true to the text, no clickbait. `title.py` on the English half: 39 characters, score 90/100 (only 'no number' flagged; a name is in it). Alternative B in the Decisions: `Lakshman Killed the Man No God Could | जिसे कोई देवता नहीं मार सका, उसे लक्ष्मण ने मारा`.
- **Kind:** film. **Chapters:** 14 (each between 30 s and 86 s by estimate; rule is 20 to 90 s).
- **Lines:** 168. **Hindi words (`say`):** 1220. **English words (`cap`):** 1300. **Median words per line:** 7 (mean 7.26; longest line 14 words). **One-to-three-word hit lines:** 15.
- **Estimated spoken length:** about 637 s (10:37), honest range 586 to 697 s (9:46 to 11:37). Target 600 to 660 s. Film rule 480 to 720 s.
- **How I estimated it (no voice was run, per my hard limits):** same model as the Karna draft (calibrated there on Edge Madhur at -8 percent and -4 Hz, 74 words in 38.1 s): 0.47 s per word + 0.22 s gap after every line (+0.20 after a question) + 0.12 s per comma or colon + 0.35 s lead-in + 0.12 s per chapter change; a line never counts under 0.65 s. New for styles: the `tools/build_voice.py` style table slows or speeds the rate, so I multiply the word time by 1.21 (dread), 1.15 (whisper), 1.12 (hush), 1.07 (punch), 0.96 (roar). `pause_after` replaces the default gap. The range uses 0.43 to 0.52 s a word. **After the voice build, if the film runs over 660 s cut the 'Trim' lines in section 6; if it runs under 600 s add the 'Add back' lines. Check one chapter first (chapter 6 or 13 is typical) before building the whole voice.**
- **Voice:** `hi-IN-MadhurNeural`, `EDGE_BASE_RATE=-8`, `EDGE_PITCH=-4` (as in the Karna pilot). Voice JSON field: `"voice": {"engine": "edge", "name": "hi-IN-MadhurNeural"}`. Each line may carry `"style"` (dread, whisper, roar, hush, punch) and `"pause_after"` (seconds); both are in the tables below and are used as the viral guide asks: dread 6 lines and whisper 2 (8 together; the guide says 4 to 8), roar 4, hush 5, punch 6; no style runs over two lines.
- **Writing choices for the voice:** every line is one or two short sentences so each cue is a clean subtitle; numbers are written as words; no Latin letters or digits in `say`; no '!'; commas where a breath goes; speeches are close paraphrase of the text and carry no quotation marks; hit lines (one to three words) land the numbers and names.

## 2. Three hooks (three different types). Picked: **Hook A**
### Hook A: question, cold open at the END of the story (guide rule 1)  **<-- PICKED for the film**
| say | cap | style |
|---|---|---|
| निकुंभिला का मैदान। | The ground at Nikumbhila. | dread |
| कवच पहने एक योद्धा धरती पर पड़ा है। | A warrior in armour lies on the earth. |  |
| धनुष टूटा हुआ। | His bow is broken. | punch |
| सिर धड़ से अलग है। कुंडल अब भी चमक रहे हैं। | His head lies apart. The earrings still shine. |  |
| यह वही था, जिसने इंद्र को हराया था। | This was the man who had defeated Indra. |  |
| जिसे कोई देवता नहीं मार सका। | The one no god could kill. |  |
| फिर एक इंसान ने उसे कैसे गिरा दिया? | How, then, did a mere man bring him down? |  |
| जवाब एक अधूरी आग में छिपा है। | The answer lies hidden in an unfinished fire. | whisper |
- The question is line 01.07 and ends at about 0:24 (inside the 25 s the guide allows). It is asked about the last image (the fallen warrior in the grove), with no spoiler: the answer is promised in one line (01.08) and is delivered in the last 60 seconds (chapter 14, lines 14.11 to 14.14). Source for the opening image: 6.90.73 to 76.

### Hook B: claim
| say | cap |
|---|---|
| जिसने इंद्र को बाँधा था, उसे एक अधूरी आग ने हरा दिया। | The man who bound Indra was beaten by an unfinished fire. |
| यह इंद्रजीत की कहानी है, रावण के बेटे की। | This is the story of Indrajit, Ravana's son. |
- Source for the claim: Uttara Kanda (Dutt XXXIV to XXXV: Indra bound), Yuddha Kanda 6.85.14 and 6.86.14 (the unfinished rite). Used as the base of Short 1 in `shorts.md` (shortened).

### Hook C: twist, number first
| say | cap |
|---|---|
| एक ही शाम में सत्तासठ करोड़ वानर गिर पड़े। राम भी। लक्ष्मण भी। | In one evening sixty-seven crore monkeys fell. Rama too. Lakshman too. |
| और यह सब एक ही आदमी ने किया था। | And one man had done all of it. |
- Source for the claim: 6.74.12 (the number, in the last part of the day), 6.73.66 to 73 (Rama and Lakshman fall unconscious).

Why A: the guide says to open on the story's last or darkest image and ask one question. A states the question by 0:21 and the other two hooks are kept for the Shorts (Short 1 uses B's claim, Short 2 a shock image that turns into a twist, Short 3 a question about the arrow), so the film and the three Shorts open four different ways.

## 3. Chapters at a glance (times are estimates; replace from `timeline.json` after the voice build)
| # | Start (est.) | Length (est.) | Chapter `हिंदी \| English` | Lines | Hindi words | Beats |
|---|---|---|---|---|---|---|
| 1 | 0:00 | 30 s | निकुंभिला का सन्नाटा \| The Silence at Nikumbhila | 8 | 54 | 1 |
| 2 | 0:30 | 35 s | बादल की गरज \| The Cry Like Thunder | 11 | 67 | 2 |
| 3 | 1:05 | 41 s | वरदान की शर्त \| The Catch in the Boon | 11 | 80 | 1 |
| 4 | 1:46 | 47 s | नाग-पाश \| The Serpent Net | 13 | 92 | 2 |
| 5 | 2:33 | 32 s | गरुड़ की चेतावनी \| Garuda's Warning | 9 | 63 | 1 |
| 6 | 3:06 | 43 s | बेटे का वचन \| A Son's Promise | 11 | 84 | 2 |
| 7 | 3:48 | 44 s | ब्रह्मास्त्र की रात \| The Night of the Brahma Weapon | 15 | 84 | 1 |
| 8 | 4:32 | 41 s | सीता का झूठा वध \| The Killing That Never Happened | 13 | 79 | 2 |
| 9 | 5:14 | 33 s | राम गिर पड़े \| Rama Falls | 10 | 61 | 1 |
| 10 | 5:46 | 47 s | विभीषण का भेद \| Vibhishana's Secret | 11 | 93 | 1 |
| 11 | 6:34 | 36 s | लक्ष्मण का वचन \| Lakshman's Promise | 8 | 72 | 1 |
| 12 | 7:10 | 59 s | अधूरी आग \| The Unfinished Fire | 14 | 114 | 2 |
| 13 | 8:09 | 86 s | आख़िरी बाण \| The Last Arrow | 20 | 156 | 2 |
| 14 | 9:36 | 62 s | बेटा, भाई और पिता \| A Son, a Brother, a Father | 14 | 121 | 1 |

## 4. Script, chapter by chapter
Format: `ID | beat | say (Hindi, for the voice) | cap (English subtitle, 18 words or fewer) | style | pause_after (s)`. ID = chapter.line. A beat is a threat, a loss or a twist (B01 to B20, see section 10). Stage notes use only what exists in `studio/src/stage/` (puppet kinds king, queen, sage, warrior; sets sabha, arena and river; the Altar and Flame props, Rings, People silhouettes, Particles, Umbrella, Fan, Pot, Arrow, Rope, Gate, HangIcon, Tear, Glint; poses rest, namaste, point, plead, guard, heart, cheer, open, folded, stiff, up, draw, slap, fists, hug; moods neutral, angry, sad, wonder, smile, smirk, fear; looks such as kundal, kavach, crown, brow, width; grade g0 to g6) and mark anything else NEW. **Persistent picture for the refrain 'आहुति पूरी होने तक': the small altar flame, shot close and from the same angle every time the phrase is said (03.10, 06.08, 10.06, 12.06, 14.12). In stage notes, L03 means line 03 of that chapter.**
**Cast (own designs; they differ by silhouette, dress and face, not only colour):** Indrajit = warrior, dark cloth with a gold edge, kundal and kavach, long hair, no beard, brow 1.7, a bow in hand; Lakshman = warrior, forest-green dhoti, kavach, bun, no beard, brow 1.2; Rama = king puppet, teal, no crown, calm face; Hanuman = NEW vanara outline (a wide warrior with a tail and a mace); Vibhishana = sage kind, pale blue, a small crown; Ravana = king kind, wide, a ten-crest crown (NEW crest row); Brahma = sage kind with glow and a lotus HangIcon; Sita = queen kind, plain grey cloth; Garuda = NEW paper-cut bird, three wing frames; armies and monkeys = faceless silhouettes with tails (People).
**Sound and picture plan for the editor (guide section 5):** on every dread line, a slower camera push, a darker grade (g6), a sound ring, and the puppets stop moving; on every roar line, a hard cut, a shake and a flash; before the three biggest turns (the question 01.08, the arrow 13.13, the kill 13.20) the curtains close for the length of the `pause_after` gap and the music stops; music is a low drone under dread (tools/make_music.py), a single drum on the one-to-three-word hit lines (tools/make_sfx.py), silence on the three gaps. The first frame and the thumbnail show the helmet with the glint of the kundal on the dark ground, with the question, not the cast.

### Chapter 1: निकुंभिला का सन्नाटा | The Silence at Nikumbhila   (est. 0:00)
- **Stage note:** Set: dark grove clearing at Nikumbhila, VOID with a few tree trunks (NEW grove set; fallback: sabha-night floor, no columns). Grade g6, one cold rim light, no sun. Props: a small ALTAR with NO flame (cold), a bow lying broken (two pieces), a helmet on the ground with one big kundal catching a single glint (no body shown below the neck; no blood: the first view is the glint). Puppets: warrior silhouette lying flat (Indrajit, kavach, back to camera). Camera: very slow push from the altar to the glint; hold. L05 to L07 (the question): cut to a wide of the same ground, curtains half drawn. Sound: wind drone, then silence on L07; a single low drum on L03 (punch). L08 whisper, then curtains close for 1.5 s (breath gap). This frame is also the thumbnail and the Short covers.
- **Facts and source:** Valmiki, Yuddha Kanda 6.90.73 to 6.90.78 (numbering as at valmikiramayan.net; other editions differ by a sarga or two): the Aindra arrow cuts off the head, which 'still wears its earrings and head-protector' (6.90.74), lies on the ground gleaming like gold (6.90.75); the body falls wearing armour and with its bow shattered (6.90.76). That he conquered Indra: 6.45.22 and 6.86.33, 6.92.3. 'No god could kill him': 6.84.14 (once the rite is done he is difficult to overcome even for the gods led by Indra) and 6.85.14 to 15 (the condition). The answer in 'an unfinished fire': 6.84.19 and 6.85.14. 'Mere man' = Lakshman, a human prince. Not in the text: any silence after the fall (stage reading; the text next has a victory shout, 6.90.78).

| ID | beat | say | cap | style | pause_after |
|---|---|---|---|---|---|
| 01.01 | B01 | निकुंभिला का मैदान। | The ground at Nikumbhila. | dread |  |
| 01.02 |  | कवच पहने एक योद्धा धरती पर पड़ा है। | A warrior in armour lies on the earth. |  |  |
| 01.03 |  | धनुष टूटा हुआ। | His bow is broken. | punch |  |
| 01.04 |  | सिर धड़ से अलग है। कुंडल अब भी चमक रहे हैं। | His head lies apart. The earrings still shine. |  |  |
| 01.05 |  | यह वही था, जिसने इंद्र को हराया था। | This was the man who had defeated Indra. |  |  |
| 01.06 |  | जिसे कोई देवता नहीं मार सका। | The one no god could kill. |  |  |
| 01.07 |  | फिर एक इंसान ने उसे कैसे गिरा दिया? | How, then, did a mere man bring him down? |  |  |
| 01.08 |  | जवाब एक अधूरी आग में छिपा है। | The answer lies hidden in an unfinished fire. | whisper | 1.5 |

### Chapter 2: बादल की गरज | The Cry Like Thunder   (est. 0:30)
- **Stage note:** Set: SAB (sabha night) for Lanka (lamps, hangings); then VOID with moving ink-cloud shapes for the war in the sky (HangingCloud). Puppets: queen (Mandodari, small, holding a bundle) and king (Ravana, laughing, hands raised) for the birth; warrior (Indrajit, young, kundal and kavach, dark cloth, long hair, brow 1.7); king puppet with glow (Indra) on a white elephant icon (NEW: Airavat as a paper-cut icon); sage with glow (Brahma, cream cloth, lotus HangIcon above). Moods: Lanka fearful on L03 (crowd silhouettes flinch). FX: Rings on L02 (sound ring from the infant); screen darkens on L07 (grade pulls to g6 and the puppet fades out: invisible); arrows as thin gold lines from nowhere (Arrow props from off-screen); Rope props wrap Indra (L08). Pose: plead for Indra (bound), namaste is NOT used. L11 punch: the name INDRAJIT in Devanagari + English on a dark plate, 1.2 s (place-label rule 22). Camera: crane down into the sabha, then whip-cut at L02.
- **Facts and source:** Uttara Kanda, M. N. Dutt's English translation (Calcutta 1894, Project Gutenberg 62496): Section XII (Mandodari's son; his cry 'resembling the rumbling of clouds'; 'Lanka was petrified'; his father named him Meghanada); Section XXXIII to XXXIV (war with Indra: the quarters 'enshrouded with darkness by his illusory power'; 'invisible in the welkin'; 'hundreds of arrows'; Indra bound 'by virtue of illusion' and taken to the city); Section XXXV (the gods go to Lanka with Brahma; Brahma: 'he shall be celebrated in the world under the appellation of Indrajit'). The Uttara Kanda is widely held by scholars to be a later addition: the clause in 02.05 says 'शायद' (perhaps).

| ID | beat | say | cap | style | pause_after |
|---|---|---|---|---|---|
| 02.01 |  | रावण के घर एक बेटा जन्मा। | A son was born in Ravana's house. |  |  |
| 02.02 | B02 | पैदा होते ही वह बादल की तरह गरजा। | The moment he was born, he roared like a cloud. |  |  |
| 02.03 |  | पूरी लंका सहम गई। | All of Lanka went still with fear. |  |  |
| 02.04 |  | पिता ने नाम रखा, मेघनाद। | His father named him Meghnad, the cloud's thunder. |  |  |
| 02.05 |  | यह कथा उत्तरकांड की है, जो शायद बाद में जुड़ा। | This tale is from the Uttara Kanda, which may have been added later. |  |  |
| 02.06 |  | बड़ा होकर वह इंद्र से भिड़ गया। | Grown up, he went to war against Indra. |  |  |
| 02.07 |  | उसने आसमान में अँधेरा कर दिया, और अदृश्य हो गया। | He darkened the sky, and became invisible. |  |  |
| 02.08 | B03 | सैकड़ों बाण बरसे, और इंद्र बँध गया। | Hundreds of arrows fell, and Indra was bound. |  |  |
| 02.09 |  | ब्रह्मा स्वयं लंका आए। | Brahma himself came to Lanka. |  |  |
| 02.10 |  | उन्होंने उसे नया नाम दिया। | He gave him a new name. |  |  |
| 02.11 |  | इंद्रजीत। | Indrajit, the conqueror of Indra. | punch |  |

### Chapter 3: वरदान की शर्त | The Catch in the Boon   (est. 1:05)
- **Stage note:** Set: SAB, the same lamp-lit sabha but emptier: Brahma (sage, glow) on a raised seat, Indrajit (warrior, namaste then open) in front, Ravana (king) behind, Indra (king, bound, ropes) at the side. Props: ALTAR with a flame (the recurring object): the flame is HALF height for the whole chapter; on L04 (chariot) a paper-cut CHARIOT of fire rises from the flame (NEW prop: fire chariot, same paper-cut family as HangIcon). Camera: slow push from Brahma to Indrajit; at L06 (the catch) lights drop to g6 and the flame shrinks; hold the small flame in close shot. L10 (whisper, refrain): CUT TO the altar flame close shot (the refrain picture, same framing every time it is said). L11 punch: hard cut, one drum. Moods: Indrajit smirk on L04, neutral on L06 (does not flinch).
- **Facts and source:** Dutt, Uttara Kanda Section XXXV: Meghanada asks for immortality in return for freeing Indra; Brahma: 'There is none perfectly immortal on earth amongst created beings'; he then asks (1) 'May a chariot with horses rise up from fire when I shall offer sacrifices unto it', (2) 'be immortal as long as I shall remain on that car', (3) 'May I meet with destruction ... whenever I shall engage in fight without finishing my offerings unto fire'; Brahma: 'So be it'. In this text he asks for the catch himself; Valmiki Yuddha Kanda 6.85.14 to 15 instead says Brahma's boon ordained that manner of death, so 03.08 says 'in this text'. 6.84.14: once the rite is done he is hard to overcome even for the gods with Indra.

| ID | beat | say | cap | style | pause_after |
|---|---|---|---|---|---|
| 03.01 |  | इंद्र को छोड़ने के बदले, उसने अमरता माँगी। | In return for freeing Indra, he asked to never die. |  |  |
| 03.02 |  | ब्रह्मा बोले, अमर कोई नहीं होता। | Brahma said: no one is wholly deathless. |  |  |
| 03.03 |  | तब उसने कुछ और माँगा। | So he asked for something else. |  |  |
| 03.04 |  | वह आग में आहुति दे, तो आग से रथ और घोड़े निकलें। | When he made an offering to the fire, a chariot and horses would rise from it. |  |  |
| 03.05 |  | जब तक वह उस रथ पर रहे, कोई उसे मार न सके। | While he stayed on that chariot, no one could kill him. |  |  |
| 03.06 | B04 | पर एक शर्त थी। | But there was one condition. |  |  |
| 03.07 |  | अगर वह आहुति पूरी किए बिना लड़ने उतरे, तो वहीं मारा जाए। | If he went to fight before finishing the offering, he would die on the spot. |  |  |
| 03.08 |  | उत्तरकांड के इस पाठ में, यह शर्त उसने खुद माँगी थी। | In this text of the Uttara Kanda, he asked for that condition himself. |  |  |
| 03.09 |  | तो कमज़ोरी बस एक थी। | So he had one weakness, and only one. |  |  |
| 03.10 |  | आहुति पूरी होने तक। | Until the offering was complete. | whisper |  |
| 03.11 |  | तथास्तु। | So be it, said Brahma. | punch |  |

### Chapter 4: नाग-पाश | The Serpent Net   (est. 1:46)
- **Stage note:** Set: AKH at night (arena back with the lamps replaced by torch points; sky g6) as Lanka's battlefield; People silhouettes (monkeys and demons, with tails and without) in two blocks. Puppets: warrior (Angada, young, mace), warrior (Indrajit, dark cloth, kundal) on a chariot icon (NEW), warriors (Rama, teal; Lakshman, green dhoti; both with bows). L03: slow push, grade darker, the crowd shapes blur into one mass (friend and foe look the same). L04 to L05: Angada slap pose, a hit flash on the chariot icon, Indrajit leaves frame. L06 to L07 (hit lines): hard cut to black 0.5 s, then Indrajit returns as a dark silhouette only (no face, glow off). L08 roar: shake, flash, Rings from the silhouette. L09 to L10 dread: a net of thin lines (NEW prop: arrow net) drops over the two brothers; the lines turn into snake silhouettes (NEW: serpent arrows, paper-cut); camera push slows, all other puppets freeze. L11 to L12: both brothers fall (stiff then lean back; NEW fall pose); L12 punch: one drum, hold on Rama down. L13: Lakshman (fear mood, tear), the net gone, only the two on the ground.
- **Facts and source:** Yuddha Kanda 6.44.1 to 6.44.3 (sun sets; night battle; no telling friend from foe), 6.44.10 (dust blinds, noise deafens), 6.44.28 to 30 (Angada strikes Indrajit, charioteer and horses at once; Indrajit leaves the chariot and vanishes), 6.44.31 to 33 (gods and sages praise Angada; monkeys cheer), 6.44.35 (invisible again; 'brahma datta varo'), 6.44.37 (binds the brothers with a net of arrows); 6.45.10 to 11 (Sanskrit: 'even Indra is not able to see or approach me, how much less you two'); 6.45.20 ('not a finger's breadth' unpierced); 6.45.22 to 24 (Rama falls first); 6.45.25 (Lakshman loses hope for his life); 6.50.49 (the arrows were Kadru's venomous sons turned into arrows by Indrajit's sorcery). The Brahma weapon is not in this chapter (it is the second attack, ch07).

| ID | beat | say | cap | style | pause_after |
|---|---|---|---|---|---|
| 04.01 |  | फिर राम की सेना लंका के द्वार पर पहुँची। | Then Rama's army reached the gates of Lanka. |  |  |
| 04.02 |  | युद्ध सूरज ढलने के बाद भी चलता रहा। | The war went on after the sun had set. |  |  |
| 04.03 |  | अँधेरे में दोस्त और दुश्मन एक जैसे दिखने लगे। | In the dark, friend and foe looked the same. |  |  |
| 04.04 | B05 | तभी अंगद ने इंद्रजीत पर वार किया। | Then Angada struck at Indrajit. |  |  |
| 04.05 |  | इंद्रजीत रथ छोड़कर ग़ायब हो गया। | Indrajit left his chariot and vanished. |  |  |
| 04.06 |  | पर वह लौटा। | But he came back. |  |  |
| 04.07 |  | इस बार अदृश्य। | Unseen, this time. |  |  |
| 04.08 |  | मुझे इंद्र भी नहीं देख सकता, तुम दोनों की क्या बात। | He cried: not even Indra can see me. What chance have you two? | roar |  |
| 04.09 |  | फिर उसने बाणों का जाल बिछाया। | Then he spread a net of arrows. |  |  |
| 04.10 | B06 | वे बाण नहीं थे। वे साँप थे। | They were not arrows. They were snakes. | dread |  |
| 04.11 |  | उँगली भर जगह भी बिना घाव नहीं बची। | Not a finger's breadth of their bodies was left unwounded. |  |  |
| 04.12 |  | राम पहले गिरे। | Rama fell first. | punch |  |
| 04.13 |  | लक्ष्मण ने भाई को गिरते देखा, और जीने की आस छोड़ दी। | Lakshman saw his brother fall, and gave up hope of living himself. |  |  |

### Chapter 5: गरुड़ की चेतावनी | Garuda's Warning   (est. 2:33)
- **Stage note:** Set: RIV (river back, dawn param off) used as a night sea at the shore of Lanka; stars; curtains. Puppets: sage (Vibhishana, pale blue, small crown, tear), the two fallen brothers lying (NEW lying pose), Hanuman and Sugriva as silhouettes with tails (NEW vanara outline). FX: Dust and Particles 'rain' for the storm; HangingCloud; one Lightning on L02. L03 punch: GARUDA as a huge paper-cut bird crossing the full frame (NEW prop: bird cutout, three wing frames), warm light flooding the stage. L04: the serpent-arrows from ch04 peel off the brothers and flee as dark silhouettes. L05: Garuda's wing tip touches the two faces; Glint props on the wounds. L06 to L09: the camera slows; Garuda small in a corner, Rama and Lakshman standing; L07 to L09 a plain two-shot, Garuda's wing and warning (the warning is the plant for ch08, so keep the picture quiet and clear). Grade moves g6 to g5 on L05 (warmth) and back to g6 on L08.
- **Facts and source:** Yuddha Kanda 6.45.27 to 28 (the monkeys weep), 6.50 (Vibhishana grieves; storm 50.35; Garuda 50.36; serpents flee 50.37 and 50.49; Garuda touches their faces, wounds healed 50.38 to 40; 'I am your dearest friend Garuda' 50.46; 50.53 to 54, Sanskrit checked: 'All the demons by their very nature are treacherous fighters in battle ... you should not trust the demons in battle'; monkeys roar and advance 50.61 to 65).

| ID | beat | say | cap | style | pause_after |
|---|---|---|---|---|---|
| 05.01 |  | वानर रो पड़े, और विभीषण भी। | The monkeys wept, and Vibhishana too. |  |  |
| 05.02 |  | तभी समंदर में आँधी उठी, और आसमान से एक विशाल पक्षी उतरा। | Then a storm rose over the sea, and a huge bird came down from the sky. |  |  |
| 05.03 | B07 | गरुड़। | Garuda. | punch |  |
| 05.04 |  | बाण बने साँप उसे देखते ही भाग निकले। | The snakes that had become arrows fled at the sight of him. |  |  |
| 05.05 |  | गरुड़ ने दोनों भाइयों के चेहरे छुए, और घाव भर गए। | Garuda touched the brothers' faces, and their wounds closed. |  |  |
| 05.06 |  | वे बोले, मैं तुम्हारा मित्र हूँ। | He said: I am your friend. |  |  |
| 05.07 |  | जाते-जाते उन्होंने एक चेतावनी दी। | Before leaving, he gave a warning. |  |  |
| 05.08 |  | राक्षसों पर रण में कभी भरोसा मत करना। | Never trust the demons in battle. |  |  |
| 05.09 |  | वे हमेशा छल से लड़ते हैं। | They always fight with tricks. |  |  |

### Chapter 6: बेटे का वचन | A Son's Promise   (est. 3:06)
- **Stage note:** Set: SAB (Lanka palace at night). Puppets: king (Ravana, wide, ten-crest crown: NEW prop 'crest row' on the king puppet, tear), warrior (Indrajit, young, namaste to his father, then fists on L05), a white parasol (Umbrella prop, white) and fans (Fan props). L02: three small empty seats with dark cloths over them (a way to show three sons gone without drawing them). L05 roar: shake, flash, Rings from Indrajit. Then AKH-night: the ALTAR with a flame (the recurring object): FULL height and golden on L08; weapons stacked as a pile around it (Arrow, LyingBow props); a black goat NOT shown (cut to the flame on L07). L08 (refrain): close shot of the altar flame, same framing as ch03, now full, steady. L09 to L10: Indrajit raises a glowing arrow-icon; sun, moon and stars (HangIcon) shake, Rings. L11: Indrajit puppet fades out (invisible), dark sky.
- **Facts and source:** Yuddha Kanda 6.73.1 to 3 (Devantaka, Trishira, Atikaya and other leaders slain; Ravana in tears), 6.73.4 to 6 (Indrajit's promise; Sanskrit checked: 'pashyaadya raamaM sahalakShmaNena ... gataayuShaM bhuumitale shayaanaM'), 6.73.15 (white parasol), 6.73.18 (blessing), 6.73.20 to 26 (circle of demons; fire laid with weapons as reeds, 'chhaagasya sarvakR^iShNasya galaM jagraaha jiivataH' = seized the neck of a live black goat; smokeless flame, the fire accepts the offering), 6.73.27 to 29 (Brahma weapon invoked; sun, moon and stars tremble; after the offerings he vanishes in the sky). He completed this rite: 73.29 begins after the offerings.

| ID | beat | say | cap | style | pause_after |
|---|---|---|---|---|---|
| 06.01 |  | उधर लंका में रावण टूट रहा था। | In Lanka, Ravana was breaking down. |  |  |
| 06.02 |  | देवांतक गया, त्रिशिरा गया, अतिकाय भी। | Devantaka gone, Trishira gone, Atikaya too. |  |  |
| 06.03 |  | तब इंद्रजीत पिता के सामने आ खड़ा हुआ। | Then Indrajit stood before his father. |  |  |
| 06.04 |  | बोला, मेरे रहते आप शोक न करें। | He said: while I live, do not grieve. |  |  |
| 06.05 | B08 | आज आप राम और लक्ष्मण को धरती पर पड़ा देखेंगे। | Today you will see Rama and Lakshman lying dead on the ground. | roar |  |
| 06.06 |  | उसने पिता का आशीर्वाद लिया, और रणभूमि में आग जलाई। | He took his father's blessing, and lit a fire on the battlefield. |  |  |
| 06.07 |  | हथियारों से आग सजाई, और एक काला बकरा चढ़ाया। | He laid the fire with weapons, and offered a black goat. |  |  |
| 06.08 |  | वह आहुति पूरी होने तक वहीं डटा रहा। | He stayed until the offering was complete. |  |  |
| 06.09 | B09 | फिर उसने ब्रह्मा का अस्त्र उठाया। | Then he took up Brahma's weapon. |  |  |
| 06.10 |  | सूरज, चाँद और तारे काँप उठे। | The sun, the moon and the stars trembled. |  |  |
| 06.11 |  | और वह आसमान में अदृश्य हो गया। | And he vanished into the sky. |  |  |

### Chapter 7: ब्रह्मास्त्र की रात | The Night of the Brahma Weapon   (est. 3:48)
- **Stage note:** Set: AKH at night, the whole field covered with lying silhouettes (People, lying variant: NEW). Puppets: Hanuman (wide, tail, mace), Vibhishana (sage, small crown), Jambavan (sage, staff, grey cloth, old), Rama and Lakshman lying, a tiny torch Flame in the hands of Hanuman and Vibhishana. L01 to L04: arrows as thin gold lines falling from the top of the frame; each name (L02, L03, L04) is one hard beat: a monkey silhouette drops, hold 0.4 s. L06: Rama and Lakshman fall (stiff, lean back). L07: Indrajit's roar only as sound; a tiny chariot silhouette leaves frame. L08 to L09 dread: grade g6, the drone drops, the field fills with silhouettes (the count rises visually; no numeral is drawn). L10: two torches cross the field. L11 to L12: close two-shot on Jambavan's face (moods sad, then wonder), hard cut. L13 to L14: HangIcon 'mountain' swells; Hanuman's silhouette tears a peak (Particles 'sparks'; NEW prop: carried peak). L15: the mountain glows, the two brothers sit up (lean pose).
- **Facts and source:** Yuddha Kanda 6.73.30 to 65 (monkey chiefs struck; Sanskrit checked: Jambavan ten arrows, Nila thirty, 73.48), 6.73.66 to 73 (Rama and Lakshman fall unconscious), 6.73.73 to 75 (Indrajit roars, returns to Lanka), 6.74.2 to 4 (Vibhishana: the Brahma weapon, no time for despair), 6.74.7 to 11 (Hanuman and Vibhishana with torches), 6.74.12 (Sanskrit checked: 'saptaShaShTirhataaH koTyo vaanaraaNaaM' = sixty-seven crore monkeys, in the fifth part of the day), 6.74.15 to 23 (Jambavan asks if Hanuman lives; 'we are all dead even though living'), 6.74.26 to 35 (the herbs mountain), 6.74.62 to 67 (herbs vanish from sight; he uproots the peak), 6.74.73 to 74 (the fragrance heals). The Valmiki number is epic scale; we give it as Valmiki's count, not as fact.

| ID | beat | say | cap | style | pause_after |
|---|---|---|---|---|---|
| 07.01 |  | फिर आसमान से बाण बरसने लगे। | Then arrows began to pour from the sky. |  |  |
| 07.02 |  | हनुमान गिरे। | Hanuman fell. |  |  |
| 07.03 |  | सुग्रीव गिरे। | Sugriva fell. |  |  |
| 07.04 |  | अंगद गिरे। | Angada fell. |  |  |
| 07.05 |  | जांबवान पर दस बाण, नील पर तीस। | Ten arrows on Jambavan, thirty on Nila. |  |  |
| 07.06 |  | राम और लक्ष्मण भी बेहोश होकर गिर पड़े। | Rama and Lakshman too fell unconscious. |  |  |
| 07.07 |  | इंद्रजीत गरजा, और लंका लौट गया। | Indrajit roared in triumph and went back to Lanka. |  |  |
| 07.08 |  | वाल्मीकि गिनते हैं। | Valmiki counts them. |  |  |
| 07.09 | B10 | सत्तासठ करोड़ वानर। | Sixty-seven crore monkeys, struck down. | dread |  |
| 07.10 |  | हनुमान और विभीषण मशालें लेकर निकले। | Hanuman and Vibhishana went out with torches. |  |  |
| 07.11 |  | जांबवान ने बस एक बात पूछी, हनुमान ज़िंदा हैं? | Jambavan asked only one thing: is Hanuman alive? |  |  |
| 07.12 |  | हनुमान ज़िंदा हैं, तो हम सब ज़िंदा हैं। | If Hanuman lives, we all live. |  |  |
| 07.13 |  | हनुमान हिमालय गए, जड़ी-बूटी लेने। | Hanuman flew to the Himalayas for healing herbs. |  |  |
| 07.14 |  | जड़ी नहीं दिखी, तो पूरा पर्वत उखाड़ लाए। | He could not find the herbs, so he tore up the whole peak. |  |  |
| 07.15 |  | पर्वत की गंध से राम और लक्ष्मण जाग उठे। | At the mountain's scent, Rama and Lakshman woke. |  |  |

### Chapter 8: सीता का झूठा वध | The Killing That Never Happened   (est. 4:32)
- **Stage note:** Set: AKH at dusk (grade g5), the western gate of Lanka (Gate prop, light 0.3) in the back. Puppets: warrior (Indrajit, kundal, dark cloth) in a chariot icon with a second puppet in it: queen (Sita, plain grey cloth, one braid, tear, thin: scale 0.95) drawn with a faint 'maya shimmer' (NEW fx: slight flicker and a thin teal edge, which the audience only notices on a second look); warrior (Hanuman, wide), monkeys as silhouettes. L02 to L04: slow push on Sita and Hanuman's face (wonder then tear). L05: Indrajit's hand reaches her hair (the dread is in the picture here, the voice stays plain). L06: her cry as sound. L07: cut to black 0.4 s, no sword drawn (only a flash and the sound). L08 hush: the Sita puppet lies down, the shimmer ends. L10: monkeys flee as silhouettes. L11 dread ('Hanuman did not know'): Hanuman small and alone, the camera pulls back. L12: the lying Sita DISSOLVES into drifting teal petals (Particles 'petals') at the same spot, proving the illusion. L13: a small Garuda cutout (the same bird as ch05) hangs above Hanuman for 1 s (HangIcon).
- **Facts and source:** Yuddha Kanda 6.81.2 (Kumbhakarna and others already slain), 6.81.3 to 6 (Indrajit sets out; illusory Sita on his chariot), 6.81.9 to 10 ('dejected, with a single braid, thin from fasting, wearing one worn cloth'), 6.81.11 (Hanuman recognises her, tears), 6.81.14 to 15 (seizes her by the hair; she cries 'Rama! Rama!'), 6.81.21 (Sanskrit checked: 'siitaaM cha hatvaa na chiraM jiiviShyasi'), 6.81.29 to 30 (kills her with the sword), 6.81.33 to 35 (roars; the monkeys flee); 6.82.20 to 28 (Hanuman withdraws the army; Indrajit goes to Nikumbhila to make offerings). Garuda's warning: 6.50.53 to 54. The reveal: 6.84.13.

| ID | beat | say | cap | style | pause_after |
|---|---|---|---|---|---|
| 08.01 |  | कुंभकर्ण मारा गया। इंद्रजीत फिर उतरा। | Kumbhakarna fell. Indrajit came out again. |  |  |
| 08.02 |  | इस बार उसके रथ पर सीता बैठी थीं। | This time Sita sat in his chariot. |  |  |
| 08.03 |  | दुबली, थकी, एक मैली साड़ी में। | Thin, worn, in a single soiled cloth. |  |  |
| 08.04 |  | हनुमान ने उन्हें पहचान लिया। | Hanuman knew her at once. |  |  |
| 08.05 | B11 | इंद्रजीत ने सीता को बालों से पकड़ लिया। | Indrajit seized Sita by the hair. |  |  |
| 08.06 |  | सीता चीख़ीं, राम, राम। | Sita cried out: Rama, Rama. |  |  |
| 08.07 |  | वानरों के सामने तलवार चल गई। | Before the monkeys' eyes, the sword came down. |  |  |
| 08.08 |  | सीता गिर पड़ीं। | Sita fell. | hush |  |
| 08.09 |  | हनुमान ने कहा, तू अब ज़्यादा नहीं जिएगा। | Hanuman said: you will not live long now. |  |  |
| 08.10 |  | इंद्रजीत हँसा, और वानर हताश होकर भाग गए। | Indrajit laughed, and the monkeys fled, broken. |  |  |
| 08.11 | B12 | हनुमान नहीं जानते थे। | Hanuman did not know. | dread |  |
| 08.12 |  | वह सीता असली नहीं थी। एक माया थी। | That Sita was not real. She was an illusion. |  |  |
| 08.13 |  | गरुड़ की चेतावनी सच निकली। | Garuda's warning had come true. |  |  |

### Chapter 9: राम गिर पड़े | Rama Falls   (est. 5:14)
- **Stage note:** Set: SAB night tent (a low camp: a cloth canopy, one lamp). Puppets: king (Rama, calm face, no crown, teal), warrior (Lakshman, green dhoti, kavach; fear then angry mood), warrior (Hanuman, tear), monkey silhouettes around. L03 hush: Rama stiff, then lean back and fall (NEW fall pose); one drum; hold 0.9 s with the curtains nearly closed. L04: Lakshman hug pose over Rama. L05 to L06: fists, brow 1.8, angry mood, a hard slow push; the word 'dharma' is NOT shown on screen. L07 to L09: Lakshman raises one hand (up pose) and a lone small Flame appears in his other hand (the first flame since ch06). L10: Vibhishana (sage, small crown) steps in from the left edge, mid-shot.
- **Facts and source:** Yuddha Kanda 6.83.8 (Hanuman's report), 6.83.10 ('like a tree with its bottom chopped off'), 6.83.11 to 12 (sprinkled with water), 6.83.13 (Lakshman embraces him), 6.83.14 to 17 (Sanskrit checked: 'dharmo nirarthakaH'; 'virtue and vice are not visible'; 'my opinion is that virtue is non-existent'; the site's footnote to 83.25 and 83.44 reads this as speech in agitation, to rouse Rama), 6.83.42 (Sanskrit checked: 'karmaNaa vyapaneShyaami': I shall dispel with my deeds today that great agony caused by Indrajit), 6.84.1 (Vibhishana arrives). 'He gave his word' (09.07): 83.42 is a promise, not a formal oath.

| ID | beat | say | cap | style | pause_after |
|---|---|---|---|---|---|
| 09.01 |  | हनुमान टूटे मन से राम के पास पहुँचे। | Hanuman came to Rama with a broken heart. |  |  |
| 09.02 |  | बोले, इंद्रजीत ने सीता को मार दिया। | He said: Indrajit has killed Sita. |  |  |
| 09.03 | B13 | राम जड़ से कटे पेड़ की तरह गिर पड़े। | Rama fell like a tree cut at the root. | hush | 0.9 |
| 09.04 |  | लक्ष्मण ने उन्हें सीने से लगा लिया। | Lakshman held him close. |  |  |
| 09.05 |  | ग़ुस्से और दुख में वे बोले, | In rage and grief he cried out: |  |  |
| 09.06 |  | धर्म कहीं दिखता नहीं। | Dharma is nowhere to be seen. |  |  |
| 09.07 |  | फिर उन्होंने वचन दिया। | Then he gave his word. |  |  |
| 09.08 |  | आज अपने पराक्रम से, | Today, with my own deeds, |  |  |
| 09.09 |  | इंद्रजीत की दी हुई यह पीड़ा मिटा दूँगा। | I will end the pain Indrajit has given. |  |  |
| 09.10 |  | तभी विभीषण वहाँ पहुँचे। | Just then Vibhishana arrived. |  |  |

### Chapter 10: विभीषण का भेद | Vibhishana's Secret   (est. 5:46)
- **Stage note:** Set: SAB night tent, camera closer. Puppets: sage (Vibhishana, small crown, point pose), king (Rama), warrior (Lakshman). L02: the shimmering Sita from ch08 is replaced by an empty chariot icon hanging on a string (the lie). L03 to L05: Vibhishana leans in, low-key light, no sound effects; a small HangIcon 'grove' with a banyan appears. L06 (refrain): CUT TO the altar flame close shot (same framing as ch03 and ch06), now SMALL, with a thin paper-cut timer line under it that burns shorter (NEW: line drawn like Rope). L07 to L08: the flame icon and Lakshman's bow in one two-shot. L09 to L11: two hanging icons are lowered one by one on strings (a sleeping moon for the fourteen years, a lotus for Urmila), each with a small bob (HangIcon family), the Valmiki fire icon stays lit; L11: a sleeping queen silhouette (Urmila) on a far platform in soft light (queen puppet lying: NEW lying pose; fallback: HangIcon 'moon').
- **Facts and source:** Yuddha Kanda 6.84.4 to 13 (Vibhishana, Hanuman's report is false; the killed Sita was illusory), 6.84.14 (Sanskrit checked: Nikumbhila; after the offering Indrajit 'will prove difficult to be overcome in battle, even by celestials including Indra'), 6.84.15 (the illusion 'vighnam anvichchhataa vaanaraaNaaM paraakrame': our reading is that it was meant to hinder the monkeys' valour so nobody would interrupt the rite; the site renders 'expecting interruption'), 6.84.16 ('while the sacrificial performance is not ended, we shall proceed'), 6.84.19 (Lakshman can make him abandon the rite, 'then he will be susceptible of being killed'), 6.85.12 to 15 (Brahma's gift: Brahmashira weapon and horses; he can be killed by an enemy who strikes him before he reaches Nikumbhila or before he has offered the oblation: 'nikumbhilaamasaMpraaptamahutaagniM cha yo ripuH'). The fourteen sleepless years and Urmila's sleep are NOT in the sargas read; later tellings only (section 8).

| ID | beat | say | cap | style | pause_after |
|---|---|---|---|---|---|
| 10.01 |  | विभीषण ने सब सुना, और बोले, रुकिए। | Vibhishana heard it all and said: wait. |  |  |
| 10.02 |  | वह सीता नहीं थी। वह इंद्रजीत की माया थी। | That was not Sita. It was Indrajit's illusion. |  |  |
| 10.03 |  | वह झूठ एक चाल थी, ताकि उसकी आहुति में कोई बाधा न डाले। | The lie was a trick, so that no one would disturb his offering. |  |  |
| 10.04 | B14 | इंद्रजीत निकुंभिला गया है, आहुति देने। | Indrajit has gone to Nikumbhila to make his offering. |  |  |
| 10.05 |  | आहुति पूरी हुई, तो वह अजेय होगा। | If it is finished, he will be unbeatable. |  |  |
| 10.06 |  | हमारे पास समय है, आहुति पूरी होने तक। | We have time only until the offering is complete. |  |  |
| 10.07 | B14b | लक्ष्मण उसे बीच में रोकें, तभी वह मारा जा सकेगा। | If Lakshman breaks it off midway, only then can he be killed. |  |  |
| 10.08 |  | वाल्मीकि में शर्त यही है: अधूरी आहुति। | In Valmiki that is the condition: an unfinished offering. |  |  |
| 10.09 |  | बाद की कथाएँ एक शर्त और जोड़ती हैं: | Later tellings add one more condition: |  |  |
| 10.10 |  | मारने वाला चौदह साल सोया न हो। | his killer must not have slept for fourteen years. |  |  |
| 10.11 |  | कहते हैं, लक्ष्मण वही थे। उनके हिस्से की नींद उर्मिला सोईं। | They say that man was Lakshman: Urmila slept his share of sleep. |  |  |

### Chapter 11: लक्ष्मण का वचन | Lakshman's Promise   (est. 6:34)
- **Stage note:** Set: AKH at dusk to night (g5 to g6), the road to Lanka. Puppets: warriors (Lakshman, green dhoti, bow; Hanuman, wide, tail), sage (Vibhishana), Rama (teal, small, at the edge; namaste pose for the touching of the feet; the circumambulation is shown as a quick turning shot), crowd silhouettes with tails in a long line (People). L04 roar: shake, flash, Rings; the swans (small paper-cut swans, HangIcon) fly in on a string across the top of the frame and 'land' on a lotus pond icon (HangIcon 'lotus'): the vow image. L05: Lakshman rides on Hanuman's back (two puppets overlapped; NEW pose: carried). L06: demon army as a block of dark silhouettes. L08: monkeys lift trees and peaks (Particles 'sparks', paper-cut trees, flung).
- **Facts and source:** Yuddha Kanda 6.85.21 to 23 (Rama sends Lakshman with Sugriva's army, Hanuman's commanders, Jambavan's bears; Vibhishana follows), 6.85.24 to 30 (arms; touches Rama's feet; circles him), 6.85.26 (Sanskrit checked: 'adya matkaarmukonmuktaaH sharaa nirbhidya raavaNim | laN^kaamabhipatiShyanti haMsaaH puShkariNiimiva'), 6.85.31 ('many a thousand of monkeys' with Hanuman), 6.88.5 (Lakshman 'ascended Hanuma's back'), 6.86.2 to 3 (Vibhishana: break this army, Indrajit will be visible once it falls), 6.86.7 to 10 (monkeys and bears with trees and peaks; weapons, trees and mountain-tops in the sky).

| ID | beat | say | cap | style | pause_after |
|---|---|---|---|---|---|
| 11.01 |  | राम ने लक्ष्मण को सेना के साथ भेजा। | Rama sent Lakshman out with an army. |  |  |
| 11.02 |  | साथ में हनुमान, अंगद, जांबवान, और हज़ारों वानर। | With Hanuman, Angada, Jambavan, and many thousands of monkeys. |  |  |
| 11.03 |  | लक्ष्मण ने भाई के पाँव छुए, परिक्रमा की। | Lakshman touched his brother's feet and walked around him. |  |  |
| 11.04 | B15 | आज मेरे बाण इंद्रजीत को चीरकर, लंका में हंसों की तरह उतरेंगे। | Today my arrows will pierce Indrajit, and drop into Lanka like swans into a lotus pond. | roar |  |
| 11.05 |  | विभीषण आगे चले, और हनुमान ने लक्ष्मण को पीठ पर बिठा लिया। | Vibhishana led the way, and Hanuman lifted Lakshman onto his back. |  |  |
| 11.06 |  | सामने राक्षसों की पूरी सेना थी। | Ahead stood the whole demon army. |  |  |
| 11.07 |  | विभीषण ने कहा, इसे तोड़ो, तभी इंद्रजीत सामने आएगा। | Vibhishana said: break it, and only then will Indrajit show himself. |  |  |
| 11.08 |  | वानरों ने पेड़ और पहाड़ की चोटियाँ उठा लीं। | The monkeys lifted trees and mountain peaks. |  |  |

### Chapter 12: अधूरी आग | The Unfinished Fire   (est. 7:10)
- **Stage note:** Set: NEW grove set (dark trunks, the great BANYAN as a paper-cut shape at back centre; fallback: VOID with one tree). Grade g6. Puppets: warrior (Indrajit, at the altar, kundal), the ALTAR with the flame (the recurring object): L01 to L02 a steady full flame; L03 to L04 split screen by lighting, the flame on the left and a line of silhouettes dying on the right; L05 punch: hard cut, Indrajit stands up, the flame LEANS over and flickers; L06 (refrain): close shot of the same flame, now bending. L08: a chariot icon already waiting (yoked horses, no flame around it). L09 to L10: Indrajit angry (brow 1.7) toward Vibhishana (sage, small crown, point). L11 to L12: Vibhishana and Lakshman small in the frame, the faceless army behind. L13: slow push on Indrajit's face (smirk to fear). L14 dread: grade darker, the banyan's shadow grows over him; the wind drops on L14.
- **Facts and source:** Yuddha Kanda 6.86.14 (Sanskrit checked: 'svamaniikaM viShaNNaM tu shrutvaa shatrubhirarditam | udatiShThata durdharShastatkarmaNyananuShThite' = hearing his army tormented, he left, the rite not performed), 6.86.15 (he climbs 'his firmly yoked chariot, which had already been united': 'puurvayuktam'; our reading, shown as such in 12.08, is that this is not the fire-born chariot of the boon), 6.86.16 (red eyes, 'like the destructive Death'), 6.87.3 and 6.87.6 (the banyan; 'even while he has not reached the banyan tree'), 6.87.10 to 17 (Indrajit rebukes Vibhishana, 87.15 'an enemy is, indeed, ever an enemy'), 6.87.19 (my nature is good), 6.87.22 to 23 (theft of property, lust for another's wife), 6.87.26 ('Because of these vices ... Ravana, your father and my brother, has been abandoned by me'), 6.87.27 to 28 (caught in Death's noose; will not reach the banyan). 12.07 ('commander's heart') is our opinion.

| ID | beat | say | cap | style | pause_after |
|---|---|---|---|---|---|
| 12.01 |  | इंद्रजीत तक ख़बर पहुँची, उसकी सेना कट रही है। | Word reached Indrajit: his army was being cut down. |  |  |
| 12.02 |  | आहुति अभी अधूरी थी। | The offering was still unfinished. |  |  |
| 12.03 |  | एक तरफ़ आग, उसका वरदान, उसकी अमरता। | On one side, the fire: his boon, his deathlessness. |  |  |
| 12.04 |  | दूसरी तरफ़ उसके सिपाही, जो मर रहे थे। | On the other, his soldiers, dying. |  |  |
| 12.05 | B16 | वह उठ खड़ा हुआ। | He stood up. | punch |  |
| 12.06 |  | आहुति पूरी होने तक भी वह रुक न सका। | He could not wait even until the offering was complete. |  |  |
| 12.07 |  | हमारी नज़र में, यह कमज़ोरी नहीं, सेनापति का दिल था। | In our view, this was not weakness. It was a commander's heart. |  |  |
| 12.08 |  | वह पहले से जुते रथ पर चढ़ा। यह आग से निकला रथ नहीं था। | He climbed into a chariot already yoked. It had not risen from the fire. |  |  |
| 12.09 |  | विभीषण को देखकर वह भड़क उठा। | Seeing Vibhishana, he flared up. |  |  |
| 12.10 |  | आप मेरे पिता के भाई हैं, और दुश्मन के साथ? | You are my father's brother, and you stand with the enemy? |  |  |
| 12.11 |  | विभीषण बोले, मैंने रावण को छोड़ा है, अपने भाई को। | Vibhishana said: I have left Ravana, my own brother. |  |  |
| 12.12 |  | पराया धन, पराई स्त्री, यही दोष लंका को ले डूबेंगे। | Another's wealth, another's wife: these faults will sink Lanka. |  |  |
| 12.13 |  | तू मौत के फंदे में है। | You are already in Death's noose. |  |  |
| 12.14 | B17 | तू उस बरगद तक कभी नहीं पहुँचेगा। | You will never reach that banyan tree. | dread |  |

### Chapter 13: आख़िरी बाण | The Last Arrow   (est. 8:09)
- **Stage note:** Set: grove clearing with the banyan, flame-lit; People silhouettes (monkeys and demons) at the edges. Puppets: warrior (Indrajit, standing in a chariot icon, then on foot), warrior (Lakshman, green dhoti, bow, riding on Hanuman's back; Hanuman wide), sage (Vibhishana), the flame in the back. L01 roar: shake, flash. L03 to L06: shot and reverse shot (Lakshman calm, brow 1.2; Indrajit angry). L07 to L09: arrow lines (Arrow props) in groups of seven, ten, a hundred, one thousand: the thousand is a screen of gold lines and a glint on the armour breaking (Glint). L10 dread: everything stops (all puppets freeze, wind drone cut), the flame stands still (a stopped flame: NEW: hold frame). L11 to L12: four arrows into four horses, one into the charioteer (small silhouette falls), then monkeys swarm the chariot (shake). L13 (2.5 s pause): curtains half close, a single point of light. L14 to L18: close on Lakshman's face (moods: sad then set), then a close on his hand on the arrow (NEW: arrow nock close-up), and Rama's small silhouette appearing as a light behind him. L19: string drawn; L20 (3.0 s pause): the arrow flies, a hard cut to black for 1.5 s; the last image on return: the helmet and kundal on the ground (same shot as ch01 frame 0).
- **Facts and source:** Yuddha Kanda 6.88.5 (Lakshman on Hanuman's back), 6.88.9 ('Who can stand before me?'), 6.88.10 to 11 (Indrajit recalls the night battle), 6.88.13 (Sanskrit checked: 'kaaryaaNaaM karmaNaaM paaraM yo gachchhati sa buddhimaan': he alone is clever who carries through his undertakings), 6.88.15 (Sanskrit checked: 'taskaraacharito maargaH naiSha viiraniShevitaH': the path trodden by thieves, not by the valiant), 6.88.16 ('show your prowess today'), 6.88.50 to 51 (seven arrows on Lakshman, ten on Hanuman, a hundred on Vibhishana), 6.88.58 to 59 (a thousand arrows break Lakshman's armour), 6.89.36 to 37 (the wind did not blow, the fire did not blaze), 6.89.39 to 42 (four arrows, four horses; the charioteer), 6.89.48 to 52 (monkeys crush the chariot), 6.90.70 to 76 (Aindra arrow; Sanskrit checked prayer at 6.90.71; head with earrings; body with armour). Not used: Indrajit's earlier Brahma weapons, Vibhishana's mace, the shakti cut in ten pieces.

| ID | beat | say | cap | style | pause_after |
|---|---|---|---|---|---|
| 13.01 |  | इंद्रजीत गरजा, मेरे सामने कौन खड़ा होगा? | Indrajit roared: who can stand before me? | roar |  |
| 13.02 |  | याद है, मैंने तुम्हें रात में गिराया था। | Remember, I brought you down in the night. |  |  |
| 13.03 |  | लक्ष्मण ने निडर होकर कहा, | Lakshman answered without fear: |  |  |
| 13.04 |  | चतुर वही है, जो कहे को करके दिखाए। | Wise is he who does what he says. |  |  |
| 13.05 |  | तू छिपकर लड़ा था। यह चोरों का रास्ता है, वीरों का नहीं। | You fought unseen. That is a thief's road, not a hero's. |  |  |
| 13.06 |  | अब मैं सामने खड़ा हूँ। दिखा अपना बल। | Now I stand before you. Show your strength. |  |  |
| 13.07 |  | सात बाण लक्ष्मण पर। दस हनुमान पर। सौ विभीषण पर। | Seven arrows on Lakshman. Ten on Hanuman. A hundred on Vibhishana. |  |  |
| 13.08 |  | एक हज़ार बाण। | A thousand arrows. |  |  |
| 13.09 |  | लक्ष्मण का कवच टूट गया। | Lakshman's armour broke. |  |  |
| 13.10 | B18 | हवा थम गई। आग जलना भूल गई। | The wind stopped. The fire forgot to burn. | dread |  |
| 13.11 |  | चार बाण, चार घोड़े। एक बाण, सारथी। | Four arrows, four horses. One more, the charioteer. |  |  |
| 13.12 |  | वानरों ने उसका रथ चूर-चूर कर दिया। | The monkeys smashed his chariot to pieces. |  |  |
| 13.13 | B18b | लक्ष्मण ने इंद्र का बाण धनुष पर चढ़ाया। | Lakshman fitted the arrow of Indra to his bow. |  | 2.5 |
| 13.14 |  | वही लक्ष्मण, जिसने कहा था, धर्म कहीं दिखता नहीं। | The same Lakshman who had said: dharma is nowhere to be seen. |  |  |
| 13.15 |  | आज उसने बाण पर बल नहीं, भाई का धर्म रखा। | Today he laid on the arrow not his strength, but his brother's dharma. |  |  |
| 13.16 |  | अगर राम सच में धर्म पर चलते हैं, | If Rama truly walks in dharma, | hush |  |
| 13.17 |  | अगर वे सत्य पर अटल हैं, और बल में बेजोड़ हैं, | if he is firm in truth, and matchless in strength, | hush |  |
| 13.18 |  | तो रावण के इस बेटे को मार गिराओ। | then strike down this son of Ravana. |  |  |
| 13.19 |  | बाण कान तक खिंचा, और छूट गया। | The string drew to his ear. The arrow was loosed. |  |  |
| 13.20 | B19 | कुंडल समेत उसका सिर धरती पर आ गिरा। | His head, earrings still shining, fell to the earth. |  | 3 |

### Chapter 14: बेटा, भाई और पिता | A Son, a Brother, a Father   (est. 9:36)
- **Stage note:** Set: grove clearing first (the same frame as ch01: altar, broken bow, helmet with kundal; the rhyme shot), then AKH dusk, then Lanka SAB night, then back to the grove. Puppets: Hanuman (wide, tail), Lakshman (hurt, leaning), Vibhishana, Rama (teal; hug pose), Ravana (wide king, ten-crest crown, mood sad then angry). L01 to L03: quick shots of the banyan with its shadow, Hanuman's back carrying Lakshman, Lakshman's bow. L04: Lakshman leaning on Hanuman and Vibhishana reaches Rama; Rama hug pose. L05: Ravana falls (NEW fall pose), a drum. L06 to L07: a small empty throne and a small bow lying on the steps (the son's), the camera drifts. L08 to L10 (L10 hush): Ravana kneeling over a draped shape (a cloth only, no body shown), Tear prop. L11 to L14: the final return to the grove: the same frame as ch01; the ALTAR flame (the recurring object) leans, shrinks, and goes out on L14 'never finished'; the curtains close slowly. The last image is the cold altar, as in the first frame, but now a single petal lies on it.
- **Facts and source:** Yuddha Kanda 6.90.78 to 93 (victory cry; flowers; the gods), 6.91.1 to 4 (Lakshman leans on Vibhishana and Hanuman, reaches Rama), 6.91.8 to 10 (Rama: 'Well done'; draws him to his lap; embraces him again and again), 6.92.1 to 4 (the ministers report; Ravana in 'a protracted swoon'), 6.92.11 (Sanskrit 'shuunya': the three worlds feel empty without Indrajit), 6.92.14 (Sanskrit checked: 'pretakaaryaaNi kaaryaaNi viparIte hi vartase': the funeral rites should have been done by you for me; you follow the reverse path). Seed payoffs: Indrajit's vow 6.73.5; Hanuman's warning 6.81.21; Vibhishana's 6.87.28; the unfinished rite 6.86.14. 14.12 ('perhaps he would live still') is our wording: the text says he would have been hard to overcome (6.84.14), not that he would have lived.

| ID | beat | say | cap | style | pause_after |
|---|---|---|---|---|---|
| 14.01 |  | वह बरगद तक कभी नहीं पहुँचा। | He never reached the banyan tree. |  |  |
| 14.02 |  | हनुमान की पीठ पर चढ़े लक्ष्मण ने, हनुमान की बात सच कर दी। | Lakshman, riding on Hanuman's back, made Hanuman's warning come true. |  |  |
| 14.03 |  | लक्ष्मण का वचन पूरा हुआ। | Lakshman's promise was kept. |  |  |
| 14.04 |  | घायल लक्ष्मण राम तक पहुँचे, और राम ने उन्हें बार-बार गले लगाया। | Wounded, Lakshman reached Rama, who held him again and again. |  |  |
| 14.05 | B20 | उधर लंका में रावण को ख़बर मिली, और वह बेहोश हो गया। | In Lanka, Ravana heard the news and fell senseless. |  |  |
| 14.06 |  | बेटे ने कहा था, आप राम और लक्ष्मण को पड़ा देखेंगे। | His son had said: you will see Rama and Lakshman lying fallen. |  |  |
| 14.07 |  | ख़बर आई, पड़ा है रावण का अपना बेटा। | The news came: Ravana's own son lay fallen. |  |  |
| 14.08 |  | होश आया, तो वह बेटे से बोला, | When he woke, he spoke to his son: |  |  |
| 14.09 |  | तेरे बिना तीनों लोक सूने हैं। | Without you, even the three worlds are empty. |  |  |
| 14.10 |  | तुझे मेरी चिता जलानी थी, तू उल्टा चला गया। | You were to light my pyre. You have gone the reverse way. | hush |  |
| 14.11 |  | निकुंभिला में आहुति अधूरी रह गई थी। | At Nikumbhila the offering had been left unfinished. |  |  |
| 14.12 |  | वह आहुति पूरी होने तक रुक जाता, तो शायद आज भी जीता। | Had he waited until the offering was complete, perhaps he would live still. |  |  |
| 14.13 |  | पर उसके सिपाही मर रहे थे। | But his soldiers were dying. |  |  |
| 14.14 |  | और वह आहुति कभी पूरी नहीं हुई। | And that offering was never finished. |  |  |

## 5. The closing (loop)
The film ends on its own closing line, `14.14`: 'और वह आहुति कभी पूरी नहीं हुई।' (And that offering was never finished.) It answers the question asked at `01.08` ('जवाब एक अधूरी आग में छिपा है') and returns to the first image: the same grove, the same altar, the broken bow, the helmet with the glint of the kundal, now with the flame going out and one petal on the altar. There is no subscribe line and no 'Roz 1 minute' line (PRINCIPLES 27). The one question for the viewer goes in the description, not in the film. Last four lines, in order: unfinished offering (14.11), the sorrow (14.12), the reason (14.13), the loop (14.14).

## 6. Length control (use after the voice build)
**Trim (if over 660 s; about 40 s in total; each is a self-contained line whose loss does not break the story or a seed):**
| ID | say | about |
|---|---|---|
| 02.06 | बड़ा होकर वह इंद्र से भिड़ गया। | 3.5 s |
| 04.02 | युद्ध सूरज ढलने के बाद भी चलता रहा। | 4.0 s |
| 05.01 | वानर रो पड़े, और विभीषण भी। | 3.2 s |
| 05.06 | वे बोले, मैं तुम्हारा मित्र हूँ। | 3.2 s |
| 07.05 | जांबवान पर दस बाण, नील पर तीस। | 3.6 s |
| 08.03 | दुबली, थकी, एक मैली साड़ी में। | 3.3 s |
| 09.04 | लक्ष्मण ने उन्हें सीने से लगा लिया। | 3.5 s |
| 10.01 | विभीषण ने सब सुना, और बोले, रुकिए। | 3.8 s |
| 11.08 | वानरों ने पेड़ और पहाड़ की चोटियाँ उठा लीं। | 4.6 s |
| 12.09 | विभीषण को देखकर वह भड़क उठा। | 3.0 s |
| 13.06 | अब मैं सामने खड़ा हूँ। दिखा अपना बल। | 4.0 s |


**Add back (if under 600 s; about 36 s in total; each is sourced; insert where stated; the times are my estimates):**
| Where | say | cap | Source | about |
|---|---|---|---|---|
| after 05.05 | उनकी समझ और याददाश्त भी दुगुनी हो गई। | Their wits and memory were doubled too. | 6.50.40 | 3.7 s |
| after 07.05 | गंधमादन पर अठारह, नल पर नौ, मैंद पर सात। | Eighteen on Gandhamadana, nine on Nala, seven on Mainda. | 6.73.46 to 47 (Sanskrit checked) | 4.5 s |
| after 08.04 | उनकी आँखें भर आईं। | His eyes filled with tears. | 6.81.11 | 2.6 s |
| after 09.02 | वानरों ने राम पर जल छिड़का, तब वे होश में आए। | The monkeys sprinkled water on Rama, and he came to. | 6.83.11 to 12 | 4.4 s |
| after 11.03 | आशीर्वाद लेकर लक्ष्मण तेज़ी से चल पड़े। | With his brother's blessing, Lakshman set out quickly. | 6.85.30 | 3.5 s |
| after 13.07 | पाँच बाण सीधे उसकी छाती में। | Five arrows straight into his chest. | 6.88.30, 6.90.19 | 3.4 s |
| after 13.12 | इंद्रजीत पैदल रह गया। | Indrajit was left on foot. | 6.89.51 to 53 | 2.8 s |
| after 14.01 | आसमान से जयकार उठी, और फूल बरसे। | A cheer rose from the sky and flowers rained down. | 6.90.78, 6.90.87 to 89 (Valmiki puts the cheer right after the kill) | 3.6 s |
| after 14.04 | राम ने कहा, शाबाश, लक्ष्मण। | Rama said: well done, Lakshman. | 6.91.8 | 3.2 s |
| after 14.09 | रावण बोला, अब देवता चैन से सोएँगे। | Ravana said: now the gods can sleep in peace. | 6.92.10 | 3.8 s |

Note: the 'chariot is not from the fire' line (12.08) and the 'commander's heart' line (12.07) are our reading and our opinion; they are not in the trim list because chapter 12 is the answer to the question, but the auditor may cut either without breaking a seed (12.08 is the payoff of the fire-chariot detail in 03.04 to 03.05; if 12.08 goes, cut 03.04 to 03.05 as well).

## 7. Facts: what was checked and against what
**Primary text for the war:** Valmiki Ramayana, Yuddha Kanda, as at valmikiramayan.net (word-for-word Sanskrit with an English translation by K. M. K. Murthy; sargas 44, 45, 50, 73, 74, 81 to 92 read one by one, with the Sanskrit of the key verses checked: 6.50.54, 6.73.5 to 6, 6.73.46 to 48, 6.74.12, 6.81.21, 6.83.14 to 15 and 42, 6.85.26, 6.86.14, 6.88.13 and 15, 6.90.71, 6.92.14). Sarga and verse numbers differ between editions by a sarga or two (for example the prayer to the arrow is 6.90.71 on that site and appears as 6.91.71 in another numbering). **Primary text for his birth, name and boon:** Uttara Kanda in M. N. Dutt's English translation (Calcutta 1894, Project Gutenberg 62496), Sections XII and XXXIII to XXXV; I could not open a Sanskrit Uttara Kanda or a second translation of that episode. Full sarga and verse notes per chapter are in section 4.

| Claim in the film | Where it comes from |
|---|---|
| Opening image: a warrior in armour, bow shattered, head with shining earrings lying apart; he had defeated Indra | 6.90.73 to 76; 6.45.22; 6.86.33; 6.92.3 |
| Born with a cry like clouds, named Meghanada; the war with Indra, darkness, invisibility, hundreds of arrows, Indra bound; Brahma names him Indrajit | Uttara Kanda, Dutt XII, XXXIII to XXXV |
| The boon: chariot and horses from the fire, safe while on it, death if he fights before finishing the offerings; he asked for it himself (in this text) | Dutt XXXV; the same condition as Brahma's ordaining: 6.85.14 to 15; the safety once the rite is done: 6.84.14 |
| Night battle; Angada strikes; Indrajit vanishes, returns unseen, boasts; the net of arrows that were snakes; not a finger's breadth unpierced; Rama falls first | 6.44.1 to 37; 6.45.10 to 24; 6.50.49 |
| Garuda frees them and warns them | 6.50.35 to 54 |
| Ravana's losses; Indrajit's promise; the rite on the battlefield (weapons, black goat, smokeless flame); the Brahma weapon; he vanishes | 6.73.1 to 29 |
| The arrows on the monkey chiefs; Rama and Lakshman fall; sixty-seven crore monkeys; Hanuman and Vibhishana with torches; Jambavan's question; the herbs mountain | 6.73.30 to 75; 6.74.1 to 74 |
| The illusory Sita: the hair, the cry, the sword; Hanuman's warning; she was an illusion | 6.81.2 to 35; 6.82.24 to 28; 6.84.13 |
| Rama collapses; Lakshman's rage and promise | 6.83.8 to 17, 6.83.42 |
| Vibhishana's secret: Nikumbhila, the offering, the condition | 6.84.4 to 23; 6.85.12 to 16 |
| Lakshman sets out; the swans vow; Hanuman's back; the demon army | 6.85.21 to 31; 6.88.5; 6.86.1 to 13 |
| Indrajit leaves the unfinished rite; the already-yoked chariot; the quarrel with Vibhishana; the noose and the banyan | 6.86.14 to 17; 6.87.1 to 30 |
| The duel: boast, 'wise is he who does what he says', thieves' road, 7/10/100 arrows, a thousand arrows, wind stops, four horses, monkeys crush the chariot, the prayer to the arrow, the head | 6.88.9 to 16, 6.88.50 to 59, 6.89.36 to 52, 6.90.70 to 76 |
| Rama embraces Lakshman; Ravana's swoon and lament (three worlds empty; the funeral rites reversed) | 6.90.78 to 93; 6.91.1 to 10; 6.92.1 to 14 |
| Fourteen sleepless years and Urmila's sleep (marked 'later tellings') | NOT in the sargas read; see section 8 |

**Numbers used, all from the text unless marked:** sixty-seven crore monkeys (6.74.12), ten arrows on Jambavan and thirty on Nila (6.73.46 to 48), not a finger's breadth (6.45.20), hundreds of arrows on Indra (Dutt XXXIV), many thousands of monkeys (6.85.31), seven, ten and a hundred arrows (6.88.50 to 51), a thousand arrows (6.88.58 to 59), four arrows and four horses (6.89.39), three names of dead sons (Devantaka, Trishira, Atikaya: 6.73.1), one black goat (6.73.24), three worlds (6.92.11); fourteen years (later tellings, marked as such in the line). No number was invented. Crore (ten million) is Valmiki's own word.

**Opinion lines (worded as opinion):** 12.07 ('हमारी नज़र में, यह कमज़ोरी नहीं, सेनापति का दिल था') and 14.12 ('शायद आज भी जीता'). 12.08 (the chariot 'had not risen from the fire') is an inference from 6.86.15 and is flagged in the facts of chapter 12. 13.15 ('he laid on the arrow not his strength but his brother's dharma') describes what the prayer itself does (it rests on Rama's dharma and truth, 6.90.71) and is not a claim about his feelings.

**Not used on purpose:** Lakshman's later wound by Ravana's spear and the second herb run; Ravana's attempt on Sita and Suparshva's stopping him (6.92.35 to 67); the dying Indrajit's words (the text records none); any word of Mandodari or Sulochana; Vibhishana's mace and the javelin cut in ten (6.90.43 to 44); the Brahma-weapon names beyond 'Brahma's weapon'; any claim that Indrajit knew Lakshman was the 'man' of the boon.

## 8. Not verified or needs a second look
1. **Who asked for the catch.** Dutt's Uttara Kanda (Section XXXV) has Meghanada ask for the condition himself; Valmiki's Yuddha Kanda (6.85.14 to 15) says Brahma's boon ordained that manner of his death. Line 03.08 says 'in this text of the Uttara Kanda'. I could not check the Sanskrit of that Uttara Kanda sarga (sanskritdocuments.org returned 403) or a second translation (Griffith, Goldman). Dutt's translation is of a Bengal recension; verse and section numbers do not map to the Sanskrit editions.
2. **Fourteen years without sleep and Urmila's sleep (10.09 to 10.11).** Not in any sarga I read (Yuddha 44 to 50, 73 to 74, 81 to 92, and the Uttara passages above). I found it only in modern and regional retellings: Wikipedia's Urmila page (sourced there to Kavita Kane's *Sita's Sister*, a 2014 novel, and two news pieces), and a Manushi article saying Telugu women's songs ('Urmiladevi Nidra') tell it. I could not trace it to a named older text and I could not confirm that the 'killer must not have slept for fourteen years' condition belongs to Indrajit's boon in any early telling. The lines say 'बाद की कथाएँ' and 'कहते हैं'. If the auditor wants zero risk, cut 10.09 to 10.11 (about 13 s) and keep the fact in the description only; no seed depends on them.
3. **Sixty-seven crore (07.09).** Checked in the Sanskrit of 6.74.12 on valmikiramayan.net ('saptaShaShTirhataaH koTyo vaanaraaNaaM'), not in a second edition. It is epic-scale; the line says 'वाल्मीकि गिनते हैं'.
4. **Lakshman's 'dharma is nowhere to be seen' (09.06).** 6.83.14 to 17 says virtue cannot save Rama and is useless, 'my opinion is that virtue is non-existent'. The site's own footnote reads this as agitation (and as a way to rouse Rama), so the film says 'in rage and grief' (09.05). I did not cross-check whether the critical edition keeps these verses.
5. **Purpose of the illusion (10.03).** 6.84.15 is ambiguous: the Sanskrit 'vighnam anvichchhataa vaanaraaNaaM paraakrame' reads as 'seeking to obstruct the monkeys' valour'; the site translates 'expecting interruption'. Our line says it was a trick so that no one would disturb his offering; both readings tie it to the rite.
6. **The 'already-yoked chariot' (12.08).** The text says 'puurvayuktam' (yoked beforehand); that it is therefore not the fire-born chariot of the Uttara Kanda boon is our inference. Cut 12.08 and 03.04 to 03.05 together if the auditor does not want it.
7. **Verse numbers** follow valmikiramayan.net. A web search listing showed the prayer to the arrow as 6.91.71 on vedapath.app and 6.78.31 on enjoylearningsanskrit.com (critical-edition numbering); I did not open those pages to compare. The description verses give the site's number and say numbering differs.
8. **Time of day.** The text does not say when the Nikumbhila fight happened; the film avoids 'night' for it (the first image has a dark grade only as a stage look). The arrows darken the sky (6.89.36) and the film uses that.
9. **Devantaka, Trishira, Atikaya** (06.02) are named as slain in 6.73.1; I use only the three names (they are Ravana's sons in the tradition; the sarga lists them with 'other leaders').
10. **The duration** is an estimate from a word-count model and one earlier 38-second sample, not a measured voice build; the style slowdown factors are from the rate table in `build_voice.py`, not from listening.
11. **`script_audit.py`** reads only `draft-*.json` Shorts in the old format; run on this id it prints 'No drafts' (as for the Karna film). I ran my own checks: no '!', no Latin letters or digits in `say`, no Devanagari in `cap`, every `cap` 18 words or fewer, every `say` line 14 words or fewer, no style over two lines in a row, all passed.

## 9. Fields for the script JSON (editor fills the rest)
```
{
 "id": "film-r-indrajit",
 "kind": "film",
 "title": "How One Unfinished Fire Killed Indrajit | एक अधूरी आहुति, और इंद्रजीत का अंत",
 "voice": {
  "engine": "edge",
  "name": "hi-IN-MadhurNeural"
 },
 "chapters": [
  {
   "t": "0:00",
   "en": "The Silence at Nikumbhila",
   "hi": "निकुंभिला का सन्नाटा"
  },
  {
   "t": "0:30",
   "en": "The Cry Like Thunder",
   "hi": "बादल की गरज"
  },
  {
   "t": "1:05",
   "en": "The Catch in the Boon",
   "hi": "वरदान की शर्त"
  },
  {
   "t": "1:46",
   "en": "The Serpent Net",
   "hi": "नाग-पाश"
  },
  {
   "t": "2:33",
   "en": "Garuda's Warning",
   "hi": "गरुड़ की चेतावनी"
  },
  {
   "t": "3:06",
   "en": "A Son's Promise",
   "hi": "बेटे का वचन"
  },
  {
   "t": "3:48",
   "en": "The Night of the Brahma Weapon",
   "hi": "ब्रह्मास्त्र की रात"
  },
  {
   "t": "4:32",
   "en": "The Killing That Never Happened",
   "hi": "सीता का झूठा वध"
  },
  {
   "t": "5:14",
   "en": "Rama Falls",
   "hi": "राम गिर पड़े"
  },
  {
   "t": "5:46",
   "en": "Vibhishana's Secret",
   "hi": "विभीषण का भेद"
  },
  {
   "t": "6:34",
   "en": "Lakshman's Promise",
   "hi": "लक्ष्मण का वचन"
  },
  {
   "t": "7:10",
   "en": "The Unfinished Fire",
   "hi": "अधूरी आग"
  },
  {
   "t": "8:09",
   "en": "The Last Arrow",
   "hi": "आख़िरी बाण"
  },
  {
   "t": "9:36",
   "en": "A Son, a Brother, a Father",
   "hi": "बेटा, भाई और पिता"
  }
 ]
}
```

## 10. Viral checklist (guide section 6) with line ids

| # | Check | Pass line | Result | Evidence (line ids) |
|---|---|---|---|---|
| 1 | Question in the first 25 s | yes / no | **yes** | The question is 01.07, ending at about 0:24; the image before it is 01.01 to 01.04; the answer is promised at 01.08. |
| 2 | Beats per 600 s | 15 or more | **yes (20 beats)** | B01 to B20, table below. AUDITOR FIX 2026-11-12: two gaps over 40 s (10.04 to 11.04, 13.10 to 13.20) closed by tagging 10.07 (B14b: only Lakshman can stop the rite) and 13.13 (B18b: Indra's arrow fitted); now 22 beats, no gap over 40 s. Old note (the last one is the build to the kill, with a 2.5 s and a 3.0 s breath gap inside it, so the silence is the beat). Every other gap is 40 s or less. |
| 3 | Seeds planted and paid | 3 or more, all paid | **yes (8 of 8)** | Table below: S1 to S8, each with a seed line and a payoff line. No seed without a payoff; no payoff without a seed. |
| 4 | Refrain returns | 3 or more times | **yes (4 returns, 5 uses)** | Refrain 'आहुति पूरी होने तक' (4 words): first as a throwaway at 03.10 (the weak window), then 06.08 (discipline: he waited), 10.06 (the clock), 12.06 (he could not wait), 14.12 (what if he had waited). New meaning every time; the same close shot of the altar flame each time. |
| 5 | Numbers from the source | 6 or more | **yes (8: 7 from Valmiki and 1 from the Uttara Kanda; 'fourteen' is from later tellings and is not counted)** | 07.09, 07.05, 04.11, 02.08, 11.02, 13.07, 13.08, 13.11, 10.10 (sixty-seven crore; ten and thirty; a finger's breadth; hundreds; many thousands; seven, ten and a hundred; a thousand; four and four; fourteen). |
| 6 | Median words per line | 7 or fewer | **yes (7)** | 168 lines, 1220 words, mean 7.26, longest 14. One-to-three-word hits: 15 (need 12): 01.01, 01.03, 02.11, 03.11, 04.06, 04.07, 04.12, 05.03, 07.02, 07.03, 07.04, 07.08, 07.09, 08.08, 13.08. No line over 20 words. |
| 7 | Dread beats tagged | 4 or more | **yes (6 dread + 2 whisper)** | dread: 01.01, 04.10, 07.09, 08.11, 12.14, 13.10; whisper: 01.08, 03.10. The 'He did not know' dread is 08.11. Roar (4): 04.08, 06.05, 11.04, 13.01. |
| 8 | Breath gaps | 2 or more | **yes (3)** | 01.08 (1.5 s), 13.13 (2.5 s), 13.20 (3 s): after the question (01.08), before the arrow (13.13), after the kill (13.20). Rama's fall (09.03) has a 0.9 s hush gap, not a breath gap. |
| 9 | Loop closed | yes / no | **yes** | Open: 01.01 to 01.04 (the grove, the fallen warrior, the broken bow, the glint of the kundal) and the promise 01.08 ('the answer lies in an unfinished fire'). Close: 14.11 to 14.14 (the same grove, the offering never finished). Same frame, same altar, flame out. |
| 10 | Source honesty clauses | at least 1, no unverified quote | **yes (6 clauses)** | 02.05, 03.08, 07.08, 10.08, 10.09, 10.11. Verses quoted in Devanagari only in the description (4, all checked against the Sanskrit on valmikiramayan.net). No invented quote: every spoken speech is close paraphrase of a verse and carries no quotation marks. |

**Score: 10 of 10 on the checklist.** Not scored here: whether it will actually hold viewers; nobody can know that before the voice and picture exist.

### Beats (threat, loss or twist), estimated times
| Beat | Line | Est. time | Gap | Type | What |
|---|---|---|---|---|---|
| B01 | 01.01 | 0:00 | 0 s | dread / loss | the fallen warrior in the silent grove |
| B02 | 02.02 | 0:33 | 33 s | threat | the newborn's roar; Lanka shakes |
| B03 | 02.08 | 0:55 | 22 s | loss | Indra, king of the gods, is bound |
| B04 | 03.06 | 1:27 | 31 s | twist | the catch in the boon |
| B05 | 04.04 | 1:59 | 32 s | reversal | Angada strikes; Indrajit vanishes |
| B06 | 04.10 | 2:17 | 18 s | threat | the arrows are snakes |
| B07 | 05.03 | 2:42 | 25 s | rescue twist | Garuda |
| B08 | 06.05 | 3:20 | 38 s | threat | Indrajit's promise to his father |
| B09 | 06.09 | 3:38 | 18 s | threat | Brahma's weapon; the sky trembles |
| B10 | 07.09 | 4:07 | 29 s | loss | sixty-seven crore monkeys fall |
| B11 | 08.05 | 4:45 | 38 s | threat | Sita seized by the hair |
| B12 | 08.11 | 5:04 | 19 s | twist | 'Hanuman did not know': the illusion |
| B13 | 09.03 | 5:21 | 17 s | loss | Rama collapses |
| B14 | 10.04 | 6:01 | 40 s | twist | Indrajit is at Nikumbhila: the fire is the clock |
| B15 | 11.04 | 6:46 | 45 s | threat | Lakshman's vow |
| B16 | 12.05 | 7:25 | 39 s | twist | he stands up and leaves the unfinished fire |
| B17 | 12.14 | 8:05 | 40 s | dread / warning | 'you will never reach that banyan tree' |
| B18 | 13.10 | 8:43 | 38 s | dread | the wind stops and the fire forgets to burn |
| B19 | 13.20 | 9:29 | 46 s | loss / turn | the arrow; the head falls |
| B20 | 14.05 | 9:54 | 25 s | loss | Ravana falls senseless |
| end | | 10:37 | 44 s | | the last 44 s are the grief and the loop (Ravana's lament, then the grove) |

### Seeds and payoffs
| Seed | Kind | Seed line | Payoff line | Gap | What |
|---|---|---|---|---|---|
| S1 | boon with a catch | 03.07 (1:29) | 12.05, 13.20 (7:25) | 356 s (5.9 min) | Brahma's boon: death if he fights before the offering is done |
| S2 | a warning (Garuda) | 05.08 (2:58) | 08.13 (5:11) | 133 s (2.2 min) | never trust the demons in battle |
| S3 | a vow (Indrajit to his father) | 06.05 (3:20) | 14.06, 14.07 (10:00) | 400 s (6.7 min) | you will see Rama and Lakshman lying on the ground |
| S4 | a vow (Lakshman) | 09.09 (5:40) | 13.20, 14.03 (9:29) | 229 s (3.8 min) | I will end the pain Indrajit has caused (and the swans line, 11.04) |
| S5 | a warning (Hanuman to Indrajit) | 08.09 (4:56) | 14.02 (9:39) | 282 s (4.7 min) | you will not live long after this |
| S6 | a warning (Vibhishana) | 12.14 (8:05) | 14.01 (9:36) | 91 s (1.5 min) | you will never reach the banyan |
| S7 | a doubt (Lakshman) | 09.06 (5:34) | 13.14 (9:01) | 207 s (3.5 min) | dharma is nowhere to be seen |
| S8 | a boast (Indrajit) | 04.08 (2:09) | 13.05 (8:24) | 375 s (6.2 min) | not even Indra can see me |

Extra payoffs on the boon (S1): the catch is planted at 03.06 to 03.08; the clock is restated at 10.05 to 10.07 (Vibhishana); he leaves the fire at 12.05 to 12.06; the chariot that is not from the fire is 12.08; the answer is 14.11 to 14.14.

### Lessons spoken by a character (maximum 2)
- **Vibhishana, 12.11 to 12.12:** he left Ravana because of his faults (another's wealth, another's wife), tied to what we saw (Sita in the chariot, 08.02 to 08.09). Source 6.87.22 to 26.
- **Lakshman, 13.04:** wise is he who does what he says, tied to Indrajit's boasts (04.08, 13.01) and his unseen attacks (13.05). Source 6.88.13.

### The turn that makes the villain human
Indrajit is shown as a son who comforts his weeping father and promises (06.03 to 06.05), a warrior who keeps his rite to the end when he can (06.08), a nephew who throws kinship in his uncle's face (12.10), and above all a commander who leaves the one fire that keeps him safe because his soldiers are dying (12.01 to 12.06; Valmiki 6.86.14). His father's lament closes the story (14.09 to 14.10). The viewer is not told what to feel; 12.07 is the only line that says it, and it is marked as our opinion.

### Mood map (guide: one mood all the way is a failure)
dread (ch01, 02), wonder and pride (ch02 to 03), cold war dread (ch04), awe and relief (ch05), father and son tenderness then threat (ch06), grief and hope (ch07), horror then bitter twist (ch08), collapse and rage (ch09), secret and hurry (ch10), resolve (ch11), choice (ch12), roar then hush then silence (ch13), grief and peace (ch14).

## Decisions (for the owner, after the script auditor has read it)
1. **Pilot script:** Approve to voice / Change (what) / Reject. Suggestion: ____
2. **Hook:** A, the question (picked) / B, the claim / C, the number. Suggestion: ____
3. **Later-telling lines (10.09 to 10.11: fourteen sleepless years, Urmila's sleep):** keep with the 'later tellings' clause (as written) / cut from the film and keep in the description / move to Short 2's description only. Suggestion: ____
4. **Opinion lines (12.07 'commander's heart', 14.12 'perhaps he would live still'):** keep both / keep 12.07 only / cut both. Suggestion: ____
5. **Black goat in the rite (06.07, in the text 6.73.24; not drawn):** keep as spoken / cut the goat and keep the fire. Suggestion: ____
6. **Title:** A `How One Unfinished Fire Killed Indrajit | एक अधूरी आहुति, और इंद्रजीत का अंत` (picked) / B `Lakshman Killed the Man No God Could | जिसे कोई देवता नहीं मार सका, उसे लक्ष्मण ने मारा` / change (give one). Suggestion: ____
7. **This file:** Mark reviewed / Keep open. Suggestion: ____
