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
| R15 | Yuddha | Ravan's end | PROMISED, not started | 1 video | NEXT FILM. The Vibhishana film (published 2026-11-17) ends on the public promise "उसका आख़िरी दिन, अगली कहानी में।" / "His last day, in the next story." (line 13.11.2). Film angle: how did Ravana really fall? |
| R16 | Yuddha | Ram Setu: the bridge over the sea (the setu part R13 left out) | OWED, NEXT AFTER THE LONG FILM (owner, 2026-11-19: "Ram setu ki video ... us me reference hai to vo b banani pdegi, next long video k baad"). The referenced Vibhishana film (#50, public 2026-11-19) and the Ram Setu video share the same story line. | 1 film (+ Shorts) | Owner asked 2026-11-19 |
| R16 | Yuddha | Sita's fire test (agni pariksha) | in build | 1 video | queued as 30-sita-agni-pariksha (owner approved 2026-11-03) |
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
| B05 | Ramayana, Yuddha | Kumbhakarna's waking and his end | not started | 1 video | general knowledge |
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

## Lane gaps and notes
- Nothing is `done` yet. This tracker is the starting list. Research adds rows, and no row is dropped.
- Length: a story video is 50 to 100 seconds (PRINCIPLES rule 18). `audit.py` blocks story videos outside that range (owner, 2026-11-03). Normal Shorts keep 20 to 59 seconds.
- Rows that say `sensitive` or `owner decides` wait for the owner before any script is written.
