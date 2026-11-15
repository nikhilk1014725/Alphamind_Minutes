# Film draft: film-r-vibhishana, "Why Vibhishana Left His Brother | विभीषण ने भाई क्यों छोड़ा" (Maya-style pilot)

Scripter run 2026-11-15. Source: Valmiki Ramayana, Yuddha Kanda, as read on valmikiramayan.net (Vulgate numbering): sargas 9, 10, 16, 17, 18, 19, 84, 87, 109, 112. Voice for the first hearing: Edge `hi-IN-MadhurNeural` (owner wants to listen first). Voice marks D and C are for the later Knox pass.
Assumptions (one line): film of about 10 min (target 8 to 10 min of voice, 1,300 to 1,500 Hindi words); next story to tease = R15 (Ravan's end); the chant is read as plain text for now (no recording exists; see Decisions 1).
Numbers: 235 lines, 1326 spoken Hindi words (plus 28 chant words), estimate 12:41 (about 12.7 min at 2.2 words per second plus the `pause_after` gaps and 15 s / 8 s chants). Median line: 5 words.

## 1. Target viewer and theme
- **Viewer (one sentence):** a 20 to 30 year old Indian who has watched Ramayan clips on the phone and has a person at home (a brother, a father, an uncle) whom they love and who is in the wrong, plus the parent or grandparent who sits next to them and knows the Valmiki name, the shloka and the proverb "ghar ka bhedi Lanka dhaye".
- **Theme (one sentence):** when someone you love is wrong, silence is also a choice, and the one who speaks the bitter truth and pays for it is not the traitor.
- **Goal:** watch to the end (the verdict question), then press the next film (Ravan's last day).

## 2. Packaging first (locked before the script)
The Indrajit film ended on the public promise "Why did Vibhishana leave his own brother?" so the title is the same question, answered. Lint = `.claude/skills/yt-package/title.py` with thumbnail text "पाँच बार, एक बात" (English-tuned; rough guide on Hinglish).

| pattern | title | chars | lint score |
|---|---|---|---|
| Question gap | Why Vibhishana Left His Brother | विभीषण ने भाई क्यों छोड़ा | 59 | 80 |
| Claim + stake | He Told the Truth, So He Left | सच बोला, इसलिए घर छोड़ा | 55 | 80 |
| Number first | Five Times He Said It, Then Left | पाँच बार कहा, फिर घर छोड़ा | 61 | 62 |
| Pattern break | Rama Would Have Saved Even Ravana | राम रावण को भी बचा लेते | 59 | 80 |
| Direct challenge | Traitor or Truth-Teller? | भेदी या सच का साथी? | 46 | 84 |

**Pick: pair A.**
- Title: **Why Vibhishana Left His Brother | विभीषण ने भाई क्यों छोड़ा** (clear question, keeps the promise of the previous film, name up front).
- Thumbnail (words 4): **पाँच बार, एक बात** ("Five times, one sentence"). It is the other half: the title asks WHY, the thumbnail shows the stake (he said the same thing five times, 6.9.16 to 22) and does not repeat a title word.
- Picture: Vibhishana in the sky, hands joined, glow from below on his face; four shadows beside him; below, tiny silhouettes of monkeys holding trees and mountains. One focal subject (his face), 3 colours (dusk copper, black, lamp gold).
- Cover test: hide the title, the picture still asks "who is that man and why is the whole army below him armed?". Hide the picture, the title still pulls ("why would you leave your own brother?"). Pass.
- Honesty test: the film answers the title (ch13) and pays "five times" (02.08). Pass.
- Channel formula: epic story, Hindi narration, a real verse, a modern mirror. Pass.
- Backups: B "He Told the Truth, So He Left" (80/100, claim) and D "Rama Would Have Saved Even Ravana" (promise 1 of the teaser, but sidesteps the question the Indrajit film asked).

## 3. Cold open (0:00 to about 1:20), in this order, no greeting
**Three layers.** (1) First frame (works on mute): five dark silhouettes hang in a copper dusk sky, one with a raised mace; lamp glow. (2) Spoken lines: below. (3) Text overlay (4 words or fewer, the other half of the gap): **भेदी या सच का साथी?** / "Traitor, or truth?" (it is the QUESTION; the spoken line gives the picture).

- `01.00a` (CHANT, 0:00) सकृदेव प्रपन्नाय तवास्मीति च याचते। अभयं सर्वभूतेभ्यो ददाम्येतद्व्रतं मम॥  /  Valmiki Ramayana, Yuddha Kanda 6.18.33
- `01.00b` (D, 0:16) आसमान में पाँच परछाइयाँ रुकी हैं।  /  Five shadows hang still in the sky.
- `01.00c.1` (D, 0:19) नीचे वानर पेड़ और पहाड़ उठाए हैं।  /  Below, monkeys hold up trees and mountains.
- `01.00c.2` (D, 0:23) पूछ रहे हैं: मार दें?  /  They ask: shall we kill him?
- `01.00d.1` (D, 0:26) ऊपर से एक आवाज़ आती है:  /  From above a voice calls:
- `01.00d.2` (D, 0:29) राम से कहो, रावण का भाई आया है।  /  ‘Tell Rama that Ravana’s brother has come.’
- `01.00e` (C, 0:33) इस कहानी में तीन बातें हैं, जो शायद तुमने नहीं सुनीं।  /  This story holds three things you may never have heard.
- `01.00f` (C, 0:39) एक: राम ने कहा, रावण भी आए, तो मैं उसे भी बचाऊँगा।  /  One: Rama said that even Ravana, if he came, would be protected.
- `01.00g` (C, 0:44) दो: इसी आदमी ने अपने भतीजे की मौत का रास्ता दिखाया।  /  Two: this same man showed the way to his own nephew’s death.
- `01.00h` (C, 0:50) तीन: जिस भाई को छोड़ा, उसका अंतिम संस्कार भी इसी ने किया।  /  Three: the brother he left, he also gave the last rites.
- `01.00i.1` (C, 0:56) अगर कभी अपने ही घर में कोई ग़लत था,  /  If someone in your own home was ever in the wrong,
- `01.00i.2` (C, 1:00) तो ये कहानी तुम्हारे लिए है।  /  this story is for you.
- `01.00j.1` (C, 1:03) और आख़िर में तुम तय करोगे:  /  At the end you decide:
- `01.00j.2` (C, 1:06) ये ग़द्दार था, या सच का आदमी?  /  traitor, or the one man who spoke the truth?
- `01.00k` (C, 1:10) पर पहले ये बताओ: ये पाँचों आसमान में पहुँचे कैसे?  /  But first: how did these five end up in the sky?
- `01.00l` (C, 1:15) कुछ ही देर पहले ये लंका की सभा में था।  /  Only a short while ago, he stood in Lanka’s court.

Order check: (a) chant 01.00a (6.18.33, exact reference, `chant: true`); (b) mid-action, 3 lines: 01.00b to 01.00d (the five in the sky, the monkeys asking "shall we kill him?", "Tell Rama that Ravana's brother has come": Valmiki 6.17.2 to 17); (c) teaser of 3 concrete surprises 01.00f to 01.00h (Rama's vow even for Ravana, 6.18.34; the Nikumbhila secret, 6.84.14; the last rites, 6.109.24); (d) promise 01.00i to 01.00j (the viewer stake "ghar" and the verdict question); (e) bridge question 01.00k to 01.00l (how did the five reach the sky? a short while ago he was in Lanka's court) which chapter 2 answers. The title promise (Vibhishana, his brother) is confirmed by line 4 (about 0:25). No greeting. Names: "Ravana's brother" only; Vibhishana is named at 02.02, and the Sanskrit chant carries no name.

**Hook options considered (3 patterns, per playbook section 2).** The chosen cold open merges A and B.
- A (forbidden image + stake): the one above. Levers 1, 3, 5, 4. Qualifies: someone with a wrong person at home. Parts: pattern break (five shadows, monkeys with mountains) yes; stake line 01.00i; loop (traitor or truth) 01.00j; promise (three things + verdict); no names before 20 s except "Ravana's brother".
- B (everyone says X): "सब कहते हैं, घर का भेदी लंका ढाए। एक आदमी ने पाँच बार वही कहा, जो सब चुप थे।" Levers 5, 1.
- C (number first): "पाँच बार, एक ही वाक्य। फिर वो अपना घर छोड़ गया।" Levers 1, 3. (Kept as the ch02 punch 02.08.)

## 4. Chapter ladder (13 chapters, each with a handoff; chapter N+1 opens by answering chapter N's handoff)
| # | start | title `हिंदी | English` | emotion | handoff (the question the NEXT chapter answers) | set | on stage | chant |
|---|---|---|---|---|---|---|---|---|
| 1 | 0:00 | आसमान में रुके पाँच / Five Shadows in the Sky | dread, awe | How did the five get into the sky, and what did the man say in Lanka's court a short while before? | Dusk sky over the sea shore (glow + embers + vignette); Lanka court gate in dark carved stone, torches, smoke | Vibhishana (sky), four companions (silhouettes), vanaras below (silhouettes), Rama (frame only) | YES: 6.18.33 (plant, no gloss) |
| 2 | 1:20 | वो वाक्य जो पाँच बार कहा / The Sentence He Said Five Times | tension, hope | At dawn he comes back with no arguments, only signs: what signs? | Lanka court: dark carved stone pillars with diya stands, hanging lamps, smoke | Vibhishana, Ravana (shadow), ministers (silhouettes) | no |
| 3 | 2:13 | भोर में उसके पास संकेत थे / Signs Only He Dared to Name | dread | He tried once more; Ravana's answer was poison: what did Ravana say that broke the house? | Ravana's palace at dawn: Brahmins at a fire, bells, incense, curd and flower offerings; then vultures over a gopuram | Vibhishana, Ravana (back), priests, ministers (silhouettes) | no |
| 4 | 3:09 | वो जवाब जिसने घर तोड़ा / The Answer That Broke the House | grief, defiance | He is in the sky with four companions: what does Sugriva below do with five strangers? | The hall (dusk); balcony; the home doorstep with unlit diya and half-smudged rangoli; then back to the opening sky | Ravana, Vibhishana, four companions | no |
| 5 | 4:07 | दुश्मन का भाई या अपना? / Spy or Brother? | fear, suspense | Rama asks his counsellors what to do: what did they say? | The shore at dusk: stars, paper clouds, camp-fire glow; monkeys as silhouettes | Sugriva, Rama, Vibhishana (sky), vanaras (silhouettes) | no |
| 6 | 4:47 | चार ने शक किया, एक ने नहीं / Four Doubted, One Did Not | doubt, then trust | Everyone's eyes turn to Rama: what does he decide? | Council ring around a camp-fire (warm glow, embers), kusha grass, bows | Angada, Sharabha, Jambavan, Mainda, Hanuman, Rama | no |
| 7 | 5:41 | रावण भी आता, तो? / Even If Ravana Came | awe, relief (chant peak) | Crowned king of a land he does not own: did he sell his brother for a throne? (sag re-hook) | The shore: gold back-glow, marigold petals, hanging lamps; shloka card with gloss | Rama, Vibhishana, Lakshmana, Sugriva, four companions, vanaras | YES: 6.18.33 with word gloss |
| 8 | 7:13 | जो भेद उसने खोल दिया / The Secret He Gave Away | guilt, shock | He reaches the banyan with Lakshmana and his nephew is waiting: what do they say to each other? | Camp at night (Rama fainted), then the Nikumbhila grove: cold fog, banyan roots, a fire pit | Rama, Lakshmana, Vibhishana, four companions, Indrajit (silhouette) | no |
| 9 | 8:27 | आग के सामने चाचा / The Uncle Facing the Fire | anguish | Indrajit falls; Ravana stands alone; what is the last day like for the one who warned him? | The grove: fire flaring, banyan roots, Lanka towers as black cut-outs | Indrajit, Vibhishana, Lakshmana (frame only) | no |
| 10 | 9:35 | जिस दिन का डर था / The Day He Feared | shock | He walks up to his brother: what does he say? | Battlefield at red sunset: torn banners, a fallen chariot, grain and vignette | Ravana (fallen), Rama (distance), Vibhishana | no |
| 11 | 9:57 | भैया, आप धूल में क्यों? / Why Do You Lie in the Dust? | grief | He asks Rama: may I give my brother the last rites? What does Rama say? | Battlefield dusk, slow ash particles, a lamp going out | Vibhishana, Rama, Ravana (fallen) | no |
| 12 | 10:35 | जिसने मारा, उसी ने अपना कहा / The Killer Who Called Him His Own | peace, relief (chant) | The first question again: why did he leave? Now the film answers it. | Pyre of sandalwood, then Lanka gate with mango-leaf and marigold torans, golden kalash, rows of diyas, rangoli | Rama, Vibhishana, Lakshmana, four companions, people of Lanka | YES: 6.109.25 (card + gloss) |
| 13 | 11:38 | ग़द्दार कौन? / Who Is the Traitor? | reflection, warmth | (last chapter) Next story: how did Ravana really fall? | A doorway at night with the diya now lit; the opening dusk sky, descending figures; hanging stars | Vibhishana, four companions | YES (echo): 6.18.33 first half |

Parallel parts with the same shape: the three "doubters" (ch06) and the three speeches of Vibhishana (court 6.9, dawn 6.10, the sky 6.16) each run as "what he said, what Ravana did, the price". Callback chain of **four companions**: sky (01.00b, 04.08) > four counsellors who doubt him (06.05) > four armed companions at Nikumbhila (08.03) > four happiest at the coronation (12.11).

## 5. Sag re-hook (target 40 to 60 percent, about 7:04 in this estimate)
Marked line: **07.14 to 07.15** (about 7:04). Rama has accepted him even if Ravana himself had come (07.08 to 07.09, the biggest swing so far), and then crowns him "king of Lanka" on the shore, before the war (6.19.24 to 26). The question changes shape from "why did he leave?" to **"did he sell his brother for a throne?"** Ch08 then tests it: the Nikumbhila secret (a nephew's death) is the proof that makes the viewer doubt, and the mirror line 08.12 turns it on the viewer. Hanuman's honest line "maybe he wants the throne" (06.09 to 06.11, 6.17.66 to 67) is the plant for this re-hook, so the doubt is the tradition's own.

## 6. Line table (235 lines; D = Knox dramatic, C = Knox calm; every line has a `see`)
Notes: quotes in `cap` are the SENSE of the verse in plain words, not word-for-word translations, except the chants. "est. time" is a rough clock for pacing only. A `MIRROR:` prefix in `see` marks a mirror line.

| id | ch | say (Hindi) | cap (English) | voice | see | lever | loop | pause | est. time |
|---|---|---|---|---|---|---|---|---|---|
| 01.00a | ch01 | सकृदेव प्रपन्नाय तवास्मीति च याचते। अभयं सर्वभूतेभ्यो ददाम्येतद्व्रतं मम॥ | Valmiki Ramayana, Yuddha Kanda 6.18.33 | CHANT | Black screen, then one oil lamp lights; the Devanagari verse fades in with NO gloss (the gloss is held for ch07, so the verse is a plant) | L1 plant | F | 1.2 | 0:00 |
| 01.00b | ch01 | आसमान में पाँच परछाइयाँ रुकी हैं। | Five shadows hang still in the sky. | D | Dusk sky over a sea shore, five dark silhouettes against a copper cloud, one holding a raised mace (frame 0, works on mute) | L1 L5 | B | 0.4 | 0:16 |
| 01.00c.1 | ch01 | नीचे वानर पेड़ और पहाड़ उठाए हैं। | Below, monkeys hold up trees and mountains. | D | Silhouettes of vanaras on the shore, uprooted trees raised like spears, camp fires behind | L3 | G | 0.25 | 0:19 |
| 01.00c.2 | ch01 | पूछ रहे हैं: मार दें? | They ask: shall we kill him? | D | Sugriva’s face turned up, one clenched fist on a branch (insert) | L3 | G | 0.6 | 0:23 |
| 01.00d.1 | ch01 | ऊपर से एक आवाज़ आती है: | From above a voice calls: | D | Close on Vibhishana’s face in the sky, shawl in the wind, lamp-glow from below on his jaw | L3 L5 | A | 0.25 | 0:26 |
| 01.00d.2 | ch01 | राम से कहो, रावण का भाई आया है। | ‘Tell Rama that Ravana’s brother has come.’ | D | His joined hands against the copper cloud | L3 L5 | A | 0.9 | 0:29 |
| 01.00e | ch01 | इस कहानी में तीन बातें हैं, जो शायद तुमने नहीं सुनीं। | This story holds three things you may never have heard. | C | Three diyas on a dark ledge, lit one by one | L1 | C D E | 0.4 | 0:33 |
| 01.00f | ch01 | एक: राम ने कहा, रावण भी आए, तो मैं उसे भी बचाऊँगा। | One: Rama said that even Ravana, if he came, would be protected. | C | Rama’s calm face, one raised palm, bow resting on the ground | L5 | C | 0.4 | 0:39 |
| 01.00g | ch01 | दो: इसी आदमी ने अपने भतीजे की मौत का रास्ता दिखाया। | Two: this same man showed the way to his own nephew’s death. | C | A fingertip drawing a banyan tree in sand (insert) | L5 | D | 0.4 | 0:44 |
| 01.00h | ch01 | तीन: जिस भाई को छोड़ा, उसका अंतिम संस्कार भी इसी ने किया। | Three: the brother he left, he also gave the last rites. | C | A flame touching sandalwood logs, no face (insert) | L5 | E | 0.6 | 0:50 |
| 01.00i.1 | ch01 | अगर कभी अपने ही घर में कोई ग़लत था, | If someone in your own home was ever in the wrong, | C | A family doorway at night, a phone lit on the floor, a pair of chappals | L4 L2 | A | 0.25 | 0:56 |
| 01.00i.2 | ch01 | तो ये कहानी तुम्हारे लिए है। | this story is for you. | C | A hand on a door frame, hesitating | L4 L2 | A | 0.4 | 1:00 |
| 01.00j.1 | ch01 | और आख़िर में तुम तय करोगे: | At the end you decide: | C | Split frame: a sword’s shadow on one side | L1 | A | 0.25 | 1:03 |
| 01.00j.2 | ch01 | ये ग़द्दार था, या सच का आदमी? | traitor, or the one man who spoke the truth? | C | a single unlit lamp on the other | L1 | A | 0.6 | 1:06 |
| 01.00k | ch01 | पर पहले ये बताओ: ये पाँचों आसमान में पहुँचे कैसे? | But first: how did these five end up in the sky? | C | Pull back: the five silhouettes, the shore small and far below | L1 | B | 0.3 | 1:10 |
| 01.00l | ch01 | कुछ ही देर पहले ये लंका की सभा में था। | Only a short while ago, he stood in Lanka’s court. | C | Lanka court gate: dark carved stone, torches, smoke | L1 | B | 0.8 | 1:15 |
| 02.01.1 | ch02 | लंका की सभा। | Lanka’s court. | C | Carved stone pillars with diya stands, hanging lamps | L6 |  | 0.25 | 1:20 |
| 02.01.2 | ch02 | मंत्री डींग हाँक रहे थे। | The ministers were boasting. | C | Shadow-figures with raised fists, Ravana’s throne dark at the back | L6 |  | 0.3 | 1:22 |
| 02.02.1 | ch02 | तभी एक आदमी खड़ा हुआ। | Then one man stood up: | C | One figure rising among seated ones, only his face lit by a lamp | L3 |  | 0.25 | 1:24 |
| 02.02.2 | ch02 | रावण का छोटा भाई, विभीषण। | Ravana’s younger brother, Vibhishana. | C | His face in close-up, calm | L3 |  | 0.3 | 1:27 |
| 02.03 | ch02 | उसने हथियार उठाए राक्षसों को हाथ से बिठाया। | He waved the armed rakshasas back into their seats. | C | A raised open palm; spears lowering (insert: the hand) | L3 |  | 0.3 | 1:30 |
| 02.04.1 | ch02 | फिर हाथ जोड़कर कहा: | Then, with joined hands: | C | Joined hands in close-up, a sacred thread on the wrist (insert) | L2 |  | 0.25 | 1:33 |
| 02.04.2 | ch02 | भैया, ये युद्ध ठीक नहीं। | ‘Brother, this war is not right.’ | C | Ravana’s crowned silhouette, silent | L2 |  | 0.4 | 1:36 |
| 02.05.1 | ch02 | एक वानर समंदर लाँघ आया। | One monkey leapt the ocean. | C | A tiny silhouette crossing a vast sea under stars (insert: the sea) | L5 |  | 0.25 | 1:38 |
| 02.05.2 | ch02 | कौन सोच सकता था? | Who could have imagined it? | C | A lit brazier, a lowered head | L5 |  | 0.4 | 1:41 |
| 02.06 | ch02 | राम ने रावण का क्या बिगाड़ा था? | ‘What had Rama ever done to you?’ | C | Rama’s bow lying unstrung on kusha grass (insert) | L3 |  | 0.5 | 1:43 |
| 02.07.1 | ch02 | एक वाक्य बार-बार लौटता था: | One sentence kept returning: | C | A lamp flame that flickers each time the sentence returns (insert) | L1 |  | 0.25 | 1:47 |
| 02.07.2 | ch02 | सीता को लौटा दीजिए। | ‘Give Sita back.’ | C | A garden grove, one seated woman as a silhouette | L1 |  | 0.3 | 1:49 |
| 02.08.1 | ch02 | पाँच बार। | Five times. | D | Five flame-flickers in a row, one per count (insert) | L5 |  | 0.25 | 1:51 |
| 02.08.2 | ch02 | एक ही वाक्य। | The same sentence. | D | Then stillness, the flame upright | L5 |  | 1.0 | 1:52 |
| 02.09.1 | ch02 | तुमने कभी सच बोला है, | Have you ever spoken the truth | C | MIRROR: a family dinner table, everyone looking at their plates | L2 L4 |  | 0.25 | 1:55 |
| 02.09.2 | ch02 | जब पूरा कमरा चुप था? | while the whole room stayed silent? | C | MIRROR: one chair pushed back a little | L2 L4 |  | 0.9 | 1:57 |
| 02.10.1 | ch02 | वो रात गुज़री। | The night passed. | C | A night lamp burning low | L1 L3 |  | 0.25 | 2:01 |
| 02.10.2 | ch02 | भोर होते ही वह फिर रावण के महल पहुँचा। | At dawn he walked into Ravana’s palace again. | C | Dawn on a palace gopuram; a lone figure climbing carved stairs | L1 L3 |  | 0.4 | 2:02 |
| 02.11.1 | ch02 | इस बार उसके पास दलील नहीं थी। | This time he brought no arguments. | C | His empty hands (insert) | L1 | I | 0.25 | 2:07 |
| 02.11.2 | ch02 | इस बार उसके पास संकेत थे। | He brought signs. | C | A bronze lamp with black smoke curling up (insert) | L1 | I | 0.7 | 2:10 |
| 03.01.1 | ch03 | भोर का समय। | Dawn. | C | Dawn light through a carved jharokha | L6 |  | 0.25 | 2:13 |
| 03.01.2 | ch03 | पंडित रावण की जीत का आशीर्वाद पढ़ रहे थे। | Priests were chanting blessings for Ravana’s victory. | C | Brahmins at a fire altar, curd and flower bowls, incense smoke, brass bells | L6 |  | 0.3 | 2:15 |
| 03.02 | ch03 | विभीषण ने प्रणाम किया। नरमी से बात शुरू की। | He bowed, and began gently. | C | A bow, forehead near the floor; Ravana on a golden throne seen from behind | L2 |  | 0.4 | 2:19 |
| 03.03.1 | ch03 | भैया, जब से सीता लंका आई हैं, | ‘Brother, since Sita came to Lanka, | C | A garden grove under dark leaves | L1 |  | 0.25 | 2:24 |
| 03.03.2 | ch03 | कुछ ठीक नहीं है। | nothing has been right.’ | C | The same grove, a bird flying out of it | L1 |  | 0.4 | 2:27 |
| 03.04.1 | ch03 | यज्ञ की आग में धुआँ उठता है। | The sacred fire smokes. | C | A hawan kund, black smoke (insert) | L5 |  | 0.25 | 2:30 |
| 03.04.2 | ch03 | चिंगारियाँ उड़ती हैं। | It throws sparks, though the mantras are right. | C | A soot-black ladle (insert) | L5 |  | 0.3 | 2:33 |
| 03.05.1 | ch03 | दूध जम जाता है। | Milk curdles. | C | A pot of curdled milk (insert) | L5 |  | 0.25 | 2:35 |
| 03.05.2 | ch03 | हाथी बिगड़ जाते हैं। | Elephants lose their fire. | C | An elephant turning from its keeper | L5 |  | 0.25 | 2:37 |
| 03.05.3 | ch03 | घोड़े रोते हैं। | Horses cry out. | C | A horse’s wet eye (insert) | L5 |  | 0.4 | 2:39 |
| 03.06.1 | ch03 | कौए छतों पर चीख़ते हैं। | Crows scream from the rooftops. | C | Crow silhouettes on a tiled roof | L5 |  | 0.25 | 2:41 |
| 03.06.2 | ch03 | गिद्ध शहर के ऊपर घूमते हैं। | Vultures circle the city. | C | Vultures circling a gopuram tower in dusk | L5 |  | 0.7 | 2:43 |
| 03.07.1 | ch03 | बाक़ी सब चुप हैं। | ‘Everyone else is silent. | C | A row of ministers looking at the floor | L2 L4 |  | 0.25 | 2:47 |
| 03.07.2 | ch03 | इसलिए मुझे बोलना पड़ रहा है। | So I have to speak.’ | C | One empty golden seat | L2 L4 |  | 0.6 | 2:49 |
| 03.08.1 | ch03 | रावण ने कहा: मुझे किसी का डर नहीं। | Ravana answered: ‘I fear no one.’ | C | Ravana’s crowned silhouette, ten shadows on the wall | L3 |  | 0.25 | 2:52 |
| 03.08.2 | ch03 | और विभीषण को लौटा दिया। | And sent Vibhishana away. | C | Vibhishana’s back walking out | L3 |  | 0.7 | 2:56 |
| 03.09.1 | ch03 | फिर भी वह रुका नहीं। | Even so, he did not stop. | C | A staircase at night, one lamp on each landing | L1 L3 |  | 0.25 | 2:59 |
| 03.09.2 | ch03 | उसने एक बार और कोशिश की। | He tried one more time. | C | His hand on a carved door | L1 L3 |  | 0.4 | 3:01 |
| 03.10 | ch03 | और इस बार रावण का जवाब ज़हर था। | And this time Ravana’s answer was poison. | C | A cup tipping, dark liquid spreading on a stone floor (insert) | L1 |  | 0.7 | 3:04 |
| 04.01.1 | ch04 | रावण के शब्द बहुत कड़वे थे। | Ravana’s words were very bitter. | C | Ravana’s pointing hand, huge shadow on the wall | L3 |  | 0.25 | 3:09 |
| 04.01.2 | ch04 | इतने कि घर टूट गया। | Bitter enough to break a home. | C | Vibhishana’s face, not flinching | L3 |  | 0.5 | 3:12 |
| 04.02 | ch04 | कई कथाओं में रावण लात भी मारता है। | Many tellings say Ravana also kicked him. | C | A palm-leaf book beside a printed Ramcharitmanas (insert) | L5 |  | 0.4 | 3:15 |
| 04.03.1 | ch04 | वाल्मीकि के इस सर्ग में लात नहीं है। | Valmiki’s text here has no kick. | C | A finger tracing lines on a palm-leaf folio (insert) | L5 myth |  | 0.25 | 3:19 |
| 04.03.2 | ch04 | वो बाद की कथा है। | That is a later telling. | C | The finger lifts off the page | L5 myth |  | 0.6 | 3:22 |
| 04.04 | ch04 | मीठा बोलने वाले बहुत मिलते हैं। | ‘Sweet talkers are easy to find.’ | C | A platter of laddus on a table, a lamp unlit beside it (insert) | L2 |  | 0.4 | 3:25 |
| 04.05.1 | ch04 | कड़वा सच कहने वाले कम। | ‘Few speak a bitter truth. | C | The platter pushed aside | L2 |  | 0.25 | 3:28 |
| 04.05.2 | ch04 | सुनने वाले और भी कम। | Fewer still can hear one.’ | C | One hand holding a bare lamp | L2 |  | 0.8 | 3:31 |
| 04.06 | ch04 | उसने रावण को तब भी भैया कहा। | Even then he called Ravana brother. | C | Joined hands again, the sacred thread on the wrist | L2 |  | 0.4 | 3:34 |
| 04.07 | ch04 | मैं तुम्हें राम के बाणों से मरता नहीं देख सकता। | ‘I cannot bear to see you killed by Rama’s arrows.’ | C | Gold-tipped arrows reflected in a wet eye (insert) | L2 |  | 0.8 | 3:38 |
| 04.08.1 | ch04 | फिर उसने गदा उठाई। | Then he took up his mace. | D | His hand closing on a mace (insert) | L5 | B | 0.25 | 3:43 |
| 04.08.2 | ch04 | चार साथियों के साथ आसमान में उठ गया। | He rose into the sky with four companions. | D | Five silhouettes lifting off a carved balcony against a pink dusk, shawls streaming | L5 | B | 1.2 | 3:45 |
| 04.09 | ch04 | पीछे रह गए: पत्नी, बेटे, पूरा घर। | Left behind: his wife, his sons, his whole home. | C | An unlit diya on a doorstep, a half-smudged rangoli, an open gate (insert) | L2 | J | 1.0 | 3:50 |
| 04.10.1 | ch04 | सही होने की क़ीमत, | Has being right | C | MIRROR: a packed bag by a door | L2 L4 |  | 0.25 | 3:54 |
| 04.10.2 | ch04 | क्या कभी तुम्हारे अपने घर ने माँगी है? | ever cost you your own home? | C | MIRROR: a phone face down on a table | L2 L4 |  | 1.2 | 3:56 |
| 04.11.1 | ch04 | अब वापस उसी आसमान में चलो। | Back to that same sky. | C | The five silhouettes, the shore far below | L1 | B | 0.25 | 4:01 |
| 04.11.2 | ch04 | नीचे सुग्रीव सब देख रहा था। | Below, Sugriva was watching. | C | Sugriva’s face turned upward | L1 | B | 0.5 | 4:04 |
| 05.01.1 | ch05 | सुग्रीव ने वानरों से कहा: | Sugriva told the monkeys: | C | Sugriva pointing up, a mountain behind him | L3 |  | 0.25 | 4:07 |
| 05.01.2 | ch05 | ये पाँचों मारने आए हैं। | ‘These five have come to kill us.’ | C | Silhouettes raising trees | L3 |  | 0.3 | 4:10 |
| 05.02.1 | ch05 | विभीषण नीचे नहीं उतरा। | Vibhishana did not come down. | C | The five silhouettes against clouds | L3 |  | 0.25 | 4:12 |
| 05.02.2 | ch05 | आसमान से ही बोला। | He spoke from the sky. | C | His mouth, a held breath | L3 |  | 0.3 | 4:14 |
| 05.03.1 | ch05 | मैं रावण का छोटा भाई हूँ। | ‘I am Ravana’s younger brother. | C | His hand open toward the shore | L2 |  | 0.25 | 4:16 |
| 05.03.2 | ch05 | मैंने उसे बार-बार समझाया। | I urged him again and again.’ | C | A lamp in a far window | L2 |  | 0.3 | 4:19 |
| 05.04.1 | ch05 | उसने मेरा अपमान किया। | ‘He insulted me. | C | His empty hands, no weapon raised (insert) | L2 |  | 0.25 | 4:22 |
| 05.04.2 | ch05 | मैं पत्नी और बेटे छोड़कर आया हूँ। | I left my wife and sons to come here.’ | C | The doorstep diya again, still unlit (insert) | L2 |  | 0.7 | 4:24 |
| 05.05 | ch05 | बस राम तक ख़बर पहुँचा दो। | ‘Just let Rama know I have come.’ | C | Rama’s distant camp-fire | L3 |  | 0.4 | 4:28 |
| 05.06.1 | ch05 | राक्षस रूप बदल लेते हैं। | ‘Rakshasas change shape. | C | Sugriva close to Rama’s ear, a camp-fire between them | L5 |  | 0.25 | 4:31 |
| 05.06.2 | ch05 | ग़ायब हो जाते हैं। | They vanish.’ | C | A silhouette dissolving into smoke (insert) | L5 |  | 0.3 | 4:33 |
| 05.07.1 | ch05 | दुश्मन का भाई, भरोसे के लायक़ नहीं। | ‘An enemy’s brother cannot be trusted. | C | Sugriva’s urgent face | L3 |  | 0.25 | 4:35 |
| 05.07.2 | ch05 | इसे बाँध दीजिए। | Bind him.’ | C | A rope coiled on a wooden post (insert) | L3 |  | 0.6 | 4:39 |
| 05.08.1 | ch05 | राम ने सबकी बात सुनी। | Rama listened. | C | Rama in the middle, a ring of faces around the fire | L3 | G | 0.25 | 4:41 |
| 05.08.2 | ch05 | फिर पूछा: तुम सब क्या कहते हो? | Then asked: ‘What do all of you say?’ | C | The ring of faces, waiting | L3 | G | 0.8 | 4:43 |
| 06.01 | ch06 | अंगद बोले: दुश्मन के घर से आया है। | Angada: ‘He comes from the enemy’s house.’ | C | Angada’s face, gold armlet, arms crossed, lit from below by the fire | L3 |  | 0.3 | 4:47 |
| 06.02 | ch06 | शरभ बोले: पहले जासूस भेजो। | Sharabha: ‘Send a spy first.’ | C | Sharabha, arms crossed, lit from below | L3 |  | 0.3 | 4:51 |
| 06.03 | ch06 | जांबवान बोले: बुरे वक़्त पर आया है। | Jambavan: ‘He came at a bad hour.’ | C | Jambavan’s white-whiskered face, lit from below | L3 |  | 0.3 | 4:54 |
| 06.04 | ch06 | मैंद बोले: पहले पूछकर परखो। | Mainda: ‘Question him first.’ | C | Mainda, lit from below | L3 |  | 0.4 | 4:57 |
| 06.05.1 | ch06 | चार सलाहकार। | Four counsellors. | D | Four faces in a row, each lit from below | L5 |  | 0.25 | 5:00 |
| 06.05.2 | ch06 | चारों को शक था। | Four doubts. | D | Four pairs of eyes, one fire | L5 |  | 0.8 | 5:01 |
| 06.06.1 | ch06 | फिर हनुमान उठे। | Then Hanuman rose. | C | Hanuman standing, one hand on his chest, firelight on his face | L5 |  | 0.25 | 5:04 |
| 06.06.2 | ch06 | न झगड़ा, न ज़िद। | No quarrel, no stubbornness. | C | His calm eyes | L5 |  | 0.3 | 5:05 |
| 06.07.1 | ch06 | उसका चेहरा देखो। | ‘Look at his face. | C | Close on Vibhishana’s steady eyes, no sweat | L2 |  | 0.25 | 5:07 |
| 06.07.2 | ch06 | मन की बात चेहरे से छुपती नहीं। | What is in the heart always shows.’ | C | A lamp beside his face | L2 |  | 0.6 | 5:09 |
| 06.08 | ch06 | फिर हनुमान ने वो कहा, जो कोई नहीं कहता। | Then Hanuman said what no one says aloud. | C | Hanuman’s eyes, a pause | L1 |  | 0.4 | 5:13 |
| 06.09 | ch06 | हो सकता है, विभीषण को लंका का राज चाहिए। | ‘Maybe Vibhishana wants the throne of Lanka.’ | C | An empty golden crown in a shadowed niche (insert) | L5 |  | 0.8 | 5:17 |
| 06.10.1 | ch06 | उसने बाली का अंत देखा है। | ‘He has seen Vali’s end. | C | Sugriva’s crown on a rock beside a fallen bow | L5 |  | 0.25 | 5:22 |
| 06.10.2 | ch06 | सुग्रीव का राजतिलक देखा है। | He has seen Sugriva crowned.’ | C | Sugriva looking away | L5 |  | 0.5 | 5:25 |
| 06.11.1 | ch06 | हमारी नज़र में, यही सबसे ईमानदार बात थी। | In our view this was the most honest line: | C | Vibhishana’s four companions looking at the sea | L2 |  | 0.25 | 5:28 |
| 06.11.2 | ch06 | सच का साथ देने वाले को भी घर चाहिए। | even a man who stands for truth needs a home. | C | A lit window in a far house | L2 |  | 0.7 | 5:32 |
| 06.12 | ch06 | आख़िर में सबकी नज़रें राम पर टिक गईं। | In the end, every eye turned to Rama. | C | Rama seated on kusha grass, firelight, a hush | L1 | G | 1.0 | 5:37 |
| 07.01.1 | ch07 | राम ने सबको ध्यान से सुना। | Rama listened to all. | C | Rama’s eyes turning, a still face | L3 |  | 0.25 | 5:41 |
| 07.01.2 | ch07 | फिर सुग्रीव की ओर देखा। | Then he looked at Sugriva. | C | Sugriva’s lowered eyes | L3 |  | 0.4 | 5:44 |
| 07.02.1 | ch07 | पर जो शरण माँगने आए, | ‘But one who comes asking for refuge, | C | Rama’s open palm, steady | L2 |  | 0.25 | 5:47 |
| 07.02.2 | ch07 | मैं उसे लौटाता नहीं। | I do not turn away.’ | C | The shore, a lamp placed on the sand | L2 |  | 1.0 | 5:49 |
| 07.03.1 | ch07 | ध्यान दीजिए। | Listen closely. | C | The opening lamp, lit again | L1 | F | 0.25 | 5:52 |
| 07.03.2 | ch07 | ये वही श्लोक है, जो फ़िल्म की शुरुआत में गूँजा था। | This is the verse you heard at the start of this film. | C | The shloka card slides in: Devanagari with a gloss under each word | L1 | F | 0.4 | 5:53 |
| 07.04 | ch07 | सकृदेव प्रपन्नाय तवास्मीति च याचते। अभयं सर्वभूतेभ्यो ददाम्येतद्व्रतं मम॥ | Valmiki Ramayana, Yuddha Kanda 6.18.33 | CHANT | Shloka card: reference line, large Devanagari, word-by-word English gloss, each word glowing as it is chanted; marigold border | L1 pay | F | 1.0 | 5:59 |
| 07.05.1 | ch07 | जो एक बार कह दे: मैं आपका हूँ। | ‘Whoever says to me just once: I am yours, | C | Card line: the meaning as subtitle, a single lamp | L2 |  | 0.25 | 6:15 |
| 07.05.2 | ch07 | राम उसे सब प्राणियों से अभय देते हैं। | I give him safety from all beings.’ | C | Rama’s hand raised in blessing | L2 |  | 0.4 | 6:19 |
| 07.06 | ch07 | ये मेरा व्रत है। | ‘This is my vow.’ | C | A bow laid down on the grass, a lit diya beside it (insert) | L2 |  | 1.5 | 6:23 |
| 07.07 | ch07 | और फिर राम ने वो कहा, जिसकी किसी को उम्मीद नहीं थी। | Then Rama said what no one expected. | C | Sugriva’s widening eyes | L5 |  | 0.5 | 6:26 |
| 07.08.1 | ch07 | विभीषण हो, या ख़ुद रावण आ जाए। | ‘Be it Vibhishana, or Ravana himself. | D | Close on Rama’s calm face | L5 | C | 0.25 | 6:32 |
| 07.08.2 | ch07 | मैंने अभय दे दिया। | I have given safety.’ | D | Behind him, Sugriva stunned | L5 | C | 1.5 | 6:35 |
| 07.09.1 | ch07 | रावण भी। | Even Ravana. | D | The opening lamp, burning steadily on the ground (insert) | L5 | C | 0.25 | 6:39 |
| 07.09.2 | ch07 | हाँ। रावण भी। | Yes. Even Ravana. | D | Its flame, upright | L5 | C | 0.9 | 6:40 |
| 07.10.1 | ch07 | विभीषण नीचे उतरा। | Vibhishana came down. | C | Five figures landing on the sand | L6 |  | 0.25 | 6:42 |
| 07.10.2 | ch07 | राम के चरणों में सिर रख दिया। | He placed his head at Rama’s feet. | C | A forehead on the ground, four companions kneeling behind | L6 |  | 0.4 | 6:44 |
| 07.11 | ch07 | बोला: मैंने लंका छोड़ी। मित्र छोड़े। धन छोड़ा। | ‘I left Lanka, my friends, my wealth. My life is yours.’ | C | His open empty hands on the sand (insert) | L2 |  | 0.5 | 6:47 |
| 07.12.1 | ch07 | राम ने उसी वक़्त समंदर का जल मँगवाया। | At once, Rama had sea water brought. | C | A golden pot lifted by Lakshmana, the sea behind | L5 | H | 0.25 | 6:51 |
| 07.12.2 | ch07 | और उसे लंका का राजा बना दिया। | And crowned him king of Lanka. | C | Sea water poured over his head; monkeys cheering with raised arms | L5 | H | 0.4 | 6:55 |
| 07.13.1 | ch07 | युद्ध शुरू होने से पहले। | Before the war had even begun. | C | A crowned head in front of the unreachable sea | L5 | H | 0.25 | 6:59 |
| 07.13.2 | ch07 | लंका अभी उसकी नहीं थी। | Lanka was not yet his. | C | Lanka’s towers as faint cut-outs on the horizon | L5 | H | 0.7 | 7:01 |
| 07.14 | ch07 | पर अब सवाल बदल गया। | But now the question changed. | C | RE-HOOK: the crowned head, the shadow behind it shaped like a man leaving a house | L1 L5 | H | 0.8 | 7:04 |
| 07.15 | ch07 | क्या उसने भाई को एक गद्दी के लिए बेच दिया? | Did he sell his brother for a throne? | C | A golden throne in silhouette, an empty doorway beside it | L1 L5 | H | 1.2 | 7:07 |
| 08.01.1 | ch08 | अगर पिछली कहानी देखी है, | If you saw the last story, | C | Foggy Nikumbhila grove, a banyan tree | L1 |  | 0.25 | 7:13 |
| 08.01.2 | ch08 | तो अगली रात तुम्हें याद होगी। | you will remember the night that came next. | C | A cold fire pit | L1 |  | 0.4 | 7:16 |
| 08.02.1 | ch08 | राम बेहोश पड़े थे। | Rama lay unconscious. | C | Rama in Lakshmana’s lap | L3 |  | 0.25 | 7:19 |
| 08.02.2 | ch08 | ख़बर आई थी: इंद्रजीत ने सीता को मार दिया। | The news: Indrajit had killed Sita. | C | A monkey’s wet eyes (insert) | L3 |  | 0.4 | 7:21 |
| 08.03.1 | ch08 | विभीषण आया। | Vibhishana arrived. | C | Vibhishana stepping into the firelight | L5 | I | 0.25 | 7:25 |
| 08.03.2 | ch08 | चार हथियारबंद साथी अब भी उसके साथ थे। | His four armed companions were still at his side. | C | Four armed silhouettes behind him, as in the sky | L5 | I | 0.4 | 7:27 |
| 08.04.1 | ch08 | उसने कहा: ये झूठ है। | ‘This is false. | C | Vibhishana’s face, certain, lit by a camp-fire | L2 |  | 0.25 | 7:31 |
| 08.04.2 | ch08 | मैं अपने भाई को जानता हूँ। | I know my brother.’ | C | His hand on his chest | L2 |  | 0.5 | 7:33 |
| 08.05.1 | ch08 | फिर उसने वो बताया, | Then he told them | C | His lips, a held breath (insert) | L1 |  | 0.25 | 7:36 |
| 08.05.2 | ch08 | जो सिर्फ़ घर का आदमी जानता था। | what only a family member could know. | C | The banyan grove on a map drawn in sand | L1 |  | 0.5 | 7:38 |
| 08.06.1 | ch08 | निकुंभिला नाम की जगह। | ‘A place called Nikumbhila. | C | A fingertip drawing a banyan tree in sand (insert) | L5 | D | 0.25 | 7:42 |
| 08.06.2 | ch08 | वहाँ इंद्रजीत हवन करेगा। | Indrajit will make his fire offering there.’ | C | A small flame drawn beside it | L5 | D | 0.4 | 7:44 |
| 08.07.1 | ch08 | हवन पूरा हुआ, | ‘If the rite is finished, | D | Indrajit’s silhouette before a roaring fire | L3 | D | 0.25 | 7:46 |
| 08.07.2 | ch08 | तो देवता भी उसे नहीं हरा पाएँगे। | even the gods cannot beat him.’ | D | Banyan roots like hands | L3 | D | 0.5 | 7:48 |
| 08.08.1 | ch08 | उससे पहले उसे रोकना होगा। | ‘Stop him before it ends. | C | Lakshmana’s hand on his quiver | L3 | D | 0.25 | 7:52 |
| 08.08.2 | ch08 | लक्ष्मण को भेजिए। | Send Lakshmana.’ | C | His eyes meeting Rama’s | L3 | D | 0.8 | 7:54 |
| 08.09.1 | ch08 | कहावत है: घर का भेदी, लंका ढाए। | There is a saying: ‘the traitor in the house brings Lanka down.’ | C | A cracked clay pot on a doorstep (insert) | L5 |  | 0.25 | 7:56 |
| 08.09.2 | ch08 | कहते हैं, ये इसी आदमी पर बनी। | They say it was made for him. | C | His back, the fire-glow on it | L5 |  | 0.5 | 8:00 |
| 08.10 | ch08 | पर क्या वो भेदी था? | But was he a traitor? | C | Five cold lamps from the court in a row | L1 |  | 0.5 | 8:04 |
| 08.11.1 | ch08 | हमारी नज़र में, भेद तब खुला, | In our view, the secret came out | C | A closed carved door | L2 |  | 0.25 | 8:06 |
| 08.11.2 | ch08 | जब सारे रास्ते बंद हो चुके थे। | only when every other road was closed. | C | A hand falling from the door | L2 |  | 0.7 | 8:09 |
| 08.12.1 | ch08 | अगर सच तुम्हारे अपने भाई के ख़िलाफ़ जाए, | If the truth went against your own brother, | C | MIRROR: a phone with a family group chat | L2 L4 |  | 0.25 | 8:13 |
| 08.12.2 | ch08 | तो क्या तुम बोलोगे? | would you speak? | C | MIRROR: ‘typing…’ under a brother’s name | L2 L4 |  | 1.1 | 8:17 |
| 08.13.1 | ch08 | लक्ष्मण के साथ वो बरगद पहुँचा। | He reached the banyan with Lakshmana. | C | The two men at the edge of the grove | L1 | K | 0.25 | 8:20 |
| 08.13.2 | ch08 | और सामने खड़ा था उसका अपना भतीजा। | And waiting there was his own nephew. | C | Indrajit’s silhouette stepping out of the fire-glow | L1 | K | 0.9 | 8:23 |
| 09.01.1 | ch09 | इंद्रजीत ने चाचा को देखा। | Indrajit saw his uncle. | C | Indrajit’s face lit by fire, jaw clenched | L3 |  | 0.25 | 8:27 |
| 09.01.2 | ch09 | उसकी आवाज़ में आग थी। | His voice turned to fire. | C | His eyes, wet with rage | L3 |  | 0.3 | 8:30 |
| 09.02.1 | ch09 | आप मेरे पिता के भाई हैं। | ‘You are my father’s brother. | C | The same face, close | L3 |  | 0.25 | 8:32 |
| 09.02.2 | ch09 | इसी घर में पले हैं। | You grew up in this house.’ | C | A carved house pillar, firelit | L3 |  | 0.3 | 8:35 |
| 09.03.1 | ch09 | आपको अपनों का मोह नहीं। | ‘You have no love for your own. | C | A clenched fist on a bowstring (insert) | L3 |  | 0.25 | 8:38 |
| 09.03.2 | ch09 | आपने दुश्मन की शरण ली। | You took refuge with the enemy.’ | C | Vibhishana’s face taking it | L3 |  | 0.6 | 8:40 |
| 09.04.1 | ch09 | मैं राक्षसों के कुल में जन्मा हूँ। | ‘I was born into a family of rakshasas. | C | Vibhishana’s hand on his own chest | L2 |  | 0.25 | 8:43 |
| 09.04.2 | ch09 | ये सच है। | That is true.’ | C | His steady eyes | L2 |  | 0.4 | 8:46 |
| 09.05 | ch09 | पर मेरा स्वभाव राक्षस का नहीं। | ‘But my nature is not a rakshasa’s.’ | D | Close on his eyes, the fire in them | L5 |  | 1.0 | 8:48 |
| 09.06.1 | ch09 | क्रूरता में मेरा मन नहीं लगता। | ‘Cruelty gives me no joy. | C | A drawn bow lowered by one hand (insert) | L2 |  | 0.25 | 8:52 |
| 09.06.2 | ch09 | अधर्म में भी नहीं। | Neither does adharma.’ | C | The bow on the grass | L2 |  | 0.4 | 8:55 |
| 09.07.1 | ch09 | तीन दोष गिनाए: | He named three faults: | C | Three inserts: a coin | L5 |  | 0.25 | 8:57 |
| 09.07.2 | ch09 | पराया धन। पराई स्त्री। अपनों पर शक। | another’s wealth, another’s wife, distrust of friends. | C | a bangle, then a locked door | L5 |  | 0.5 | 8:59 |
| 09.08.1 | ch09 | और आख़िर में: ये लंका नहीं टिकेगी। | ‘Lanka will not last. | D | Fire flaring; Lanka’s towers as black cut-outs | L5 |  | 0.25 | 9:02 |
| 09.08.2 | ch09 | न तुम। न तुम्हारे पिता। | Not you, and not your father.’ | D | Ravana’s distant silhouette | L5 |  | 0.9 | 9:06 |
| 09.09.1 | ch09 | ध्यान दीजिए। | Notice: | C | His lips, the thread on his wrist (insert) | L2 |  | 0.25 | 9:09 |
| 09.09.2 | ch09 | यहाँ भी उसने रावण को मेरा भाई ही कहा। | even here, he called Ravana ‘my brother’. | C | The distant throne | L2 |  | 0.5 | 9:10 |
| 09.10.1 | ch09 | फिर लक्ष्मण का बाण चला। | Then Lakshmana’s arrow flew. | C | An arrow in flight | L6 | K | 0.25 | 9:15 |
| 09.10.2 | ch09 | इंद्रजीत गिर गया। | Indrajit fell. | C | A fallen bow in the grass | L6 | K | 0.4 | 9:17 |
| 09.11 | ch09 | वो पूरी रात पिछली कहानी में है। | That whole night is in the last story. | C | A banyan at dawn, quiet | L6 | K | 0.6 | 9:19 |
| 09.12.1 | ch09 | बेटा गया। भाई पहले गया था। | The son was gone. The brother had gone before. | C | Empty seats around a huge throne | L3 L5 |  | 0.25 | 9:23 |
| 09.12.2 | ch09 | अब रावण अकेला था। | Now Ravana stood alone. | C | Ravana alone, ten shadows | L3 L5 |  | 0.8 | 9:26 |
| 09.13.1 | ch09 | आख़िरी दिन आया। | The last day came: | C | A red sky over the battlefield | L1 |  | 0.25 | 9:28 |
| 09.13.2 | ch09 | वही दिन, जिससे वह रावण को बचाना चाहता था। | the very day he had tried to save Ravana from. | C | Banners hanging still | L1 |  | 0.5 | 9:30 |
| 10.01 | ch10 | राम का एक बाण। ब्रह्मास्त्र। | One arrow of Rama: the Brahma weapon. | D | An arrow cutting a red sky, a charioteer’s hand tight on the reins (insert) | L5 |  | 0.5 | 9:35 |
| 10.02 | ch10 | रावण रथ से गिर पड़ा। | Ravana fell from his chariot. | D | A fallen chariot, a rolling crown (insert), dust | L5 |  | 1.5 | 9:37 |
| 10.03 | ch10 | कई कथाओं में विभीषण ने बाण से पहले नाभि का अमृत बताया। | Many tellings say Vibhishana named the nectar in Ravana’s navel. | C | A palm-leaf folio, a finger tracing the lines (insert) | L5 myth |  | 0.4 | 9:41 |
| 10.04 | ch10 | वाल्मीकि के पाठ में ये बात नहीं मिलती। | Valmiki’s text does not have this. | C | The finger lifting off the page | L5 myth |  | 0.7 | 9:47 |
| 10.05.1 | ch10 | वो भाई के पास पहुँचा। | He walked up to his brother. | C | Vibhishana’s slow footsteps on a silent battlefield | L1 | M | 0.25 | 9:51 |
| 10.05.2 | ch10 | और क्या कहा उसने? | And what did he say? | C | Torn banners | L1 | M | 0.8 | 9:54 |
| 11.01 | ch11 | वह फूट-फूटकर रोया। | He wept without stopping. | C | A hand on a cold armlet (insert) | L2 |  | 0.5 | 9:57 |
| 11.02.1 | ch11 | भैया, आप तो ऊँचे पलंग पर सोते थे। | ‘Brother, you deserved a royal bed. | C | Ravana’s fallen crown in the dust (insert) | L2 |  | 0.25 | 9:58 |
| 11.02.2 | ch11 | आज धूल में क्यों? | Why do you lie in the dust?’ | C | His armlets, motionless (insert) | L2 |  | 0.7 | 10:02 |
| 11.03.1 | ch11 | मैंने कहा था। | ‘I told you. | C | Vibhishana’s hand on the still hand | L2 |  | 0.25 | 10:05 |
| 11.03.2 | ch11 | आपने नहीं सुना। | You did not listen.’ | C | The hand, open | L2 |  | 1.1 | 10:06 |
| 11.04.1 | ch11 | प्रहस्त। इंद्रजीत। कुंभकर्ण। अतिकाय। नरांतक। | Prahasta, Indrajit, Kumbhakarna, Atikaya, Narantaka: | C | Five empty chariots in a line, silhouettes | L5 |  | 0.25 | 10:09 |
| 11.04.2 | ch11 | सबने सलाह ठुकराई। | all ignored good advice. | C | The last one burning | L5 |  | 0.6 | 10:11 |
| 11.05.1 | ch11 | सूरज गिर गया। | ‘The sun has fallen. | C | A lamp going out in a gust | L2 |  | 0.25 | 10:13 |
| 11.05.2 | ch11 | चाँद अँधेरे में डूब गया। | The moon is swallowed by darkness.’ | C | The moon behind a dark cloud | L2 |  | 0.7 | 10:15 |
| 11.06 | ch11 | दान। वेद का ज्ञान। यज्ञ की अग्नि। | He counted Ravana’s good: his gifts, his Vedic learning, his sacred fire. | C | A gold ladle at a fire altar, scrolls (insert) | L2 |  | 0.5 | 10:18 |
| 11.07.1 | ch11 | राम ने कहा: वो कायर की तरह नहीं मरा। | Rama said: ‘He did not die like a coward. | C | Rama’s bow lowered to the ground, his head bowed | L2 |  | 0.25 | 10:22 |
| 11.07.2 | ch11 | लड़ते हुए गिरा। | He fell fighting.’ | C | A broken banner pole against a red sky | L2 |  | 0.7 | 10:26 |
| 11.08.1 | ch11 | विभीषण ने पूछा: | Vibhishana asked: | C | Joined hands before Rama | L1 | N | 0.25 | 10:28 |
| 11.08.2 | ch11 | क्या मैं भाई का अंतिम संस्कार कर सकता हूँ? | ‘May I perform my brother’s last rites?’ | C | Pyre wood waiting behind (insert) | L1 | N | 1.0 | 10:30 |
| 12.01.1 | ch12 | राम ने एक वाक्य कहा। | Rama said one line, | C | Rama’s calm face | L1 | N | 0.25 | 10:35 |
| 12.01.2 | ch12 | हर घर के काम का। | useful in every home. | C | A lamp beside him | L1 | N | 0.5 | 10:37 |
| 12.02 | ch12 | मरणान्तानि वैराणि निर्वृत्तं नः प्रयोजनम्। | Valmiki Ramayana, Yuddha Kanda 6.109.25 | CHANT | Shloka card: reference line, Devanagari, word gloss, pattern border; a lone lamp | L2 |  | 1.0 | 10:40 |
| 12.03 | ch12 | मरने के साथ वैर ख़त्म हो जाता है। | ‘Enmity ends with death.’ | C | The lamp from the card, steady | L2 |  | 0.4 | 10:49 |
| 12.04.1 | ch12 | हमारा काम पूरा हुआ। | ‘Our work is done. | C | Rama’s hand lifted toward the pyre | L2 |  | 0.25 | 10:53 |
| 12.04.2 | ch12 | इसका संस्कार करो। | Perform his last rites.’ | C | The pyre wood | L2 |  | 0.5 | 10:55 |
| 12.05 | ch12 | ये मेरा भी उतना ही है, जितना तुम्हारा। | ‘He is as much mine as he is yours.’ | C | Rama’s bowed head | L2 |  | 1.5 | 10:57 |
| 12.06.1 | ch12 | जिसने उसे मारा, | The one who killed him | C | Rama and Vibhishana side by side before the pyre, silhouettes | L5 |  | 0.25 | 11:02 |
| 12.06.2 | ch12 | उसी ने उसे अपना कहा। | called him his own. | C | Rama’s folded hands | L5 |  | 0.9 | 11:04 |
| 12.07 | ch12 | विभीषण ने भाई का अंतिम संस्कार किया। | Vibhishana performed his brother’s last rites. | C | A single flame touching sandalwood logs; a ghee ladle (insert) | L6 | E | 1.1 | 11:07 |
| 12.08.1 | ch12 | फिर राम ने लक्ष्मण से कहा: | Then Rama told Lakshmana: | C | Mango-leaf and marigold torans on a Lanka gate | L6 |  | 0.25 | 11:11 |
| 12.08.2 | ch12 | विभीषण को लंका का राजा बनाओ। | ‘Crown Vibhishana king of Lanka.’ | C | Lakshmana’s bow | L6 |  | 0.4 | 11:14 |
| 12.09.1 | ch12 | किनारे पर किया वादा, | The promise made on the shore | C | The golden pot from the shore, now on a carved stand | L6 | H | 0.25 | 11:17 |
| 12.09.2 | ch12 | अब लंका में पूरा हुआ। | was now kept in Lanka. | C | Rows of diyas lit along a stair | L6 | H | 0.5 | 11:19 |
| 12.10.1 | ch12 | सोने का घड़ा। समंदर का जल। | A golden pot, sea water. | C | Golden kalash tilting, water over his head, marigold garlands | L6 |  | 0.25 | 11:22 |
| 12.10.2 | ch12 | राक्षस और वानर, एक साथ। | Rakshasas and monkeys standing together. | C | Rakshasas and monkeys, side by side | L6 |  | 0.5 | 11:25 |
| 12.11 | ch12 | उसके वही चार साथी सबसे ज़्यादा ख़ुश थे। | His four companions were the happiest of all. | C | Four faces, flower petals falling | L5 | I | 0.7 | 11:28 |
| 12.12 | ch12 | लोग दही, अक्षत, मिठाई, फूल लाए। | The people brought curd, rice, sweets and flowers. | C | Hands offering a thali: curd, rice, sweets, flowers | L6 |  | 0.5 | 11:32 |
| 12.13 | ch12 | तो अब, वही सवाल। | So now, the same question. | C | The dusk sky of the opening, empty of figures | L1 |  | 0.6 | 11:36 |
| 13.01 | ch13 | विभीषण ने भाई को क्यों छोड़ा? | Why did Vibhishana leave his brother? | C | Five silhouettes against dusk again, slowly descending | L1 | A | 0.7 | 11:38 |
| 13.02.1 | ch13 | वो अचानक नहीं गया। | He did not leave suddenly. | C | Five flames | L5 |  | 0.25 | 11:41 |
| 13.02.2 | ch13 | सभा में पाँच बार कहा। भोर में फिर कहा। | Five times in court, again at dawn, | C | Then one | L5 |  | 0.25 | 11:43 |
| 13.02.3 | ch13 | फिर एक बार और। | and once more. | C | Then one | L5 |  | 0.5 | 11:48 |
| 13.03.1 | ch13 | हमारी नज़र में, वो इसलिए गया, | In our view, he left | C | A lit diya carried out of a dark hall by one hand | L2 |  | 0.25 | 11:50 |
| 13.03.2 | ch13 | क्योंकि चुप रहना भी साथ देना था। | because staying silent would also have meant going along. | C | The dark hall behind | L2 |  | 0.9 | 11:53 |
| 13.04 | ch13 | पर उसने रावण को आख़िर तक भाई कहा। | But to the very end, he called Ravana his brother. | C | Vibhishana at the pyre, hands joined, a thread on his wrist | L2 |  | 0.5 | 11:57 |
| 13.05 | ch13 | तो ग़द्दार कौन? | So who is the traitor? | D | Two shadows on a wall: one leaving, one standing still | L1 | A | 0.7 | 12:01 |
| 13.06.1 | ch13 | जो घर छोड़ गया? | The one who left? | C | A house-shaped shadow slowly tilting | L2 | A | 0.25 | 12:03 |
| 13.06.2 | ch13 | या जो डूबता घर देखकर भी चुप रहा? | Or the one who watched the house sink and stayed silent? | C | A man sitting still in it | L2 | A | 1.1 | 12:05 |
| 13.07.1 | ch13 | तुम्हारे घर में कोई ग़लत राह पर हो, | If someone in your home is on a wrong path, | C | MIRROR: a doorway at night, one lit diya on the threshold (the unlit diya of ch04, now lit) | L2 L4 |  | 0.25 | 12:10 |
| 13.07.2 | ch13 | तो तुम क्या करोगे? | what will you do? | C | MIRROR: a hand over the diya | L2 L4 |  | 0.5 | 12:14 |
| 13.08.1 | ch13 | चुप रहोगे? समझाओगे? | Stay silent? Explain? | C | The same doorway, a hand reaching for the diya | L2 |  | 0.25 | 12:16 |
| 13.08.2 | ch13 | या छोड़ दोगे? | Or leave? | C | The diya, steady | L2 |  | 1.0 | 12:18 |
| 13.09 | ch13 | सकृदेव प्रपन्नाय तवास्मीति च याचते। | Valmiki Ramayana, Yuddha Kanda 6.18.33 | CHANT | The first half of the verse in gold over the lit diya | L6 echo | F | 1.0 | 12:20 |
| 13.10.1 | ch13 | आसमान में रुके वो पाँच, | The five who hung in the sky | C | Five figures at a lit gate, fresh rangoli | L6 | B | 0.25 | 12:29 |
| 13.10.2 | ch13 | अब ज़मीन पर थे। | now stood on solid ground. | C | The diya burning on the threshold | L6 | B | 0.9 | 12:32 |
| 13.11.1 | ch13 | पर रावण असल में गिरा कैसे? | But how did Ravana really fall? | C | A single arrow glowing in a dark sky | L1 | N2 | 0.25 | 12:35 |
| 13.11.2 | ch13 | उसका आख़िरी दिन, अगली कहानी में। | His last day, in the next story. | C | Ten shadow-heads | L1 | N2 | 0.4 | 12:38 |

## 7. Mirror lines (voice C, placed right after the beat that proves them, everyday `see`)
| id | est. time | say | cap | see |
|---|---|---|---|---|
| 02.09 | 1:55 | तुमने कभी सच बोला है, जब पूरा कमरा चुप था? | Have you ever spoken the truth while the whole room stayed silent? | a family dinner table, everyone looking at their plates / one chair pushed back a little |
| 04.10 | 3:54 | सही होने की क़ीमत, क्या कभी तुम्हारे अपने घर ने माँगी है? | Has being right ever cost you your own home? | a packed bag by a door / a phone face down on a table |
| 08.12 | 8:13 | अगर सच तुम्हारे अपने भाई के ख़िलाफ़ जाए, तो क्या तुम बोलोगे? | If the truth went against your own brother, would you speak? | a phone with a family group chat / ‘typing…’ under a brother’s name |
| 13.07 | 12:10 | तुम्हारे घर में कोई ग़लत राह पर हो, तो तुम क्या करोगे? | If someone in your home is on a wrong path, what will you do? | a doorway at night, one lit diya on the threshold (the unlit diya of ch04, now lit) / a hand over the diya |

Also written as story lines but mirror-like: 03.07 (the silent ministers, 6.10.25), 13.07 to 13.08 (the closing viewer question, one ask only).

## 8. Open-loop tracker
| loop | opens (line id) | closes (line id) | note |
|---|---|---|---|
| A (bookend) Traitor, or truth? / Why did he leave his brother? | 01.00d, 01.00j | 13.01 to 13.06 | the verdict is returned to the viewer, not delivered as a lecture |
| B The five shadows in the sky: how did they get there? | 01.00b, 01.00k | 04.08 (how), 04.11 (back to the sky), 13.10 (the five on the ground) | callback image |
| C Rama would save even Ravana (teaser 1) | 01.00f | 07.08 to 07.09 | the biggest swing before the re-hook |
| D The Nikumbhila secret (teaser 2) | 01.00g | 08.06 to 08.08 | tie to the Indrajit film |
| E The last rites (teaser 3) | 01.00h | 12.07 | payoff of teaser 3 |
| F The verse (plant) | 01.00a | 07.03 to 07.04 (gloss and meaning), 13.09 (echo) | chant plays 3 times |
| G Will Rama accept an enemy's brother? | 05.08 | 07.08 to 07.13 | |
| H Did he sell his brother for a throne? (sag question) | 07.13 to 07.15 | 12.09 (promise kept), 13.03 to 13.06 | |
| I The four companions | 01.00b | 12.11 | the repeated number |
| J The unlit diya on the doorstep | 04.09 | 13.07 (lit) | visual loop |
| K Uncle and nephew at the fire | 08.13 | 09.01 to 09.11 | |
| M What will he say to his fallen brother? | 10.05 | 11.01 to 11.05 | |
| N What will Rama answer about the last rites? | 11.08, 12.01 | 12.03 to 12.07 | |
| N2 How did Ravana really fall? (next story) | 13.11 | next film | one fresh tease; add tracker row R15 "Ravan's last day" as PROMISED when this film is approved (the scripter may not edit the tracker) |

Handoff list (also in the ladder table): ch01 > how the five reached the sky; ch02 > what signs; ch03 > what Ravana's poison answer was; ch04 > Sugriva's reaction below; ch05 > the counsellors' answer; ch06 > Rama's decision; ch07 > did he sell his brother (sag); ch08 > what uncle and nephew say; ch09 > the last day; ch10 > what he says to his brother; ch11 > Rama's answer about the rites; ch12 > the first question; ch13 > the next story.

## 9. Emotion curve (one per chapter, no three in a row alike)
ch01 dread/awe (chant peak 0:00, D peak 01.00b to 01.00d) > ch02 tension > ch03 dread > ch04 grief/defiance (D peak 04.08 at 3:43) > ch05 fear > ch06 doubt turning to trust > ch07 awe and relief (chant peak 07.04 at 5:59, D peak 07.08 at 6:32) > **ch08 guilt/shock (biggest swing, sag)** > ch09 anguish (D peak 09.08 at 9:02) > ch10 shock > ch11 grief > ch12 peace (chant peak 12.02 at 10:40) > ch13 reflection and warmth. First chapter ends in dread; the last ends in warmth plus a light tease, so the last feeling differs from the first. A peak lands roughly every 90 to 120 s: 0:00, 3:43, 5:59, 9:02, 10:40. D lines: 23 of 235, all at peaks; the calm narrator is the default.

## 10. Voice and chant map
- Edge voice now (`hi-IN-MadhurNeural`), `style` tags `dread`, `punch`, `hush` on D lines and a few hits (never more than 2 in a row). Later Knox pass: D lines as listed in the table, everything else C.
- Chant lines (4 lines, 2 different verses): 01.00a and 07.04 (6.18.33, full verse), 13.09 (first half echo), 12.02 (6.109.25, first line). **No recording exists.** The Edge voice reads them as plain text only so the owner can hear the timing; they are not a chant (PRINCIPLES 29). A real recording needs a chanter; see Decisions 1. Shloka card with word-by-word gloss at 07.04 and 12.02 (and the gloss is held back at 01.00a).
- Breath gaps (pause 1.5 s or more): 07.06, 07.08, 10.02, 12.05. Pauses of 1.2 s before or after the other big turns.

## 11. Checklists
**Story playbook section 11:** viewer and theme (pass); pair locked first, cover test (pass); hook 3 layers, 5 parts, levers, qualifies the viewer (pass); loop tracker complete, no unpaid loop (pass); marked re-hook at 40 to 60 percent (pass, about 7:04 of 12:41); emotion curve, no 3 alike (pass); every chapter ends on an open loop except the last (pass, see the handoff list); mirror lines after the beat that proves them (pass, 4 marked plus 03.07 and 13.07); voice styles and breath gaps marked (pass); honest source aside, no unverified quote (pass: kick, navel nectar and the proverb are marked as later layers; the chants and the shown verses are from pages read; see section 12).
**Long-form retention checklist:** pair first (pass); viewer sentence (pass); cold open with no filler (pass); promise plus an opening loop closed only at the end (pass, loop A); every chapter opens the next (pass); re-hook at the sag (pass); pattern interrupt every 20 to 40 s (pass: new picture or insert per line, see column `see`); pacing varies (dense court and counsel > calm chant > grief > peace; pass); payoff resolves and bookends (pass: five in the sky become five on the ground, the diya unlit then lit, the verse echo); single CTA plus next tease (one viewer question 13.07 to 13.08, one tease 13.11; pass).
**Numbers vs the guide:** median words per line 5 (limit 7 in the viral guide, 12 in the scripter prompt); lines over 12 words: none; lines with 3 words or fewer: 35; `cap` over 18 words: none; lines without a `see`: none; picture notes that are inserts or faces: 114 of 235 (49 percent, target 25 percent or more; pass). Dread and armies are silhouettes in `see`.
**Numbers as punches (sourced):** five times (6.9.16, 17, 20, 21, 22), five shadows, four companions (6.17.2), four counsellors (6.17, Angada, Sharabha, Jambavan, Mainda), three faults (6.87.23), five names (6.109.5), three surprises. Myth-busting lines: 04.02 to 04.03 (the kick), 08.09 (the proverb), 10.03 to 10.04 (the navel nectar): about one every 3 minutes.
**Two-audiences test:** read as a 22 year old, the first 90 s give a stake (a wrong person at home), a picture (five in the sky), three promises and a verdict; the mirror lines are a family dinner table, a packed bag, a family group chat, a doorway. Read as a 65 year old: every chapter has a "yes, that is our katha" beat (the omens 6.10, Hanuman's counsel 6.17, "saranagati" vow 6.18.33 with its reference, the funeral rites, the coronation with sea water and curd, rice, sweets and flowers 6.112); Rama, Hanuman and Vibhishana are not mocked; opinions are marked "हमारी नज़र में" (06.11, 08.11, 13.03); the story is told as the tradition tells it before any twist; later layers are named.

## 12. Source notes and verses ("later layer" flags)
Pages read (valmikiramayan.net, Sanskrit with word meanings, Vulgate numbering; Critical Edition numbers differ): 6.9, 6.10, 6.16, 6.17, 6.18, 6.19, 6.84, 6.87, 6.109, 6.112.
- **Chant 1, 6.18.33** (read on the page): `सकृद् एव प्रपन्नाय तव अस्मि इति च याचते । अभयम् सर्व भूतेभ्यो ददामि एतद् व्रतम् मम ।` The script writes it with the sandhi joined, the standard spoken form: `सकृदेव प्रपन्नाय तवास्मीति च याचते । अभयं सर्वभूतेभ्यो ददाम्येतद्व्रतं मम ॥` Sense: "Once someone comes to me and says 'I am yours', I give him safety from all beings. This is my vow."
- **Chant 2, 6.109.25** (read on the page): `मरणान्तानि वैराणि निर्वृत्तं नः प्रयोजनम् । क्रियतामस्य संस्कारो ममाप्येष यथा तव ।` The film chants the first line only. Sense: "Enmity ends with death; our purpose is done; let his rites be done, he is as much mine as yours."
- 6.9.7 to 22 (court): Vibhishana quiets the armed rakshasas, speaks with joined palms; Hanuman's ocean leap (9.11); "What did Rama do to you?" (9.13); the refrain "प्रदीयताम् दाशरथाय मैथिली" in 9.16, 17, 20, 21, 22 = five times.
- 6.10 (dawn): priests chanting for Ravana's victory (10.8); omens: fire smoking, milk curdling, elephants losing rut, horses crying, crows, vultures, jackals (10.14 to 21); "the others are silent, so I must speak" (10.25); Ravana: "I fear no one" and sends him away (10.28 to 29). Ravana is called his elder brother (10.1).
- 6.16: Ravana's harsh words (16.1); "Sweet talkers are easy to find; those who speak or hear a useful bitter truth are rare" (16.21); "I cannot see you killed by Rama's arrows" (16.23); he rises into the sky with a mace and four rakshasas (16.17). **The page does not say Ravana kicked him.** The brief said "kicked 6.16"; Valmiki's page here shows words only. The kick is in the Ramcharitmanas (Sundar Kand, Ravan strikes him with his foot): LATER LAYER, recalled from memory and not re-read on a page this session (UNVERIFIED reference). The script states it as a later telling (04.02 to 04.03).
- 6.17: arrival over the northern shore with four companions (names not given), Sugriva's alarm and "bind him" (17.7 to 29), Rama asks each counsellor (17.31 to 34), Angada, Sharabha, Jambavan, Mainda doubt (17.38 to 49), Hanuman defends (17.50 to 68): bright face, inner intent shows (17.64), and his honest "his aim is the kingdom of the rakshasas, given Ravana's conduct, Vali's death and Sugriva's coronation" (17.66 to 67). The script's 06.09 to 06.11 follows that.
- 6.18: Rama's reply; 18.33 the vow; 18.34 "whether Vibhishana or Ravana himself, I have given safety". The 07.02 and 07.04 lines are paraphrases of the sense of 18.22 to 34.
- 6.19: he comes down and falls at Rama's feet (19.2 to 3), "I left Lanka, my friends, my wealth" (19.5); Rama orders sea water and Lakshmana crowns him king of Lanka among the monkey chiefs, the monkeys cry "sadhu, sadhu" (19.24 to 27). The page does not say "shore" in the verse; it is implied by the sea water.
- 6.84: Rama fainted after the report of Sita's "death" (84.4 to 7); Vibhishana arrives with four armed chiefs (84.2), "this is false, I know Ravana would not kill her" (84.9 to 10), the Nikumbhila rite (84.14), send Lakshmana (84.16 to 23). Whether these four are the same four as in the sky is an inference (6.112.17 calls them "his four counsellors"); the film says "four companions, still at his side".
- 6.87: Indrajit's rebuke (87.10 to 17), Vibhishana's reply (87.18 to 30): born in a rakshasa family but his nature is not (87.19), no joy in cruelty or adharma (87.20), three faults (87.23), "Lanka will not last" (87.26), "my brother" (87.25 to 26). Lakshmana's killing of Indrajit is from the previous film (6.90; not re-read).
- 6.109: lament (109.1 to 12), "I told you" (109.4), the five names (109.5), "the sun has fallen" (109.7), Rama: "he fell fighting" (109.14 to 19), Vibhishana's list of Ravana's good and request for the rites (109.22 to 23), Rama permits (109.24 to 25).
- 6.112: the gods and Matali leave (112.1 to 5); Rama tells Lakshmana to crown Vibhishana in Lanka (112.8 to 10); sea water in a golden pot, rakshasas and monkeys both take part (112.11 to 16), his four counsellors are delighted (112.17), gifts of curd, rice, sweets and flowers (112.19 to 21).
- **LATER LAYERS / UNVERIFIED in this run:** (1) the kick (Ramcharitmanas), see above; (2) the nectar in the navel, told in later tellings (Ramcharitmanas and others), and the statement that Valmiki's text does not have it is from memory, 6.108 was NOT read; (3) 10.01 to 10.02 (the Brahma weapon, the fall from the chariot) are from memory of 6.108, NOT read on a page; (4) the proverb "घर का भेदी लंका ढाए" is folk, no text read, said as "they say"; (5) the Indrajit film's own claims (Lakshmana's arrow) not re-read; (6) the numbering is the Vulgate on valmikiramayan.net; (7) the Edge reading of a chant is not a chant. If the owner wants any of these lines cut, cut 04.02 to 04.03 and 10.03 to 10.04 first; nothing else in the film depends on them.
- Link to the previous film: https://youtu.be/IE3d2c5_21A (put in the description and the pinned comment; the film says "the last story" and never repeats its content).
- Description plan (rule 22 and story-playbook 12): hook in Hindi plus English; a 6-line summary; "Verses chanted in the film": Valmiki Ramayana Yuddha Kanda 6.18.33 and 6.109.25; Source line: Valmiki Ramayana, Yuddha Kanda sargas 9, 10, 16, 17, 18, 19, 84, 87, 109, 112, with the note that the kick and the navel nectar are later tellings; the question to the viewer (13.07); the chapters by their titles; "Previous story: the Indrajit film" link; credit for the chant once a chanter is chosen.

## 13. Picture brief for the visual director
- **The persistent object: the diya.** It is unlit on the doorstep at 04.09 (home left behind), it is the lone lamp in 07.06 and 07.09 (Rama's vow and "even Ravana"), a lit diya is carried out of the dark hall at 13.03, and it burns on the threshold at 13.07 (the same doorstep). The second persistent image: the **five silhouettes** (sky at 01.00b, rising at 04.08, back in the sky at 04.11, on the ground at 13.10). The third: the **four faces** (06.05, 08.03, 12.11).
- **Chapter looks (effects layer, `visual-direction-playbook.md` section 10, one mix per chapter):** ch01 back-glow + embers + dark vignette over a copper dusk with hanging stars off; ch02 hanging lamps + carved pillars with diya stands + slow embers; ch03 black smoke + red vignette + film grain (dread); ch04 paper clouds + dusk glow (the sky) and a flat warm doorstep; ch05 hanging stars + paper clouds + camp-fire back-glow; ch06 camp-fire back-glow + embers, faces lit from below; ch07 gold back-glow + marigold petals + hanging lamps + the **shloka card with word-by-word gloss** (6.18.33); ch08 cold fog layer, no stars, blue vignette, fire pit glow only; ch09 strong red-orange back-glow + embers + Lanka towers as cut-outs; ch10 red sunset + grain + vignette, banners hanging still; ch11 slow ash particles + dim glow, one lamp going out; ch12 shloka card (6.109.25) then rows of diyas + marigold petals + warm glow; ch13 hanging stars + warm glow + the lit diya.
- **Traditional elements per set (PRINCIPLES 32, 35; Lanka = dark carved stone, torches, smoke, never a Mahabharat hall):** court: carved stone pillars with diya stands, hanging lamps, a layered temple arch with warm inner glow; Ravana's palace at dawn: brass bells, incense smoke, a hawan kund, curd and flower offerings; the shore: kusha grass, camp-fires, marigold toran on Rama's lean-to; home doorstep: rangoli, diya, an open gate; Nikumbhila: banyan roots, cold fire pit, fog; coronation: mango-leaf and marigold torans, golden kalash, rows of diyas, rangoli, the thali of curd, rice, sweets and flowers.
- **Sag-point shot (07.13 to 07.15):** the sea water poured over his head in a golden pot, the monkeys cheering with raised arms, then a slow dolly in on his crowned head while his own shadow on the sand behind it is the shape of a man leaving a house; cut to a throne in silhouette beside an empty doorway on "did he sell his brother for a throne?".
- **Mirror shots (5 to 8):** 02.09 family dinner table with one chair pushed back; 04.10 a packed bag by a door and a phone face down; 08.12 a phone with a family group chat and "typing..." under a brother's name; 13.07 and 13.08 a doorway at night with the diya and a hand; plus 01.00i (a family doorway, a lit phone on the floor, chappals) and 03.07 (the silent ministers).
- **Inserts (at least a quarter of the film):** a flame flickering five times (02.07 to 02.08); curdled milk and a horse's wet eye (03.05); a fingertip drawing a banyan in sand (01.00g and 08.06, the same shot twice); a cup tipping (03.10); the platter of laddus and the bare lamp (04.04 to 04.05); a rope on a post (05.07); a crown in a niche (06.09); a golden pot lifted (07.12); a rolling crown and a fallen chariot (10.02); a palm-leaf folio with a finger (04.03 and 10.03 to 10.04); a gold ladle at a fire altar (11.06); a ghee ladle and sandalwood (12.07); a thali (12.12).
- **Sound plan:** chant plays over music at 01.00a (a single lamp), 07.04 (shloka card), 12.02 (card), 13.09 (echo); silence on 07.06, 10.02, 12.05; low drone under 03.04 to 03.06 and 09.08; one drum on the hit lines 02.08, 06.05, 07.09; a bell at the first diya in 13.07.
- **Silhouettes only:** armies, monkeys, vultures, Ravana's ten heads, Indrajit; faces only for Vibhishana, Rama, Hanuman, Sugriva, the four counsellors, Indrajit in close-up at 09.01 to 09.03.

## Decisions (Hinglish, pick one each; free-text slot at the end)
1. **Chant (ye sabse zaroori):** (a) Aap kisi chanter se 6.18.33 aur 6.109.25 record karwa do / (b) Main licensed recording dhundhta hoon / (c) Chant chhod do, sirf Knox calm + dramatic. Abhi Edge voice ise plain text ki tarah padhegi, chant nahi. Suggestion: ____
2. **Title pair:** (a) "Why Vibhishana Left His Brother | विभीषण ने भाई क्यों छोड़ा" + thumbnail "पाँच बार, एक बात" / (b) "He Told the Truth, So He Left | सच बोला, इसलिए घर छोड़ा" / (c) Naya title. Suggestion: ____
3. **Agli kahani ka tease (13.11):** (a) Ravan ka aakhri din (R15), jaisa likha hai / (b) Lakshman ki chot aur Sanjeevani (R14) / (c) Kuch aur. Approve karne par tracker mein R15 "PROMISED" likhna hai (main chat). Suggestion: ____
4. **Baad ki kathaon wali lines (laat, naabhi ka amrit, kahawat):** (a) Rakho, "baad ki katha" ke saath jaise likhi hain / (b) 04.02 se 04.03 aur 10.03 se 10.04 kaat do (film 30 second chhoti) / (c) Sirf laat wali kaat do. Suggestion: ____
5. **Lambai:** 12:41 ka estimate hai (8 se 10 min ka target se thoda upar ho sakta hai). (a) Aise hi suno aur Edge voice se naap lo / (b) Ch06 aur ch09 se kuch lines kaat do. Suggestion: ____
6. **Ye file:** (a) Reviewed mark karo / (b) Open rakho. Suggestion: ____

Free-text slot: ____
