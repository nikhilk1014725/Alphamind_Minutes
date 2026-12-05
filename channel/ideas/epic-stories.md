# Epic stories coverage tracker (owner, 2026-11-03)

Goal: cover every old epic story we can tell well. The lane is the Ramayana, the Mahabharata, the Puranas, and Veda and Upanishad stories.

**How this file is used**
- Research (`agents/research.md`, step 4c) picks the next rows marked `not started`, in order. It runs demand checks on them and marks each one `researched`. It never changes a row that is `in build`, `done` or `sensitive: owner decides`.
- The builder (`agents/pipeline-runner.md`) moves a row to `in build` when a video starts, and to `done` after the video is published.
- Status words: `not started` / `researched` / `in build` / `done` / `owner decides`.

**Rules for every row**
- One story per video. A story that does not fit in 50 to 100 seconds is split into Part 1, Part 2, and so on (PRINCIPLES rule 18). The "Length plan" column is an estimate. Check it when the script is written.
- Original script, Roman Hinglish. Use the story and the names, never another creator's words, voice or characters. Draw original characters.
- Every verse, quote or fact carries its book, section and one reliable edition (PRINCIPLES rules 4 and 6).
- No comparison between religions. Never mock anyone.
- Rows marked `sensitive` need an owner decision before a script is written.

**Scope note:** the Mahabharata alone has about 100,000 verses, so this file lists every parva, every kanda and the main stories. Research adds episode rows as it goes, one row per story.

## Ramayana (Valmiki), 7 kandas

| # | Kanda | Story (our words) | Status | Length plan (est.) | Care |
|---|---|---|---|---|---|
| R01 | Bala | Dashrath's yagna and the birth of four sons | not started | 1 video | |
| R02 | Bala | Vishwamitra takes Ram and Lakshman; Tataka | researched | 1 video | |
| R03 | Bala | Ahalya is freed by Ram's touch | researched | 1 video | |
| R04 | Bala | Ram breaks Shiva's bow; Sita's swayamvar (see the bow Short we studied) | researched | 1 video | |
| R05 | Ayodhya | Kaikeyi's two boons; Ram leaves for exile | researched | 2 parts | |
| R06 | Ayodhya | Bharat refuses the throne and carries Ram's sandals | researched | 1 video | |
| R07 | Aranya | Panchavati; Surpanakha's anger and its cost | in build | 1 video | queued as 29-surpanakha-panchavati (owner approved 2026-11-03) |
| R08 | Aranya | Maricha's golden deer; Sita's abduction; Jatayu's fight | not started | 2 parts | |
| R09 | Kishkindha | Ram befriends Sugriv; the end of Vali | not started | 1 video | |
| R10 | Kishkindha | Hanuman meets Ram; the search for Sita begins | not started | 1 video | |
| R11 | Sundara | Hanuman's leap across the sea | not started | 1 video | |
| R12 | Sundara | Hanuman in Ashok Vatika; Lanka burns | not started | 1 video | |
| R13 | Yuddha | Vibhishan joins Ram; the bridge (setu) | PUBLISHED 2026-11-17 (film #49 "Why Vibhishana Left His Brother", 11:54; YouTube https://youtu.be/8LCWQSZSguA, Facebook https://www.facebook.com/reel/2209071093819503/). Bridge (setu) part not covered; Leela remake #50 "What Ravana Said to Vibhishana Before He Left" (10:32) owner-approved 2026-11-18, in ready/, NOT published | 1 video | Kept the Indrajit film's promise (lines 14.15, 14.16). Pilot of the Maya-style format with the v2 cast. No Shorts made from it yet. |
| R14 | Yuddha | Lakshman's injury; the Sanjeevani mountain | not started | 1 video | |
| R15 | Yuddha | Ravan's end | DONE as #54 `film-r-ravana-end` (2026-11-29 tracker fix; next film lives in `pipeline/SERIES.md`) | 1 video | Was NEXT FILM. The Vibhishana film (published 2026-11-17) ends on the public promise "उसका आख़िरी दिन, अगली कहानी में।" / "His last day, in the next story." (line 13.11.2). Film angle: how did Ravana really fall? |
| R16a | Yuddha | Ram Setu: the bridge over the sea (the setu part R13 left out) | DONE as #57 `film-r-ram-setu` (2026-11-29 tracker fix). Was: OWED, NEXT AFTER THE LONG FILM (owner, 2026-11-19: "Ram setu ki video ... us me reference hai to vo b banani pdegi, next long video k baad"). The referenced Vibhishana film (#50, public 2026-11-19) and the Ram Setu video share the same story line. | 1 film (+ Shorts) | Owner asked 2026-11-19 |
| R16b | Yuddha | Sita's fire test (agni pariksha) | **NEXT FILM** #64 `film-r-sita-agni-pariksha` (promised by #59; `pipeline/SERIES.md`, 2026-11-29) | 1 film (+ Shorts) | The old Short draft 30-sita-agni-pariksha (owner approved 2026-11-03) is a different, old-style video; do not reuse it as the film |
| R17 | Uttara | Lav and Kush; Ram's Ashwamedha | not started | 2 parts | traditions differ: check edition |
| R18 | Uttara | Sita's return to the earth | in build | 1 video | queued as 31-sita-dharti-mein-samaa (owner approved 2026-11-03) |

## Mahabharata (Vyasa), 18 parvas

| # | Parva | Story (our words) | Status | Length plan (est.) | Care |
|---|---|---|---|---|---|
| M01 | Adi | Shantanu and Bhishma's vow | not started | 1 video | |
| M02 | Adi | Pandu and Dhritarashtra; the birth of the two families | not started | 2 parts | |
| M03 | Adi | Drona's guru-dakshina and Ekalavya | in build | 1 video | queued as 32-ekalavya-guru-dakshina (owner approved 2026-11-03) |
| M04 | Adi | Karna's humiliation at the archery show; Duryodhan's friendship | not started | 1 video | |
| M05 | Adi | Draupadi's swayamvar (the fish target) | not started | 1 video | |
| M06 | Sabha | Maya's hall; Duryodhan's humiliation there | not started | 1 video | |
| M07 | Sabha | Shakuni's dice game; Krishna's protection of Draupadi | in build | 2 parts (registered as one video; the length check decides) | queued as 33-sabha-dice-game (owner approved 2026-11-03) |
| M08 | Vana | Yudhishthir and the Yaksh (Yaksh Prashna) | not started | 1 video | |
| M09 | Vana | Nal and Damayanti (a story inside the story) | not started | 2 parts | |
| M10 | Virat | The Pandavas' hidden year; Arjun as dance teacher | not started | 1 video | |
| M11 | Udyog | Krishna's peace mission and its failure | not started | 1 video | |
| M12 | Bhishma | The Bhagavad Gita on the battlefield (Wisdom lane) | not started | 2 parts | one reliable edition |
| M13 | Drona | Abhimanyu and the chakravyuh | not started | 2 parts | |
| M14 | Karna | Karna's end; Kunti's promise | not started | 1 video | |
| M15 | Shalya | Duryodhan's end (the mace fight) | not started | 1 video | |
| M16 | Sauptik | Ashwatthama's night attack | not started | 1 video | |
| M17 | Stri | Gandhari's grief and her curse | not started | 1 video | |
| M18 | Shanti | Bhishma's teaching on duty (raj-dharma) on the arrow bed | not started | 2 parts | one reliable edition |
| M19 | Anushasan | Bhishma's last teachings; his death at the chosen time | not started | 1 video | |
| M20 | Ashvamedhik | The horse sacrifice; Arjun and Babruvahan | not started | 1 video | |
| M21 | Ashramvasik | Dhritarashtra and Gandhari in the forest; their end | not started | 1 video | |
| M22 | Mausal | The end of the Yadavas | not started | 1 video | |
| M23 | Mahaprasthanik | The Pandavas' last journey; the dog | not started | 1 video | |
| M24 | Svargarohan | Yudhishthir's climb to heaven | not started | 1 video | |
| M25 | Harivansh | Krishna's childhood (the appendix) | not started | 2 parts | covered with the Krishna track |

## Puranas and Krishna track

| # | Source | Story (our words) | Status | Length plan (est.) | Care |
|---|---|---|---|---|---|
| P01 | Vishnu Purana, Bhagavata | Prahlad and Narsimha | not started | 1 video | |
| P02 | Vishnu Purana | Dhruv's penance | not started | 1 video | |
| P03 | Bhagavata | Gajendra and the crocodile | not started | 1 video | |
| P04 | Bhagavata, Kurma | Samudra Manthan (churning the ocean) | not started | 2 parts | |
| P05 | Bhagavata | Vaman and Bali (three steps) | not started | 1 video | |
| P06 | Matsya Purana | Manu and the great flood | not started | 1 video | |
| P07 | Markandeya Purana | Markandeya and Yama | not started | 1 video | |
| P08 | Skanda Purana | Ganesh and Kartikeya's race for the fruit | not started | 1 video | |
| P09 | Shiva Purana | Bhasmasur | not started | 1 video | |
| P10 | Vishnu Purana, Ramayana | Bhagirath and the descent of the Ganga | not started | 1 video | |
| P11 | Bhagavata | Ajamil's redemption | not started | 1 video | |
| P12 | Varaha Purana | Hiranyaksh and the Varaha avatar | not started | 1 video | |
| P13 | Shiva Purana, Devi Bhagavata | Sati and the 51 Shakti Peeths | not started | 2 parts | |
| P14 | Markandeya Purana | Devi and Mahishasur | not started | 1 video | |
| P15 | Linga Purana | Brahma and Vishnu search for Shiva's end (the endless pillar) | not started | 1 video | |
| P16 | Bhagavata | Govardhan lifted; Kaliya Naag | not started | 2 parts | Krishna track |
| V01 | Katha Upanishad | Nachiketa and Yama | not started | 1 video | Veda lane |
| V02 | Chandogya Upanishad | Satyakam Jabala | not started | 1 video | Veda lane |

## Added 2026-11-03 (web search and general knowledge)

Source column: "web search" means the search turned up a page for it. "general knowledge" means not checked yet: verify the edition before any script.

| # | Source | Story (our words) | Status | Length plan (est.) | Care / source |
|---|---|---|---|---|---|
| A01 | Mahabharata, Vana | Ramopakhyana: Markandeya tells Yudhishthir the Ramayana in the forest | not started | 2 parts | web search (parva summaries) |
| A02 | Mahabharata, Vana | Savitri and Satyavan | not started | 1 video | general knowledge |
| A03 | Mahabharata, Sabha | Shishupal's end at Yudhishthir's Rajasuya yagna | not started | 1 video | general knowledge |
| A04 | Mahabharata, Adi | Shakuntala and Dushyant | not started | 2 parts | general knowledge |
| A05 | Mahabharata, Udyoga | Vidur's advice to Dhritarashtra | not started | 1 video | general knowledge |
| A06 | Bhagavad Gita (in Bhishma parva) | Krishna shows Arjun his full cosmic form | not started | 1 video | web search (parva summary); one reliable edition |
| A07 | Ramayana, Yuddha | Lakshman and Indrajit (Meghnad) | not started | 1 video | general knowledge |
| A08 | Ramayana, Ayodhya | Guh the boatman and Ram crossing the Ganga | not started | 1 video | general knowledge |
| A09 | Skanda Purana | The birth of Skanda, son of Shiva and Parvati | not started | 2 parts | web search (Skanda Purana overview) |
| A10 | Shiva Purana | Shiva and Parvati's marriage (Rudra Samhita) | not started | 2 parts | web search (Shiva Purana overview) |
| A11 | Bhagavata | Krishna's birth in Kamsa's prison | not started | 2 parts | general knowledge |
| A12 | Bhagavata | Krishna and Sudama: the friend who brought rice | not started | 1 video | general knowledge; friendship angle |
| A13 | Brihadaranyaka Upanishad | Maitreyi and Yajnavalkya: can wealth give immortality? | not started | 1 video | web search (Maitreyi overview) |
| A14 | Kena Upanishad | Uma Haimavati teaches the gods where true power comes from | not started | 1 video | general knowledge; the search found nothing |

**Gap:** the search found no Mundaka Upanishad story. Row B25 covers it from general knowledge (not checked yet).

## Added 2026-11-03, second batch (general knowledge)

Not checked against a source yet. Verify the edition before any script is written. Rows marked `sensitive` wait for the owner.

| # | Source | Story (our words) | Status | Length plan (est.) | Care / source |
|---|---|---|---|---|---|
| B01 | Ramayana, Ayodhya | Dashrath's grief after an old curse from his youth | not started | 1 video | general knowledge |
| B02 | Ramayana, Aranya | Shabari's offering of tasted berries to Ram | not started | 1 video | general knowledge |
| B03 | Ramayana, Aranya | The circle Lakshman drew for Sita (a later tradition, not in Valmiki) | not started | 1 video | say it is a later tradition |
| B04 | Ramayana, Sundara | Sita's ring and Hanuman's message to her | not started | 1 video | general knowledge |
| B05 | Ramayana, Yuddha | Kumbhakarna's waking and his end | done (#58 film-r-kumbhakarna, 2026-11-27) | 1 video | general knowledge |
| B06 | Ramayana, Uttara | Ravan's past and the curses he carried | not started | 1 video | traditions differ: check edition |
| B07 | Ramayana, Uttara | Lav and Kush sing the Ramayana in Ram's court | not started | 1 video | general knowledge |
| B08 | Mahabharata, Adi | King Yayati and his sons (a story inside the story) | not started | 2 parts | general knowledge |
| B09 | Mahabharata, Adi | Drona and Drupad: an old friendship that turned to rivalry | not started | 1 video | general knowledge |
| B10 | Mahabharata, Adi | Bhim and Hidimba; the birth of Ghatotkach | not started | 1 video | general knowledge |
| B11 | Mahabharata, Adi | Upamanyu's devotion to Shiva | not started | 1 video | general knowledge |
| B12 | Mahabharata, Vana | Arjun's journey to heaven and the weapons he gets | not started | 2 parts | general knowledge |
| B13 | Mahabharata, Vana | Bhim meets Hanuman; the Saugandhik flower | not started | 1 video | general knowledge |
| B14 | Mahabharata, Vana | Jayadrath's attempt to take Draupadi | not started | 1 video | sensitive: owner decides |
| B15 | Mahabharata, Udyoga | Kunti tells Karna the truth about his birth | not started | 1 video | general knowledge |
| B16 | Mahabharata, Bhishma | Shikhandi and Bhishma's fall | not started | 1 video | general knowledge |
| B17 | Mahabharata, Drona | Yudhishthir's half-truth about Ashwatthama and Drona's end | not started | 1 video | general knowledge |
| B18 | Mahabharata, Karna | Karna's chariot wheel stuck in the mud | not started | 1 video | general knowledge |
| B19 | Mahabharata, Stri | Kunti's grief for Karna | not started | 1 video | general knowledge |
| B20 | Mahabharata, Anushasana | Bhishma's thousand names of Vishnu | not started | 1 video | general knowledge; one reliable edition |
| B21 | Mahabharata, Mausal | Krishna's end | not started | 1 video | general knowledge |
| B22 | Bhagavata | Ambarish and sage Durvasa: the cost of anger | not started | 1 video | general knowledge |
| B23 | Bhagavata | Rantidev: hunger, generosity and the test | not started | 1 video | general knowledge |
| B24 | Vishnu Purana | The birth of Garuda | not started | 1 video | general knowledge |
| B25 | Mundaka Upanishad | Shaunak asks sage Angiras: what is the one thing that, once known, makes everything known? (fills the Mundaka gap) | not started | 1 video | general knowledge |
| B26 | Chandogya Upanishad | Shvetaketu and his father: the salt in the water ("you are that") | not started | 1 video | general knowledge; Gen-Z friendly |
| B27 | Rigveda | Nasadiya hymn: who really knows how creation began? | not started | 1 video | general knowledge; keep it a question, not a claim |

## Q lane: "Kyun nahi" + Ramayana-Mahabharat crossover (owner approved list, 2026-12-03)

Owner ask (2026-12-03): "parshu-ram ne ravan ko kyu nahi mara ... es trha se jo b topics hon un sabko video ki todo list mai daal do ... ese aur b topics dundo jo indirectly ramayana ya mahabharata k sath linked hain". Owner said "Haan, sab daalo" to all 30.

Why this lane: popular story + lesser-known angle worked best for us (Draupadi third-boon Short = 1,011 views, our best epic Short; see `epic-master-plan-2027.md`). Each row is a question title or a link between two stories.

Rules for this lane:
- Source column is from general knowledge, not checked yet. Verify the book, section and edition before any script (PRINCIPLES 4 and 6).
- Rows marked "later tradition" or "tradition" are told as tradition in the video too, never as Valmiki or Vyasa.
- Comparison rows (Q15) are a pattern people talk about, not a claim from the texts. Say so on screen.
- These rows do not change the 2027 weekly calendar. A row goes into a film slot or a Short only with the owner's yes.

| # | Source | Story (our words) | Status | Length plan (est.) | Care / source |
|---|---|---|---|---|---|
| Q01 | Ramayana, Uttara + Bala | **Parshuram ne Ravan ko kyun nahi mara?** Kartavirya (Sahasrarjun) once captured Ravan; Parshuram later killed Kartavirya; after meeting Ram, Parshuram gave up arms and went to Mahendra mountain | not started | 1 film or Short | owner's own topic (2026-12-03); good Parashurama Jayanti (8 May 2027) pick; check Uttara sargas 31-33 and Bala 74-76 |
| Q02 | Ramayana, Sundara | Hanuman ne Lanka mein Ravan ko khud kyun nahi mara? | not started | 1 Short | general knowledge |
| Q03 | Ramayana, Kishkindha | Ram ne Vali ko chhup kar kyun mara? (Vali's question and Ram's answer) | not started | 1 Short | general knowledge; ties to R09 |
| Q04 | Ramayana, Uttara + Kishkindha | Vali ne Ravan ko bagal mein daba kar chaar samudra ghumaye. Phir bhi Ram ne Vali ko kyun mara? | not started | 1 Short | check Uttara sarga 34 |
| Q05 | Mahabharata, Sabha | Bhishma ne Draupadi cheer-haran kyun nahi roka? | not started | 1 Short | general knowledge; ties to M07 |
| Q06 | Mahabharata, Drona | Krishna ne Abhimanyu ko kyun nahi bachaya? | not started | 1 Short | general knowledge; ties to M13 |
| Q07 | Mahabharata, Udyoga + Karna | Karna ne chaar Pandavon ko zinda kyun chhoda? (his promise to Kunti) | not started | 1 Short | general knowledge; ties to B15 |
| Q08 | Mahabharata, Drona | Ghatotkach mara to Krishna khush kyun hue? (Karna's Shakti weapon was spent) | not started | 1 Short | general knowledge |
| Q09 | Skanda Purana (tradition) | Krishna ne Barbarik ka sheesh kyun maanga? | not started | 1 film or Short | tradition, not in Vyasa's Mahabharata: say so; week 40 Short 4 (year-content-2027.md, moved from week 52) |
| Q10 | Mahabharata, Drona | Ram ke vansh ka aakhri yodha: Brihadbal of Kosala (Ikshvaku line) died by Abhimanyu's hand | not started | 1 Short | check Drona parva |
| Q11 | Mahabharata, Sabha | Vibhishan ne Yudhishthir ke Rajasuya ko kar bheja (Sahadev's conquest of the south) | not started | 1 Short | check Sabha parva; versions differ on who carried the message (Ghatotkach in some); RESERVE/2028 (out of week 40, no fit) |
| Q12 | Bhagavata | Jambavan vs Krishna: Syamantak mani ka 28 din ka yuddh; Jambavan finally knows Krishna is Ram | not started | 1 film | check day count in edition |
| Q13 | Later tradition | Hanuman Arjun ke rath ke dhwaj (Kapidhwaj) par kyun? The arrow bridge at Rameshwaram | not started | 1 Short | later tradition: say so; ties to B13 |
| Q14 | Ramayana, Uttara + Mahabharata, Sabha | Ek hi Mayasur? Mandodari's father, and the builder of the Pandavas' hall | not started | 1 Short | check whether the texts treat them as the same Maya |
| Q15 | Pattern, not a text claim | Surya-putra vs Indra-putra: Ram helps Sugriv (Surya) against Vali (Indra); Krishna helps Arjun (Indra) against Karna (Surya) | not started | 1 Short | comparison only: say it is a pattern people notice |
| Q16 | Bhagavata | Jaya-Vijaya ke teen janm: Hiranyaksh/Hiranyakashipu → Ravan/Kumbhakarna → Shishupal/Dantavakra | not started | 1 film | general knowledge; ties to A03 |
| Q17 | Later tradition | Vali ka badla? Jara the hunter and Krishna's end | not started | 1 Short | later tradition: say so; ties to B21; week 48 Short 2 (moved from week 52; replaces the W48 MP Jara angle) |
| Q18 | Tradition | Lakshman agle janm mein Balram: the younger brother becomes the elder | not started | 1 Short | tradition: say so |
| Q19 | Various (popular shloka) | 8 Chiranjeevi: Hanuman, Vibhishan, Parshuram, Ashwatthama, Bali, Vyasa, Kripa, Markandeya, alive in both yugas | not started | 1 film or 2 Shorts | cite the chiranjeevi shloka's source |
| Q20 | Mahabharata, Vana / Puranas | Parshuram ne 21 baar Kshatriya kyun mare? (Kartavirya, Kamdhenu, Jamadagni) | not started | 1 film | general knowledge |
| Q21 | Mahabharata, Shanti | Parshuram ne Karna ko shraap kyun diya? (the insect bite and the lie) | not started | 1 Short | check Shanti parva |
| Q22 | Brahmanda Purana (tradition) | Parshuram aur Ganesh: how Ganesh lost a tusk (Ekadant) | not started | 1 Short | versions differ: say so; RESERVE/2028 (out of week 37, no fit) |
| Q23 | Mahabharata | Ek guru, teen yodha: Parshuram taught Bhishma, Drona and Karna | not started | 1 Short | general knowledge; Bhishma-Parshuram fight already a Short angle in the Amba film (#4 in master plan) |
| Q24 | Mahabharata, Adi | Vidur pichhle janm mein Yamraj the (sage Ani-Mandavya's curse) | not started | 1 Short | check Adi parva |
| Q25 | Mahabharata, Adi | Draupadi ko paanch pati kyun mile? (Shiva's boon from a past life) | not started | 1 Short | check Adi parva |
| Q26 | Ramayana, Bala | Ram ki ek behan thi: Shanta and Rishyashringa | not started | 1 Short | Valmiki calls her Lomapad's daughter; versions differ: say so |
| Q27 | Ramayana, Uttara | Shurpanakha ke pati Vidyujjihva ko Ravan ne hi mara tha | not started | 1 Short | check Uttara; "revenge" angle is later tradition |
| Q28 | Ramayana, Uttara | Ravan Ram se pehle kitni baar haara? (Kartavirya, Vali, Bali in Patal, Nandi/Shiva...) | not started | 1 film | check each defeat's source; Bali in Patal is tradition |
| Q29 | Ramayana, Uttara | Lanka asli mein Kubera ki thi (Pushpak too) | not started | 1 Short | check Uttara |
| Q30 | Mahabharata, Adi + Bhagavata | Mahabharat pehli baar kahan sunai gayi? Parikshit, Takshak and Janamejaya's snake sacrifice | not started | 1 film | general knowledge; Takshak link to Khandava (master plan #17) |
| Q31 | measured search (YouTube) | Urmila ki neend: Lakshman 14 saal kaise nahi soye (later tradition) | not started | 1 Short | N01 [measured] 10/10 outlier; week 25 Short 4 (year-content-2027.md) |
| Q32 | measured search (YouTube) | Trishanku: Vishwamitra ka naya swarg (Bala Kanda; check sarga) | not started | 1 Short | N02 [measured] 1/10 outlier; week 35 Short 4 |
| Q33 | measured search (YouTube) | Pinaka dhanush Mithila kaise pahuncha; Sita ne uthaya (Bala Kanda) | not started | 1 Short | N03 [measured] 4/10 outlier; week 44 Short 3 |
| Q34 | measured search (YouTube) | Ashwatthama ne Krishna se Sudarshan chakra maanga (Sauptika/Drona; check) | not started | 1 Short | N04 [measured] 9/10 outlier (Sudarshan search); week 36 Short 3 |
| Q35 | web search | Sudarshan chakra kahan se bana: Vishvakarma, Shiv ka trishul (versions differ) | not started | 1 Short | N05 [3rd]; week 36 Short 4 |
| Q36 | measured search (YouTube) | Ashwatthama ki mani aur 3000 saal ka shraap (Sauptika; mani part trad) | not started | 1 Short | N06 [measured] 1/10 outlier; RESERVE/2028 (dropped from week 39; same topic as week 42 MP angle) |
| Q37 | measured search (YouTube) | Barbarik ke teen teer (Skanda Purana tradition, not Vyasa) | not started | 1 Short | N07 [measured] 6/10 outlier; week 37 Short 3 (moved from week 50) |
| Q38 | web search | Uttara ke garbh mein Parikshit; Krishna ne Brahmastra se bachaya (Bhagavata 1.8) | not started | 1 Short | N08 [3rd]; week 38 Short 3 |
| Q39 | measured search (YouTube) | Urvashi ka shraap: Arjun ban gaye Brihannala (check parva) | not started | 1 Short | N09 [measured] 2/10 outlier; week 38 Short 4 |
| Q40 | measured search (YouTube) | Mandodari ka vivah Ravan se kaise hua (check Uttara) | not started | 1 Short | N10 [measured, movie-driven spike, noisy]; week 43 Short 3 |
| Q41 | measured search (YouTube) | Hidimba aur Bhim ka vivah (Adi) | not started | 1 Short | N11 [measured] 2/10 outlier; week 26 Short 4 |
| Q42 | measured search (YouTube) | Ghatotkach ka janm (Adi) | not started | 1 Short | N12 [measured] 2/10 outlier; week 14 Short 3 |
| Q43 | web search | Gandiv dhanush kisne diya: Varun, Agni, Brahma (versions differ) | not started | 1 Short | N13 [3rd]; week 17 Short 3 |
| Q44 | web search | Sharanga (Vishnu) vs Pinaka (Shiv): Harivansh / Padma Purana | not started | 1 Short | N14 [3rd]; week 24 Short 3 |
| Q45 | autocomplete | Hanuman ne shadi kyun nahi ki (later tradition) | not started | 1 Short | N15 [autocomplete]; week 19 Short 3 |
| Q46 | autocomplete | Chitrangada aur Arjun, Manipur (Adi) | not started | 1 Short | N16 [autocomplete]; week 51 Short 3 |
| Q47 | autocomplete | Babhruvahan vs Arjun (Ashvamedhika) | not started | 1 Short | N17 [autocomplete]; week 51 Short 4 |
| Q48 | autocomplete | Subhadra ka vivah: Krishna ki chaal (Adi) | not started | 1 Short | N18 [autocomplete]; week 49 Short 4 |
| Q49 | autocomplete | Narakasura vadh: Satyabhama aur Krishna (tradition) | not started | 1 Short | N19 [autocomplete]; week 47 Short 4 |
| Q50 | autocomplete | Jarasandh ka janm: do tukde jode gaye (Sabha) | not started | 1 Short | N20 [autocomplete]; week 20 Short 4 |
| Q51 | autocomplete | Mura daitya aur Krishna (thin demand) | not started | 1 Short | N21 [autocomplete, thin]; week 44 Short 4 |
| Q52 | autocomplete | Garuda aur nagpash: Ram ko kaise chhudaya (Yuddha; check) | not started | 1 Short | N22 [autocomplete + guess]; week 35 Short 3 |
| Q53 | autocomplete | Ulupi aur Arjun (Adi) | not started | 1 Short | N23 [autocomplete]; week 40 Short 3 |
| Q54 | autocomplete | Dhrishtadyumna ka janm: Drupad ka yagna (Adi) | not started | 1 Short | N24 [autocomplete]; week 10 Short 3 |
| Q55 | autocomplete | Satyavati ka vivah: Shantanu ki shart (Adi) | not started | 1 Short | N25 [autocomplete]; week 2 Short 3 |
| Q56 | autocomplete | Ikshvaku vansh: Ram ka pura vansh | not started | 1 Short | N26 [autocomplete]; week 5 Short 4 |
| Q57 | autocomplete | Harishchandra ki kasam, Vishwamitra ki test (tradition; check) | not started | 1 Short | N27 [autocomplete]; week 21 Short 3 |
| Q58 | autocomplete | Kunti ka mantra: 4 devta, Karna ka janm (Adi) | not started | 1 Short | N28 [autocomplete]; week 6 Short 3 |
| Q59 | autocomplete | Shakuni ki haddi ke paasa (later tradition) | not started | 1 Short | N29 [autocomplete]; week 23 Short 3 |
| Q60 | autocomplete | Karna ka kavach-kundal, Indra ka bhes (Vana) | not started | 1 Short | N30 [autocomplete]; week 6 Short 4 |
| Q61 | autocomplete | Dhritarashtra ka janm, Vyas ka vardaan (Adi) | not started | 1 Short | N31 [autocomplete]; week 8 Short 3 |
| Q62 | general knowledge | Vyas ka janm: Satyavati ka pehla bachcha (check) | not started | 1 Short | N32 [guess]; week 2 Short 4 |
| Q63 | autocomplete | Kumbhakarna ka vardaan: Indra ki jagah Nidra (Uttara; check) | not started | 1 Short | N33 [autocomplete]; week 28 Short 3 |
| Q64 | autocomplete | Kumbhakarna aur Vibhishan ka faisla (Yuddha) | not started | 1 Short | N34 [autocomplete]; week 7 Short 4 |
| Q65 | web search | Nahusha: swarg ka raja, sarp bana (Vana, Ajagara) | not started | 1 Short | N35 [3rd]; week 27 Short 3 |
| Q66 | web search | Raja Shibi: baaz aur kabootar (Vana) | not started | 1 Short | N36 [3rd]; week 27 Short 4 |
| Q67 | web search | Ashtavakra aur Janak ki sabha (Vana) | not started | 1 Short | N37 [3rd]; week 46 Short 4 |
| Q68 | web search | Somaka: naraka se mukti (Vana) | not started | 1 Short | N38 [3rd]; week 49 Short 3 |
| Q69 | web search | Daksha yagna: Virabhadra ne Daksha ka sir kaata (Shiva Purana; tradition) | not started | 1 Short | N39 [3rd]; week 24 Short 4 |
| Q70 | general knowledge | Ravan ne Kailash uthaya, Shiv ne ungli se dabaya (Uttara; check) | not started | 1 Short | N40 [guess]; week 1 Short 4 |
| Q71 | general knowledge | Yuyutsu: Kaurav hokar Pandavon ke saath kyun (Udyoga) | not started | 1 Short | N41 [guess]; week 45 Short 4 |
| Q72 | general knowledge | Satyaki aur Bhurishrava: sir kaatne ka gussa (Drona) | not started | 1 Short | N42 [guess]; week 37 Short 4 |
| Q73 | general knowledge | Narayanastra: haath neeche rakhne ka shart (Drona) | not started | 1 Short | N43 [guess]; week 10 Short 4 |
| Q74 | general knowledge | Iravan, Ulupi ka beta (later tradition, Koothandavar) | not started | 1 Short | N44 [guess]; week 33 Short 3 |
| Q75 | general knowledge | Duryodhan ko Chitrasena ne pakda (Vana, Ghosha yatra) | not started | 1 Short | N45 [guess]; week 33 Short 4 |
| Q76 | general knowledge | Gandhari ki aankh par patti (later tradition) | not started | 1 Short | N46 [guess]; week 45 Short 3 |
| Q77 | general knowledge | Gandhari ki do saal ki garbh kahani (Adi) | not started | 1 Short | N47 [guess]; week 8 Short 4 |
| Q78 | general knowledge | Vishwamitra vs Vashishtha: Shabala gai (Bala Kanda) | not started | 1 Short | N48 [guess]; week 9 Short 3 |
| Q79 | general knowledge | Menaka aur Vishwamitra: Shakuntala ki maa (Adi) | not started | 1 Short | N49 [guess]; week 21 Short 4 |
| Q80 | general knowledge | Sita dharti se kaise mili: hal ki nok (Bala Kanda) | not started | 1 Short | N50 [guess]; week 3 Short 3 |
| Q81 | general knowledge | Abhimanyu aur Uttara ka vivah (Virat) | not started | 1 Short | N51 [guess]; week 29 Short 3 |
| Q82 | general knowledge | Madhu aur Lavanasura: Mathura kaise bani (Uttara) | not started | 1 Short | N52 [guess]; week 11 Short 4 |
| Q83 | measured search (YouTube) | Krishna par Syamantak ka chori ka ilzaam (Bhagavata) | not started | 1 Short | N53 [measured, 1 outlier in Jambavan search]; week 47 Short 3 |
| Q84 | general knowledge | Pradyumna: Kamdev ka punarjanm (later tradition) | not started | 1 Short | N54 [guess]; week 42 Short 3 |
| Q85 | general knowledge | Shalva ka vimana, Dwarka par hamla (Vana/Udyoga) | not started | 1 Short | N55 [guess]; week 48 Short 4 |
| Q86 | general knowledge | Bakasur vadh: Ekachakra nagri (Vana/Adi) | not started | 1 Short | N56 [guess]; week 42 Short 4 |
| Q87 | general knowledge | Kaikeyi ne Dashrath ka rath ka pahiya thama (Ayodhya; check) | not started | 1 Short | N57 [guess]; week 25 Short 3 |
| Q88 | general knowledge | Bhim aur Jarasandh ka yuddh (Sabha) | not started | 1 Short | N58 [guess]; RESERVE/2028 (duplicate of week 20 MP Jarasandh) |
| Q89 | general knowledge | Rukmini ka patra: Krishna ko chitthi (Bhagavata 10.52) | not started | 1 Short | N59 [guess]; week 16 Short 4 |
| Q90 | general knowledge | Vrishasena, Karna ka beta | not started | 1 Short | N60 [guess]; week 12 Short 4 |
| Q91 | general knowledge | Bhagadatta ka haathi Supratik | not started | 1 Short | N61 [guess]; week 29 Short 4 |
| Q92 | general knowledge | Hanuman aur Rudra avatar (later tradition) | not started | 1 Short | N62 [guess]; week 18 Short 3 |
| Q93 | general knowledge | Dundubhi-Mayavi: Vali ka pehla jhagda (Kishkindha) | not started | 1 Short | N63 [guess]; week 30 Short 3 |
| Q94 | general knowledge | Mayavi ki guha, Sugriv ka dhokha (Kishkindha) | not started | 1 Short | N64 [guess]; week 34 Short 3 |
| Q95 | general knowledge | Kamdev bhasm: Shiv ka krodh (Puranic tradition) | not started | 1 Short | N65 [guess]; week 46 Short 3 |
| Q96 | general knowledge | Meghnad naam Indrajit kaise pada (Uttara; check) | not started | 1 Short | N66 [guess]; week 32 Short 4 |
| Q97 | general knowledge | Vishrava ke teen bete: Ravan, Kumbhakarna, Vibhishan (Uttara) | not started | 1 Short | N67 [guess]; week 18 Short 4 |
| Q98 | general knowledge | Sagar ke 60000 bete, Kapil muni (Bala Kanda) | not started | 1 Short | N68 [guess]; week 7 Short 3 |
| Q99 | general knowledge | Nikumbhila yagna: Indrajit ka aakhri yagna (Yuddha) | not started | 1 Short | N69 [guess]; week 43 Short 4 |
| Q100 | general knowledge | Bharat aur Gandharva Shailush ka vadh (Uttara) | not started | 1 Short | N70 [guess]; week 5 Short 3 |
| Q101 | general knowledge | Rukmi aur Krishna: Rukmi ki haar (Bhagavata / Sabha) | not started | 1 Short | N71 [guess]; week 31 Short 3 |
| Q102 | general knowledge | Samba aur Durvasa: Musal ka shraap ka sabab (Bhagavata) | not started | 1 Short | N72 [guess]; week 48 Short 3 |
| Q103 | general knowledge | Angad ka janm: Tara aur Vali (Kishkindha) | not started | 1 Short | N73 [guess]; week 41 Short 3 |
| Q104 | general knowledge | Drona ka janm: matke mein, Bharadvaja ka beej (Adi; check) | not started | 1 Short | N74 [guess]; week 39 Short 3 (replaces N06) |
| Q105 | general knowledge | Lakshman ka Shesh roop (later tradition) | not started | 1 Short | N75 [guess]; week 52 Short 4 |
| Q106 | general knowledge | Ahiravan ne Ram aur Lakshman ko Patal le gaya; Hanuman ne chhudaya (later tradition) | not started | 1 Short | N76 [guess]; week 50 Short 4 |
| Q107 | general knowledge | Patal ke 7 dwar: Hanuman ne paar kiye (later tradition) | not started | 1 Short | N77 [guess]; week 50 Short 3 |
| Q108 | general knowledge | Ram ke saath Ayodhya ki praja Sarayu mein gayi (Uttara; check) | not started | 1 Short | N78 [guess]; week 52 Short 3 |

## Lane gaps and notes
- Nothing is `done` yet. This tracker is the starting list. Research adds rows, and no row is dropped.
- Length: a story video is 50 to 100 seconds (PRINCIPLES rule 18). `audit.py` blocks story videos outside that range (owner, 2026-11-03). Normal Shorts keep 20 to 59 seconds.
- Rows that say `sensitive` or `owner decides` wait for the owner before any script is written.
