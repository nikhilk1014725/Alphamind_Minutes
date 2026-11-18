# Maya Effects long films: how the scripts are built (analysis of 6 films)

Date: 2026-11-18. Purpose: foundation for a scriptwriting agent that writes the same way in our own words (never their lines).
Method: text only. Read all 6 `corpus/Long-*.md` files in full (YouTube chapters, description, timestamped Hindi captions), skimmed `REPORT.md` and `voice-analysis.md`, then counted things with small Python scripts (sentence splits, keyword counts, caption gaps). No audio, no video, no render.

## TL;DR (12 findings; the writing recipe is section 11, the Hindi skeletons are section 12)

1. **Skeleton:** about 6 s chant or music lead-in, then a picture or shock claim, a contradiction and 1-3 questions by 0:45, a promise and time jump by 1:05, a pivot at 41-50% of runtime, a physical climax at 75-89%, a quiet moral climax right after, a closing truth at 92-97%, one final image, 2-6 s of music, then one 12-word subscribe line (identical in all six films).
2. **Three hooks work:** tableau + paradox question (596k), inverted deed + 4-step cost ladder + 3 questions (258k), mirror triple (120k). The ladder is paid back in order later in the film.
3. **Scene cadence is the clearest difference:** the best three films change scene every 40-55 s (87-101 words per chapter, no chapter over 95 s); the weaker three hold 137-207 words per chapter and each has a 150-190 s block.
4. **Sentences are short:** mean 8.7 words, 62% between 4 and 10 words, about 9% of 1-3 words (17% in the 596k film); rhythm is short, short, medium, long, short.
5. **Chapters hand off by motion, not questions:** only about 8% of 76 chapter boundaries touch a question; most end on a mid-action cut, a forward pointer, a punch line or a one-word fragment. (This corrects `REPORT.md`.)
6. **Dialogue carries the story:** 0.8-2.3 speech turns per minute, 5-12 words each, usually with no speech verb (a reaction beat, then the line). Curses, boons and vows are the engine of every film.
7. **Chants:** 3-7 slots of 8-15 s (4-8% of runtime), placed at the hinge of a scene, after a Hindi lead-in where someone speaks, sings, smiles or bows, followed by a short Hindi gloss.
8. **The narrator disappears:** zero viewer address in the top two films, at most 3 elsewhere (the weakest-opening film spends 14 s telling people to watch another video). Sources are named only where a telling forks; morals are 3-5 per film, mostly in the last quarter and often spoken by characters.
9. **Emotion:** peaks of 20-40 s, then a soft drop (smile, tears, one word, silence). The highest feeling is a quiet confession after the climax (84% in the 596k film). Loudness is not the tool; word order is.
10. **Endings:** closing truth in contrast form ("not X beat him, Y did"), callback to the opening picture, final image with no moral. Comment question lives in the description: binary moral/heart choice in the top three.
11. **What separates top from bottom** (with big caveats: the top three are the oldest and shortest uploads): scene cadence, one protagonist's causal chain vs a tour or lecture, a closed ending, a scene-first opening, bodily/concrete vocabulary (33-41 vs 17-20 body and sense words per 1,000).
12. **Not proven:** speech density, citing less, binary comment prompts, 12-minute length. Alys (94k, 3 days old) is second-best per day, so do not call it a flop.

## 0. Read this first: data basis and limits

**Short tags used below** (tag = first letters of the video id):

| Tag | Video id | Topic | Views | Uploaded | Age at snapshot* | Views/day* | Runtime | Voiced words | Voiced wpm** | Chapters |
|---|---|---|---|---|---|---|---|---|---|---|
| i60 | i60jgkHo4D0 | Ravana's life and death | 596,356 | 3 Nov | 15 d | ~39.8k | 11:43 | 1,414 | 128 | 14 |
| ekg | ekgQ1ic1xn4 | Bhrigu kicks Vishnu / Tirupati | 257,868 | 8 Nov | 10 d | ~25.8k | 12:22 | 1,561 | 133 | 18 |
| qO9 | qO9j2jI8_wA | Hanuman vs Kumbhakarna | 120,355 | 6 Nov | 12 d | ~10.0k | 12:39 | 1,451 | 125 | 16 |
| pGH | pGHePoI1TQ8 | Crow Bhushundi, four Ramayanas | 99,906 | 11 Nov | 7 d | ~14.3k | 15:02 | 1,781 | 130 | 13 |
| Alys | AlysRm7R-jI | Hanuman inside the Mahabharata | 94,263 | 15 Nov | 3 d | ~31.4k | 15:31 | 1,863 | 128 | 9 |
| IWAi | IWAi7fWyQZ4 | Golden egg, Madhu-Kaitabha, yuga clock | 83,935 | 13 Nov | 5 d | ~16.8k | 15:23 | 1,703 | 119 | 12 |

\* Age counted to 18 Nov 2026 (study date). Exact view-snapshot time unknown (corpus built the morning of 18 Nov).
\** Words divided by voiced seconds (runtime minus caption gaps of 7 s or more). The 6-film range 119-133 matches `voice-analysis.md` (128-134 on 3 films). Plain words/runtime is 111-126.

**Limits that change how to read everything below:**
1. **Age confound.** Views rise with age. The three best films are also the three oldest uploads and the three shortest (11:43-12:39 vs 15:02-15:31). Duration also grows with every upload (703, 759, 742, 902, 923, 931 s in upload order). So "top vs bottom" is mixed up with "older vs newer" and "short vs long". Per day, Alys (3 days old) is the second-fastest in this table. Do not call Alys a flop.
2. **Captions are YouTube's Hindi captions.** Each chunk appears twice (rolling captions); I de-duplicated. Punctuation (danda, question marks) comes from the caption track and is mostly sensible but not perfect. Sentence counts are approximate (plus or minus 5%). Chunk times lag the audio by 0-2 s.
3. **Sanskrit chants and music are not captioned.** A hole of 8-15 s in the caption track is where a chant or a music-only beat sits. Descriptions list the chanted verses for i60 (4), ekg (1 shown), qO9 (2 shown), pGH (1 shown); the lists are cut off mid-line. I infer chant positions from holes plus the Hindi line before and after. Where I infer, I say so.
4. **No retention curve, no CTR, no thumbnails, no audio listened.** Anything about "why it worked" is a structural reading, not proof. n = 6, one channel, one narrator.
5. **Counts of speech turns, hedges, morals, callbacks were read by hand** from the transcripts (plus or minus 3 per film). Counts of words, sentences, questions, chapter lengths, gaps are scripted.
6. `REPORT.md` says "each chapter ends on the next question". The transcripts do not support that: only 2 of 76 chapter boundaries end on a question and 4 open on one (about 8%). Handoffs are mostly forward-pointing statements or mid-action cuts (section 3).

**The channel's fixed wrapper (all 6 films):** title "English | हिंदी"; every chapter title bilingual "हिंदी | English" (82 of 82); description = 1-line English summary, 3-line Hindi hook + English, a synopsis paragraph, style note ("Hindi narration with English subtitles, told in the style of Tholu Bommalata..."), one comment question in Hindi + English ending with a pointing-down emoji, chapter list, chanted-verses list; 4 of 6 have a "Watch next" cross-link to another Maya video. Spoken CTA is the same 12-word line in all 6 films (section 9). In qO9's description the link was never filled in: the literal placeholder text `RAVANA_LINK` is still there.

---

## 1. Macro structure per film

Each table lists the beats in time order. "%" = share of runtime. "Evidence" is the caption line (Hindi, shortened) or a note. Chapter lengths come from the YouTube chapter markers. A time with "(inferred)" is not directly visible in captions.

### 1. i60jgkHo4D0 — Ravana (596k)

Title: What Ravana Told Lakshmana Before He Died | रावण की पूरी कहानी. Runtime 11:43 (703 s). Views 596,356. Voiced words ~1,414.

Chapters: 14; mean 50 s, median 51 s, shortest 20 s, longest 85 s; 1.19 chapters per minute.

Chapter starts (start, length): 0:00 (33 s), 0:33 (77 s), 1:50 (23 s), 2:13 (52 s), 3:05 (22 s), 3:27 (64 s), 4:31 (36 s), 5:07 (85 s), 6:32 (50 s), 7:22 (20 s), 7:42 (54 s), 8:36 (34 s), 9:10 (80 s), 10:30 (73 s)

| Beat | Time | % of runtime | Evidence |
|---|---|---|---|
| Cold open / shloka (inferred: no caption until 0:06; description lists 4 chanted verses, #1 = Mandodari's lament) | 0:00 | 0.0% | [no Hindi caption 0:00-0:06] |
| Hook, picture: present-tense tableau (place, war over, widow at feet, two silent witnesses) | 0:06 | 0.9% | लंका का रणक्षेत्र। युद्ध थम चुका है। |
| Question (contradiction: top devotee swallowed by his own ego) | 0:18 | 2.6% | ...शिव का सबसे बड़ा भक्त... अहंकार ने कैसे निगल लिया? |
| Promise (answer lives in the backstory) | 0:29 | 4.1% | इसका जवाब रावण के जन्म से भी पहले शुरू होता है। |
| Backstory jump (time marker, no name needed) | 0:34 | 4.8% | बहुत पहले लंका राक्षसों की थी। |
| First omen (cursed birth) | 1:19 | 11.2% | 10 सिर / और आसमान से खून बरसा। |
| Act 1 hinge: oath becomes penance | 1:50 | 15.6% | और यहीं से शुरू हुई वो तपस्या जिसने उसे लगभग अमर कर दिया। |
| Chant #2 (caption gap 2:27-2:38) + plant: men left out of the boon | 2:27 | 20.9% | इंसानों का उसने नाम तक नहीं लिया। (2:38) |
| First physical climax: laugh at Nandi, curse, Kailash lifted, toe pressed | 3:39 | 31.2% | दशग्रीव हंसा। पशु के मुख वाला द्वारपाल? |
| Chant #3 (gap 4:37-4:47) then naming line | 4:37 | 39.4% | आज से तेरा नाम होगा रावण। (4:50) |
| Montage block: four curses (3 vignettes of 12-25 s + tally line) = the one 'list' stretch | 5:07 | 43.7% | चार श्राप, चार चेतावनियां (6:24) |
| Pivot: plot engine starts (Shurpanakha, Sita) | 6:32 | 55.8% | सालों बाद उसकी बहन शूर्पणखा कटी नाक लेकर लंका लौटी। |
| Payoff 1 of Nandi's curse (planted 3:44) | 7:36 | 64.9% | जिन मुखों पर रावण हंसा था उनमें से पहला आ चुका था। |
| Duel: head cut and regrown 100 times, Brahma's arrow | 8:36 | 73.4% | नया सिर उगाया। फिर काटा। फिर उगाया। 100 बार। |
| Physical climax (2-word sentence) | 9:04 | 77.4% | अनरण्य का श्राप पूरा हुआ। रावण गिरा। |
| Twist: variant telling opens the last act | 9:10 | 78.2% | वाल्मीकि कहते हैं... पर पीढ़ियों से सुनाई जाने वाली एक कथा कहती है... |
| Emotional climax: two lessons, spoken softly by the dying man | 9:49 | 83.8% | शुभ काम में देर मत करना... किसी को भी कभी छोटा मत समझना। |
| Callback to opening picture | 10:30 | 89.6% | वहीं जहां से यह कहानी शुरू हुई थी। |
| Closing truth (answers the 0:21 question in 3 words) | 10:44 | 91.6% | उसे अंधेरे ने नहीं हराया। अहंकार ने हराया। |
| Chant #4 (gap 11:02-11:13), then Rama's line | 11:02 | 94.2% | बोले मृत्यु के साथ हर बैर खत्म हो जाता है। (11:13) |
| Resolution: exiled brother lights the pyre | 11:21 | 96.9% | जिस भाई को रावण ने ठुकराया था, उसी ने उसकी चिता को अग्नि दी। |
| Final image (callback to the penance fire, 2:03) | 11:26 | 97.6% | जो अग्नि कभी उसकी तपस्या में जली थी, आज उसकी चिता में जल रही थी। |
| CTA (voice) after 4 s music; comment question sits in the description | 11:37 | 99.1% | ऐसी ही और रोचक कहानियों के लिए माया इफेक्ट्स को सब्सक्राइब करें। |

### 2. ekgQ1ic1xn4 — The Sage Who Kicked Vishnu (258k)

Title: The Sage Who Kicked Vishnu | जब ऋषि ने विष्णु को लात मारी. Runtime 12:22 (742 s). Views 257,868. Voiced words ~1,561.

Chapters: 18; mean 41 s, median 38 s, shortest 16 s, longest 76 s; 1.46 chapters per minute.

Chapter starts (start, length): 0:00 (44 s), 0:44 (16 s), 1:00 (38 s), 1:38 (35 s), 2:13 (45 s), 2:58 (44 s), 3:42 (26 s), 4:08 (76 s), 5:24 (34 s), 5:58 (29 s), 6:27 (68 s), 7:35 (19 s), 7:54 (49 s), 8:43 (67 s), 9:50 (36 s), 10:26 (46 s), 11:12 (32 s), 11:44 (38 s)

| Beat | Time | % of runtime | Evidence |
|---|---|---|---|
| Cold open / shloka (inferred: caption starts 0:06; description lists Bhagavata 10.89.8, the kick verse) | 0:00 | 0.0% | [no Hindi caption 0:00-0:06] |
| Hook, shock deed in a loaded place | 0:06 | 0.8% | एक ऋषि ने भगवान विष्णु की छाती पर लात मारी। |
| Inversion (expected anger negated) | 0:14 | 1.9% | और भगवान ने क्रोध नहीं किया। |
| Cost ladder, 4 steps in 12 s (each is paid later, in this order) | 0:21 | 2.8% | विष्णु को वैकुंठ छोड़ना पड़ा। / धरती पर उनका रक्त बहा। / उन्हें कर्ज लेना पड़ा। / और अंत में वो पत्थर बन गए। |
| Three questions (who / why / how) | 0:34 | 4.6% | पर वो ऋषि कौन था? उसने भगवान को लात क्यों मारी? |
| Answer to Q1 + backstory with named sources | 0:43 | 5.8% | उस ऋषि का नाम था भृगु। (विष्णु पुराण 0:49, देवी भागवत 1:00) |
| Plant: where his ego lives (paid at 5:02) | 1:34 | 12.7% | उसी में बसता था उनका अहंकार। |
| Mid-hook question: who deserves the yajna's fruit | 1:51 | 15.0% | त्रिदेवों में सबसे शांत, सबसे सात्विक कौन है? |
| Test 1/3: Brahma ignores him, is cursed | 2:13 | 17.9% | आपके मंदिर नहीं बनेंगे। |
| Test 2/3: Shiva ignores him, is cursed | 2:58 | 24.0% | धरती पर उसकी पूजा लिंग रूप में ही होगी। |
| Test 3/3: Vishnu ignores him; this time no curse | 3:55 | 31.7% | कोई उत्तर नहीं। ... इस बार भृगु ने श्राप नहीं दिया। |
| Kick = hook image delivered (33% mark) | 4:02 | 32.6% | उन्होंने पैर उठाया और भगवान विष्णु की छाती पर लात मार दी। |
| Plant: Vishnu's line (repeated verbatim at 11:29) | 4:25 | 35.7% | आज से लक्ष्मी मेरी इसी छाती पर बसेंगी |
| Payoff of the ego plant | 5:02 | 40.7% | भृगु का अहंकार उसी पल टूट गया। |
| Act break (explicit) | 5:21 | 43.3% | पर उस एक लात की कहानी तो अभी शुरू हुई थी। |
| Cost 1 paid: Lakshmi leaves, Vishnu follows | 5:44 | 46.4% | वो वैकुंठ छोड़कर धरती पर उतर गईं |
| Cost 2 paid: blood on the hill | 7:22 | 59.6% | पहाड़ पर भगवान का रक्त बहने लगा |
| Sag risk: new cast (Varaha, Vakula, Padmavati, king) 7:54-9:50, held by wonder images | 8:43 | 70.5% | पास ही नारायण वनम के निसंतान राजा... |
| Question + cost 3 paid: the loan | 9:54 | 80.1% | जिसकी श्री चली गई हो उसके पास धन कहां से आता? |
| Turn: news reaches Kolhapur, Lakshmi arrives | 10:23 | 84.0% | पर यह खबर कोल्हापुर तक भी पहुंची। |
| Cost 4 paid + climax: the god turns to stone rather than hurt either wife | 10:48 | 87.3% | उन्होंने आंखें मूंद लीं और वहीं पत्थर बन गए। |
| Resolution: Brahma and Shiva explain; Tirupati named | 10:53 | 88.0% | देवियों, यह यूं ही पत्थर नहीं बने। |
| Callback (verbatim) after 15 s music | 11:29 | 92.9% | उस दिन वैकुंठ में विष्णु ने कहा था आज से लक्ष्मी मेरी इसी छाती पर बसेंगी |
| Closing truth | 11:36 | 93.8% | लक्ष्मी रूठी, दूर चली गईं। पर अंत में लौटीं उसी छाती पर जिस पर लात पड़ी थी। |
| Final image: the wound becomes an ornament | 12:02 | 97.3% | उसका निशान उन्होंने गहने की तरह अपनी छाती पर सजा लिया। |
| CTA (voice) after 8 s music; comment question in description (Vishnu or Lakshmi, who was right?) | 12:16 | 99.2% | ऐसी ही और रोचक कहानियों के लिए माया इफेक्ट्स को सब्सक्राइब करें। |

### 3. qO9j2jI8_wA — Who Made Hanuman Bleed? (120k)

Title: Who Made Hanuman Bleed? | हनुमान का सबसे कठिन दिन. Runtime 12:39 (759 s). Views 120,355. Voiced words ~1,451.

Chapters: 16; mean 47 s, median 46 s, shortest 20 s, longest 95 s; 1.26 chapters per minute.

Chapter starts (start, length): 0:00 (71 s), 1:11 (67 s), 2:18 (48 s), 3:06 (30 s), 3:36 (95 s), 5:11 (40 s), 5:51 (57 s), 6:48 (28 s), 7:16 (49 s), 8:05 (30 s), 8:35 (48 s), 9:23 (62 s), 10:25 (43 s), 11:08 (32 s), 11:40 (39 s), 12:19 (20 s)

| Beat | Time | % of runtime | Evidence |
|---|---|---|---|
| Cold open / shloka (inferred: caption starts 0:07; description lists Uttara/Yuddha Kanda verses, truncated) | 0:00 | 0.0% | [no Hindi caption 0:00-0:07] |
| Hook, universal claim narrowed to the hero | 0:07 | 0.9% | हर महायोद्धा के जीवन में एक युद्ध ऐसा आता है जो सबसे कठिन होता है। |
| Picture: the hero staggers, blood from the mouth | 0:21 | 2.8% | वो लड़खड़ाए और उनके मुख से रक्त बहा। |
| Menace (size) | 0:29 | 3.8% | इतना विशाल कि उसकी छाया में पूरी सेना छिप जाए। |
| Twist: the enemy's story mirrors the hero's | 0:37 | 4.9% | और अजीब बात ये है कि उस राक्षस की कहानी हनुमान की अपनी कहानी से बहुत अलग नहीं थी। |
| Triple parallel (anaphora) + fork | 0:44 | 5.8% | दोनों भूखे पैदा हुए। / दोनों पर इंद्र का वज्र गिरा। / दोनों से उनकी ही शक्ति छीन ली गई। |
| Name + thesis (hook is 64 s, longest of the top three) | 0:58 | 7.6% | ये कहानी है दो योद्धाओं की जो एक जैसे जन्मे पर जिनकी नियति बिल्कुल उल्टी निकली। |
| Mirror section A: Hanuman's birth (sun as fruit, vajra, boons) | 1:11 | 9.4% | पर्वतों में अंजना ने एक बालक को जन्म दिया। |
| Mirror section B: Kumbhakarna's birth, same vajra, same elephant | 2:18 | 18.2% | एक ही वज्र, एक ही हाथी। (2:55) |
| Hanuman's curse (forgets his strength) | 3:06 | 24.5% | महाबली हनुमान अपना ही बल भूल गए। (3:30) |
| Sag risk: Kumbhakarna's penance + boon chapter, 95 s of mostly exposition (seasons of penance, Saraswati on his tongue) | 3:36 | 28.5% | बरसात में खुले आकाश के नीचे और सर्दियों में बर्फीले पानी में |
| Narrator aphorism (2 ways to lose strength) | 4:46 | 37.7% | भूल जाना कि हम कौन हैं या जीवन भर सोते रह जाना। |
| Fork: Hanuman meets Rama; Kumbhakarna sleeps on | 5:11 | 41.0% | और कुंभकरण सोता रहा। कहते हैं जैसी संगत वैसी रंगत। (5:45) |
| Memory beat: Jambavan reminds him of his strength | 5:58 | 47.2% | तुम पवन के हो। भूल गए? |
| Wake-up scene (mountain of meat, conches, 1000 elephants) | 6:48 | 53.8% | एक को जगाया था याद ने। दूसरे को शोर ने। (7:10) |
| Truth-teller beat: Kumbhakarna tells Ravana he was wrong, then pledges loyalty | 7:22 | 58.2% | तुमने गलत किया भैया। ... विभीषण सही था। |
| Hook image delivered (blood, 8:43) + chant gap 8:46-8:54 | 8:35 | 67.9% | हनुमान लड़खड़ाए। मुख से रक्त बहने लगा। |
| Recovery: spike caught and snapped over the knee | 9:25 | 74.4% | हनुमान उछले, हवा में ही शूल पकड़ा और घुटने पर रखकर तोड़ डाला। |
| Reframe of the title claim (peak line) | 9:34 | 75.6% | वो दिन नहीं जब उन्हें कोई छू ना सका बल्कि वो दिन जब वो घायल हुए और फिर भी उठे। |
| Climax 2: Rama's four arrows end Kumbhakarna | 10:24 | 82.2% | और फिर श्री राम सामने आए। |
| Resolution: 'two endings' as a parallel list | 11:08 | 88.0% | उसकी नींद देवताओं ने। उसका युद्ध रावण ने। और उसकी मृत्यु राम के बाण ने। |
| Callback as a question (to Indra's boon, 2:12) | 11:24 | 90.1% | इंद्र का वरदान याद है? |
| Hanuman's boon; chant gap 11:45-12:00; Rama embraces | 11:34 | 91.4% | जब तक इस धरती पर राम की कथा सुनाई देती रहे तब तक मेरे प्राण इस शरीर में रहें। |
| Closing truth (the 'only difference' epigram) | 12:18 | 97.2% | फर्क बस इतना था कि एक को राम मिले और दूसरे को रावण। |
| CTA (voice) after 4 s music | 12:33 | 99.2% | ऐसी ही और रोचक कहानियों के लिए माया इफेक्ट्स को सब्सक्राइब करें। |

### 4. pGHePoI1TQ8 — The Crow in Rama's Mouth (100k)

Title: The Crow Who Saw Every Ramayana Inside Rama's Mouth | राम के मुँह में काकभुशुंडि ने क्या देखा?. Runtime 15:02 (902 s). Views 99,906. Voiced words ~1,781.

Chapters: 13; mean 69 s, median 54 s, shortest 30 s, longest 156 s; 0.86 chapters per minute.

Chapter starts (start, length): 0:00 (78 s), 1:18 (44 s), 2:02 (30 s), 2:32 (54 s), 3:26 (156 s), 6:02 (49 s), 6:51 (37 s), 7:28 (77 s), 8:45 (69 s), 9:54 (95 s), 11:29 (127 s), 13:36 (45 s), 14:21 (41 s)

| Beat | Time | % of runtime | Evidence |
|---|---|---|---|
| Cold open / chant (REPORT + voice-analysis: real chant at 0:00; caption starts 0:06) | 0:00 | 0.0% | [no Hindi caption 0:00-0:06] |
| Hook, action picture: a crow fleeing a child's hand | 0:06 | 0.7% | वो उड़ रहा था। अपनी जान बचाकर। एक छोटा सा कौवा। |
| Tension + twist: the pursuer is a laughing baby; crow flies into his mouth | 0:20 | 2.2% | हाथ बस दो उंगली दूर था। / खोली तो सामने एक नन्हा बालक हंस रहा था। |
| Promise: countless worlds, each a different Ramayana | 0:34 | 3.8% | उस मुंह के अंदर उस कौवे ने अनगिनत दुनियाएं देखीं। |
| Three teasers (anaphora): paid at 9:23, 10:45, 12:49 | 0:42 | 4.7% | एक दुनिया जहां रावण ने माता सीता को छुआ तक नहीं। |
| Name + source + meta note (the channel says what it did: 'हमने ... दिखाया है') | 0:55 | 6.1% | ये कहानी है काक भुशुंडी की। (1:03 रामचरितमानस) |
| Question hand-off to story | 1:14 | 8.2% | पर एक कौवा राम के मुंह में पहुंचा कैसे? |
| Frame story 1: Meghnad's snake-arrows, Garuda's doubt | 1:18 | 8.6% | संदेह का सांप। (1:45) |
| 3 hops: Garuda to Narada to Brahma to Shiva to the crow (30 s) | 2:02 | 13.5% | नारद ने ब्रह्मा के पास भेजा और ब्रह्मा ने शिव के पास। |
| Sag risk / frame story 2: Bhushundi's own backstory (156 s, longest chapter; crow still not in the mouth) | 3:26 | 22.8% | बहुत पहले एक और कल्प के कलयुग में अयोध्या में एक आदमी जन्मा। |
| Frame story 3: first-person crow replays the chase (mouth reached at 6:51 = 46% of runtime) | 6:02 | 40.1% | मैं भागा ब्रह्मलोक तक, ब्रह्मांड के सातों आवरणों के पार। |
| World 1 (Valmiki), 77 s: how the poem was born + one different scene | 7:28 | 49.7% | पहली दुनिया सबसे पुरानी। |
| World 2 (Kamban), 69 s: Ravana lifts the ground; first teaser paid at 9:23 | 8:45 | 58.2% | इस दुनिया में भी रावण माता सीता को लेने आता है। पर यहां वह उन्हें छूता तक नहीं। |
| World 3 (Ramakien), 95 s: heart in a box; second teaser paid at 10:45 | 9:54 | 65.9% | इस दुनिया का रावण थोतसकन अपना दिल शरीर से निकालकर एक डिब्बे में बंद कर देता है। |
| World 4 (Tulsidas), 127 s: shadow Sita; third teaser paid at 12:49-13:12 | 11:29 | 76.4% | इस दुनिया में माता सीता कभी लंका गई ही नहीं। |
| Callback to the frame: the crow sees himself on his own blue mountain | 13:23 | 89.0% | काक भुशुंडी ने खुद को देखा। यह उसकी अपनी दुनिया थी। |
| Out of the mouth: '100 kalpas' felt as 48 minutes | 13:36 | 90.5% | दो घड़ी यानी बस 48 मिनट। |
| Closing truth (answers Garuda's doubt) | 14:08 | 94.0% | हर दुनिया में कथा अलग थी पर राम वही थे। |
| Expansion to infinity: Tulsi quote + folk ring-mountain | 14:21 | 95.5% | तुलसीदास खुद लिखते हैं रामायण सत कोटि अपारा 100 करोड़ रामायण अनगिनत। |
| Final image (callback to the crow of the opening) | 14:45 | 98.1% | वो कौवा आज भी नील पर्वत पर बरगद के नीचे बैठा राम की कथा सुना रहा है |
| CTA (voice) after 8 s; comment question in description (which world surprised you) | 14:56 | 99.3% | ऐसी ही और रोचक कहानियों के लिए माया इफेक्ट्स को सब्सक्राइब करें। |

### 5. AlysRm7R-jI — Ramayana Hero Walks into the Mahabharata (94k, uploaded 3 days before the snapshot)

Title: The Ramayana Hero Who Walked Into the Mahabharata | राम के बाद, कृष्ण के साथ. Runtime 15:31 (931 s). Views 94,263. Voiced words ~1,863.

Chapters: 9; mean 103 s, median 78 s, shortest 64 s, longest 186 s; 0.58 chapters per minute.

Chapter starts (start, length): 0:00 (75 s), 1:15 (78 s), 2:33 (132 s), 4:45 (186 s), 7:51 (75 s), 9:06 (138 s), 11:24 (113 s), 13:17 (64 s), 14:21 (70 s)

| Beat | Time | % of runtime | Evidence |
|---|---|---|---|
| Cross-promo block (the film opens by sending viewers to a Short) | 0:02 | 0.2% | वो कहानी हमारी एक रील में है। ... पहले वो देखिए फिर इस वीडियो पर लौट आइए। |
| Picture: empty palace, empty ghat, flowers on water | 0:16 | 1.7% | सीढ़ियां खाली थीं और पानी पर बस फूल बह रहे थे। |
| Contradiction | 0:32 | 3.4% | श्रीराम जा चुके थे। पर हनुमान को जाना नहीं था। |
| Vow (plant; repeated 6:19, paid 14:16) | 0:42 | 4.5% | जब तक धरती पर राम की कथा सुनाई दे तब तक मेरे प्राण इस शरीर में रहें। |
| Chant (gap 0:49-1:01) | 0:49 | 5.3% | [caption gap 12 s] |
| Question (21 words) | 1:01 | 6.6% | तो क्या रामायण वहीं खत्म हो गई? |
| Time-lapse jump | 1:14 | 7.9% | युग का पहिया घूमा। अयोध्या के महलों पर जंगल उग आए। |
| Exposition list: who stayed (7 names) + two lineages (1:54-2:33) | 1:33 | 10.0% | एक के वंश से महाभारत का कवि आया। दूसरे के वंश से उसके राजा। |
| Maya spared in Khandava; Maya Sabha built | 2:33 | 16.4% | कहते हैं ये वही मय दानव था जिसकी बेटी मंदोदरी कभी रावण की रानी बनी थी। (3:13) |
| Causal turn line | 4:38 | 29.9% | रावण के ससुर ने जो सभा बनाई उसी में महाभारत के युद्ध का बीज पड़ा। |
| First full scene: Bhima meets the old monkey (3 min 5 s, 30% mark) | 4:45 | 30.6% | हटो रास्ते से। जानते हो मैं कौन हूं? |
| Reveal | 5:57 | 38.3% | आप कौन हैं? ... मैं हनुमान हूं भीम। तुम मेरे भाई हो। |
| Refrain 1 + yuga-leg explanation | 6:35 | 42.4% | वो रूप उस युग का था भीम। वो युग अब नहीं रहा। |
| Promise to Bhima (plant: roar + banner) | 7:33 | 48.7% | अर्जुन के रथ के ध्वज पर मैं बैठूंगा। |
| Markandeya retells the Ramayana to Yudhishthira | 8:04 | 52.0% | हे राजन, सुनो राम की कथा। |
| Kurukshetra; chant gaps 9:21-9:33 and 10:08-10:20 (Gita lines) | 9:06 | 58.6% | गीता खुद अर्जुन को कहती है कपिध्वज। (9:33) |
| Parallel: Yuyutsu = Vibhishana; Brihadbala = Rama's line falls | 10:50 | 69.8% | ठीक वैसे ही जैसे कभी विभीषण लंका छोड़कर श्री राम की शरण में आए थे। |
| Day 14: Satyaki kills Bhurishrava; he quotes Valmiki; verse traced to Indrajit (12:08-13:13) | 11:24 | 73.5% | पर ये शब्द श्री राम के नहीं थे। ये थे इंद्रजीत के। |
| Refrain 2 | 13:06 | 84.4% | त्रेता में ये शब्द एक राक्षस के थे और द्वापर में एक वीर की दलील। |
| Climax: chariot bursts into flames when Krishna steps down | 13:47 | 88.8% | उसी पल रथ धू-धू करके जल उठा। |
| Callback: the vow kept to the last day | 14:12 | 91.5% | जिसने भीम से किया वचन आखिरी दिन तक निभाया। |
| Closing truth (question answered with one word, then a 3-part list) | 14:28 | 93.2% | नहीं। वो महाभारत के भीतर चलती रही। एक कथा में, एक ध्वज पर और एक दलील में। |
| Final image | 14:47 | 95.3% | वहां एक बूढ़ा वानर चुपचाप सुन रहा होता है। |
| Next-story tease (open loop) | 14:57 | 96.3% | भागवत कहती है वो कभी रावण था। ... पर वो फिर कभी। |
| CTA (voice) after 9 s | 15:24 | 99.2% | ऐसी ही और रोचक कहानियों के लिए माया इफेक्ट्स को सब्सक्राइब करें। |

### 6. IWAi7fWyQZ4 — Golden Egg (84k, uploaded 5 days before the snapshot)

Title: The Universe Was Born From a Golden Egg? | सोने के अंडे से जन्मा ब्रह्मांड. Runtime 15:23 (923 s). Views 83,935. Voiced words ~1,703.

Chapters: 12; mean 77 s, median 76 s, shortest 24 s, longest 152 s; 0.78 chapters per minute.

Chapter starts (start, length): 0:00 (24 s), 0:24 (142 s), 2:46 (95 s), 4:21 (79 s), 5:40 (41 s), 6:21 (72 s), 7:33 (82 s), 8:55 (93 s), 10:28 (27 s), 10:55 (47 s), 11:42 (152 s), 14:14 (69 s)

| Beat | Time | % of runtime | Evidence |
|---|---|---|---|
| Hook: abstract question, 7 words, no character | 0:03 | 0.3% | जब कुछ भी नहीं था, तब क्या था? |
| Chant #1 (gap 0:08-0:20) | 0:08 | 0.9% | [caption gap 12 s] |
| Authority line | 0:20 | 2.2% | ऋग्वेद का ऋषि भी बस यही पूछ पाया। |
| Description of the void, five elements, the egg | 0:24 | 2.6% | ना दिन ना रात। / एक चमकता हुआ सुनहरा अंडा। |
| Chant #2 (gap 1:03-1:18); etymology of ब्रह्मांड | 1:03 | 6.8% | ऋग्वेद इसे कहता है हिरण्यगर्भ। (1:18) |
| Scale beat: countless universes like dust in a window screen | 1:50 | 11.9% | जैसे खिड़की की जाली से धूल के कण |
| Brahma appears on the lotus (first human-like figure, 18% mark) | 2:46 | 18.0% | उस कमल में किसी ने आंखें खोलीं। |
| First personal question (22% mark) | 3:21 | 21.8% | और ब्रह्मा का पहला विचार एक सवाल था। मैं कौन हूं? |
| Twist: Madhu and Kaitabha born from ear-wax | 4:21 | 28.3% | कान के मैल से दो आकार बने |
| Boon: death only by their own wish | 5:18 | 34.5% | हमारी मृत्यु तभी हो जब हम खुद चाहें। |
| Challenge to Brahma | 5:47 | 37.6% | ये कमल का आसन वीरों का है। या तो हमसे लड़ो या इसे छोड़ दो। |
| Brahma's options ladder (persuade / fight / bribe / split them) closes | 6:16 | 40.7% | हर रास्ता बंद था। |
| Insight: sleep is a goddess; chant gap 6:59-7:10 | 6:41 | 43.4% | यह नींद कोई साधारण नींद नहीं। यह स्वयं एक देवी है। |
| War 5,000 years; God rises without conch or discus | 7:33 | 49.1% | ना शंख, ना चक्र। सिर्फ अपनी भुजाएं। |
| Twist: the god asks for a rest | 8:13 | 53.4% | विष्णु बोले, ठहरो। थोड़ा विश्राम करूंगा, फिर लडूंगा। |
| Trap boon (the god asks to be killed by them) | 9:20 | 60.7% | तो यही दो कि तुम दोनों मेरे हाथों मारे जाओ। सन्नाटा। |
| Climax: Sudarshan, heads fall | 10:21 | 67.3% | सुदर्शन चक्र घूमा। मधु और कैटभ के सिर कटकर गिर पड़े। |
| Resolution + two name-origins (मेदिनी, मधुसूदन) | 10:38 | 69.1% | इसीलिए धरती का एक नाम आज भी है मेदनी। |
| Callback question: who made you? | 10:55 | 71.0% | प्रभु मुझे आपने बनाया पर आपको किसने बनाया? |
| Chant gap 11:11-11:23 then answer | 11:08 | 72.4% | सृष्टि से पहले सिर्फ मैं था। (11:23) |
| Callback as a question (Shesha, 2:33) | 11:37 | 75.5% | याद है उस नाग का नाम? |
| Lecture block 152 s: yugas, Brahma's day, 18 numerals; the only stretch with no scene | 11:42 | 76.1% | ब्रह्मांड की घड़ी कैसे चलती है? |
| Closing truth of the lecture | 14:06 | 91.7% | इतने बड़े समय में हजारों साल भी बस एक पल हैं। |
| New story restarts: the four Kumaras refuse creation (last 65 s) | 14:14 | 92.5% | हमें सृष्टि नहीं चाहिए पिताजी। हमें सिर्फ भगवान चाहिए। |
| Next-story tease (open loop) | 15:07 | 98.3% | भागवत कहता है वो थे रुद्र। पर वो कहानी अगली बार। |
| CTA (voice) after 4 s | 15:17 | 99.3% | ऐसी ही और रोचक कहानियों के लिए माया इफेक्ट्स को सब्सक्राइब करें। |

### 1.7 Common skeleton across all 6 films

| Beat | i60 | ekg | qO9 | pGH | Alys | IWAi |
|---|---|---|---|---|---|---|
| Voiced narration starts | 0:06 (1%) | 0:06 (1%) | 0:07 (1%) | 0:06 (1%) | 0:02 (0%) | 0:03 (0%) |
| First narrator question | 0:18 (3%) | 0:34 (5%) | 3:51 (30%) | 1:14 (8%) | 1:01 (7%) | 0:03 (0%) |
| Backstory / time jump | 0:34 (5%) | 0:43 (6%) | 1:11 (9%) | 3:26 (23%) | 1:14 (8%) | none (whole film is origin) |
| Pivot / act break | 5:06 (44%) | 5:21 (43%) | 5:11 (41%) | 7:28 (50%) | 4:45 (31%) | 7:33 (49%) |
| Physical / plot climax | 9:04 (77%) | 10:48 (87%) | 9:25 (74%) | 13:23 (89%) | 13:47 (89%) | 10:21 (67%) |
| Quiet moral climax | 9:49 (84%) | 10:56 (88%) | 9:34 (76%) | 14:08 (94%) | 14:28 (93%) | 11:23 (74%) |
| Closing truth line | 10:44 (92%) | 11:36 (94%) | 12:18 (97%) | 14:08 (94%) | 14:28 (93%) | 14:06 (92%) |
| Final image | 11:26 (98%) | 12:02 (97%) | 12:18 (97%) | 14:45 (98%) | 14:47 (95%) | none |
| Open-loop tease for next story | none | none | none | none | 14:57 (96%) | 15:07 (98%) |
| Spoken CTA line | 11:37 (99%) | 12:16 (99%) | 12:33 (99%) | 14:56 (99%) | 15:24 (99%) | 15:17 (99%) |

**The skeleton, in order (typical share of runtime, then minutes for a 12:00 film):**

| # | Block | Typical % | At 12:00 | What happens |
|---|---|---|---|---|
| 1 | Cold open: title + Sanskrit chant or music | 0-1% | 0:00-0:07 | No narration. 4 of 6 films start voice at 0:06-0:07. |
| 2 | Picture or shock claim | 1-3% | 0:07-0:20 | 3-6 sentences, 3-10 words each, concrete place, body, object. |
| 3 | Contradiction, then question(s) | 3-6% | 0:20-0:45 | "Devotee swallowed by his own ego", "God showed no anger". 1-3 questions. |
| 4 | Promise + backstory jump | 4-9% | 0:35-1:05 | "The answer begins before his birth" then a time marker. Source named here (ekg 0:46, 1:00). |
| 5 | Act 1: cause, plants | 6-40% | 1:00-4:50 | 2-4 chapters of 20-80 s: a boon, a curse, an oath. 3-6 details planted for later payoff. First chant often here (i60 2:27, qO9 4:58). |
| 6 | First set-piece with a reversal | 28-33% | 3:20-4:00 | i60 3:39 (Kailash), ekg 4:02 (the kick), Alys 4:45 (Bhima and the tail), IWAi 4:21 (twin demons). |
| 7 | Pivot: the irreversible act | 41-50% | 5:00-6:00 | Often with an explicit line: "the story has only now started" (ekg 5:21). |
| 8 | Escalation: trials in threes, list of costs, new cast | 50-75% | 6:00-9:00 | Payoffs of the hook ladder fall here (ekg 5:44, 7:22, 10:02, 10:48). |
| 9 | Physical climax | 67-89% (median 77-87%) | 9:15-10:30 | One-to-two-word sentences cluster here (i60 8:42-9:07). |
| 10 | Quiet moral climax | 74-94% | 9:30-11:00 | Spoken softly by a character (i60 Ravana's two lessons, ekg Brahma and Shiva's explanation). Chant often sits right before it. |
| 11 | Closing truth | 92-97% | 11:00-11:40 | 1-3 short sentences. Callback to the opening picture. |
| 12 | Final image | 95-98% | 11:30-11:50 | One visual line, no moral. |
| 13 | Music tail, then CTA line | 98-99.5% | 11:50-12:00 | 2-6 s of music, then one 12-word line (about 3 s). |

**Chapter cadence of the skeleton:** a new chapter every 40-55 s in the three best films (14-18 chapters for about 12 min); one every 70-100 s in the three weakest (9-13 chapters for about 15 min).

**Sag spots (honest reading, not measured by retention):** i60 5:07-6:27 (list of curses, but cut into 3 vignettes); ekg 7:54-9:50 (new cast, saved by wonder images); qO9 3:36-5:11 (penance exposition); pGH 3:26-6:30 (second frame story, 3 min before the crow reaches Rama's mouth) and 9:54-11:29; Alys 1:15-2:33 (survivor list and two family trees, no scene); IWAi 11:42-14:14 (lecture with 18 numerals).

---

## 2. The opening 60 seconds, line by line

Labels: **shloka** (chant), **picture** (concrete scene), **claim** (shock statement), **contradiction**, **ladder** (list of costs), **question**, **promise**, **name/source**, **recap/promo**, **jump** (time or place change). Word counts are Hindi words in the caption sentence.

### 2.1 i60 (596k): tableau, paradox, origin promise

| Time | Line | Label | Words |
|---|---|---|---|
| 0:00-0:06 | [no caption] | shloka (inferred; verse 1 of 4 is Mandodari's lament) | - |
| 0:06 | लंका का रणक्षेत्र। | picture (place only) | 3 |
| 0:08 | युद्ध थम चुका है। | picture (present tense) | 4 |
| 0:10 | मंदोदरी अपने पति के चरणों में बैठी रो रही है। | picture + emotion | 10 |
| 0:13 | पीछे चुपचाप खड़े हैं श्री राम और लक्ष्मण। | picture (two silent witnesses) | 8 |
| 0:18 | और मंदोदरी के मन में बस एक सवाल है। | question set-up | 9 |
| 0:21 | जिसे कभी शिव का सबसे बड़ा भक्त कहा गया उसे उसके अपने ही अहंकार ने कैसे निगल लिया? | contradiction + question | 18 |
| 0:29 | इसका जवाब रावण के जन्म से भी पहले शुरू होता है। | promise | 11 |
| 0:34 | बहुत पहले लंका राक्षसों की थी। | jump (time) | 6 |
| 0:34-1:06 | Kubera, Sumali's dream, Kaikasi sent to the sage (7 sentences, 5-15 words) | backstory | 68 |
| 1:03 | ऋषि बोले दारुण घड़ी में आई हो तो पुत्र भी दारुण होंगे। | first dialogue | 12 |

Shape: 28 s from first word to the jump. Sentences are 3, 4, 10, 8, 9, 18, 11 words. Present tense for the tableau, then past tense from 0:34. No name beyond Mandodari, Rama, Lakshmana, Shiva is needed to understand it. 15 sentences and 141 words in the first 60 s (mean 9.4).

### 2.2 ekg (258k): inverted deed, cost ladder, three questions

| Time | Line | Label | Words |
|---|---|---|---|
| 0:00-0:06 | [no caption] | shloka (inferred) | - |
| 0:06 | एक ऋषि ने भगवान विष्णु की छाती पर लात मारी। | claim (shock deed) | 10 |
| 0:11 | उसी छाती पर जहां माता लक्ष्मी का वास है। | claim (raises the stakes) | 9 |
| 0:14 | और भगवान ने क्रोध नहीं किया। | contradiction | 6 |
| 0:17 | उन्होंने ऋषि का पैर थामा और माफी मांगी। | contradiction (inversion) | 8 |
| 0:21 | पर उस एक लात की कीमत बहुत भारी पड़ी। | promise (stakes) | 9 |
| 0:24 | विष्णु को वैकुंठ छोड़ना पड़ा। | ladder 1 | 5 |
| 0:27 | धरती पर उनका रक्त बहा। / उन्हें कर्ज लेना पड़ा। | ladder 2, 3 | 5, 4 |
| 0:31 | और अंत में वो पत्थर बन गए। | ladder 4 | 7 |
| 0:34 | पर वो ऋषि कौन था? / उसने भगवान को लात क्यों मारी? | question 1, 2 | 5, 6 |
| 0:39 | और एक लात ने भगवान को पत्थर कैसे बना दिया? | question 3 | 10 |
| 0:43 | उस ऋषि का नाम था भृगु। ब्रह्मा जी के मानस पुत्र। | name (answers Q1) | 6, 5 |
| 0:46 | विष्णु पुराण कहता है कि माता लक्ष्मी भी एक जन्म में उन्हीं की बेटी बनकर आई थीं। | source + backstory | 17 |
| 0:58 | देवी भागवत कहता है एक बार असुरों ने भृगु के आश्रम में शरण ली... | source (variant tale) | 25 |

Shape: 37 s of hook before the name. 12 sentences, 84 words, mean 7. The ladder (4 costs in 10 s) is a table of contents for the back half: Vaikuntha left (5:44), blood (7:22), loan (10:02), stone (10:48), in that order. Three questions are then spaced: who (answered at 0:43), why (answered 1:38-4:08), how (answered 5:24-10:53). 17 sentences and 146 words in the first 60 s.

### 2.3 qO9 (120k): claim, mirror triple, thesis

| Time | Line | Label | Words |
|---|---|---|---|
| 0:00-0:07 | [no caption] | shloka (inferred) | - |
| 0:07 | हर महायोद्धा के जीवन में एक युद्ध ऐसा आता है जो सबसे कठिन होता है। | claim (general) | 15 |
| 0:11 | हनुमान भी इससे नहीं बच पाए। | claim (narrowed) | 6 |
| 0:14 | वो जिसने समुद्र लांघा, जिसने अकेले लंका जला दी। | picture (status) | 9 |
| 0:21 | उस दिन लंका की रणभूमि में वो लड़खड़ाए और उनके मुख से रक्त बहा। | picture (the low point) | 14 |
| 0:26 | सामने खड़ा था एक राक्षस। इतना विशाल कि उसकी छाया में पूरी सेना छिप जाए। | picture (menace) | 5, 10 |
| 0:37 | और अजीब बात ये है कि उस राक्षस की कहानी हनुमान की अपनी कहानी से बहुत अलग नहीं थी। | contradiction (twist) | 19 |
| 0:44 | दोनों भूखे पैदा हुए। / दोनों पर इंद्र का वज्र गिरा। / दोनों से उनकी ही शक्ति छीन ली गई। | triple parallel | 4, 6, 8 |
| 0:52 | पर एक का अंत रणभूमि में हुआ और दूसरा आज भी जीवित है। | fork | 13 |
| 0:58 | वो राक्षस था कुंभकर्ण। | name | 4 |
| 1:02 | ये कहानी है दो योद्धाओं की जो एक जैसे जन्मे पर जिनकी नियति बिल्कुल उल्टी निकली। | promise (thesis) | 16 |

Shape: 64 s, the longest top-three hook, and the only one with no question mark. It tells the structure of the film (mirror lives) before it starts. 13 sentences, 129 words in the first 60 s (mean 9.9, the longest sentences of the top three).

### 2.4 pGH (100k): chase picture, three teaser worlds, meta note

| Time | Line | Label | Words |
|---|---|---|---|
| 0:00-0:06 | [no caption] | shloka (REPORT: real chant at 0:00) | - |
| 0:06 | वो उड़ रहा था। अपनी जान बचाकर। एक छोटा सा कौवा। | picture (action) | 4, 3, 4 |
| 0:09 | और उसके पीछे आसमान को चीरता हुआ एक बच्चे का हाथ। | picture | 11 |
| 0:19 | हाथ बस दो उंगली दूर था। उसने डरकर आंखें मूंद लीं। | picture (tension) | 6, 5 |
| 0:23 | खोली तो सामने एक नन्हा बालक हंस रहा था। | contradiction (chaser is a laughing baby) | 9 |
| 0:25 | और हंसते-हंसते वो कौवा उसके मुंह में चला गया। | twist | 10 |
| 0:34 | उस मुंह के अंदर उस कौवे ने अनगिनत दुनियाएं देखीं। और हर दुनिया में एक अलग रामायण। | promise | 10, 7 |
| 0:42 | एक दुनिया जहां रावण ने माता सीता को छुआ तक नहीं। (x3, anaphora) | teasers | 11, 11, 11 |
| 0:55 | ये कहानी है काक भुशुंडी की। उस कौवे की जिसने हर रामायण देखी। | name | 6, 7 |
| 1:00 | उस कौवे की कथा रामचरितमानस से है। और उसकी देखी दुनियाओं को हमने उन रामायणों के रूप में दिखाया है... | source + meta note | 7, 19 |
| 1:14 | पर एक कौवा राम के मुंह में पहुंचा कैसे? | question (hand-off) | 9 |

Shape: 68 s. The picture block (27 s) is as strong as ekg's. The three teasers promise wonders that are paid at 9:23, 10:45 and 12:49: 8 to 12 minutes later. 17 sentences, 130 words in the first 60 s (mean 7.6, the shortest sentences).

### 2.5 Alys (94k): promo, picture, contradiction, vow, chant, abstract question

| Time | Line | Label | Words |
|---|---|---|---|
| 0:02 | हनुमान पाताल तक कैसे पहुंचे ... वो कहानी हमारी एक रील में है। | recap / promo | 19 |
| 0:09 | अगर आपने नहीं देखी तो लिंक ऊपर है या पिन किए हुए कमेंट में। | promo (instruction) | 14 |
| 0:14 | पहले वो देखिए फिर इस वीडियो पर लौट आइए। | promo (instruction) | 9 |
| 0:16 | पाताल से लौटकर हनुमान ऊपर आए तो महल खाली था। | picture | 10 |
| 0:23 | वो सरयू के घाट तक दौड़े। सीढ़ियां खाली थीं और पानी पर बस फूल बह रहे थे। | picture | 6, 11 |
| 0:32 | श्रीराम जा चुके थे। पर हनुमान को जाना नहीं था। | contradiction | 4, 6 |
| 0:35 | बरसों पहले उन्होंने श्रीराम से बस एक चीज मांगी थी। | set-up | 10 |
| 0:42 | जब तक धरती पर राम की कथा सुनाई दे तब तक मेरे प्राण इस शरीर में रहें। | vow (plant) | 17 |
| 0:46 | और श्रीराम ने कहा था तथास्तु। | vow granted | 6 |
| 0:49-1:01 | [12 s caption gap] | shloka (inferred) | - |
| 1:01 | तो जब त्रेता युग बीता और धरती पर एक नई कथा शुरू हुई महाभारत तो क्या रामायण वहीं खत्म हो गई? | question (abstract, 21 words) | 21 |

Shape: 14 s of promo, 19 s of good picture and contradiction, 14 s vow, 12 s chant, then the question at 1:01. Voiced sentences in the first 30 s average 11.5 words (i60 9.0, ekg 7.0, pGH 6.7). 11 sentences and 112 words in 60 s.

### 2.6 IWAi (84k): abstract question, chant, void

| Time | Line | Label | Words |
|---|---|---|---|
| 0:03 | जब कुछ भी नहीं था, तब क्या था? | question (abstract, no character) | 7 |
| 0:08-0:20 | [12 s caption gap] | shloka (inferred: Rigveda; description list is cut) | - |
| 0:20 | ऋग्वेद का ऋषि भी बस यही पूछ पाया। | source / authority | 8 |
| 0:24 | इस ब्रह्मांड से पहले ना धरती थी ना आकाश। ना दिन ना रात। | picture (void, by negation) | 9, 4 |
| 0:31 | थे सिर्फ भगवान विष्णु एक अनंत सागर पर। | picture | 8 |
| 0:35 | उपनिषद कहते हैं उस एक ने चाहा मैं अनेक हो जाऊं। | source + concept | 11 |
| 0:41 | और उस इच्छा से पांच तत्व जन्मे। आकाश, हवा, आग, जल और धरती। | exposition | 7, 6 |
| 0:49 | पर ये पांचों बिखरे हुए थे। ... तब ... एक अंडा बना। | exposition | 6, 9, 13 |
| 1:00 | एक चमकता हुआ सुनहरा अंडा। | picture | 5 |
| 1:03-1:18 | [15 s caption gap] | second chant (inferred) | - |

Shape: first 30 s has only 38 words (chant takes 12 s). No human-like figure until Brahma on the lotus at 2:46 (18% of runtime) and no personal question until 3:21 (22%).

### 2.7 Time budget of the first minute, side by side (seconds)

| Block | i60 | ekg | qO9 | pGH | Alys | IWAi |
|---|---|---|---|---|---|---|
| Cold open before voice | 6 | 6 | 7 | 6 | 2 | 3 |
| Promo / instruction to the viewer | 0 | 0 | 0 | 0 | 14 | 0 |
| Picture or claim | 12 | 15 | 30 | 28 | 19 | 36 (void and egg) |
| Contradiction / ladder | 11 (with the question) | 13 | 19 | 0 | 0 | 0 |
| Question(s) | (inside contradiction) | 9 | 0 | 5 | 13 (arrives after a 12 s chant) | 5 (before a 12 s chant) |
| Promise / name / source | 5 | 3+ | 15 | 40 | 14 (the vow) | 4 (authority line) |
| First sentence length (words) | 3 | 10 | 15 | 4 | 19 | 7 |

### 2.8 Hook formulas, ranked by how the better films use them

1. **Tableau, paradox, origin promise (i60, 596k).** Place fragment, then three present-tense sentences of a scene that already contains the ending (widow at the dead man's feet), then one question that sets a trait against its fall ("greatest devotee" vs "swallowed by ego"), then a promise that the answer lies earlier in time. The question is answered 10 minutes later in 3 words (10:44). Title and hook ask different questions but both are paid in the same final stretch (Ravana's last lessons and the ego line, 9:49-10:49).
2. **Inverted deed + cost ladder + three questions (ekg, 258k).** An outrage in a loaded place, the expected reaction negated, four costs in 4 short sentences, then who / why / how. The ladder doubles as a promise of payoffs in order. Nothing is abstract; every noun is a body part, a place or a thing.
3. **Mirror claim, triple, thesis (qO9, 120k).** Claim, low-point image, "strange thing: their stories were alike", three "both..." sentences, fork, name, thesis. Strong but it spends the film's main surprise in the hook and has no question.
4. **Chase picture + three teaser worlds (pGH, 100k).** Excellent picture block, anaphora teasers; the weakness is delivery time of the teasers (8-12 min) and two nested frame stories before them.
5. **Sequel promo + picture + vow (Alys, 94k).** Good middle (empty ghat, the vow), bad start (promo) and a long abstract question.
6. **Abstract question + chant + void (IWAi, 84k).** No character, no picture, 7-word question, 12 s chant, cosmology.

Observation: hook quality alone does not sort the six by views. pGH's hook is about as strong as ekg's on paper. What sorts them better is what comes after (section 10).

### 2.9 Alys (recap-style) vs i60 / ekg

| Point | Alys | i60 / ekg |
|---|---|---|
| First 14 s | Instruction: "watch our reel first, then come back" (4 address words: आपने, देखिए, लौट आइए, हमारी) | Scene or shock claim from the first word (0:06) |
| Dependence | Needs a different video to make sense; sequel framing | Stands alone; title + hook is the whole contract |
| Where the picture starts | 0:16 (10 s later than i60/ekg) | 0:06 |
| First contradiction | 0:32 ("श्रीराम जा चुके थे। पर हनुमान को जाना नहीं था।") - good, but arrives after the promo | 0:11-0:21 |
| Question | 1:01, 21 words, conceptual ("did the Ramayana end?") | i60 0:21 personal and paradoxical; ekg 3 short Qs at 0:34-0:42 |
| Chant position | 12 s between the vow and the question, so the question lands after a pause | before the first scene, or at a later apex |
| First-30 s sentence length | 11.5 words | 9.0 and 7.0 |
| What is promised | A tour of links (9 chapters, avg 103 s) | One person's fall; one deed's four costs |
| Stakes | Conceptual | Bodily and emotional (a widow, a kicked chest) |

Honest note: Alys is only 3 days old; views/day (~31k) are higher than 4 of the other 5. The comparison above is about structure and first-minute craft, not a verdict on its final reach.

---

## 3. Chapter craft

"Chapter" = a YouTube chapter marker. The narrator never says "chapter"; the markers are scene boundaries the editor chose, and they sometimes fall in the middle of a sentence (i60 2:13 cuts "...तलवार दसवें सिर पर पहुंची," | "ब्रह्मा प्रकट हुए।"). So the script is one continuous flow and chapters are the visible scene changes inside it.

### 3.1 Length and cadence

| Film | Chapters | Mean | Median | Shortest | Longest | Chapters per min |
|---|---|---|---|---|---|---|
| i60 | 14 | 50 s | 51 s | 20 s | 85 s | 1.19 |
| ekg | 18 | 41 s | 38 s | 16 s | 76 s | 1.46 |
| qO9 | 16 | 47 s | 46 s | 20 s | 95 s | 1.26 |
| pGH | 13 | 69 s | 54 s | 30 s | 156 s | 0.86 |
| Alys | 9 | 103 s | 78 s | 64 s | 186 s | 0.58 |
| IWAi | 12 | 77 s | 76 s | 24 s | 152 s | 0.78 |
| All 82 | 82 | 60 s | - | 16 s | 186 s | 0.99 |

The three best films never let a chapter pass 95 s. The three weaker films each have a chapter of 152-186 s (pGH 3:26 Bhushundi's backstory; Alys 4:45 the Bhima scene; IWAi 11:42 the yuga lecture). A long chapter can work when it is one continuous scene with dialogue (Alys Bhima, 3 minutes, is the film's best passage) and fails when it is exposition (IWAi lecture, pGH backstory).

Short chapters are normal: 20-30 s chapters appear in every top film (i60 3:05 22 s, 7:22 20 s; ekg 0:44 16 s, 7:35 19 s; qO9 12:19 20 s). The shortest ones are "hinge" chapters that carry one reveal or one callback.

### 3.2 How chapters start (76 internal boundaries, hand-classified, approximate)

| Opener type | Count | Share | Examples (id time) |
|---|---|---|---|
| Place or time fragment (often a short sentence) | 26 | 34% | "वैकुंठ। क्षीर सागर पर शेषनाग की शैया।" (ekg 3:42); "सालों बाद उसकी बहन शूर्पणखा कटी नाक लेकर लंका लौटी।" (i60 6:32); "कुरुक्षेत्र। दो सेनाएं आमने-सामने।" (Alys 9:06) |
| Action or event, a verb in the first words | 25 | 33% | "लौटते समय कैलाश के ऊपर पुष्पक अचानक रुक गया।" (i60 3:27); "हनुमान लड़खड़ाए।" (qO9 8:41); "विष्णु उठे।" (IWAi 7:40) |
| Source citation | 6 | 8% | "देवी भागवत कहता है एक बार..." (ekg 1:00); "तिरुमल्ला की कथा कहती है..." (ekg 2:13); "वाल्मीकि कहते हैं रावण वहीं उसी पल चला गया।" (i60 9:10) |
| Speech | 6 | 8% | "तुमने गलत किया भैया।" (qO9 7:22); "पधारिए ब्राह्मण देव।" (ekg 4:17); "विभीषण ने भरी सभा में कहा, भैया सीता को लौटा दो।" (i60 7:42) |
| Callback | 5 | 7% | "वहीं जहां से यह कहानी शुरू हुई थी।" (i60 10:34); "उस दिन वैकुंठ में विष्णु ने कहा था..." (ekg 11:29); "उसकी नींद देवताओं ने। उसका युद्ध रावण ने।" (qO9 11:12, echoes the opening triple) |
| Question | 4 | 5% | "100 योजन का सागर कौन लांघेगा?" (qO9 5:52); "जिसकी श्री चली गई हो उसके पास धन कहां से आता?" (ekg 9:54) |
| Ordinal label ("first world", "second world"...) | 4 | 5% | "दूसरी दुनिया। दक्षिण में तमिल देश।" (pGH 8:44) |

What the openers share: the first sentence is short (3-9 words) and concrete, names a place, a time step or an act, and does **not** summarise. Source citations open a chapter only when a variant tale starts (ekg 1:00, 2:13; i60 9:10). Callback openers appear only in the three best films (5 of 45 boundaries) and never in the three weaker films (0 of 31).

Typical time tokens used: बहुत पहले, सालों बाद, बरसों बाद, उसी पल, उसी रात, उधर, फिर एक दिन, कलयुग शुरू होने वाला था, 14वां दिन (Alys 11:24), 18वां दिन.

### 3.3 How chapters end

Hand-read of the 45 boundaries in i60, ekg and qO9, then spot checks in the others. Rough shares.

| Ender type | Rough share | What it looks like |
|---|---|---|
| Forward pointer or consequence statement | about 30% | "इसका जवाब रावण के जन्म से भी पहले शुरू होता है।" (i60 0:29); "वरदान मिलते ही नाना सुमाली पाताल से निकल आया।" (i60 3:05); "पर उस एक लात की कहानी तो अभी शुरू हुई थी।" (ekg 5:23) |
| Mid-action or arrival cut | about 25% | "उन्होंने पैर उठाया और भगवान विष्णु की छाती पर लात मार दी।" (ekg 4:02); "...शूल घुमाया और हनुमान की छाती में दे मारा।" (qO9 8:34); "और फिर श्री राम सामने आए।" (qO9 10:24); "और जैसे ही तलवार दसवें सिर पर पहुंची," (i60 2:10) |
| Punch line, aphorism or dread callback | about 20% | "दूसरा लड़ा और देवताओं का डर बन गया।" (qO9 3:01); "जिन मुखों पर रावण हंसा था उनमें से पहला आ चुका था।" (i60 7:36); "वही दो देवता जिन्हें भृगु ने श्राप दिया था।" (ekg 6:31) |
| One-word fragment or planted detail | about 15% | "भृगु।" (ekg 2:12); "वैकुंठ।" (ekg 3:42); "उसी में बसता था उनका अहंकार।" (ekg 1:34) |
| Withheld line (say that he spoke, open next chapter with the words) | rare, 1 clear case | "रावण के सामने पहुंचकर उसने वो कहा जो उस सभा में अब कोई नहीं कहता था।" (qO9 7:15) then "तुमने गलत किया भैया।" (7:22) |
| Plain statement | about 10% | |
| Literal question | about 5% (2 of 76 end on one: pGH 1:14, IWAi 11:37-11:42) | "पर एक कौवा राम के मुंह में पहुंचा कैसे?" (pGH 1:14) |

Pattern: chapters pass the baton with **motion**, not with a rhetorical question. The "next-question" idea in REPORT.md is real only at the hook (ekg 0:34-0:42, i60 0:21) and at two or three later spots; the rest is cut-on-action.

### 3.4 Chapter titles (82 titles)

- **Format:** every title is "हिंदी | English" (82 of 82; one description copy lost the English in Alys' last title).
- **Length:** Hindi 1-5 words (mean 3.3, median 3); English 1-7 words (mean 3.5, median 3). Four English titles end with a question mark.
- **Chapter 1 title repeats the hook** in 5 of 6 films: "मंदोदरी का सवाल" (i60), "एक ऋषि, एक लात" (ekg), "सबसे कठिन युद्ध" (qO9), "जब कुछ नहीं था" (IWAi), "पाताल से लौटे हनुमान" (Alys). pGH "कौआ और बालक" is the picture.
- **Last chapter title is the closing truth** in 5 of 6: "बैर मृत्यु के साथ ख़त्म" (i60), "कर्ज़ आज भी" (ekg), "फ़र्क़ बस इतना था" (qO9), "कथा जो चलती रही" (Alys), "सौ करोड़ रामायणें" (pGH). So titles spoil the moral on purpose; the viewer sees the chapter bar but the audience still waits for the scene.
- **Patterns** (counts overlap):

| Pattern | Count | Examples |
|---|---|---|
| "X का / की / के Y" (genitive noun pair) | 24 (29%) | "ब्रह्मा का वरदान", "कुबेर का कर्ज़", "नंदी का श्राप और कैलाश", "देवताओं की सीढ़ी" |
| Contains a verb (mostly past tense: "someone did / became") | 17 (21%) | "हनुमान ने लंका जलाई", "शिव ने दिया नाम रावण", "सूरज को फल समझा", "लक्ष्मी चली गईं", "शूल टूटा" |
| Number in the title | 13 (16%) | "चार श्राप", "दो प्रण", "दो अंत", "दो देवियाँ, एक पत्थर", "दस हज़ार साल की तपस्या", "पाँच हज़ार साल का युद्ध" |
| Question | 5 | "भृगु कौन थे?", "कौन सा देव श्रेष्ठ?", "भगवान को कौन जगाए?", "आपको किसने बनाया?", "घमंडी आदमी कौआ कैसे बना" |
| Plain noun label (person, place, thing, no verb) | about 25 | "नील पर्वत", "पद्मावती", "तिरुपति बालाजी", "गाय और कुल्हाड़ी", "कमल पर ब्रह्मा" |
| Ordinal series | 4 (pGH only) | "पहली दुनिया: वाल्मीकि" ... "चौथी दुनिया: तुलसीदास" |

Title-writing rule that can be copied: 2-4 Hindi words, a concrete noun or a number, and for the last chapter the closing line itself.

---

## 4. Sentence-level craft

### 4.1 Length and rhythm

| Measure | i60 | ekg | qO9 | pGH | Alys | IWAi | All 6 |
|---|---|---|---|---|---|---|---|
| Caption lines (de-duplicated) | 254 | 255 | 239 | 312 | 316 | 309 | 1,685 |
| Words per caption line | 5.6 | 6.1 | 6.1 | 5.7 | 5.9 | 5.5 | 5.8 |
| Sentences | 165 | 156 | 167 | 200 | 211 | 222 | 1,121 |
| Words per sentence, mean | 8.6 | 10.0 | 8.7 | 8.9 | 8.8 | 7.7 | 8.7 |
| Median | 8 | 9 | 8 | 8 | 8 | 7 | 8 |
| Std deviation | 5.0 | 5.5 | 4.3 | 4.9 | 4.5 | 4.1 | - |
| 1-3 words | 17% | 4% | 7% | 10% | 6% | 11% | 9% |
| 4-6 words | 20% | 26% | 26% | 27% | 30% | 33% | 27% |
| 7-10 words | 33% | 36% | 38% | 30% | 36% | 35% | 34% |
| 11-15 words | 21% | 19% | 22% | 22% | 19% | 15% | 20% |
| 16+ words | 10% | 15% | 8% | 10% | 9% | 5% | 9% |
| Sentences of 1-2 words | 14 | 2 | 4 | 8 | 3 | 12 | 43 |
| Sentences of 20+ words | 2 | 12 | 4 | 7 | 8 | 3 | 36 |

Reading: one caption line is about 2.7 s and breaks mid-sentence, so a "caption line" is a display unit, not a thought. The thought unit is a sentence of **about 8-9 words, 2/3 of them between 4 and 10 words**. The long sentences (20-31 words) are almost all source-citation or exposition lines (ekg 0:58, 1:13, 8:19; i60 7:18 "फिर समुद्र लांघ कर आया एक वानर..."). i60, the best film, is the most "gappy": 17% of its sentences have 3 words or fewer and 14 are 1-2 words, clustered at counts and falls (नौ सिर। 9,000 साल। / हजारों। लाखों। / रावण गिरा।).

Rhythm rule visible everywhere: **short, short, medium, long, short**. Example (i60 0:06-0:29): 3, 4, 10, 8, 9, 18, 11 words. The one long sentence carries the question.

### 4.2 Tense and viewpoint

By last-word heuristic (rough): past 52-69% of sentences, present 5-20%, future 4-10% (inside speech: curses, vows), rest imperative or fragments.

- **Past tense** is the story tense: simple perfective ("गया", "लिया", "बोला"), with "था/थी" for background.
- **Present-tense tableau at the very start** (i60 0:06-0:27: "युद्ध थम चुका है। ... बैठी रो रही है। ... खड़े हैं") then a hard switch to past at the backstory jump ("बहुत पहले लंका राक्षसों की थी", 0:34). Same switch back at the end: "वहीं जहां से यह कहानी शुरू हुई थी।" (10:34).
- **Historic present for parallel "worlds" and explanations**: pGH 20% present ("रावण साधु के भेष में आता है", 8:37), IWAi 15% (the yuga clock). Present tense tells the viewer "this is how it is told", past tense tells "this happened".
- **Present-day anchor**: "आज भी / आज" ties the story to something still visible: ekg 5 times (Brahma's few temples 2:52, Kolhapur 5:47, hair offering 7:49, Varaha first 8:07, coins in the hundi 11:48), pGH 4, IWAi 4, i60 1, qO9 1, Alys 1.
- **First person only inside a character's mouth** (pGH 6:02-7:17 the crow tells Garuda "मैं भागा ब्रह्मलोक तक"). The narrator never says "I".

### 4.3 Vocabulary register

- **Everyday spoken Hindi for action, formal Sanskrit nouns for sacred things.** Sanskrit-origin markers (श्राप, वरदान, तपस्या, अहंकार, क्रोध, प्रकट, अर्पित, विराजमान, संशय, स्तुति, अभिमान) run 21-29 per 1,000 words; Persian-Arabic everyday words (दुनिया, खून, ताकत, कसम, आखिर, ज़बरदस्ती, हिम्मत, गुस्सा, कर्ज, ब्याज, शर्त, इंसान, दलील, तलवार, सच) 12-17 per 1,000. Word lists are mine; treat as rough.
- **No English words in narration.** English appears only in the CTA ("इफेक्ट्स", "सब्सक्राइब") and in Alys' promo block (रील, लिंक, पिन, कमेंट, वीडियो).
- **Kinship and address words carry feeling:** भैया (i60 7:46, qO9 7:22), पार्थ, केशव, राजन, ब्राह्मण देव, देवी, स्वामी, प्रभु, माता, पिता श्री, पिताजी.
- **Honorific narrator for gods, plain verbs for demons:** भगवान विष्णु उठे / दशग्रीव हंसा.
- **Epithets as one-line character tags:** "जन्म से ही पहाड़ जैसा" (Kumbhakarna, i60 1:26), "शांत, कोमल विभीषण" (1:32), "निसंतान राजा" (ekg 8:43).
- **Type-token ratio** (variety): i60 0.44, qO9 0.43, ekg 0.40, Alys 0.38, IWAi 0.38, pGH 0.37. Longer films score lower by nature, so this is only a weak signal.

### 4.4 Repetition and echo

- **Anaphora triples** (3 lines starting the same way): qO9 0:44 ("दोनों ... / दोनों ... / दोनों ..."); pGH 0:42 ("एक दुनिया जहां ..." x3); qO9 11:12 ("उसकी नींद देवताओं ने। उसका युद्ध रावण ने। और उसकी मृत्यु राम के बाण ने।"); Alys 14:36 ("एक कथा में, एक ध्वज पर और एक दलील में।").
- **Staircase lists:** Alys 6:41 (धर्म चारों पैरों पर → तीन → दो → एक पैर); i60 8:42 ("नया सिर उगाया। फिर काटा। फिर उगाया। 100 बार।"); ekg 0:24-0:31 (4 costs).
- **Refrain across the film:** Alys "वो युग अब नहीं रहा" (6:38 and 13:13); IWAi "वर मांगो" (5:16, 9:08); ekg "आज से लक्ष्मी मेरी इसी छाती पर बसेंगी" (4:25 and 11:32, word for word, 7 minutes apart).
- **One recurring object or body part per film:** ekg छाती x11 and लात x10, i60 चरणों x6 and अग्नि x5, Alys ध्वज x12 and आंखें x7, pGH कौवा/कौवे x20, qO9 वज्र x4 and ऐरावत x4 (the same weapon and the same elephant hit both heroes), i60 मुख (face of an animal) x7.
- **Pivot word "पर" ("but")** opens 3-7% of sentences and is the main hinge: "पर उस एक लात की कीमत बहुत भारी पड़ी।" (ekg 0:17), "पर एक का अंत रणभूमि में हुआ..." (qO9 0:49).
- **"और" as sentence opener** (flowing narration): i60 7%, ekg 6%, qO9 11%, pGH 12%, Alys 15%, IWAi 17%. Same order as the views ranking, with n = 6 so treat as a hint (more "and ... and ..." means more summary, fewer hard beats).

### 4.5 Rhetorical questions

49 question marks in 82.7 minutes of film (0.59 per minute). Split by who asks (hand count):

| | i60 | ekg | qO9 | pGH | Alys | IWAi | Total |
|---|---|---|---|---|---|---|---|
| Question marks | 5 | 8 | 7 | 8 | 8 | 13 | 49 |
| Asked by the narrator | 1 | 5 | 4 | 5 | 2 | 5 | 22 (0.27/min) |
| Asked by a character (or inner voice) | 4 | 3 | 3 | 3 | 6 | 8 | 27 |

Where narrator questions sit (22): 8 in the first 2 minutes (hook: i60 0:21, ekg 0:31-0:36, pGH 1:13 and 1:57, Alys 1:01, IWAi 0:03); 4 at chapter hand-offs (ekg 2:05 and 9:53, qO9 5:52, IWAi 11:42); 3 as "remember?" callbacks or end re-asks (qO9 11:24 "इंद्र का वरदान याद है?", IWAi 11:39 "याद है उस नाग का नाम?", Alys 14:28 "तो क्या रामायण त्रेता के साथ खत्म हो गई थी?"); 7 mid-scene wonderings (qO9 3:51 and 4:22, pGH 2:22 and 9:05 and 12:06, IWAi 11:37 and 13:35). The best film asks **exactly one** narrator question (i60 0:21) and answers it in three words 10 minutes later.

### 4.6 Numbers, names, senses

- **Numerals:** i60 6, ekg 0, qO9 2, pGH 11, Alys 5, IWAi 18. Counting is used for pressure, not for facts: "नौ सिर। 9,000 साल।" (i60 2:06), "100 बार" (8:47). Big numbers are always converted to a human image: Brahma's whole life "जितनी देर में वो एक सांस बाहर छोड़ते हैं" (IWAi 13:17); 100 kalpas felt as "दो घड़ी यानी बस 48 मिनट" (pGH 13:45).
- **Names:** i60 introduces 14 names in its first 97 s, each with one tag; the viewer never needs a family tree. Alys gives two full lineages (1:54-2:33) and loses the scene.
- **Body and sense words** per 1,000 words (sight / sound / body part; my keyword lists): i60 8 / 10 / 23, ekg 5 / 5 / 25, qO9 10 / 6 / 17, pGH 7 / 3 / 9, Alys 4 / 2 / 11, IWAi 4 / 6 / 10. Totals 41, 35, 33, 19, 17, 20. The top three are far more bodily (चरण, छाती, सिर, पैर, अंगूठा, पूंछ, बाल, आंखें).
- **Sensory lines, 1-line examples:** "आसमान से खून बरसा" (i60 1:20); "भीतर डमरू बज रहा था, गण ढोल पीट रहे थे" (ekg 3:01); "इतना शोर कि आकाश से पंछी गिर पड़े" (qO9 6:55); "सीढ़ियां खाली थीं और पानी पर बस फूल बह रहे थे" (Alys 0:25); "हजार सूरज जैसा एक कमल खिला" (IWAi 2:52).
- **Similes are rare:** 0-5 per film ("लाल, गोल जैसे कोई पका हुआ फल" qO9 1:22; "शरीर ऐसे बदलते गए जैसे पुराने कपड़े" pGH 4:48). The prose shows an action, then stops.

---

## 5. Narrator devices

### 5.1 Source citations

| Film | Named texts or traditions | Hedge words ("कहते हैं", "परंपरा", "कथा कहती है") | Where |
|---|---|---|---|
| i60 | 2 (वाल्मीकि 9:10, तांडव स्तोत्र 4:29) | 3 | only at 2 non-canonical points |
| ekg | 5 (विष्णु पुराण 0:46, देवी भागवत 1:00, तिरुमल्ला की कथा 2:13 and 11:45, भागवत पुराण 4:08) | 10 "कहते हैं" (one is a naming use) | 3 of 5 in the first 2:15 |
| qO9 | 0 | 4 ("कहते हैं" x3 incl. one proverb and one naming, "परंपरा" x1) | - |
| pGH | 15 mentions (रामचरितमानस, योग वशिष्ठ, वाल्मीकि x4, कंबन x3, राम किएन, तुलसीदास x4) | 9 | spread; one per world opens each section |
| Alys | 12 mentions (व्यास x3, वाल्मीकि, मार्कंडेय x2, गीता x3, पुराण, भागवत) | 8 | spread |
| IWAi | 7 (ऋग्वेद x2, उपनिषद, भागवत x2, दुर्गा सप्तशती x2) | 10 | front-loaded in the first 2 min |

Rate of named texts per minute: i60 0.17, qO9 0, ekg 0.40, IWAi 0.45, Alys 0.77, pGH 1.00. The best film cites the least; the weaker films sound more like a lecture on texts. Wording is plain: "X कहता है / कहते हैं / की कथा कहती है + the claim". The source is named **before** the surprising claim, not after (ekg 4:08: "भागवत पुराण कहता है" then Vishnu rises and bows).

### 5.2 How variant tellings enter

1. Canon vs folk with a pivot: "वाल्मीकि कहते हैं रावण वहीं उसी पल चला गया। पर पीढ़ियों से सुनाई जाने वाली एक कथा कहती है उसकी आखिरी सांसें अभी बाकी थीं।" (i60 9:10).
2. "कहते हैं" + local lore for aetiologies (ekg 7:35 hair offering, 8:20 Vakula was Yashoda).
3. "In this world" framing (pGH): each variant is a parallel universe, so nobody is called wrong ("इस दुनिया में भी रावण माता सीता को लेने आता है। पर यहां वह उन्हें छूता तक नहीं।" 9:20).
4. Cross-text bridge: "योग वशिष्ठ में भी एक अमर कौवा है भुशुंड।" (pGH 5:52); "पुराणों के अनुसार वो श्री राम के बेटे कुश के वंश का राजा था।" (Alys 11:14).
5. Author's own admission: "तुलसीदास खुद मानते हैं उनकी कथा में कई कथाएं मिली हुई हैं।" (pGH 12:32).
6. Miracle as licence: "मंदिर के नरसिंह स्वीकृति में गरज उठे।" (pGH 9:16).
7. Flat correction of a popular belief, with a warning flag first: "पर ध्यान दीजिए। ... वाल्मीकि रामायण में लक्ष्मण रेखा है ही नहीं।" (pGH 8:29-8:36).
8. Channel's own method note in plain words: "हमने उन रामायणों के रूप में दिखाया है जो आज भी कही जाती हैं।" (pGH 1:07).

### 5.3 Controversial or hard points

- **Violence against women** is stated in 1-2 short lines with the curse as consequence, no detail and no commentary: "रावण ने उसे देखा और उसके बाल पकड़ लिए।" (i60 5:37), "रावण नहीं रुका।" (6:15), then the curse.
- **Moral grey** (Satyaki beheads a fasting man; Indrajit's argument) is handled by juxtaposition, no verdict: "त्रेता में ये शब्द एक राक्षस के थे और द्वापर में एक वीर की दलील।" (Alys 13:06).
- **Who is right** is pushed to the description's comment question, not decided in the script (ekg description: "वैकुंठ में कौन सही था: ... विष्णु, या ... लक्ष्मी?").
- **Glory vs guilt** for Ravana is held by contrast, not by judgment: "जिस नाम से आज दुनिया डरती है वो शिव का दिया हुआ वरदान था।" (i60 4:54).

### 5.4 Direct address to the viewer (exact)

Story-body address ("you") is almost absent. Characters say "आप/तुम" to each other constantly; I count only the narrator speaking to the audience.

| Film | Count | Wording |
|---|---|---|
| i60 | 0 | none in the story (only the CTA line) |
| ekg | 0 | none (only the CTA line) |
| qO9 | 2 | "और सच कहें तो अपनी शक्ति खोने के बस यही दो रास्ते हैं।" (4:46, inclusive "हम"); "इंद्र का वरदान याद है?" (11:24) |
| pGH | 3 | "पर ध्यान दीजिए।" (8:29); "हमने ... दिखाया है" (1:07); "हमारी धरती पर" (7:20) |
| Alys | 3 sentences | "अगर आपने नहीं देखी तो लिंक ऊपर है या पिन किए हुए कमेंट में।" (0:09); "पहले वो देखिए फिर इस वीडियो पर लौट आइए।" (0:14); "हमारी एक रील में है" (0:06) |
| IWAi | 2 direct, 9 inclusive | "याद है उस नाग का नाम?" (11:39); "और हम ... हम कहां हैं इस घड़ी में?" (13:40); "हमारे हिसाब से" in unit conversions (11:55, 12:14, 12:54) |

10 address sentences in 82.7 minutes; 3 of them in the first 20 s of the weakest-structured opener. The best two films never leave the story.

### 5.5 Humour

No jokes. Only warm irony and small whimsy, 1-3 per film: "जिसे फर्श समझा उसमें छपाक। सेवक हंस पड़े।" (Alys 4:14); "महल में गाय दूध देती ही नहीं थी। ग्वाले को डांट पड़ी" (ekg 6:56); "प्रभु मुझे पुआ दिखाते हैं। पास आऊं तो हंसते हैं। उड़ जाऊं तो रोते हैं।" (pGH 6:14); "जम्हाई लें तो मुंह से तारे और चांद निकलते हैं।" (pGH 11:05); "हम मांगते नहीं, देते हैं। हम दाता हैं, याचक नहीं।" (IWAi 9:13, irony before the trap).

### 5.6 Moral statements

About 3-5 per film (0.3 per minute). Short (6-14 words), built on a contrast, and in the **last quarter** (i60 4 of 5, pGH 3 of 3, qO9 3 of 5).

| Formula | Example (id time) |
|---|---|
| "Not X beat him; Y did" | "उसे अंधेरे ने नहीं हराया। अहंकार ने हराया।" (i60 10:44) |
| "The only difference was..." | "फर्क बस इतना था कि एक को राम मिले और दूसरे को रावण।" (qO9 12:22) |
| "Not the day when X, but the day when Y" | "वो दिन नहीं जब उन्हें कोई छू ना सका बल्कि वो दिन जब वो घायल हुए और फिर भी उठे।" (qO9 9:38) |
| Proverb | "जैसी संगत वैसी रंगत।" (qO9 5:45) |
| Said by a character, not the narrator | Rama: "जिससे सीखना हो उसके सिर पर नहीं उसके चरणों में खड़े होते हैं।" (i60 9:37); Ravana's two lessons (9:49-10:24) |
| Poetic justice as an image | "जिस भाई को रावण ने ठुकराया था, उसी ने उसकी चिता को अग्नि दी।" (i60 11:21) |
| Three-part list close | "एक कथा में, एक ध्वज पर और एक दलील में।" (Alys 14:36) |

In i60 four of five morals are spoken by Rama or Ravana; the narrator moralises once. qO9 is the most narrator-preachy (5 narrator lines).

---

## 6. Dialogue

### 6.1 How often characters speak

Direct speech has no quotation marks in the captions. Counts of speech turns below were hand-read from the transcripts (plus or minus 3), counting each uninterrupted utterance by one character, including curses, boons and vows.

| | i60 | ekg | qO9 | pGH | Alys | IWAi |
|---|---|---|---|---|---|---|
| Speech turns | 27 | 19 | 17 | 12 | 22 | 20 |
| Per minute | 2.3 | 1.5 | 1.3 | 0.8 | 1.4 | 1.3 |
| Speech-introducing verbs found by script | 17 | 9 | 11 | 7 | 5 | 12 |
| Longest single speech | Ravana's two lessons, ~70 words (9:49-10:24) | Vishnu's apology, ~35 words (4:17-4:29) | Jambavan, ~25 words (5:58-6:10) | crow's first-person tale, ~160 words (6:02-7:17) | Hanuman on the yugas, ~55 words (6:35-7:01) | Vishnu's answer, ~35 words (11:23-11:37) |

i60 speaks twice as often as the others and roughly a quarter of its words sit inside speech (hand estimate; 15-20% in the others). pGH hands most of its length to one narrator-in-narrator (the crow) and a tour of four tellings, so it has the fewest turns.

Typical turn: **5-12 words**. Examples: "आगे मत जाओ। महादेव यहां विराजमान हैं।" (i60 3:35, 7 words); "मैं लडूंगा।" (i60 8:25, 2 words); "विभीषण सही था।" (qO9 7:28). One big speech per film: Ravana's lessons, Vishnu's "सृष्टि से पहले सिर्फ मैं था" (IWAi 11:23), Hanuman's yuga talk.

### 6.2 Who speaks

- **Gods and sages speak quietly and in short, kind sentences** (Vishnu: "पधारिए ब्राह्मण देव। एक पल इस आसन पर बैठिए।" ekg 4:17); demons boast and mock.
- **The "truth-teller in the enemy camp"** is a repeating role: Vibhishana (i60 7:42), Kumbhakarna (qO9 7:22, i60 8:17), Mandodari's question.
- **Mothers, wives, children** deliver the emotional turns: Kaikasi ("आप से ऐसे पुत्र?" i60 1:10), Parvati ("स्वामी ये ऋषि हैं, क्षमा कीजिए।" ekg 3:34), Lakshmi ("स्वामी जिस छाती पर मैं रहती हूं..." ekg 5:31), baby Brahma's inner questions (IWAi 3:21).
- **Every film is driven by a spoken contract:** curse, boon or vow (hand count of such speech acts: i60 about 10, ekg 7, qO9 7, pGH 5, Alys 4, IWAi 4). "तथास्तु" appears 5 times across the films; "वर मांगो" is a stock trigger (i60 2:15, IWAi 5:16 and 9:08).

### 6.3 How speech is introduced

| Technique | Example (id time) |
|---|---|
| Name + बोले/बोला/बोली + comma + words, one-line speeches | "ऋषि बोले दारुण घड़ी में आई हो तो पुत्र भी दारुण होंगे।" (i60 1:03); "ब्रह्मा बोले कोई शस्त्र इसे युद्ध में मार नहीं सकेगा।" (qO9 2:07) |
| Strong verb only at peaks: गरजा / गर्जे / चीखे / पुकारा | "रावण गरजा, धिक्कार है तुझ पर कुल के कलंक।" (i60 7:48); "भृगु गर्जे, जो नृत्य में इतना खोया है..." (ekg 3:16); "हनुमान चीखे स्त्री का वध ये पाप है।" (Alys 12:32) |
| **No verb at all:** a reaction beat, then the line | "दशग्रीव हंसा। पशु के मुख वाला द्वारपाल? ये रोकेगा मुझे?" (i60 3:39); "कैकसी उनके चरणों में गिर पड़ी। आप से ऐसे पुत्र?" (i60 1:08) |
| Speech opens the chapter | "तुमने गलत किया भैया।" (qO9 7:22); "पधारिए ब्राह्मण देव।" (ekg 4:17) |
| Hedge before the speech | "कहते हैं वो बोले आपके चरण तो बहुत कोमल हैं।" (ekg 4:49) |
| Vocative at the end of the line | "बचा लो पार्थ।" (Alys 3:05); "ये क्या हुआ केशव?" (Alys 13:57); "आप कौन हैं?" (Alys 5:57) |
| Chant stands in for the speech, Hindi gloss follows | "[chant] ... बोले मृत्यु के साथ हर बैर खत्म हो जाता है।" (i60 11:13) |
| Speech as a verbatim callback | Vishnu's line at ekg 4:25 and 11:32; Hanuman's boon at qO9 11:39 and Alys 0:42 |

Pattern: the narrator keeps framing minimal. A speech arrives right after a gesture (laughed, fell, smiled) and the first word of the speech already shows the mood.

### 6.4 Emotional range inside speech

Threat and curse (Nandi 3:47, Bhrigu 2:37); mockery and pride (Dashagriva 3:40; Madhu "हम दाता हैं, याचक नहीं"); humility (Vishnu); grief (Mandodari's silent question; Ravana at Kumbhakarna's fall, qO9 10:56 "मेरा दाहिना हाथ कट गया।"); brotherly loyalty against reason ("पर तुम मेरे भाई हो। मैं लडूंगा।" i60 8:23); childlike fear and wonder (the crow, pGH 6:24 "ये भगवान हैं?"); benediction and teaching (Ravana, Rama); bargaining and trap (IWAi 9:20 "तो यही दो कि तुम दोनों मेरे हाथों मारे जाओ।"); dry irony ("जो हो गया सो हो गया।" qO9 7:31). Anger of a wife is quiet and exact (Lakshmi, 5:31).

---

## 7. Shlokas and verses

Caption holes of 7-15 s mark the chants. I lined them up with the descriptions' verse lists and with the Hindi lines on each side. "Inferred" means the slot is deduced, not heard.

### 7.1 Slots per film

| Film | Verses listed in description | Caption holes (inferred chants or music) | Hole time (mid-film) |
|---|---|---|---|
| i60 | 4: Valmiki Ramayana, Yuddha Kanda x2 (Mandodari's lament; Rama: "Enmity ends with death"), Uttara Kanda x2 (Dashagriva to Brahma: "men are straw"; Mahadeva names him Ravana) | 0:00-0:06 (opening, inferred = lament); 2:27-2:38; 4:37-4:47; 11:02-11:13 (3 mid-film holes + opening = the 4 listed verses) | 32 s (+6 s) |
| ekg | 1 shown (Bhagavata Purana 10.89.8, the kick), cut off | 0:00-0:06; 4:32-4:45; 11:16-11:29 (the last is probably music at the Tirupati reveal) | 26 s (+6 s) |
| qO9 | 2 shown (Yuddha Kanda: Hanuman wounded; Uttara Kanda: the sages' curse), cut off | 0:00-0:07; 4:58-5:10; 7:51-8:05; 8:46-8:54; 11:45-12:00 | 49 s (+7 s) |
| pGH | 1 shown (Yoga Vasishtha 6.22.30), cut off | 0:00-0:06 (REPORT: real chant); 1:48-1:57; 4:16-4:31; 7:54-8:06; 11:43-11:50; 12:14-12:28; 13:55-14:03 | 65 s (+6 s) |
| Alys | none listed | 0:49-1:01; 9:21-9:33; 10:08-10:20; 12:38-12:48 | 46 s |
| IWAi | list cut off | 0:08-0:20; 1:03-1:18; 6:59-7:10; 11:11-11:23; 12:37-12:47 | 60 s |

3-7 chant slots per film, each 7-15 s (mean about 12 s), together **4-8% of runtime**. First slot is at or before 0:20 in 5 of 6 films (Alys: 0:49). The last mid-film slot sits in the last quarter in all 6 films (81-94%).

### 7.2 Which texts

Valmiki Ramayana (i60, qO9; Alys quotes a Valmiki line via Satyaki), Bhagavata Purana (ekg; IWAi), Yoga Vasishtha and Valmiki's first shloka (pGH), Gita 1.20 and 10.31 (Alys, inferred from the Hindi lines "कपिध्वज" and "पवन ... राम"), Rigveda and Durga Saptashati (IWAi), a Sanskrit shloka by Tulsidas (pGH 12:08, announced as "संस्कृत के एक श्लोक में लिखा").

**Sanskrit vs Awadhi:** every chant is Sanskrit. The only Awadhi in the six films is a half-line quoted aloud inside the narration: "तुलसीदास खुद लिखते हैं रामायण सत कोटि अपारा" (pGH 14:21), followed at once by a Hindi gloss: "100 करोड़ रामायण अनगिनत।" The film also chants Tulsidas's Sanskrit shloka, not an Awadhi chaupai.

### 7.3 How a verse is introduced and followed

The Hindi line **before** a chant almost always points to a mouth: someone speaks, sings, writes, bows or smiles.

| Lead-in line (before) | Chant | Line after |
|---|---|---|
| "उसी में एक जगह वो कहते हैं" (Alys 10:05) | Gita 10.31 (inferred) | "पवित्र करने वालों में मैं पवन हूं और शस्त्र धारण करने वालों में मैं राम हूं।" (10:20, translation) |
| "तब श्री राम आगे बढ़े और रावण के चरणों में फूल रखे।" (i60 10:56) | Rama's line | "बोले मृत्यु के साथ हर बैर खत्म हो जाता है।" (11:13, paraphrase) |
| "महादेव प्रसन्न हुए। उन्होंने अंगूठा उठा लिया।" (i60 4:31) | Shiva's naming | "तेरी चीख से तीनों लोक रो उठे। आज से तेरा नाम होगा रावण।" (4:47) |
| "दशग्रीव ने मांगा, देवता, दानव, यक्ष, नाग कोई मुझे मार ना सके।" (i60 2:24) | "men are straw" | "इंसानों का उसने नाम तक नहीं लिया। उसकी नजर में वो तिनके थे।" (2:38, gloss of the key word) |
| "मुख से रक्त बहने लगा।" (qO9 8:43) | the epic's own wound verse | next Hindi line moves on: "राक्षस खुशी से चीख उठे" (8:54) |
| "जब कुछ भी नहीं था, तब क्या था?" (IWAi 0:03) | Rigveda (inferred) | "ऋग्वेद का ऋषि भी बस यही पूछ पाया।" (0:20, attribution) |
| "ब्रह्मा ने हाथ जोड़े और देवी की स्तुति गाई।" (IWAi 6:56) | Devi hymn | "यही स्तुति आज भी नवरात्रि में दुर्गा सप्तशती में पढ़ी जाती है।" (7:10, where it lives today) |
| "विष्णु मुस्कुराए।" (IWAi 11:08) | Vishnu's own words (inferred) | "सृष्टि से पहले सिर्फ मैं था।" (11:23, paraphrase) |
| "मादा विलाप करने लगी और वाल्मीकि का दुख अपने आप छंद बनकर फूट पड़ा।" (pGH 7:47) | the first shloka itself | "तब ब्रह्मा जी आए।" (8:06), no gloss: the chant is the emotion |
| "ये उन्होंने संस्कृत के एक श्लोक में लिखा।" (pGH 12:08) | Tulsidas's shloka | next scene (12:28) |
| "सात्यकी ने जवाब दिया एक श्लोक से। वाल्मीकि ने बहुत पहले इस धरती पर गाया था जो शत्रु को पीड़ा दे वही करना चाहिए।" (Alys 12:05) | verse | gloss comes **before** the chant here; then Hindi again "तुम कहते हो वानर..." (12:48) |

Rules visible: (1) the verse is a character's **spoken line or the epic's own sentence for this moment**, not decoration; (2) a Hindi gloss or paraphrase follows in 6 of these 11 cases, and 2 more get an attribution or a where-it-lives line; (3) gloss is a paraphrase, not word for word; full word-level translation lives in the description; (4) the chant is placed at the hinge of a scene (naming, wound, vow, forgiveness, the first question), right before the scene's key line; (5) in i60 the four verses together state the film's argument in order: senses conquer the man, contempt for the small, the name, release from enmity.

---

## 8. Emotional pacing

### 8.1 Voice facts that shape the pacing (from `voice-analysis.md`, 3 Maya films)

Soft lines are 12-14% of sentences, intense only 3-4%; "flat" 26-30%, "dramatic" (wide pitch range) 22-27%; pauses over 1 s: 1-3 per film; pitch range 10-14 semitones, about 40% wider than our Knox. Maya does not shout. **The peaks come from word order, short sentences and music, not from loudness.**

### 8.2 Energy map of the best two films (1 = still, 5 = highest)

i60 (11:43)

| Time | Beat | Energy |
|---|---|---|
| 0:06-0:27 | Grief tableau, question | 2 |
| 0:34-1:37 | Backstory, children's names | 2 |
| 1:58-2:15 | Penance count, 9th head, Brahma | 4 |
| 3:39-4:19 | Laugh, curse, Kailash shakes, toe, scream | 5 |
| 4:19-4:34, 4:34-4:46 | Hymn, then chant | 2 |
| 4:47-5:03 | Naming | 3 |
| 5:37-6:24 | Three curses (3, 4, 3) | 3-4 |
| 6:32-7:18 | Sita taken, told flat | 2 |
| 7:22-7:42 | Lanka burns | 4 |
| 8:06-9:07 | Army "हजारों। लाखों।", Kumbhakarna, 100 heads, the fall | 4 then 5 |
| 9:10-9:46 | Variant tale, "learn from him" | 2 |
| 9:46-10:24 | Ravana's lessons | 3 (quiet, highest feeling) |
| 10:30-10:49 | Mandodari, the ego line | 3 |
| 10:49-11:13 | Hesitation, flowers, chant | 3 |
| 11:21-11:34 | Pyre, last image | 2 |

ekg (12:22)

| Time | Beat | Energy |
|---|---|---|
| 0:06-0:42 | Shock, ladder, three questions | 4 |
| 0:43-2:12 | Backstory, yajna debate | 2 |
| 2:13-3:42 | Two ignored curses | 3 |
| 3:55-4:08 | Silence, the kick | 5 |
| 4:08-5:21 | God bows, ego breaks, tears | 3-4 (quiet) |
| 5:28-6:26 | Lakshmi leaves, search | 3 |
| 7:08-7:31 | Axe, blood, the cowherd dies | 5 |
| 7:35-9:50 | Hair, Varaha, Vakula, Padmavati, loan | 2 |
| 10:23-10:53 | Two goddesses, stone | 4-5 |
| 10:53-11:44 | Reveal, callback, closing | 2-3 |
| 12:02-12:08 | The kick as an ornament | 2 |

Shape: **2-3-5-2-3-4-2**. Peaks last 20-40 s, valleys 40-90 s. The hook sits high (4), then the story drops to a valley in the information chapters, then rises. The last beat is always low (2).

### 8.3 Peak, then soft drop

| Peak | Soft drop right after |
|---|---|
| "पूरा कैलाश हिल उठा। माता पार्वती कांप गई।" (i60 4:01) | "शिव मुस्कुराए और बस अपने पैर का अंगूठा जरा सा दबा दिया।" (4:05) |
| "रावण गिरा।" (i60 9:04, 2 words) | "वाल्मीकि कहते हैं रावण वहीं उसी पल चला गया। पर पीढ़ियों से..." (9:10, calm citation) |
| "भृगु का अहंकार उसी पल टूट गया।" (ekg 5:02) | "भृगु कुछ बोल ना सके। उनकी आंखों से बस आंसू बहते रहे।" (5:06) |
| "कुल्हाड़ी सीधे उनके सिर पर पड़ी।" (ekg 7:20) | "घाव से सिर पर बालों की जगह खाली रह गई।" (7:31), then a girl cuts her hair for him |
| "तो यही दो कि तुम दोनों मेरे हाथों मारे जाओ।" (IWAi 9:24) | "सन्नाटा।" (9:28) |
| "हनुमान उछले, हवा में ही शूल पकड़ा और घुटने पर रखकर तोड़ डाला।" (qO9 9:26) | "भागती हुई सेना लौट आई। यही था हनुमान का सबसे कठिन दिन।" (9:31) |
| "उसी पल रथ धू-धू करके जल उठा।" (Alys 13:47) | "ये क्या हुआ केशव?" then a quiet explanation (13:57-14:11) |

The drop is usually one of: a gesture (smile, tears, closed eyes), a one-word sentence, a calm citation, or a gentle physical detail.

### 8.4 How tension is built inside a chapter

1. **Test in three**, escalating, then the break: Brahma ignores (curse), Shiva ignores (curse), Vishnu ignores (no curse, a kick) (ekg 2:13-4:05). Bhima: left hand, both hands, bows (Alys 5:39-5:57).
2. **Countdown by fragments:** "नौ सिर। 9,000 साल। और जैसे ही तलवार दसवें सिर पर पहुंची," (i60 2:06-2:10), cut mid-sentence at the chapter marker.
3. **Options closed one by one:** "इन्हें मनाऊं? ... लड़ूं? ... कुछ दे दूं या आपस में लड़ा दूं? वो भी ठीक नहीं। हर रास्ता बंद था।" (IWAi 6:01-6:16).
4. **Dramatic irony:** the audience knows more than the speaker: "उन्हें लगा उन्होंने भगवान को फंसा लिया है।" (IWAi 9:54); "ये रोकेगा मुझे?" (i60 3:43) with Nandi's curse about to land.
5. **Negative space:** "कोई उत्तर नहीं।" (ekg 3:55); "रावण चुप रहा।" (i60 9:36); "सन्नाटा।" (IWAi 9:28).
6. **Delay with a citation or chant right before the answer:** "भागवत पुराण कहता है" sits between the kick and Vishnu's reaction (ekg 4:08).
7. **Reversal on "पर"** at the end of an escalation: "पर देवता कांप उठे।" (qO9 3:51).
8. **Mirror cut-away** to keep two lines alive: qO9 alternates Hanuman and Kumbhakarna every 30-70 s ("और दूर ऋषि विश्रवा के आश्रम में एक और बालक जन्मा।" 2:18; "उधर कुंभकर्ण ने..." 3:35).

---

## 9. Endings

### 9.1 The last 60 seconds, film by film

| Film | Closing truth | Callback to the opening | Final image | Then |
|---|---|---|---|---|
| i60 | "उसे अंधेरे ने नहीं हराया। अहंकार ने हराया।" (10:44) | Mandodari at his feet again (10:30); the 0:21 question answered in 3 words | Fire of the penance becomes fire of the pyre (11:26) | 3-4 s music, CTA 11:37 |
| ekg | "लक्ष्मी रूठी, दूर चली गईं। पर अंत में लौटीं उसी छाती पर जिस पर लात पड़ी थी।" (11:36) | Vishnu's own line repeated verbatim (11:29); all four hook costs paid | "उसका निशान उन्होंने गहने की तरह अपनी छाती पर सजा लिया।" (12:05) | 5 s music, CTA 12:16 |
| qO9 | "दोनों में ताकत थी, दोनों में अच्छाई थी। फर्क बस इतना था कि एक को राम मिले और दूसरे को रावण।" (12:18) | The opening triple "दोनों..." answered by "उसकी नींद देवताओं ने..." (11:12); "hardest day" reframed (9:34) | none (ends on the epigram) | 4 s, CTA 12:33 |
| pGH | "हर दुनिया में कथा अलग थी पर राम वही थे।" (14:03); "राम बंधे नहीं थे।" (14:14) | The crow of the opening picture is still on his mountain (14:41) | "वो कौवा आज भी नील पर्वत पर बरगद के नीचे बैठा राम की कथा सुना रहा है" (14:41) | 5 s, CTA 14:56 |
| Alys | "तो क्या रामायण त्रेता के साथ खत्म हो गई थी? नहीं।" (14:28) + "एक कथा में, एक ध्वज पर और एक दलील में।" (14:36) | The vow of 0:42 kept "आखिरी दिन तक" (14:16) | "वहां एक बूढ़ा वानर चुपचाप सुन रहा होता है।" (14:51) | **tease:** "भागवत कहती है वो कभी रावण था ... पर वो फिर कभी।" (15:06-15:15), 6 s, CTA 15:24 |
| IWAi | "इतने बड़े समय में हजारों साल भी बस एक पल हैं।" (14:09) | Brahma's first question returns at 11:02; Shesha callback at 11:39 | none | **new story starts** (Kumaras, 14:14) then **tease** "भागवत कहता है वो थे रुद्र। पर वो कहानी अगली बार।" (15:07), 2 s, CTA 15:17 |

### 9.2 Closing-truth craft

- 1-3 short sentences, 6-14 words each, built on a contrast or "only difference".
- The truth is spoken **after** a quiet visual beat, and the **final image** has no moral: an echo of a prop (fire, chest, crow, banner).
- The last chapter title usually names the truth (section 3.4).
- The best films close **every** loop they opened. The two newest/longest films end by opening a new one.

### 9.3 CTA and comment question

- **Spoken CTA, identical in all 6:** "ऐसी ही और रोचक कहानियों के लिए माया इफेक्ट्स को सब्सक्राइब करें।" (12 words, about 3 s; sits at 99.2% of runtime after 2-6 s of music). No spoken "like", "share" or "comment", no next-video promise in the voice.
- **Comment question lives in the description**, in Hindi then English, ending with a pointing-down emoji:

| Film | Comment question (English gloss) | Type |
|---|---|---|
| i60 | Which of Ravana's two lessons touches your heart? | choose 1 of 2 |
| ekg | Who was right in Vaikuntha: Vishnu who held the foot, or Lakshmi who left? | moral A vs B |
| qO9 | Hanuman or Kumbhakarna: whose story touches you more? | A vs B |
| pGH | Of the four Ramayanas, which world surprised you most? | choose 1 of 4 |
| Alys | Which Ramayana-Mahabharata link did you already know? | knowledge poll |
| IWAi | What about this clock surprised you most? (after a stat about Brahma's life) | open surprise |

The three best films ask a **binary heart or right-and-wrong question**; the three weaker ones ask what surprised or what you knew.
- **Next-video tease:** only in "Watch next" lines in the description (qO9 to i60, pGH to i60, IWAi to pGH, Alys to a Short). In the voice, only Alys and IWAi tease a next story (open loops).

---

## 10. What separates the 596k / 258k films from the 84k-100k films

Read this with section 0 in mind: age, runtime and upload order move together, there is no retention data, and I have not seen titles on thumbnails or the topic's search size. What follows is what the **scripts** show; the causal story is a guess.

### 10.1 Side-by-side (scripted or hand-counted)

| Measure | i60 596k | ekg 258k | qO9 120k | pGH 100k | Alys 94k | IWAi 84k |
|---|---|---|---|---|---|---|
| Age (days) / runtime | 15 / 11:43 | 10 / 12:22 | 12 / 12:39 | 7 / 15:02 | 3 / 15:31 | 5 / 15:23 |
| Voiced words | 1,414 | 1,561 | 1,451 | 1,781 | 1,863 | 1,703 |
| Chapters per minute | 1.19 | 1.46 | 1.26 | 0.86 | 0.58 | 0.78 |
| Longest chapter | 85 s | 76 s | 95 s | 156 s | 186 s | 152 s |
| Words per chapter | 101 | 87 | 91 | 137 | 207 | 142 |
| Speech turns per minute | 2.3 | 1.5 | 1.3 | 0.8 | 1.4 | 1.3 |
| Body + sense words per 1,000 | 41 | 35 | 33 | 19 | 17 | 20 |
| Share of sentences starting "और" | 7% | 6% | 11% | 12% | 15% | 17% |
| Named texts per minute | 0.17 | 0.40 | 0 | 1.00 | 0.77 | 0.45 |
| First character on screen (voice) | 0:06 | 0:06 | 0:07 | 0:06 | 0:16 | 2:46 |
| Promo or instruction at start | no | no | no | no | yes, 14 s | no |
| Nested story layers | 0 | 0 | 0 | 2 (Garuda frame, crow's own tale) | 1 (Markandeya retells the Ramayana) | 0 |
| A stretch with no scene | no | no | 3:36-5:11 partly | 3:26-6:30, 9:54-11:29 | 1:15-2:33 | 11:42-14:14 (152 s) |
| Structure | one man's life and death | one deed, four costs | two mirrored lives | anthology of 4 tellings | tour of 8-9 links | creation myth + lecture |
| Open-loop tease at the end | no | no | no | no | yes | yes |
| Comment question | binary | binary (who was right) | binary | pick 1 of 4 | knowledge poll | open surprise |
| Hand count of planted-then-paid details | about 11 | about 9 | about 6 | about 5 | about 8 | about 5 |

### 10.2 Differences, ranked by how much I trust them

**Fairly solid (all six agree in direction, big gaps, clear mechanism):**
1. **Scene cadence.** The best three change scene every 40-55 s with 87-101 words per chapter and no chapter over 95 s. The other three average 137-207 words per chapter and each has a 150-190 s block. Voiced wpm is similar in all six (119-133), so the difference is not speed; it is how long one setting is held.
2. **What the film is about.** The top two are one person's causal chain told in scenes (Ravana from birth to pyre; one kick and its four costs). The lower four are tours: four tellings, nine Ramayana-Mahabharata links, a creation myth plus a yuga lecture. qO9, in the middle, is two mirrored lives, which is a story but is told in alternation.
3. **A closed ending.** The top three close every loop and end on an image or an epigram. The two lowest-ranked by views end by starting a new story (Alys, IWAi).
4. **The first 20 s.** i60, ekg, qO9, pGH start with a scene or a shocking claim. Alys starts with an instruction to watch another video; IWAi starts with a 7-word abstract question and a chant before any character.

**Plausible but could be incidental (n = 6):**
5. Speech: i60 has 2.3 turns per minute, others 0.8-1.5. Only i60 stands out; it is the biggest film, so this may be topic fit.
6. Body and sense words: 33-41 per 1,000 in the top three vs 17-20 in the others. Easy to copy; unknown whether viewers feel it.
7. Source citing: the weaker films cite 0.45-1.0 named texts per minute, i60 0.17 and qO9 none. ekg (0.40) cites a lot early and still wins, so "story first, scholarship second" is a tendency, not a rule.
8. Comment prompt: the top three ask a **heart or right-and-wrong** question; the others ask what surprised you or what you knew. Binary moral prompts probably draw more comments. Not testable here.
9. Length: top three are 11:43-12:39 and 1,414-1,561 words; the rest are 15:02-15:31 and 1,703-1,863 words. The extra 250-400 words went into frames, lists and the lecture, not into more story.

**Things that do NOT separate them:**
- Callbacks and plants exist in all six (Alys has about 8). What differs is that the top films' payoffs are **bodily or visual** (a chest, a fire, a face) and tied to a character's feeling, while Alys' payoffs are mostly informational parallels.
- Speech density, sentence length (8-10 words in all), words per minute (119-133), use of chant (3-7 slots in all), moral lines (3-5 in all) and "आज भी" anchors (ekg and pGH use them most).
- Hook strength on its own: pGH's first 60 s is about as good as ekg's.

### 10.3 Other explanations I cannot rule out

- **Age.** i60 had 15 days; Alys had 3. Per day Alys is ahead of qO9, pGH and IWAi. First-week curves are front-loaded, so Alys may end well above 94k.
- **Topic size and search.** Ravana, Hanuman and Tirupati are huge topics; "golden egg" and "yuga clock" are niche; "Mahabharata link" is mid. i60's title ("What Ravana Told Lakshmana Before He Died") and ekg's ("The Sage Who Kicked Vishnu") promise one concrete act; pGH's, Alys' and IWAi's titles promise a concept.
- **Funnel.** i60 is the "Watch next" target of qO9 and pGH. qO9's own link text is broken ("RAVANA_LINK" left in). Alys links to a Short that did 3.5M views and tells the viewer to watch it first.
- **Thumbnails, retention curve, CTR, Shorts feed, upload time:** not available.

### 10.4 What is safe to copy

The cadence rule, the closed ending, the picture-and-contradiction opener, one protagonist per film and the concrete body/object vocabulary. What is **not** proven and should be treated as a style choice: speech density, citing less, binary comment prompts, runtime near 12 minutes.

---

## 11. The "Maya film recipe" for a scriptwriter (10-13 minute film)

### 11.1 Targets

| Measure | Target for a 12:00 film | Evidence |
|---|---|---|
| Voiced words | 1,350-1,500 (scale: about 120-125 words per minute of runtime) | i60 1,414, ekg 1,561, qO9 1,451; voiced wpm 125-133 |
| Chant / music holes | 3-5 slots of 8-15 s = 40-65 s | section 7 |
| Sentences | about 165; mean 8.7 words; at least 8% of 1-3 words; under 3% over 20 words | section 4.1 |
| Chapters (scene changes) | 15-17; mean 45 s; none over 90 s | section 3.1 |
| Speech turns | 18-27 (1.5-2.3 per minute) | section 6.1 |
| Narrator questions | 4-5 (one big, answered near the end) | section 4.5 |
| Direct address to the viewer | 0-2 | section 5.4 |
| Moral lines | 3-5, at least half in the last quarter, half voiced by characters | section 5.6 |
| Planted details paid later | 8-10 | section 10.1 |
| Similes | 3 or fewer | section 4.6 |
| Named texts | 3-6, only where a variant tale starts | section 5.1 |
| Numerals | few, only to count pressure | section 4.6 |

### 11.2 Time and word budget (12:00 film; scale the clock by runtime / 12)

| Step | Clock | Words | What to write |
|---|---|---|---|
| 0 | 0:00-0:08 | 0 | Sanskrit verse (Maya: silent-caption lead of about 6 s). Our rule: Knox chant, required. |
| 1 | 0:08-0:22 | 35-45 | **Picture or shock claim.** 3-5 sentences, 3-10 words each. A place, a body part, an object. |
| 2 | 0:22-0:45 | 40-55 | **Contradiction**, then either a **cost ladder** (4 one-line costs) plus 3 short questions, or one **paradox question** (trait vs fall). |
| 3 | 0:45-1:05 | 35-45 | **Promise + name + jump.** "The answer begins before..." / name the person, one source tag, a time marker. |
| 4 | 1:05-4:15 | 400-450 | **Act 1, 3-4 scenes of 25-80 s.** First speech by 1:30. Plant 4-6 details (a boon with a loophole, a curse, an oath, an object, a body part). First set-piece with a visible reversal at about 3:20-4:00. One chant at the boon or curse. |
| 5 | 4:50-5:30 | 60-80 | **Pivot** (41-50%): the irreversible act, with an explicit act-break sentence ("the story has only now begun"). |
| 6 | 5:30-8:45 | 400-450 | **Escalation, 5-6 scenes of 25-55 s.** Trials in threes. Pay the hook ladder in order. One list-of-three vignette block (3 x 15-25 s) if the story needs breadth. One short hinge chapter (16-25 s). |
| 7 | 8:45-9:45 | 150-180 | **Physical climax.** One-to-two-word sentences, a count, then the fall. Then a soft drop (gesture, smile, silence). |
| 8 | 9:45-10:40 | 130-160 | **Quiet moral climax**, spoken by a character in short sentences; chant right before the key line. |
| 9 | 10:40-11:15 | 50-70 | **Closing truth** (1-3 sentences, contrast form) + **callback** to the opening picture. |
| 10 | 11:15-11:30 | 25-35 | **Final image**: a prop echoes (fire, chest, bird, banner). No moral. |
| 11 | 11:30-12:00 | - | Maya: 2-6 s music then one 12-word subscribe line. Our standard replaces this with the 15 s voiced outro; start step 9 about 12 s earlier or let the film run to about 12:10. |

Sum: about 1,450 words.

### 11.3 Writing order (do it in this order)

1. **One protagonist, one deed, one object or body part.** Write the title promise as a concrete clause (what he told, who kicked whom), not a concept.
2. **Write the ending first:** closing-truth line (contrast form), final image, and which opening picture it echoes. Then the chapter-1 title is the hook line and the last title is the truth line.
3. **List 8-10 plants** (boon with loophole, curse, vow, object, a name, the body part) and give each a payoff clock time at least 2 minutes later. Pay at least one plant three times (i60's "faces of beasts": 3:44, 7:36, 8:06, 10:17).
4. **Choose the hook shape:** cost ladder + 3 questions (ekg), tableau + paradox question (i60), or mirror triple (qO9). Do not use a sequel promo or an abstract question.
5. **Write the hook first, in sentences of 3-10 words,** present tense for a tableau, past for an event. Name only what the viewer needs.
6. **Cut the story into 15-17 scenes** of 20-80 s. Each scene = one place or time + one act + one hand-off. Mark each hand-off type: pointer, mid-action cut, punch line, planted detail, withheld line.
7. **Mark the pivot at 41-50%** and write its act-break sentence.
8. **Place chants** at the hinge of a scene (naming, wound, vow, forgiveness, first question). Write the Hindi lead-in (someone speaks, sings, writes, bows, smiles) and a short Hindi gloss after.
9. **Give every key beat a spoken line of 5-12 words.** One long speech (60-75 words) at the quiet climax. Curses, boons and vows are the engine.
10. **Write the climax with fragments** (1-2 words) and a count, then drop to a gesture or silence.
11. **Add sources last:** name a text only where the telling is non-canonical; add a local hedge ("कहते हैं") only there. Add 3-5 "आज भी" anchors if there is a living ritual or place.
12. **Audit with numbers:** mean sentence 8-9 words; 1-3-word sentences at least 8%; no chapter over 90 s; narrator questions at most 5; address at most 2; similes at most 3; the opening 30 s has no promo and no abstract-only question; the ending closes the first question.

**Where our standard overrides Maya's habit:** shloka voiced at the start (Maya's is a silent-caption lead-in); a "last time" line and a "next time" line (Maya has none); a 15 s voiced outro (Maya: one 3 s line); Gemini Knox tones per line. Whether the "next time" line should be an open loop is a decision for the owner: Maya's two weakest films end on open loops, the others do not.

### 11.4 Fifteen do's (each tied to evidence)

1. **Open on a concrete scene or shock claim in the first voiced second** (i60 0:06 "लंका का रणक्षेत्र।", ekg 0:06). The four films that do this lead the views table; Alys' promo opening does not.
2. **Put the contradiction in the first 20 s** ("और भगवान ने क्रोध नहीं किया" ekg 0:14; "श्रीराम जा चुके थे। पर हनुमान को जाना नहीं था।" Alys 0:32).
3. **Use a ladder of costs or three teasers in the hook, then pay them in order** (ekg 0:21-0:34 paid at 5:44, 7:22, 10:02, 10:48). Pay teasers within 4-5 minutes (pGH paid at 9:23-12:49: too late).
4. **Plant and pay** 8-10 details, at least 2 minutes apart (i60 Nandi's curse 3:44 paid 7:36, 8:06, 10:17).
5. **One big question per film, answered in plain words near the end** (i60 0:21 answered 10:46 in three words).
6. **Change scene every 40-55 s** and never hold one over 90 s without a change of place or speaker (top films' longest chapter 76-95 s; weaker 152-186 s).
7. **Hand off with motion:** a mid-action cut, a pointer, a planted detail, a one-word fragment (ekg 4:05 kick; ekg 3:42 "वैकुंठ।"; i60 2:10 cut mid-sentence). Questions at hand-offs: about 1 in 10.
8. **Start chapters with a place or time fragment or a verb, not with a summary** (26 and 25 of 76 chapter openers).
9. **Let characters speak 2 or more times a minute in 5-12 word lines**, with a reaction beat instead of a speech verb (i60 3:39 "दशग्रीव हंसा। पशु के मुख वाला द्वारपाल?").
10. **Chant the key line of a scene, between a Hindi lead-in and a Hindi gloss** (i60 11:02-11:13; Alys 10:05-10:26).
11. **Source-tag only the variant**, and name the text before the surprise (i60 9:10 "वाल्मीकि कहते हैं ... पर पीढ़ियों से सुनाई जाने वाली एक कथा कहती है"; ekg 4:08).
12. **Drop after the peak:** gesture, smile, tears, one word ("शिव मुस्कुराए और बस अपने पैर का अंगूठा जरा सा दबा दिया।" i60 4:05; "सन्नाटा।" IWAi 9:28).
13. **Put the highest-feeling moment in a quiet confession after the physical climax** (i60 9:49-10:24 at 84%, after the fall at 77%).
14. **End with closing truth, callback to the first picture, then a final image with no moral** (i60 10:44, 10:30, 11:26; ekg 11:36, 12:05). Put the comment question in the description as A vs B (ekg: Vishnu or Lakshmi).
15. **Use bodies and objects, not abstractions** (छाती x11 and लात x10 in ekg; चरणों x6 in i60; ध्वज x12 in Alys); convert any big number to a human image (IWAi 13:17 one breath; pGH 13:45 "48 मिनट").

### 11.5 Fifteen don'ts (each tied to evidence)

1. **Don't open with cross-promo or "watch X first"** (Alys 0:02-0:16, 14 s).
2. **Don't open with a bare abstract question plus a chant and no character** (IWAi: first acting figure at 2:46, first personal question 3:21).
3. **Don't make a viewer wait 8+ minutes for a promised wonder** (pGH teasers 0:42-0:55, paid 9:23, 10:45, 12:49).
4. **Don't stack frame stories** before the crow or the hero reaches the point (pGH: Garuda's doubt, then Bhushundi's own past, 3:26-6:30 and 156 s in one chapter).
5. **Don't read out family trees or survivor lists as narration** (Alys 1:15-2:33: seven names and two lineages, no scene).
6. **Don't switch into a numbers lecture without a human beat and a time cap** (IWAi 11:42-14:14, 152 s, 18 numerals; hold it under 60 s and start it with a character's question).
7. **Don't end the film by starting a new story or a cliff for the next film** (IWAi 14:14-15:13; Alys 14:57-15:15). Close the loop the film opened.
8. **Don't address the viewer in the story body** (i60 and ekg: zero; the chain "आपने / देखिए / लौट आइए" at Alys 0:09-0:16 is the opposite example). Keep "you/हम" to at most two moments.
9. **Don't chain "और ... और ..." narration** (sentences starting with "और": 6-7% in the top two, 15-17% in the weakest two). Write separate short declaratives with "पर" as the hinge.
10. **Don't let the narrator preach more than 4-5 times**; give morals to characters (i60: four of five morals are spoken by Rama or Ravana).
11. **Don't decorate with similes**; 0-5 per film. Show the action and stop (pGH 4:48 is the model: one image, one line).
12. **Don't hedge everything.** "कहते हैं" belongs to local lore and to the moment the tradition forks; i60 uses 3 hedges in 11:43, ekg 10 only because Tirupati is local lore.
13. **Don't use English words in narration;** none appear in the six films except the CTA words and Alys' promo block.
14. **Don't let sag chapters run on exposition** (qO9 3:36-5:11, 95 s of penance seasons). Break them with a speech or an image, or cut them to under 45 s.
15. **Don't leave a promise without a clock** (pGH's three worlds; qO9's "who made Hanuman bleed" hook line paid at 8:41, 68% in). If the payoff is late, add a mid-way reminder or move it earlier.

---

## 12. Five pattern templates (fill-in-the-blank Hindi skeletons)

These are generic shapes taken from the six films. None of the filled words are theirs. Square brackets are slots; the number after a slot is a word cap. Keep each sentence inside the cap: that is where the rhythm comes from.

### T1. Hook skeleton (three variants)

**T1a. Cost ladder** (shape of the 258k film)
```
[स्थान या क्षण: 1-3 शब्द]।
[किरदार-क] ने [किरदार-ख] के [शरीर-अंग / वस्तु] पर [चौंकाने वाला काम: 6-8]।
[वह जगह या चीज़ जो इसे और बड़ा बनाती है: 6-9]।
और [किरदार-ख] ने [अपेक्षा के उलट काम: 5-8]।
पर उस एक [काम] की क़ीमत बहुत भारी पड़ी।
[हानि 1: 4-6]। [हानि 2: 4-6]। [हानि 3: 4-6]।
और अंत में [सबसे बड़ी हानि: 5-7]।
पर [किरदार-क] कौन था? उसने [काम] क्यों [किया]? और [एक छोटी चीज़] ने [बड़े को] [अंजाम] कैसे [दिया]?
[किरदार-क] का नाम था [नाम]। [एक पहचान: 3-5]।
```
Rule: every loss must be paid later, in the same order. Write the payoff clock times next to the ladder.

**T1b. Tableau and paradox question** (shape of the 596k film)
```
[स्थान, 2-4 शब्द]।
[बीती घटना, वर्तमान काल में: 3-5]।
[किरदार] [भाव की क्रिया: रो रही है / बैठा है] [किसके पास: 6-9]।
[दो गवाह] चुपचाप खड़े हैं।
और [किरदार] के मन में बस एक सवाल है।
जिसे कभी [ऊंची उपाधि] कहा गया, उसे उसके अपने ही [दोष] ने कैसे [निगल / गिरा] दिया? (one sentence, up to 18)
इसका जवाब [नायक] के [आरंभ या पहले मोड़] से भी पहले शुरू होता है।
[समय-संकेत: बहुत पहले / उन दिनों] [स्थान या वंश] [एक सीधा वाक्य, past tense]।
```

**T1c. Mirror triple** (shape of the 120k film; no question mark)
```
हर [वर्ग] के जीवन में एक [चीज़] ऐसी आती है जो सबसे [विशेषण] होती है।
[नायक] भी इससे नहीं बच पाए।
[उसकी दो बड़ी उपलब्धियां: 9]।
उस दिन [जगह] में [नायक की सबसे नीची हालत: 10-14]।
सामने खड़ा था [प्रतिद्वंद्वी का आकार: 5-10]।
और अजीब बात ये है कि [उसकी] कहानी [नायक] की अपनी कहानी से बहुत अलग नहीं थी।
दोनों [समानता 1]। दोनों [समानता 2]। दोनों [समानता 3]।
पर एक का अंत [___] और दूसरा [___]।
```

**Worked demo for T1a** (original text; check facts against the source before use):
```
पंचवटी के ऊपर का आकाश। भोर से ठीक पहले।
एक बूढ़े गिद्ध ने दस सिर वाले रावण का रथ रोक लिया।
उस रथ पर माता सीता रो रही थीं।
और गिद्ध ने पीछे हटना नहीं सीखा था।
पर उस एक लड़ाई की क़ीमत बहुत भारी पड़ी।
पहले धनुष टूटा। फिर रथ। फिर पंख।
और अंत में सांसें।
पर वो गिद्ध कौन था? वो अकेला क्यों भिड़ गया? और एक कटे पंख ने राम को दक्षिण की राह कैसे दिखाई?
```

### T2. Chapter-open skeleton

```
[समय-संकेत: बहुत पहले / सालों बाद / उसी रात / उधर / फिर एक दिन] [स्थान: 1-4 शब्द]।
[दृश्य: किरदार + एक क्रिया: 5-8]।
[एक आवाज़, रंग या चीज़: 4-8]।
[किरदार] [पहली प्रतिक्रिया: 3-6]।
```
Variants for the first sentence only: `[स्थान]। [वस्तु] पर [किरदार] [क्रिया]।` / `[किरदार] के आगे [अचानक कुछ] [क्रिया]।` / a callback `वहीं जहां से यह [कहानी / बात] शुरू हुई थी।` / a one-line question that the previous scene made necessary.
Do not open with a source tag unless the telling forks: `[स्रोत] कहता है [एक पंक्ति]। पर [परंपरा] कहती है [अलग पंक्ति]।`

### T3. Chapter-end skeleton (hand-off by motion; pick one)

```
(a) मध्य-क्रिया पर काट:   और जैसे ही [क्रिया का चरम क्षण], [एक नई चीज़ घटी]।   | next chapter opens with the result
(b) आगे की ओर इशारा:     [नतीजे का वाक्य: 6-9]। पर [वह चीज़] अभी बाकी थी।
                          और यहीं से शुरू हुई वो [कथा / तपस्या / दौड़] जिसने [किरदार] को [नतीजा] कर दिया।
(c) रोका हुआ वाक्य:      [किरदार] [जगह] पहुंचकर उसने वो कहा जो [सभा] में अब कोई नहीं कहता था।   | next chapter: "[सीधी पंक्ति: 4-8]।"
(d) बोया हुआ ब्योरा:      [दृश्य का वाक्य]। उसी में बसता था [किरदार का दोष / रहस्य]।
(e) एक शब्द:             [नाम या जगह]।
(f) डर की गूंज:          [पुरानी बात दोहराओ] ... [उनमें से पहला / पहली] आ चुका था।
(g) सवाल (3 से ज़्यादा नहीं): पर [एक छोटी चीज़] [जगह] पहुंचा कैसे?
```
Frequency guide (from section 3.3): pointer or consequence 30%, mid-action cut 25%, punch or callback 20%, one word or planted detail 15%, plain 10%, a literal question 5% or less.

### T4. Dialogue beat skeleton

**T4a. Reaction, line, answer**
```
[किरदार-क] [शरीर की हरकत: 1-3 शब्द: हंसा / गिर पड़ा / मुस्कुराए]।
[किरदार-क की पंक्ति: 5-10 शब्द, कोई ठोस चीज़, अंत में संबोधन]?
[किरदार-ख] [भाव: गरजा / चुप रहा / मुस्कुराए]।
[किरदार-ख की पंक्ति: 6-12 शब्द]।
[एक शब्द का नतीजा: सन्नाटा। / वो रुक गया।]
```
**T4b. Boon with a loophole** (the engine of most films)
```
[किरदार-क] ने मांगा, [माँग: ऐसी जो कोई [वर्ग] मुझे मार ना सके]।
[देवता] बोले, तथास्तु।
[एक छोटा वाक्य: उसने [छोड़ दिए गए जीव / चीज़] का नाम तक नहीं लिया।]
[बाद में, 3+ मिनट बाद: वही छूटा हुआ [जीव] सामने आता है।]
```
**T4c. Chant lead-in and gloss**
```
[किरदार] ने [हाथ जोड़े / फूल रखे / गाना शुरू किया / श्लोक में लिखा]।
[श्लोक: 8-15 सेकंड]
[किरदार] बोले, [भावार्थ, सरल हिंदी: 8-14 शब्द]।
```

**Worked demo for T4a** (original; Jatayu and Ravana, check against the source):
```
रावण हंसा।
एक बूढ़ा पक्षी मुझे रोकेगा?
गिद्ध ने पंख फैला दिए।
जब तक सांस है, रथ आगे नहीं जाएगा रावण।
आकाश में एक पल को सन्नाटा।
```

### T5. Ending skeleton

```
और [किरदार] [अंतिम क्रिया: 4-7]।
वहीं जहां से यह कहानी शुरू हुई थी: [पहली तस्वीर का दोहराव: 5-9]।
[नायक का आरंभिक घाव या वरदान] था। पर [उसके पास जो सबसे बड़ा था वह] उसे मिल चुका था।
उसे [बाहरी शत्रु] ने नहीं [हराया / रोका]। [भीतर का दोष] ने [हराया / रोका]।
   (या) फर्क बस इतना था कि एक को [___] मिला और दूसरे को [___]।
   (या) वो दिन नहीं जब [___], बल्कि वो दिन जब [___]।
[एक अंतिम दृश्य, कोई सीख नहीं: जो [वस्तु] कभी [जगह] में [क्रिया] थी, आज [दूसरी जगह] में [क्रिया] थी।]
[2-6 सेकंड संगीत]
[चैनल की एक पंक्ति]
```
Rules: the truth is 1-3 sentences; the final image repeats a prop from earlier; the loop opened at the hook is closed in plain words.

**Callback rule of thumb:** if a line is quoted word for word at the end (ekg 4:25 and 11:32), plant it exactly once, in a quiet scene, 5+ minutes earlier.

### Bonus T6. Variant-telling skeleton

```
[स्रोत-क] कहते हैं [मुख्य घटना, एक पंक्ति]। पर [पीढ़ियों से / एक परंपरा में] सुनाई जाने वाली एक कथा कहती है [अलग बात]।
इस दुनिया में भी [किरदार] [वही काम] करता है। पर यहां [अलग नतीजा]।
पर ध्यान दीजिए। यहां [एक चीज़] नहीं है। [स्रोत] में [वह चीज़] है ही नहीं।
```

---

## 13. Not checked, and how sure I am

- Nothing was listened to. Chants are inferred from caption holes; Gita and Rigveda verse identifications are guesses from the Hindi lines next to them. The four i60 verses match the description list, which is the one hard check.
- Speech turns, morals, hedges, planted details are hand counts (plus or minus 3 per film). Word, sentence, question, chapter and gap numbers are scripted from de-duplicated captions (plus or minus 5% on sentence counts).
- Sensory and register word lists are mine and short; use them for ranking only.
- "Top vs bottom" is confounded with age, runtime and upload order; per-day views would rank Alys second. Results may change in a week.
- Thumbnails, titles' click power, Shorts funnel and retention curves are not in the data. The "Watch next" links and the broken `RAVANA_LINK` placeholder are facts from the descriptions, but their effect on views is unknown.
- `REPORT.md` items re-checked here: wpm 116 (my voiced wpm 119-133, plain 111-126; both fit), "each chapter ends on the next question" (not supported, section 3), "AlysRm7R-jI weaker" (structurally yes, by reach not yet provable).
- One narrator, one channel, six films: treat the recipe as a good starting hypothesis, then test it on our own retention data after the first two films built from it.

