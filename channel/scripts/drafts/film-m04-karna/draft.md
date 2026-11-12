# Film draft: M04 Karna at the Hastinapur arena (Rangbhoomi), id `film-m04-karna`

Status: draft for the script auditor. Written 2026-11-12 by the Scripter. Kind: `film`. Epic: Mahabharat, Adi Parva. Nothing is voiced, built or posted.
Only the Scripter wrote this file. `verdict.md` is for the script auditor.

## 1. Title, numbers, voice
- **Title (English | Devanagari):** The Question That Made Karna a King | वह सवाल, जिसने कर्ण को अंगराज बना दिया
  - Why: the question (Kripa asks for Karna’s lineage) is what makes Duryodhan crown him. Cause and effect, honest, one line, no clickbait. `title.py` on the English half: 35 characters, score 90/100 (only "no number" flagged; a name is in it).
- **Kind:** film. **Chapters:** 14 (each between 0:35 and 0:58 long by estimate; rule is 20 to 90 s).
- **Lines:** 108. **Hindi words (`say`):** 1269. **English words (`cap`):** 1192. (Counts updated after the script auditor's line fixes, see `verdict.md`.)
- **Estimated spoken length:** about 635 s (10:35), honest range 574 to 707 s (9:34 to 11:47). Target 600 to 660 s. Film rule 480 to 720 s.
- **How I estimated it (no voice was run, per my hard limits):** the sample `creative/voice-samples/karna-test/A-edge-madhur.mp3` is Edge Madhur at -8% and -4 Hz: 74 Hindi words in 38.1 s (about 0.51 s a word with its sentence pauses). Model used: 0.47 s per word + 0.22 s gap after every line (`build_voice.py pause_after`; +0.20 after a question) + 0.12 s per comma or colon + 0.35 s lead-in + 0.12 s per chapter change. The honest range uses 0.43 to 0.52 s a word. **After the voice build, if the film runs over 660 s cut the "Trim" lines in section 6; if it runs under 600 s add the "Add back" lines. Check one chapter first (chapter 4 is typical) before building the whole voice.**
- **Voice:** `hi-IN-MadhurNeural`, `EDGE_BASE_RATE=-8`, `EDGE_PITCH=-4` (owner decision, handoff 2026-11-12). Voice JSON field for the build: `"voice": {"engine": "edge", "name": "hi-IN-MadhurNeural"}`.
- **Writing choices for the voice:** every line is one or two short sentences so each cue is a clean subtitle; numbers are written as words; no Latin letters in `say`; no "!"; commas where a calm breath goes; speeches are indirect or close paraphrase of the text (no invented dialogue, no quotation marks).

## 2. Three hooks (three different types). Picked: **Hook C**
### Hook A: question
| say | cap |
|---|---|
| अगर आप उस धनुर्धर के बराबर निकलें, जिसे उसके गुरु सबसे बड़ा मानते थे, और सभा आपसे बस आपका कुल पूछे, तो आप क्या कहेंगे? | If you matched the archer his own teacher thought the greatest, and the assembly only asked about your family, what would you say? |
| यह सवाल कर्ण से पूछा गया था, हस्तिनापुर की रंगभूमि में। | This question was put to Karna, in Hastinapur's arena. |
- Source for the claims: Section CXXXIV (Drona was convinced none would equal Arjuna), CXXXV (none will be a better bowman), CXXXVIII (Karna did all Arjuna had done; Kripa asks his lineage).

### Hook B: claim
| say | cap |
|---|---|
| एक ही दिन में कर्ण से उसका कुल पूछा गया, उसका अपमान हुआ, और फिर उसे एक राज्य और एक दोस्त मिल गया। | In one day Karna was asked about his family, was insulted, and then was given a kingdom and a friend. |
| यह उस दिन की कहानी है। | This is the story of that day. |
- Source for the claims: Section CXXXVIII (the question, the coronation, the friendship), CXXXIX (the taunt).

### Hook C: twist (cold open, scene first)  **<-- PICKED for the film**
| say | cap |
|---|---|
| रंगभूमि में तालियाँ थम चुकी थीं, और बाजे चुप थे। | The applause in the arena had stopped, and the instruments were silent. |
| सबको लगा कि आज का खेल पूरा हुआ। | Everyone felt the day's show was over. |
| तभी द्वार की ओर से एक गरज उठी। | Then a roar rose from the gate. |
| किसी योद्धा के भुजाएँ ठोकने की आवाज़, बादल जैसी। | A warrior slapping his arms, a sound like thunder. |
| लोग सोचने लगे, क्या पहाड़ फट रहे हैं? | People wondered: are the mountains splitting? |
- Source for the claims: Section CXXXVII (end): the slap of arms heard from the gate after the display had nearly ended. This is chapter 1 as written below.

Why C: it opens on a scene, the sound at the gate, inside about 12 seconds, and by line 7 it has promised the four things (question, taunt, kingdom, friend) that the 14 chapters then deliver. Hook A (question) and Hook B (claim) are kept for Short 1 and Short 2 in `shorts.md`, so the three Shorts and the film use four different openings.

## 3. Chapters at a glance (times are estimates; replace from `timeline.json` after the voice build)
| # | Start (est.) | Length (est.) | Chapter `हिंदी \| English` | Lines | Hindi words |
|---|---|---|---|---|---|---|
| 1 | 0:00 | 37 s | दरवाज़े पर गूँज \| The Roar at the Gate | 8 | 73 |
| 2 | 0:38 | 39 s | जन्म के साथ कवच \| Born in Armour | 6 | 80 |
| 3 | 1:17 | 41 s | रंगभूमि की तैयारी \| Building the Arena | 7 | 82 |
| 4 | 1:58 | 48 s | शिष्य और होड़ \| Pupils and Rivals | 8 | 98 |
| 5 | 2:46 | 36 s | राजकुमार मैदान में \| The Princes Take the Field | 7 | 72 |
| 6 | 3:22 | 51 s | अर्जुन की बारी \| Arjuna's Turn | 9 | 102 |
| 7 | 4:14 | 35 s | द्वार से आया पर्वत \| A Mountain Walks In | 6 | 70 |
| 8 | 4:49 | 40 s | अर्जुन के बराबर \| Matching Arjuna | 6 | 81 |
| 9 | 5:30 | 54 s | दो भाई, आमने-सामने \| Two Brothers Face to Face | 9 | 107 |
| 10 | 6:23 | 46 s | वह सवाल \| The Question | 8 | 94 |
| 11 | 7:09 | 44 s | दुर्योधन का फ़ैसला \| Duryodhan's Decision | 7 | 89 |
| 12 | 7:54 | 50 s | मित्रता का वचन \| A Promise of Friendship | 9 | 100 |
| 13 | 8:44 | 58 s | ताना और जवाब \| The Taunt and the Answer | 9 | 117 |
| 14 | 9:43 | 52 s | सूरज ढला, सवाल रह गया \| The Sun Sets, the Question Stays | 9 | 104 |

## 4. Script, chapter by chapter
Format: `ID | say (Hindi, for the voice) | cap (English subtitle, <= 18 words, one idea)`. ID = chapter.line. Stage notes name only the four puppet kinds in `studio/src/stage/` (king, queen, sage, warrior), the sets (sabha, akhada) and the poses that exist (rest, namaste, point, plead, guard). Anything marked NEW is not built yet (see handoff item 3: walk, bow, embrace, faint poses; river bank set; old man puppet; two warriors that differ by face and dress, not only colour).

### Chapter 1: दरवाज़े पर गूँज | The Roar at the Gate   (est. 0:00)
- **Stage note:** Set: akhada, late-afternoon light, dust in the air, crowd silhouettes on platforms. Puppets: sage (Drona, small, to one side), warrior (Arjuna, centre, bow lowered). Camera: slow push toward the gate; lamps not yet lit; last line fades to a dark gate with a warrior silhouette (no face).
- **Facts and source:** Hook C. Ganguli, Adi Parva, Sambhava Parva, Section CXXXVII (end): the slapping of arms 'like unto the roar of the thunder', the crowd thinking 'are the mountains splitting or is the earth itself rending asunder'. The four things Karna gets that day (question: Kripa, Section CXXXVIII; taunt: Bhima, Section CXXXIX; kingdom: Section CXXXVIII; friend: Sections CXXXVIII and CXXXIX).

| ID | say | cap |
|---|---|---|
| 01.01 | रंगभूमि में तालियाँ थम चुकी थीं, और बाजे चुप थे। | The applause in the arena had stopped, and the instruments were silent. |
| 01.02 | सबको लगा कि आज का खेल पूरा हुआ। | Everyone felt the day's show was over. |
| 01.03 | तभी द्वार की ओर से एक गरज उठी। | Then a roar rose from the gate. |
| 01.04 | किसी योद्धा के भुजाएँ ठोकने की आवाज़, बादल जैसी। | A warrior slapping his arms, a sound like thunder. |
| 01.05 | लोग सोचने लगे, क्या पहाड़ फट रहे हैं? | People wondered: are the mountains splitting? |
| 01.06 | यह कहानी उसी योद्धा की है। | This is the story of that warrior. |
| 01.07 | उस एक दिन में उसे चार चीज़ें मिलेंगी: एक सवाल, एक ताना, एक राज्य, और एक दोस्त। | In that one day he would receive four things: a question, a taunt, a kingdom, and a friend. |
| 01.08 | पर पहले जानिए, वह आया कहाँ से। | But first, where did he come from? |

### Chapter 2: जन्म के साथ कवच | Born in Armour   (est. 0:38)
- **Stage note:** Set: NEW river bank at night (fallback: sabha-night sky with stars and a dark floor). Puppets: queen (young Kunti), sage (Durvasa), king puppet with glow = Surya (no face detail), a basket or small bundle on water; then warrior-child silhouette. Pose: namaste for Kunti before the sage. Camera: slow drift along the water.
- **Facts and source:** Ganguli, Adi Parva, Section CXI: Pritha given by Sura to Kuntibhoja; Durvasa's mantra to call any god; Kunti, in her maidenhood, called the Sun; a son born with natural armour and ear-rings; she cast the child into the water 'from fear of her relatives'; 'the husband of Radha, of the Suta caste' took him up and raised him; named Vasusena.

| ID | say | cap |
|---|---|---|
| 02.01 | कर्ण की कहानी रंगभूमि से बहुत पहले, उसकी माँ कुंती से शुरू होती है। | Karna's story begins long before the arena, with his mother, Kunti. |
| 02.02 | कुंती की सेवा से खुश होकर ऋषि दुर्वासा ने उन्हें देवताओं को बुलाने का मंत्र दिया। | Pleased with Kunti's service, the sage Durvasa gave her a mantra to call the gods. |
| 02.03 | तब वे कुँवारी थीं, और उत्सुकता में उन्होंने सूर्य देव को बुला लिया। | She was still unmarried, and out of curiosity she called the Sun god. |
| 02.04 | उन्हें एक बेटा हुआ, जन्म से ही कवच और कुंडल पहने हुए। | A son was born, already wearing armour and earrings. |
| 02.05 | पर परिवार के डर से कुंती ने उसे पानी में छोड़ दिया। | But fearing her family, Kunti set him adrift on the water. |
| 02.06 | एक सारथी और उनकी पत्नी राधा ने उसे पाला, और नाम रखा वसुसेन। | A charioteer and his wife Radha raised him and named him Vasusena. |

### Chapter 3: रंगभूमि की तैयारी | Building the Arena   (est. 1:17)
- **Stage note:** Set: sabha by day (columns, banners, a window onto a half-built stage; NEW small prop: measuring rope and wooden platforms). Puppets: king (Dhritarashtra, seated), sage (Drona standing, hand on chest), queen (Gandhari, blindfold cloth if the puppet allows, otherwise plain). Poses: plead (Drona asking), rest. Camera: wide, then cut to the stage being raised.
- **Facts and source:** Ganguli, Adi Parva, Section CXXXVI: Drona asks Dhritarashtra's leave to let the princes show their proficiency; Dhritarashtra: 'Grief arising from my own blindness maketh me envy those who, blessed with sight, will behold my children's prowess in arm'; Drona measures a plot void of trees and thickets with wells and springs, sacrifices to the gods on a chosen lunar day; artificers build a large stage furnished with all kinds of weapons, another hall for the lady-spectators; citizens build platforms and pitch tents.

| ID | say | cap |
|---|---|---|
| 03.01 | उधर हस्तिनापुर में राजकुमारों की शिक्षा पूरी हो चुकी थी। | Meanwhile, in Hastinapur, the princes had finished their training. |
| 03.02 | द्रोण ने राजा धृतराष्ट्र से कहा, अब इन्हें अपना हुनर दिखाने दीजिए। | Drona asked King Dhritarashtra to let them show their skill. |
| 03.03 | धृतराष्ट्र खुश हुए, पर मन में एक दर्द था। | Dhritarashtra was pleased, yet there was an ache in his heart. |
| 03.04 | वे देख नहीं सकते थे। | He could not see. |
| 03.05 | उन्हें उन लोगों से जलन होती थी, जो उनके बच्चों का हुनर अपनी आँखों से देखेंगे। | He envied the people who would see his children's skill with their own eyes. |
| 03.06 | द्रोण ने पेड़ों और झाड़ियों से खाली ज़मीन नापी, जहाँ कुएँ और झरने थे। | Drona measured open ground, clear of trees and bushes, with wells and springs. |
| 03.07 | कारीगरों ने हथियारों से सजा बड़ा मंच बनाया, और नगर वालों ने मचान और तंबू लगाए। | Artisans built a large stage furnished with weapons, and townsfolk raised platforms and tents. |

### Chapter 4: शिष्य और होड़ | Pupils and Rivals   (est. 1:58)
- **Stage note:** Set: akhada, morning (training ground, a tree at the edge with a bird-shaped target on a branch). Puppets: sage (Drona), warrior x3 (Arjuna in centre, Karna and Duryodhan on the far side; they must differ by dress and face, not only colour). Poses: guard (bow drawn) for Arjuna on the bird test. Camera: two-shot of Arjuna and the bird, then a close shot of the bird's head only (what Arjuna sees).
- **Facts and source:** Ganguli, Adi Parva, Section CXXXIV: pupils of Drona included 'the (adopted) son of Radha of the Suta caste, (Karna)'; 'the Suta child Karna, from jealousy, frequently defied Arjuna, and supported by Duryodhana, used to disregard the Pandavas'; Arjuna 'always stayed by the side of his preceptor' and excelled; Drona 'was convinced that none of his pupils would be able to be equal to that son of Indra'. Section CXXXIV (end) and CXXXV: the artificial bird on a tree; the others see the tree, the teacher, the brothers and the bird; Arjuna sees only the bird's head; the arrow strikes it off; Drona's hair stood on end.

| ID | say | cap |
|---|---|---|
| 04.01 | द्रोणाचार्य से बहुत से राजकुमार पढ़ते थे, राधा के पाले बेटे कर्ण भी। | Many princes studied under Drona, and so did Radha's adopted son, Karna. |
| 04.02 | कर्ण को अर्जुन से जलन थी, और दुर्योधन के सहारे वह अक्सर उसे ललकारता था। | Karna was jealous of Arjuna, and, backed by Duryodhan, often challenged him. |
| 04.03 | एक दिन द्रोण ने पेड़ पर नकली चिड़िया रखी, और सबसे उसका सिर काटने को कहा। | One day Drona set an artificial bird on a tree and told them to cut off its head. |
| 04.04 | हर शिष्य से वे पूछते, तुम्हें क्या दिख रहा है? | He asked each pupil: what do you see? |
| 04.05 | जवाब मिला, पेड़, आप, भाई, और चिड़िया। | The answer: the tree, you, my brothers, and the bird. |
| 04.06 | अर्जुन ने कहा, मुझे सिर्फ़ चिड़िया का सिर दिखता है। | Arjuna said: I see only the bird's head. |
| 04.07 | यह सुनकर द्रोण के रोंगटे खड़े हो गए, और अर्जुन का तीर सीधा लगा। | At those words the hair on Drona's body stood on end, and Arjuna's arrow struck true. |
| 04.08 | द्रोण को यक़ीन हो गया कि अर्जुन की बराबरी कोई नहीं कर पाएगा। | Drona became sure that no one would ever equal Arjuna. |

### Chapter 5: राजकुमार मैदान में | The Princes Take the Field   (est. 2:46)
- **Stage note:** Set: akhada by day, the big stage seen whole: gold stage, strings of pearls, platforms full of crowd silhouettes, women's hall at the side. Puppets: king (Dhritarashtra on a seat), queen x2 (Gandhari, Kunti), sage (Drona in white, plus Vidura beside the king), warrior x2 with maces (Bhima, Duryodhan). Poses: rest, point (Vidura describing), guard. FX: dust, banners. Camera: wide reveal, then two maces facing; crowd shape splits left and right.
- **Facts and source:** Ganguli, Adi Parva, Section CXXXVI: the king comes with ministers, 'Bhishma and Kripa ... walking ahead'; 'theatre ... constructed of pure gold, and decked with strings of pearls and stones of lapis lazuli'; Gandhari, Kunti and the royal ladies on the platforms; Drona with his son 'dressed in white'; Yudhishthira at the head, princes 'in order of age', hit marks with 'shafts engraved with their respective names'; Vrikodara and Suyodhana enter with maces; 'Vidura described to Dhritarashtra and ... Kunti and Gandhari all the feats'. Section CXXXVII: the crowd 'divided into two parties'; Drona tells Ashwatthama to restrain both.

| ID | say | cap |
|---|---|---|
| 05.01 | प्रदर्शन का दिन आया। | The day of the display came. |
| 05.02 | भीष्म और कृपाचार्य को आगे रखकर राजा मंडप में पहुँचे। | The king arrived, with Bhishma and Kripa walking ahead. |
| 05.03 | गांधारी, कुंती और राजघराने की स्त्रियाँ ऊँचे मंचों पर बैठीं। | Gandhari, Kunti and the royal women took their seats on the platforms. |
| 05.04 | फिर सफ़ेद वस्त्रों में द्रोण आए, अपने बेटे अश्वत्थामा के साथ। | Then Drona entered in white, with his son Ashwatthama. |
| 05.05 | राजकुमारों ने घोड़े दौड़ाए, निशाने भेदे, और लोग कह उठे, वाह, वाह। | The princes rode, hit their marks, and the crowd cried: well done. |
| 05.06 | फिर भीम और दुर्योधन गदा लेकर उतरे, और भीड़ दो हिस्सों में बँट गई। | Then Bhima and Duryodhan came down with maces, and the crowd split in two. |
| 05.07 | शोर बढ़ा, तो द्रोण ने अश्वत्थामा से कहा, दोनों को रोको। | As the noise grew, Drona told Ashwatthama: hold them apart. |

### Chapter 6: अर्जुन की बारी | Arjuna's Turn   (est. 3:22)
- **Stage note:** Set: akhada by day, golden hour starting. Puppets: sage (Drona, centre, arm out presenting), warrior (Arjuna, golden armour, bow), queen (Kunti, tear), king (Dhritarashtra) and sage-kind puppet (Vidura) beside him. Poses: point (Drona presenting Arjuna), guard (Arjuna). FX needed: fire, water, wind, cloud, mountain icons as small paper-cut shapes appearing and vanishing; a moving boar target; a swinging horn target. Camera: push to Arjuna, then a quick series of close shots on the targets.
- **Facts and source:** Ganguli, Adi Parva, Section CXXXVII: Drona: 'Behold ye now that Partha who is dearer to me than my own son'; conchs; cries 'This is the graceful son of Kunti!', 'the son of the mighty Indra', 'the protector of the Kurus'; tears of Kunti; Dhritarashtra asks Vidura about the uproar, Vidura names Phalguna 'clad in mail'; Agneya (fire), Varuna (water), Vayavya (air), Parjanya (clouds), Bhauma (land), Parvatya (mountains), Antardhana (made them disappear); 'five shafts together' into the mouth of a moving iron-boar; 'one and twenty arrows into the hollow of a cow's horn hung up on a rope swaying to and fro'.

| ID | say | cap |
|---|---|---|
| 06.01 | द्रोण ने बाजे रुकवाए, और गहरी आवाज़ में कहा, अब अर्जुन को देखो। | Drona stopped the music and said in a deep voice: now behold Arjuna. |
| 06.02 | वह मुझे अपने बेटे से भी प्यारा है। | He is dearer to me than my own son. |
| 06.03 | सुनहरा कवच पहने अर्जुन उतरा, तो शंख बज उठे। | In golden armour Arjuna stepped in, and conches sounded. |
| 06.04 | लोग पुकार उठे, यह कुंती का पुत्र है, कुरुओं का रक्षक। | The people cried: Kunti's son, protector of the Kurus. |
| 06.05 | कुंती की आँखों से आँसू बह निकले। | Tears flowed from Kunti's eyes. |
| 06.06 | धृतराष्ट्र ने पूछा, यह कैसा शोर है? विदुर ने बताया, अर्जुन आया है। | Dhritarashtra asked: what is this uproar? Vidura said: Arjuna has come. |
| 06.07 | अर्जुन ने अस्त्रों से आग, पानी, हवा, बादल और पहाड़ रचे, और फिर ओझल कर दिए। | With his weapons Arjuna made fire, water, wind, clouds and mountains, then made them vanish. |
| 06.08 | चलते हुए लोहे के सूअर के मुँह में उसने एक साथ पाँच तीर डाले। | Into the mouth of a moving iron boar he sent five arrows at once. |
| 06.09 | रस्सी पर झूलते गाय के सींग के खोखल में, इक्कीस तीर। | Into the hollow of a cow's horn swinging on a rope, twenty-one arrows. |

### Chapter 7: द्वार से आया पर्वत | A Mountain Walks In   (est. 4:14)
- **Stage note:** Set: akhada, late afternoon (light turning orange). Puppets: warrior (Karna, entering from the gate, tall, golden armour and earrings, bow on shoulder; walk pose NEW needed), sage x2 (Drona, Kripa, receiving a light bow), crowd silhouettes turning their heads. Camera: static on the gate, then a slow push in as he walks toward the centre; cut to crowd faces as silhouettes only.
- **Facts and source:** Ganguli, Adi Parva, Section CXXXVII (end) and CXXXVIII: 'when the exhibition had well-nigh ended ... the slapping of arms'; 'Karna, that hero with his natural mail and face brightened with ear-rings, took up his bow and girded on his sword, and then entered the spacious lists, like a walking cliff'; 'tall in stature like a golden palm tree'; 'in splendour he resembled the Sun'; 'bowed indifferently to Drona and Kripa'; the assembly thought, 'Who is he?'.

| ID | say | cap |
|---|---|---|
| 07.01 | अब लौटते हैं उसी पल पर। | Now back to that moment. |
| 07.02 | भीड़ ने रास्ता छोड़ा, और कर्ण रंगभूमि में आया। | The crowd made way, and Karna stepped into the arena. |
| 07.03 | जन्म का कवच, कानों में कुंडल, कंधे पर धनुष, वह चलता हुआ पहाड़ लग रहा था। | Birth-armour, earrings, bow on his shoulder: he looked like a walking cliff. |
| 07.04 | कथा कहती है, वह सुनहरे ताड़ जितना ऊँचा था, और तेज में सूर्य जैसा। | The text says he stood tall as a golden palm and shone like the sun. |
| 07.05 | उसने द्रोण और कृपाचार्य को बस हल्का सा प्रणाम किया। | He gave Drona and Kripa only a light bow. |
| 07.06 | पूरी सभा ठहर गई, और हर नज़र में एक ही सवाल था, यह कौन है? | The whole assembly froze, every eye asking one thing: who is he? |

### Chapter 8: अर्जुन के बराबर | Matching Arjuna   (est. 4:49)
- **Stage note:** Set: akhada, orange light. Puppets: warrior x2 (Karna facing Arjuna; Arjuna looks down then up, jaw set), king (Duryodhan, delighted, arms open; embrace pose NEW needed), sage (Drona nodding permission). Poses: point (Karna), guard. Camera: shot / reverse shot between the two warriors; crowd silhouettes rising from their seats.
- **Facts and source:** Ganguli, Adi Parva, Section CXXXVIII: Karna 'addressed his unknown brother' (narrator's phrase); 'O Partha, I shall perform feats before this gazing multitude; excelling all thou hast performed! Beholding them, thou shall be amazed'; spectators 'stood up all at once'; 'Duryodhana was filled with delight, while Vibhatsu was instantly all abashment and anger'; with Drona's permission Karna 'did all that Partha had done before'; Duryodhana embraced him: 'I have obtained thee by good fortune ... command me, and the kingdom of the Kurus'; Karna: 'I only long for thy friendship ... my wish is even for a single combat with Arjuna'. Sanskrit 1.126.8 to 1.126.16.

| ID | say | cap |
|---|---|---|
| 08.01 | कथा कहती है, यह अर्जुन का अनजान भाई था। | The text calls him Arjuna's unknown brother. |
| 08.02 | कर्ण ने अर्जुन से कहा, जो तुमने किया, मैं उससे बढ़कर करूँगा। | Karna told Arjuna: I will do more than you did. |
| 08.03 | दुर्योधन का मन खिल उठा, और अर्जुन को शर्म और गुस्से ने घेर लिया। | Duryodhan's heart brightened; Arjuna was seized by shame and anger. |
| 08.04 | द्रोण की आज्ञा से कर्ण ने वही सब कर दिखाया, जो अर्जुन ने किया था। | With Drona's permission, Karna did everything Arjuna had done. |
| 08.05 | दुर्योधन ने उसे गले लगाकर कहा, भाग्य से तुम मिल गए। मुझे और कुरु राज्य को आज्ञा दो। | Duryodhan embraced him: by good fortune I have found you. Command me and the Kuru kingdom. |
| 08.06 | कर्ण ने कहा, मुझे बस तुम्हारी मित्रता चाहिए, और अर्जुन से एक द्वंद्व। | Karna said: I want only your friendship, and a duel with Arjuna. |

### Chapter 9: दो भाई, आमने-सामने | Two Brothers Face to Face   (est. 5:30)
- **Stage note:** Set: akhada, sky turning stormy then split: hanging clouds on Arjuna's side (shadow), clear sun beam on Karna's side. Puppets: warrior x2 (facing, bows ready), queen (Kunti, faints: plead then lean back; NEW faint pose), sage-kind (Vidura, sprinkling water from a small pot). FX: lightning flash, rainbow arc (Indra), parted clouds (Sun). Camera: split-screen feel by lighting, wide; end on Kunti's face with both sons behind her out of focus.
- **Facts and source:** Ganguli, Adi Parva, Section CXXXVIII: Arjuna: 'That path which the unwelcome intruder and the uninvited talker cometh to, shall be thine, O Karna, for thou shall be slain by me'; Karna: 'This arena is meant for all, not for thee alone ... the Kshatriya regardeth might and might alone ... speak in arrows'; clouds with lightning and the bow of Indra; 'seeing Indra thus viewing the arena from affection (for his son), the sun too dispersed the clouds'; Arjuna 'under cover of the clouds', Karna 'surrounded by the rays of the Sun'; 'the assembly was divided, as also the female spectators'; 'knowing the state of things, Kunti ... swooned away'; Vidura revived her with sandal-paste and water; she saw 'her two sons clad in mail ... but she could do nothing'. Sanskrit 1.126.17 to 1.126.29.

| ID | say | cap |
|---|---|---|
| 09.01 | अर्जुन ने कहा, जो बिन बुलाए आता है, वह मेरे हाथों मारा जाएगा। | Arjuna said: whoever comes uninvited will be struck down by my hand. |
| 09.02 | कर्ण ने कहा, रंगभूमि सबके लिए है, सिर्फ़ तुम्हारे लिए नहीं। | Karna said: the arena is for all, not for you alone. |
| 09.03 | बहस कमज़ोरों का काम है। तीरों से बात करो। | Argument is for the weak. Speak in arrows. |
| 09.04 | तभी बादल घिरे, बिजली कौंधी, और इंद्रधनुष चमका। | Then clouds gathered, lightning flashed, and a rainbow shone. |
| 09.05 | इंद्र बेटे के प्रेम से देख रहे थे, तो सूर्य ने अपने बेटे के ऊपर से बादल हटा दिए। | Indra watched out of love for his son, so the Sun cleared the clouds above his own. |
| 09.06 | अर्जुन छाया में रहा, और कर्ण धूप में चमकता रहा। | Arjuna stayed in shade; Karna shone in the sunlight. |
| 09.07 | सभा दो हिस्सों में बँट गई, और कुंती सब समझकर बेहोश हो गईं। | The assembly split in two, and Kunti, understanding everything, fainted. |
| 09.08 | विदुर ने चंदन-जल छिड़का, तब उन्हें होश आया। | Vidura sprinkled sandal-scented water, and she came to. |
| 09.09 | आँख खुली, तो दोनों बेटे कवच पहने आमने-सामने थे, और वे कुछ नहीं कर सकती थीं। | She saw both sons in armour, face to face, and she could do nothing. |

### Chapter 10: वह सवाल | The Question   (est. 6:23)
- **Stage note:** Set: akhada, orange light, crowd silhouettes still. Puppets: sage (Kripa, centre, calm, one arm out: point), warrior (Karna, head slowly lowering), warrior (Arjuna, behind, arms crossed or bow lowered). Camera: slow push on Karna's face; no music cut, silence under the last two lines; hold on Karna a beat longer than comfortable.
- **Facts and source:** Ganguli, Adi Parva, Section CXXXVIII: Kripa, 'knowing all duties and cognisant of the rules regulating duels', says this Pandava belongs to the Kaurava race, 'thou too must tell us thy lineage and the names of thy father and mother and the royal line of which thou art the ornament ... Sons of kings never fight with men of inglorious lineage'; Karna's face 'like unto a lotus pale and torn with the pelting showers in the rainy season'. Sanskrit 1.126.30 to 1.126.33 has the question and the lotus image; the closing sentence about sons of kings is in Ganguli only (edition difference). The text records no reply from Karna at this point.

| ID | say | cap |
|---|---|---|
| 10.01 | तब कृपाचार्य आगे आए, जो द्वंद्व के नियम जानते थे। | Then Kripa stepped forward; he knew the rules of single combat. |
| 10.02 | उन्होंने कहा, अर्जुन कुरु वंश का है। | He said: Arjuna is of the Kuru line. |
| 10.03 | तुम भी बताओ, तुम्हारे माता-पिता कौन हैं, और तुम किस राजवंश की शोभा हो? | You too must tell us who your parents are, and which royal line you adorn. |
| 10.04 | तब अर्जुन तय करेगा कि लड़े या नहीं। | Then Arjuna will decide whether to fight. |
| 10.05 | उन्होंने यह भी कहा, राजाओं के बेटे हीन कुल वालों से नहीं लड़ते। | He added: sons of kings do not fight men of inglorious lineage. |
| 10.06 | कर्ण का सिर झुक गया, और चेहरा बारिश में भीगे, झुके कमल जैसा हो गया। | Karna's head bowed, and his face became like a lotus drooping in the rain. |
| 10.07 | कथा में उसका कोई जवाब दर्ज नहीं है। | The text records no answer from him. |
| 10.08 | हमारी नज़र में, उसके पास हुनर था, कवच था, पर जो पहचान सभा माँग रही थी, वह नहीं थी। | In our view, he had skill and armour, but not the identity the assembly demanded. |

### Chapter 11: दुर्योधन का फ़ैसला | Duryodhan's Decision   (est. 7:09)
- **Stage note:** Set: akhada turning to sunset (deep gold, long shadows); lamps start to be lit at the edges. Puppets: king (Duryodhan steps forward, point pose), warrior (Karna, still), sage x2 (priests with water pots and flowers), a golden seat, an umbrella (chhatra) and fan (chamar) as props. FX: flower petals, parched grain scattered. Camera: Duryodhan walks into frame; wide on the coronation; end on the umbrella above Karna.
- **Facts and source:** Ganguli, Adi Parva, Section CXXXVIII: Duryodhana: 'three classes of persons can lay claim to royalty, viz., persons of the blood royal, heroes, and lastly, those that lead armies. If Phalguna is unwilling to fight with one who is not a king, I will install Karna as king of Anga.' 'Seated on a golden seat, with parched paddy and with flowers and water-pots and much gold, the mighty warrior Karna was installed king by Brahmanas versed in mantras ... the royal umbrella was held over his head, while Yak-tails waved around'. Sanskrit 1.126.34 to 1.126.37.

| ID | say | cap |
|---|---|---|
| 11.01 | तभी दुर्योधन आगे आया। | Then Duryodhan stepped forward. |
| 11.02 | उसने कहा, शास्त्रों में तीन तरह के लोग राजा हो सकते हैं। | He said: the scriptures name three kinds of people who may claim kingship. |
| 11.03 | जो राजवंश में जन्मे हों, जो वीर हों, और जो सेना को आगे ले जाएँ। | Those born in a royal line, the brave, and those who lead armies. |
| 11.04 | अगर अर्जुन सिर्फ़ राजा से लड़ेगा, तो मैं कर्ण को अंग देश का राजा बनाता हूँ। | If Arjuna will fight only a king, then I make Karna king of Anga. |
| 11.05 | उसी क्षण कर्ण सोने के आसन पर बैठा, और ब्राह्मणों ने मंत्रों से उसका अभिषेक किया। | At that moment Karna sat on a golden seat, and Brahmins anointed him with mantras. |
| 11.06 | सिर पर छत्र तना, चँवर डुलने लगे, और जयकार गूँज उठी। | The royal umbrella rose over his head, fans waved, and cheers rang out. |
| 11.07 | जिस सभा ने अभी उसका कुल पूछा था, उसी के सामने वह राजा बन गया। | The same assembly that had just asked his lineage now saw him a king. |

### Chapter 12: मित्रता का वचन | A Promise of Friendship   (est. 7:54)
- **Stage note:** Set: akhada, dusk, lamps visible. Puppets: warrior (Karna, crowned, hands folded: namaste or plead), king (Duryodhan), sage-kind old man with staff (Adhiratha; NEW old/bent variant needed, trembling sway). Poses: namaste (Karna to the old man), rest, embrace pose NEW. Camera: two-shot of Karna and Duryodhan, then the old man enters at the edge of frame; close on Karna's wet head bowed.
- **Facts and source:** Ganguli, Adi Parva, Section CXXXVIII (end): Karna: 'what shall I give unto thee that may compare with thy gift of a kingdom? ... I will do all thou biddest!'; Suyodhana: 'I eagerly wish for thy friendship'; Karna: 'Be it so'; they embraced 'in joy'. Section CXXXIX: Adhiratha 'with his sheet loosely hanging down ... perspiring and trembling, and supporting himself on a staff'; Karna 'left his bow ... bowed down his head still wet with the water of inauguration'; the charioteer 'hurriedly covering his feet with the end of his sheet, addressed Karna ... as his son', embraced him and 'bedewed his head with tears'. Sanskrit 1.126.38 and 1.126.39 (tatheti), 1.127.1 to 1.127.4.

| ID | say | cap |
|---|---|---|
| 12.01 | कर्ण ने पूछा, इस राज्य के बदले मैं क्या दूँ? जो कहो, करूँगा। | Karna asked: what can I give you for a kingdom? I will do whatever you say. |
| 12.02 | दुर्योधन ने कहा, मुझे बस तुम्हारी मित्रता चाहिए। | Duryodhan said: I want only your friendship. |
| 12.03 | कर्ण ने कहा, ऐसा ही हो। | Karna said: so be it. |
| 12.04 | दोनों ने गले लगाया, और दोनों को बहुत सुख मिला। | They embraced, and both felt great joy. |
| 12.05 | तभी अधिरथ आए, वही सारथी जिन्होंने कर्ण को पाला था। | Then Adhiratha came in, the charioteer who had raised Karna. |
| 12.06 | वे पसीने में भीगे थे, और लाठी के सहारे काँप रहे थे। | He was drenched in sweat, trembling, leaning on a staff. |
| 12.07 | कर्ण ने धनुष रख दिया, और अभिषेक के जल से भीगा अपना सिर झुकाया। | Karna put down his bow and bowed his head, still wet from the anointing. |
| 12.08 | अधिरथ ने जल्दी से पाँव ढक लिए, और उसे बेटा कहकर पुकारा। | Adhiratha hurriedly covered his feet and called him son. |
| 12.09 | फिर वे उसे गले लगाकर रो पड़े, और उनके आँसू कर्ण के सिर पर गिरे। | Then he embraced him and wept, and his tears fell on Karna's head. |

### Chapter 13: ताना और जवाब | The Taunt and the Answer   (est. 8:44)
- **Stage note:** Set: akhada, dusk with lamps. Puppets: warrior (Bhima, big, laughing mouth; NEW look: heavier build, different dress from Arjuna), warrior (Karna, lips tight, looks up toward the sun), king (Duryodhan, rises fast: lean forward then point), sage x2 (Drona, Kripa, small, in the background). FX: sun disk low in the sky, long shadows. Camera: close on Karna looking up; then low angle on Duryodhan as he stands.
- **Facts and source:** Ganguli, Adi Parva, Section CXXXIX: Bhimasena 'took Karna for a charioteer's son, and said by way of ridicule, O son of a charioteer, thou dost not deserve death in fight at the hands of Partha. As befits thy race take thou anon the whip ... a dog doth not deserve the butter placed before the sacrificial fire'; Karna 'with slightly quivering lips fetched a deep sigh, looked at the God of the day'; Duryodhana 'rose in wrath' like 'a mad elephant ... from an assemblage of lotuses': 'Might is the cardinal virtue of a Kshatriya ... The lineage of heroes, like the sources of a lordly river, is ever unknown'; 'the preceptor Drona hath been born in a waterpot and Kripa ... hath sprung from a clump of heath' (Sanskrit sharastamba = clump of reeds); 'Can a she-deer bring forth a tiger ... of the splendour of the Sun, and endued with every auspicious mark, and born also with a natural mail and ear-rings?'; 'This prince among men deserveth the sovereignty of the world, not of Anga only'. Sanskrit 1.127.5 to 1.127.16. Verse 1.127.11 is quoted in the description.

| ID | say | cap |
|---|---|---|
| 13.01 | यह देखकर भीम ने कर्ण को सारथी का बेटा समझा, और हँसकर ताना मारा। | Seeing this, Bhima took Karna for a charioteer's son and mocked him, laughing. |
| 13.02 | बोला, तुम अर्जुन के हाथों मरने के भी लायक नहीं, सूतपुत्र। | He said: charioteer's son, you do not even deserve to die at Arjuna's hand. |
| 13.03 | अपने कुल के हिसाब से चाबुक थामो। | Take up the whip that suits your family. |
| 13.04 | अंग का राज्य भी तुम्हें नहीं सजता, जैसे यज्ञ के घी पर कुत्ते का हक़ नहीं। | Nor does a kingdom suit you, as a dog has no right to the ghee of a sacrifice. |
| 13.05 | कर्ण के होंठ काँपे। उसने गहरी साँस ली, और सूरज की ओर देखा। | Karna's lips quivered. He drew a deep breath and looked up at the sun. |
| 13.06 | तब दुर्योधन मतवाले हाथी की तरह क्रोध से उठा, और बोला, भीम, ऐसी बात तुम्हें शोभा नहीं देती। | Duryodhan rose in anger like a rutting elephant: Bhima, such words do not befit you. |
| 13.07 | वीरों का जन्म और नदियों का उद्गम, दोनों जानना कठिन है। | The origins of heroes and of rivers are both hard to know. |
| 13.08 | क्या हिरनी ऐसे बाघ को जन्म देगी, जो कवच-कुंडल के साथ सूर्य जैसा चमके? | Would a doe give birth to a tiger that shines like the sun, with armour and earrings? |
| 13.09 | यह तो पूरी पृथ्वी के राज्य के लायक है, सिर्फ़ अंग के नहीं। | He deserves the kingdom of the whole earth, not Anga alone. |

### Chapter 14: सूरज ढला, सवाल रह गया | The Sun Sets, the Question Stays   (est. 9:43)
- **Stage note:** Set: sabha by night (lamps, stars) used for the arena after sunset: countless lamps, crowd leaving as silhouettes; curtains close at the very end. Puppets: king (Duryodhan) and warrior (Karna) walking out hand in hand (walk pose NEW), queen (Kunti, alone on a platform, tear), king (Yudhishthira, small, thoughtful), sage x2 (Drona, Kripa). Camera: wide as they exit; slow push on Kunti; last shot: empty lit arena, then curtains close.
- **Facts and source:** Ganguli, Adi Parva, Section CXXXIX: 'The sun, however, went down, but prince Duryodhana taking Karna's hand led him out of the arena lighted with countless lamps'; the Pandavas 'accompanied by Drona and Kripa and Bhishma, returned to their abodes'; people 'some naming Arjuna, some Karna, and some Duryodhana (as the victor of the day)'; 'Kunti, recognising her son in Karna by the various auspicious marks on his person and beholding him installed in the sovereignty of Anga, was from motherly affection, very pleased'; Duryodhana 'banished his fears arising out of Arjuna's proficiency'; Yudhishthira 'was impressed with the belief that there was no warrior on earth like unto Karna'. Sanskrit 1.127.18 to 1.127.24. The duel with Arjuna did not take place that day: the sun set first. The last 'perhaps' line is our opinion.

| ID | say | cap |
|---|---|---|
| 14.01 | तभी सूरज ढल गया। | Then the sun set. |
| 14.02 | दुर्योधन कर्ण का हाथ थामे, उसे दीपों से जगमगाती रंगभूमि से बाहर ले गया। | Duryodhan, holding Karna's hand, led him out of the lamp-lit arena. |
| 14.03 | कुंती ने शुभ चिह्नों से अपने बेटे को पहचान लिया, और उसे राजा देखकर प्रसन्न हुईं। | Kunti recognised her son by his marks, and was pleased to see him a king. |
| 14.04 | दुर्योधन का अर्जुन से जो डर था, वह कर्ण को पाकर मिट गया। | Duryodhan's fear of Arjuna vanished once he had Karna. |
| 14.05 | युधिष्ठिर को लगने लगा कि धरती पर कर्ण जैसा धनुर्धर कोई नहीं। | Yudhishthira came to believe no archer on earth was like Karna. |
| 14.06 | उस दिन कर्ण को राज्य मिला, और मित्र भी। पर अर्जुन से द्वंद्व अधूरा रहा। | That day Karna won a kingdom, and a friend. But the duel with Arjuna was left unfinished. |
| 14.07 | और वह सवाल, तुम किसके बेटे हो, शायद उसके मन में रह गया। | And that question, whose son are you, perhaps stayed in his mind. |
| 14.08 | अगर कहानी अच्छी लगी, तो चैनल को सब्सक्राइब कर लीजिए। | If you liked the story, please subscribe to the channel. |
| 14.09 | फिर मिलेंगे, एक और कथा के साथ। | We will meet again with another tale. |

## 5. The closing
The last two lines (14.08 and 14.09) are the gentle subscribe line and the sign-off. There is no "Roz 1 minute. Kal se behtar." (PRINCIPLES 27). The one question for the viewer goes in the description, not in the film.

## 6. Length control (use after the voice build)
**Trim (if over 660 s; about 40 s in total; each is a self-contained line whose loss does not break the story):**
| ID | say | about |
|---|---|---|
| 06.06 | धृतराष्ट्र ने पूछा, यह कैसा शोर है? विदुर ने बताया, अर्जुन आया है। | 7 s |
| 12.08 | अधिरथ ने जल्दी से पाँव ढक लिए, और उसे बेटा कहकर पुकारा। | 5 s |
| 10.07 | कथा में उसका कोई जवाब दर्ज नहीं है। | 4 s |
| 13.03 | अपने कुल के हिसाब से चाबुक थामो। | 3.5 s |
| 14.05 | युधिष्ठिर को लगने लगा कि धरती पर कर्ण जैसा धनुर्धर कोई नहीं। | 7 s |
| 03.06 | द्रोण ने पेड़ों और झाड़ियों से खाली ज़मीन नापी, जहाँ कुएँ और झरने थे। | 6 s |
| 07.04 | कथा कहती है, वह सुनहरे ताड़ जितना ऊँचा था, और तेज में सूर्य जैसा। | 7 s |

**Add back (if under 600 s; about 50 s in total; each is sourced; insert where stated):**
| Where | say | cap | Source | about |
|---|---|---|---|---|
| after 03.06 | शुभ दिन पर उन्होंने देवताओं को आहुति दी। | On an auspicious day he made offerings to the gods. | Section CXXXVI | 4 s |
| after 05.03 | सोने से सजे मंच पर मोतियों की लड़ियाँ झूल रही थीं। | Strings of pearls hung from the gold-decked stage. | Section CXXXVI | 5 s |
| after 05.04 | युधिष्ठिर सबसे आगे, बाकी राजकुमार उम्र के क्रम में। | Yudhishthira first, the other princes behind in order of age. | Section CXXXVI | 4.5 s |
| after 05.05 | राजा देख नहीं सकते थे, इसलिए विदुर उन्हें हर करतब सुनाते थे। | The king could not see, so Vidura described every feat to him. | Section CXXXVI | 6 s |
| after 08.02 | बात पूरी होते ही सब लोग एक साथ उठ खड़े हुए। | Hardly had he spoken when everyone rose together. | Section CXXXVIII | 5 s |
| after 09.02 | क्षत्रिय बल को मानता है। | A warrior honours strength. | Section CXXXVIII (Karna's reply) | 2.5 s |
| after 11.05 | अभिषेक के लिए भुना धान, फूल, जल के कलश और ढेर सारा सोना लाया गया। | Parched grain, flowers, water pots and plenty of gold were brought for the anointing. | Section CXXXVIII | 6 s |
| after 13.07 | द्रोण घड़े से जन्मे, और कृपाचार्य सरकंडों के झुंड से। | Drona was born from a pot, and Kripa from a clump of reeds. | Section CXXXIX; Sanskrit 1.127.14 (sharastamba = clump of reeds; Ganguli renders it heath) | 5 s |
| after 14.02 | पांडव भी द्रोण, कृपा और भीष्म के साथ अपने घर लौट गए। | The Pandavas also went home, with Drona, Kripa and Bhishma. | Section CXXXIX | 5 s |
| after 14.02 | लौटते हुए लोग किसी का नाम ले रहे थे, कोई अर्जुन का, कोई कर्ण का, कोई दुर्योधन का। | Leaving, people named the winner of the day: some Arjuna, some Karna, some Duryodhan. | Section CXXXIX | 7 s |

## 7. Facts: what was checked and against what
Primary text: Kisari Mohan Ganguli, *The Mahabharata*, Book 1, Adi Parva, Sambhava Parva (read in full, section by section, from the ibiblio SriPedia copy: Sections CXI, CXXXIV, CXXXV, CXXXVI, CXXXVII, CXXXVIII, CXXXIX). Sanskrit: Mahabharata 1.126 and 1.127 (Devanagari read at enjoylearningsanskrit.com; the film wording was checked against it verse by verse). Verse and section numbers differ between editions: Ganguli CXXXVIII = Sanskrit 1.126; Ganguli CXXXIX = Sanskrit 1.127 in the text I used.
| Claim in the film | Where it comes from |
|---|---|
| Pritha (Kunti), Durvasa, the mantra, the Sun, a son born with armour and ear-rings, set on the water out of fear of her relatives, raised by the Suta husband of Radha, named Vasusena | Ganguli Section CXI |
| Karna was a pupil of Drona; from jealousy he often defied Arjuna, backed by Duryodhana; Arjuna stayed by his teacher and excelled; the bird test (others see tree, teacher, brothers, bird; Arjuna only the head); Drona sure none would equal Arjuna | Ganguli Sections CXXXIV and CXXXV |
| Drona asks leave to show the princes’ skill; Dhritarashtra’s grief at his blindness and envy of those with sight; ground measured, tree-free, with wells and springs; stage built, hall for the ladies, platforms and tents | Ganguli Section CXXXVI |
| The day, Bhishma and Kripa ahead of the king, Gandhari and Kunti on the platforms, Drona in white with Ashwatthama, Yudhishthira first and the rest in order of age, horses and marks, Bhima and Duryodhana with maces, the crowd split in two, Drona tells Ashwatthama to restrain them | Ganguli Sections CXXXVI and CXXXVII |
| Arjuna presented as dearer than Drona’s own son; golden mail; conchs; the cries; Kunti’s tears; Dhritarashtra asks Vidura about the uproar; fire, water, air, clouds, earth, mountains and their vanishing; five arrows together into a moving iron boar; twenty-one arrows into a swaying cow’s horn | Ganguli Section CXXXVII |
| The slap of arms at the gate after the display had nearly ended; Karna enters with natural mail and ear-rings like a walking cliff, tall as a golden palm, splendour of the Sun, bows indifferently to Drona and Kripa; "Who is he?"; the narrator calls him Arjuna’s unknown brother | Ganguli Sections CXXXVII (end) and CXXXVIII; Sanskrit 1.126.1 to 1.126.8 |
| Karna promises more than Arjuna did; the crowd rises; Duryodhana delighted, Arjuna ashamed and angry; Karna does all Arjuna did; Duryodhana embraces him and offers himself and the Kuru kingdom; Karna wants friendship and a duel | Ganguli Section CXXXVIII; Sanskrit 1.126.9 to 1.126.16 |
| Arjuna’s threat; Karna: the arena is for all, might counts, speak in arrows; clouds, lightning, Indra’s bow; Indra watches from affection for his son, the Sun disperses the clouds over his own; Arjuna hidden by clouds, Karna in the rays; the assembly and the women divided; Kunti swoons knowing the state of things; Vidura revives her; she sees both sons in mail and can do nothing | Ganguli Section CXXXVIII; Sanskrit 1.126.17 to 1.126.29 |
| Kripa, knowing the rules of duels, asks for Karna’s lineage, parents and royal line; Karna’s face like a lotus drooping in the rain | Ganguli Section CXXXVIII; Sanskrit 1.126.30 to 1.126.33 |
| Duryodhana: three classes may claim royalty (blood royal, heroes, leaders of armies); installs Karna as king of Anga; golden seat, parched paddy, flowers, water-pots, gold, Brahmins with mantras, umbrella, yak-tail fans, cheers | Ganguli Section CXXXVIII; Sanskrit 1.126.34 to 1.126.37 |
| Karna asks what he can give; Suyodhana wants friendship; Karna: "Be it so"; they embrace | Ganguli Section CXXXVIII (end); Sanskrit 1.126.38 and 1.126.39 |
| Adhiratha enters sweating, trembling, on a staff; Karna leaves his bow and bows his head still wet from the anointing; the charioteer covers his feet, calls him son, embraces him, tears on his head | Ganguli Section CXXXIX; Sanskrit 1.127.1 to 1.127.4 |
| Bhima takes him for a charioteer’s son: take the whip as befits thy race; dog and sacrificial butter; Karna’s quivering lips, sigh, looks at the Sun; Duryodhana rises like a mad elephant from lotuses; might is the chief virtue; origins of heroes and rivers unknown; can a doe bring forth a tiger with mail and ear-rings; he deserves the sovereignty of the world, not Anga only | Ganguli Section CXXXIX; Sanskrit 1.127.5 to 1.127.16 |
| Sunset; Duryodhana leads Karna out by the hand under countless lamps; the Pandavas go home; Kunti recognises her son by the marks and is pleased to see him king; Duryodhana’s fear of Arjuna vanishes; Yudhishthira believes no warrior equals Karna | Ganguli Section CXXXIX; Sanskrit 1.127.18 to 1.127.24 |

**Numbers used, all from the text:** four things (our summary of question, taunt, kingdom, friend), three classes of those who may claim royalty, five arrows, twenty-one arrows, two brothers. No year, age, distance or crowd size is stated.

**Opinion lines (worded as opinion):** 10.08 (what the assembly demanded: our reading) and 14.07 ("perhaps" the question stayed in his mind). Lines 10.07 and 14.06 are plain statements about the text and about the day.

## 8. Not verified or needs a second look
1. **Kripa’s closing sentence** (10.05: sons of kings do not fight men of inglorious lineage) is in Ganguli. The Sanskrit text I read at 1.126.30 to 1.126.33 has the question and the lotus image but I did not find this exact sentence in it. It may come from a longer (vulgate) reading. If the auditor wants no edition risk, delete line 10.05; the story does not break.
2. **Adhiratha as Radha’s husband.** Section CXI says "the husband of Radha, of the Suta caste" raised the boy; Section CXXXIX names the charioteer Adhiratha. They are the same person in the epic’s tradition, but the two sections never say it in one sentence.
3. **"The text records no answer"** (10.07) is true for Sections CXXXVIII and CXXXIX as I read them: Karna says nothing between Kripa’s question and Duryodhana’s speech. It is a statement about the text, not about what Karna felt.
4. **Verse numbers** (1.126.x and 1.127.x) follow the Sanskrit as numbered at enjoylearningsanskrit.com. I could not open sacred-texts.com or sanskritdocuments.org (blocked), so I did not cross-check the numbering in a second Sanskrit edition. Ganguli section numbers were checked on the SriPedia copy.
5. **The duration** is an estimate from one 38-second voice sample, not a measured voice build.
6. **Not used on purpose:** Indra taking Karna’s armour and the name Karna "the cutter" (Section CXI says it as a forward note; the arena scene still has Karna in his natural armour, so I left it out to avoid a time clash); Karna’s later teachers (not in Adi Parva); any claim that Karna did or did not know Kunti is his mother (the text in these sections is silent).
7. **"Only" friendship** (12.02, and the Short 2 hook): Ganguli has Duryodhana say "I eagerly wish for thy friendship" in answer to Karna’s offer; Karna says "I only long for thy friendship" earlier (08.06). The text records no other request from Duryodhana, so "only" (बस) is our reading of the exchange, not a word in the text.
8. **`script_audit.py`:** it only reads `draft-*.json` Shorts in the old format (closing line "Roz 1 minute", 55 to 80 words, Roman Hinglish), so it cannot judge a `film`. Run on this id it prints "No drafts". Run on temporary JSON copies of the 3 Shorts it reports only superseded rules (closing line, 55 to 80 word band, 7 to 10 lines, 12-word hook; PRINCIPLES 27 and the Scripter restructure block replace them) and nothing else. I ran my own checks instead: no "!", no Latin letters in `say`, no Devanagari in `cap`, every cap 18 words or fewer, every `say` line 21 words or fewer. All passed.

## 9. Fields for the script JSON (editor fills the rest)
```
{
 "id": "film-m04-karna",
 "kind": "film",
 "title": "The Question That Made Karna a King | वह सवाल, जिसने कर्ण को अंगराज बना दिया",
 "voice": {
  "engine": "edge",
  "name": "hi-IN-MadhurNeural"
 },
 "chapters": [
  {
   "t": "0:00",
   "en": "The Roar at the Gate",
   "hi": "दरवाज़े पर गूँज"
  },
  {
   "t": "0:38",
   "en": "Born in Armour",
   "hi": "जन्म के साथ कवच"
  },
  {
   "t": "1:17",
   "en": "Building the Arena",
   "hi": "रंगभूमि की तैयारी"
  },
  {
   "t": "1:58",
   "en": "Pupils and Rivals",
   "hi": "शिष्य और होड़"
  },
  {
   "t": "2:46",
   "en": "The Princes Take the Field",
   "hi": "राजकुमार मैदान में"
  },
  {
   "t": "3:22",
   "en": "Arjuna's Turn",
   "hi": "अर्जुन की बारी"
  },
  {
   "t": "4:14",
   "en": "A Mountain Walks In",
   "hi": "द्वार से आया पर्वत"
  },
  {
   "t": "4:49",
   "en": "Matching Arjuna",
   "hi": "अर्जुन के बराबर"
  },
  {
   "t": "5:30",
   "en": "Two Brothers Face to Face",
   "hi": "दो भाई, आमने-सामने"
  },
  {
   "t": "6:23",
   "en": "The Question",
   "hi": "वह सवाल"
  },
  {
   "t": "7:09",
   "en": "Duryodhan's Decision",
   "hi": "दुर्योधन का फ़ैसला"
  },
  {
   "t": "7:54",
   "en": "A Promise of Friendship",
   "hi": "मित्रता का वचन"
  },
  {
   "t": "8:44",
   "en": "The Taunt and the Answer",
   "hi": "ताना और जवाब"
  },
  {
   "t": "9:43",
   "en": "The Sun Sets, the Question Stays",
   "hi": "सूरज ढला, सवाल रह गया"
  }
 ]
}
```

## Decisions (for the owner, after the auditor has read it)
1. **Pilot script:** Approve to voice / Change (what) / Reject. Suggestion: ____
2. **Hook:** C (picked) / A / B. Suggestion: ____
3. **Dog line (13.04)** (Bhima’s harshest taunt, in the text): keep as written / soften / cut. Suggestion: ____
4. **This file:** Mark reviewed / Keep open. Suggestion: ____
