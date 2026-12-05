# Ek saal ka content plan: Dec 2026 se Nov 2027 (films + Shorts)

Owner ask (2026-12-03): "aur b online topics dundho! jo ki timeline k sath mai bethe and unko saabko daalo, muje agle 1 saal taak ka content chaeiye!"
Roman Hinglish, verdict pehle.

## Verdict
- **78 naye topics mile** (N01-N78). 76 table mein hain, 2 reserve mein (N06, N58). Tracker mein yeh Q31-Q108 hain (N01 = Q31, N78 = Q108). Q01-Q30 pehle se the.
- **208 Short slots bhare** (52 hafte x 4). 104 master plan ke angle hain, 28 Q rows, 76 naye N topics. Q11 aur Q22 reserve mein gaye. Har Short cell mein ek code hai: `(MP)`, `[Qxx]`, `[Nxx]`.
- **Top 5 naye finds (proof):**
  1. Urmila ki neend: Lakshman 14 saal kaise nahi soye. [measured] Search mein top 10 mein 10 outlier, top video 46.6 lakh views (Dhruv Animates). Hamare chhote channel ke liye sabse accha signal.
  2. Barbarik ke teen teer (Khatu Shyam ki kahani). [measured] Top 10 mein 6 outlier, top 5.6 lakh views (KATHAINK, 6K subs).
  3. Ashwatthama ne Krishna se Sudarshan chakra maanga. [measured] Top 10 mein 9 outlier, ek video 34K views 129 subs (267x).
  4. Pinaka dhanush Mithila kaise pahuncha. [measured] Top 10 mein 4 outlier, ek video 29K views 65 subs (459x).
  5. Trishanku: Vishwamitra ka naya swarg. [measured] 1 outlier (32K views, 64 subs, 506x). Kam data, lekin signal saaf.
- **Ek warning:** Mandodari ka vivah wali search mein 10/10 outlier aaye, lekin zyadatar titles 2026 ki ek Ramayana movie ke clip hain (Yash, Kajal). Yeh movie ka hype hai, kahani ki demand nahi. Isliye ise top 5 mein nahi rakha.
- **Honest limit:** 73 mein se sirf kuch ke paas search number hain. Baaki [guess] ya [3rd] hain. Nobody can predict viral. Yeh proof-based bet hai, guarantee nahi.

## How it was built
1. **Autocomplete (free, `[measured]`):** ~80 seed phrases (Hinglish/Hindi) on YouTube suggest API. ~64 seeds ne suggestions diye, 16 khaali rahe.
2. **YouTube Data API (`[measured]`):** 12 searches (budget 12 of 100) on the strongest new topics, `--days 30`. Hamare tool ne top 10 rows print kiye, isliye outlier count "top 10 mein" hai, poore 50 mein nahi. Median nahi nikala.
3. **Web (`[3rd]`):** 6 web searches (Sudarshan/Pinaka/Gandiva, Vana Parva upakhyanas, Uttara Kanda, Jambavan, Parikshit-Brahmastra, Shiva Purana/Daksha). Facts ko kisi edition se check nahi kiya.
4. **General knowledge (`[guess]`):** baaki topics. Edition check baaki hai.
5. Master plan ke 52 films fix hain. Kisi film ko nahi chhoda. Har week ke 4 Shorts us week ki film se judte hain (same character ya same moment, kuch loose ties bhi hain, neeche "Kya verify nahi hua" mein).
6. Festival Shorts master plan ki table se hain. Woh week ke 4 Shorts ke upar extra hain.

## 52-week table

Column notes: `(MP)` = master plan ka angle (pehle se tha). `[Qxx]` = tracker Q row. `[Nxx]` = naya topic (list neeche). `(trad)` = later tradition, Valmiki/Vyasa mein nahi.

| # | Date (Sat) | Film (master plan, unchanged) | Short 1 | Short 2 | Short 3 | Short 4 | Festival Short (extra) |
|---|---|---|---|---|---|---|---|
| 1 | 5 Dec 2026 | Ravana Was Cursed Five Times | Nalakubara ka shraap (MP) | Vedavati (MP) | Nandi aur vanar (MP) | Ravan ne Kailash uthaya [N40] | Vivah Panchami (approved) |
| 2 | 12 Dec | The Vow That Made Him Bhishma | Ganga ne 7 bete kyun bahaye (MP) | Ichha mrityu ka vardaan (MP) | Satyavati ka vivah: Shantanu ki shart [N25] | Vyas ka janm [N32] | Gita Jayanti (approved) |
| 3 | 19 Dec | Why Sita Walked Into Fire | Agni dev ne Sita ko lautaya (MP) | Ram ke kathor shabd kyun (MP) | Sita dharti se kaise mili: hal ki nok [N50] | Hanuman ne Ravan ko khud kyun nahi mara? [Q02] | - |
| 4 | 26 Dec | The Woman Who Swore Bhishma's Death | Bhishma vs Parashurama (MP) | Amba ki agni (MP) | Ek guru, teen yodha: Parshuram ne Bhishma, Drona, Karna ko sikhaya [Q23] | Parshuram ne Karna ko shraap kyun diya? [Q21] | Makar Sankranti / Bhishma Shorts (Dec 31-Jan 7) |
| 5 | 2 Jan 2027 | The Brother Who Waited 14 Years | Bharat ki kasam (MP) | Hanuman Nandigram pahunche (MP) | Bharat aur Gandharva Shailush ka vadh (trad) [N70] | Ikshvaku vansh: Ram ka pura vansh [N26] | - |
| 6 | 9 Jan | The Baby Kunti Gave to the River | Durvasa ka mantra (MP) | Kavach-kundal ke saath janm (MP) | Kunti ka mantra: 4 devta [N28] | Karna kavach-kundal, Indra ka bhes [N30] | - |
| 7 | 16 Jan | The Day Ram Became King | Sita ka haar aur Hanuman (MP, trad) | Sugriva-Vibhishana ki vidaai (MP) | Sagar ke 60000 bete, Kapil muni [N68] | Kumbhakarna aur Vibhishan ka faisla [N34] | - |
| 8 | 23 Jan | The Curse That Killed a King | Hiran bane rishi (MP) | Madri (MP) | Dhritarashtra ka janm, Vyas ka vardaan [N31] | Gandhari ki do saal ki garbh kahani [N47] | - |
| 9 | 30 Jan | Why Ram Sent Sita Away | Lakshman ka sabse kathin kaam (MP) | Valmiki ashram (MP) | Vishwamitra vs Vashishtha: Shabala gai [N48] | Lanka asli mein Kubera ki thi [Q29] | - |
| 10 | 6 Feb | The Thumb Asked as Fees | Drona-Drupad ki dosti (MP) | Chidiya ki aankh (MP) | Dhrishtadyumna ka janm: Drupad ka yagna [N24] | Narayanastra: haath neeche rakho [N43] | - |
| 11 | 13 Feb | The Night the Twins Were Born | Usi raat Shatrughna ashram mein (MP) | Lavanasura ka trishul (MP) | Ram ki behan Shanta aur Rishyasringa [Q26] | Madhu aur Lavanasura: Mathura kaise bani [N52] | Mahashivratri (Feb 20-27) |
| 12 | 20 Feb | The Question That Made Karna a King | Kripa ka sawal (MP) | Duryodhan ki dosti (MP) | Karna ne chaar Pandavon ko zinda kyun chhoda? [Q07] | Vrishasena, Karna ka beta [N60] | - |
| 13 | 27 Feb | Two Boys Sang Ram's Story to Ram | Ghoda kisne roka (MP, trad) | Ram ne pehchana (MP) | Hanuman Arjun ke dhwaj par kyun? (trad) [Q13] | Chiranjeevi: 8 log jo dono yugon mein zinda hain [Q19] | - |
| 14 | 6 Mar | The Palace Built to Burn | Vidura ka gupt sandesh (MP) | Ghatotkach (MP) | Ghatotkach ka janm: Bhim aur Hidimba [N12] | Ghatotkach mara to Krishna khush kyun? [Q08] | Holi (Prahlad) |
| 15 | 13 Mar | The Day the Earth Took Sita Back | Sita ki aakhri kasam (MP) | Ram ka gussa (MP) | Ravan ki haar kitni baar: Kartavirya, Vali, Bali [Q28] | Surya-putra vs Indra-putra: ek pattern [Q15] | - |
| 16 | 20 Mar | The Fish Eye in the Water | Karna ko roka gaya (MP) | Brahmin vesh mein Arjun (MP) | Draupadi paanch pati kyun? Shiv ka vardaan [Q25] | Rukmini ka patra [N59] | - |
| 17 | 27 Mar | The Forest Fire That Built a Palace | Maya danav ki jaan bachi (MP) | Takshak ka badla shuru (MP) | Gandiv kisne diya: Varun, Agni, Brahma [N13] | Janamejaya ke saamne Mahabharat pehli baar kahan sunai gayi? [Q30] | - |
| 18 | 3 Apr | The Kheer That Gave Four Sons | Charon bhaiyon mein antar (MP) | Devta vanar bane (MP) | Hanuman aur Rudra avatar (trad) [N62] | Vishrava ke teen bete: Ravan, Kumbhakarna, Vibhishan [N67] | Ram Navami = film #18 |
| 19 | 10 Apr | The Child Who Tried to Eat the Sun | Vajra se Hanuman naam (MP) | Shakti bhoolne ka shraap (MP) | Hanuman ne shadi kyun nahi ki? (trad) [N15] | Jambavan ne Krishna se 28 din yuddh kyun kiya? [Q12] | Hanuman Jayanti = film #19 |
| 20 | 17 Apr | The 100th Insult | Krishna ka vachan (MP) | Jarasandh vadh (MP) | Jaya-Vijaya ke teen janm [Q16] | Jarasandh ka janm: do tukde [N20] | - |
| 21 | 24 Apr | The Stone That Was a Woman | Ram ka pehla yuddh (MP) | Ahalya ka shraap (MP) | Harishchandra ki kasam, Vishwamitra ki test (trad) [N27] | Menaka aur Vishwamitra: Shakuntala ki maa [N49] | Sita Navami (Sita ka naam kaise pada, trad) |
| 22 | 1 May | The Bow No King Could Lift | Lakshman-Parashurama (MP) | Janak ki shart (MP) | Parshuram ne Ravan ko kyun nahi mara? [Q01] | Parshuram ne 21 baar Kshatriya kyun mare? [Q20] | Parashurama Jayanti = film #22 |
| 23 | 8 May | The Game That Lost a Queen | Vikarna akela bola (MP) | Teesra vardaan (MP) | Shakuni ki haddi ke paasa (trad) [N29] | Bhishma ne cheer-haran kyun nahi roka? [Q05] | Narasimha (Shorts) |
| 24 | 15 May | When Arjun Fought Shiva Unknowingly | Gandiv kaam nahi aaya (MP) | Urvashi ka shraap (MP) | Sharanga vs Pinaka: Vishnu aur Shiv ke dhanush [N14] | Daksha yagna: Virabhadra ne Daksha ka sir kaata (3rd) [N39] | Vat Savitri (Shorts) |
| 25 | 22 May | Two Boons That Emptied Ayodhya | Manthara (MP) | Kevat ne pair dhoye (MP) | Dashrath ka rath ka pahiya: Kaikeyi ne bachaya [N57] | Urmila ki neend: Lakshman 14 saal kaise nahi soye (trad) [N01] | - |
| 26 | 29 May | The Old Monkey Bhima Couldn't Move | Saugandhika phool (MP) | Hanuman Arjun ke dhwaj par (MP) | Brihadbal, Kosala ka aakhri yodha [Q10] | Hidimba aur Bhim ka vivah [N11] | - |
| 27 | 5 Jun | Answer or Die | "Sabse bada ashcharya" (MP) | Nakul ko kyun maanga (MP) | Nahusha: swarg ka raja, sarp bana (3rd) [N35] | Raja Shibi: baaz aur kabootar (3rd) [N36] | Ganga Dussehra (Ganga = Bhishma ki maa) |
| 28 | 12 Jun | The Arrow Dashrath Shot in the Dark | Shravan ke maa-baap ka shraap (MP) | Aakhri raat (MP) | Kumbhakarna ka vardaan [N33] | Lakshman agle janm mein Balram (trad) [Q18] | - |
| 29 | 19 Jun | The Cook Who Killed a Commander | Sairandhri (MP) | Brihannala (MP) | Abhimanyu aur Uttara ka vivah [N51] | Bhagadatta ka haathi Supratik [N61] | - |
| 30 | 26 Jun | A King Who Ruled With Sandals | Chitrakoot (MP) | Nandigram (MP) | Dundubhi-Mayavi: Vali ka pehla jhagda [N63] | Mayasur: Mandodari ke pita aur Pandavon ki sabha ke nirmaata? [Q14] | Guru Purnima (Vyasa) |
| 31 | 3 Jul | Five Villages. That Was All. | Sabha mein vishwaroop (MP) | Arjun ne Krishna maanga (MP) | Rukmi aur Krishna [N71] | Krishna ne Abhimanyu kyun nahi bachaya? [Q06] | - |
| 32 | 10 Jul | The Insult That Started a War | Khar-Dushan (MP) | Ravana tak khabar (MP) | Shurpanakha ke pati ko Ravan ne mara [Q27] | Meghnad naam Indrajit kaise pada [N66] | - |
| 33 | 17 Jul | The Mother Who Came Too Late | Do vachan (MP) | Krishna ka offer (MP) | Iravan, Ulupi ka beta (trad) [N44] | Duryodhan ko Chitrasena ne pakda [N45] | Kumbh / Samudra Manthan; Nag Panchami |
| 34 | 24 Jul | The Deer That Was Not a Deer | Maricha (MP) | Jatayu ka yuddh (MP) | Mayavi ki guha, Sugriv ka dhokha [N64] | Vali ne Ravan ko chhup kar kyun mara? [Q03] | - |
| 35 | 31 Jul | The Old Woman Who Waited for Ram | Ber (trad) (MP) | Hanuman brahmin vesh mein (MP) | Garuda aur nagpash [N22] | Trishanku: Vishwamitra ka naya swarg [N02] | - |
| 36 | 7 Aug | Why Arjun Dropped His Bow | Vishwaroop (MP) | Sanjay ki drishti (MP) | Ashwatthama ne Sudarshan Krishna se maanga [N04] | Sudarshan chakra kahan se bana (3rd) [N05] | Raksha Bandhan (Draupadi); Janmashtami |
| 37 | 14 Aug | How Bhishma Told Them to Kill Him | Teeron ki shaiyya (MP) | Uttarayan ka intezaar (MP) | Barbarik ke teen teer: sab yodha kaise dikhe (trad) [N07] | Satyaki aur Bhurishrava [N42] | - |
| 38 | 21 Aug | Six Doors In, None Out | Garbh mein seekha (MP) | Arjun ki pratigya (MP) | Uttara ke garbh mein Parikshit, Krishna ne bachaya (3rd) [N08] | Urvashi ka shraap, Arjun Brihannala [N09] | Ganesh Chaturthi (Ganesh ne Mahabharat likha, trad) |
| 39 | 28 Aug | The Half-Truth That Killed a Guru | Yudhishthir ka rath zameen par (MP) | Bhim ne haathi maara (MP) | Drona ka janm: matke mein, Bharadvaja ka beej [N74] | Vidur pichhle janm mein Yamraj [Q24] | - |
| 40 | 4 Sep | Karna's Last Day | Rath ka pahiya (MP) | Swarg mein sona, khaana nahi (MP, trad) | Ulupi aur Arjun [N23] | Barbarik ka sheesh: Krishna ne kyun maanga? (trad) [Q09] | Pitru Paksha = film #40 |
| 41 | 11 Sep | The Arrow From Behind the Tree | Vali ka vardaan (MP) | Tara ki baat (MP) | Angad ka janm: Tara aur Vali [N73] | Vali-Ravan: chaar samudra, phir bhi Vali mara? [Q04] | - |
| 42 | 18 Sep | The Night After the War | Gada yuddh (MP) | Ashwatthama ki mani (MP) | Pradyumna: Kamdev ka punarjanm (trad) [N54] | Bakasur vadh: Ekachakra nagri [N56] | Navratri (Mahishasur) |
| 43 | 25 Sep | The Day Vali Trapped Ravana | Chaar samudra (MP) | Ravana ki dosti (MP) | Mandodari ka vivah [N10] | Indrajit ka Nikumbhila yagna [N69] | Dussehra (films #43, #44) |
| 44 | 2 Oct | One Leap Across the Ocean | Sampati ke jale pankh (MP) | Surasa (MP) | Pinaka dhanush Mithila mein [N03] | Mura daitya [N21] | Dussehra (film #54 dobara) |
| 45 | 9 Oct | The Mother Who Cursed God | Patti ke neeche se nazar (MP) | Krishna ne shraap maana (MP) | Gandhari ki aankh ki patti (trad) [N46] | Yuyutsu: Kaurav hokar Pandavon ke saath [N41] | Valmiki Jayanti (Valmiki kaun the) |
| 46 | 16 Oct | The Tail That Burned Lanka | Mudrika (MP) | Akshay Kumar ka vadh (MP) | Kamdev bhasm, Shiv ka krodh (trad) [N65] | Ashtavakra aur Janak (3rd) [N37] | Diwali (Ram ki wapsi, deepon ki kahani) |
| 47 | 23 Oct | The Foot No One Could Move | Angad ka sandesh (MP) | Pair wali baat Tulsidas se (MP) | Krishna par Syamantak ka ilzaam [N53] | Narakasura vadh: Satyabhama [N19] | Chhath (Karna-Surya) |
| 48 | 30 Oct | The Arrow That Hit Krishna's Foot | Musal ka shraap (MP) | Jara shikari aur Krishna ka end (trad) [Q17] | Samba aur Durvasa [N72] | Shalva ka vimana [N55] | Tulsi Vivah (Vrinda) |
| 49 | 6 Nov | He Brought the Whole Mountain | Kalanemi (MP) | Bharat ka baan (MP) | Somaka: naraka se mukti (3rd) [N38] | Subhadra ka vivah [N18] | Dev Deepawali (Tripurasur) |
| 50 | 13 Nov | Hanuman in the Underworld | Panchmukhi (MP) | Makardhwaj (MP) | Patal ke 7 dwar: Hanuman ne paar kiye (trad) [N77] | Ahiravan ne Ram aur Lakshman ko Patal le gaya; Hanuman ne chhudaya (trad) [N76] | - |
| 51 | 20 Nov | The Dog That Walked to Heaven | Draupadi pehle giri (MP) | Yudhishthir ne swarg thukraya (MP) | Chitrangada aur Arjun, Manipur [N16] | Babhruvahan vs Arjun [N17] | - |
| 52 | 27 Nov | The Last Day of Ram's Story | Kaal aur Durvasa (MP) | Sarayu tat (MP) | Ram ke saath Ayodhya ki praja Sarayu mein gayi (Uttara; check) [N78] | Lakshman ka Shesh roop (trad) [N75] | - |

Count: 52 weeks x 4 Short cells = 208. MP cells: 104. Q cells: 28. N cells: 76.

## Festival Shorts (master plan festival table, topic chuna)

Yeh extra Shorts hain, week ke 4 ke upar. Topic master plan ke angle se hi liya hai, dupes check kiye.

| Festival (date) | Week | Topic picked |
|---|---|---|
| Vivah Panchami (14 Dec 2026) | 1 | Ram-Sita vivah ka swayamvar (approved) |
| Gita Jayanti (20 Dec 2026) | 2 | Gita ka pehla shloka (approved) |
| Makar Sankranti / Bhishma (14-15 Jan; Bhishma Ashtami 14 Feb) | 4 | Bhishma ne uttarayan kyun chuna (note: W37 MP se milta hai, dekhna) |
| Maha Shivratri (6 Mar 2027) | 11 | Anant stambh: Brahma-Vishnu Shiv ka ant nahi dhoondh paaye (Linga Purana) |
| Holi (21-23 Mar) | 14 | Prahlad aur Holika |
| Sita Navami (14 May) | 21 | Sita ka naam kaise pada (trad) |
| Narasimha (18 May) | 23 | Narasimha avatar, Prahlad ki rakhsha |
| Vat Savitri (4 Jun) | 24 | Savitri aur Satyavan (Vana Parva) |
| Ganga Dussehra (13 Jun) | 27 | Ganga ka utarna: Bhagirath ki tapasya |
| Guru Purnima (18 Jul) | 30 | Vyasa ki pehli kahani (Parashar, Satyavati) |
| Kumbh / Samudra Manthan (2 Aug, news) | 33 | Samudra manthan: Amrit aur Vish |
| Nag Panchami (6 Aug) | 33 | Kaliya naag aur Krishna |
| Raksha Bandhan (17 Aug) | 36 | Draupadi aur Krishna: cheer ka vardaan |
| Janmashtami (25 Aug) | 36 | Krishna ka janm, Kansa ki jail |
| Ganesh Chaturthi (4 Sep) | 38 | Ganesh ne Mahabharat likha (trad) |
| Navratri (30 Sep) | 42 | Mahishasur vadh (Markandeya Purana) |
| Dussehra (9 Oct) | 44 | Film #54 (Ravan ka ant) dobara, Shorts |
| Valmiki Jayanti (15 Oct) | 45 | Valmiki kaun the |
| Diwali (29 Oct) | 46 | Ram ki wapsi, deepon ki kahani |
| Chhath (4 Nov) | 47 | Karna aur Surya |
| Tulsi Vivah (11 Nov) | 48 | Tulsi (Vrinda) ki katha (Puranic) |
| Dev Deepawali (14 Nov) | 49 | Tripurasur vadh (Puranic) |

Festivals jo film hain (Ram Navami #18, Hanuman Jayanti #19, Parashurama Jayanti #22, Pitru Paksha #40, Dussehra #43-44) un ke liye koi extra Short nahi.

## Search proof (measured, 2026-12-03)

Quota: 12 of 100 search calls used today (Pacific date). Median nahi nikala. Outlier = views >= 20x subscribers and >= 5,000 views (tool ka rule). Count sirf top 10 rows (by views) par hai.

| search | median | outliers (top 10) | top video |
|---|---|---|---|
| urmila ki kahani | not computed | 10 of 10 | 46.6 lakh views (Dhruv Animates, 9K subs) |
| mandodari vivah ravan | not computed | 10 of 10 (movie-driven, noisy) | 11.8 lakh (Yuga Atlas, 1.7K subs) |
| sudarshan chakra ki kahani | not computed | 9 of 10 | 10.3 lakh (Anant Katha, 9.3K subs) |
| barbarik kaun tha | not computed | 6 of 10 | 5.6 lakh (KATHAINK, 6K subs) |
| jambavan krishna yuddh | not computed | 4 of 10 | 29.4 lakh (DS Narrative English, 94.8K subs) |
| pinaka dhanush kahani | not computed | 4 of 10 | 58,428 (RUDRA CHAKRA, 241 subs) |
| trishanku ki kahani | not computed | 1 of 10 | 2.5K (top flagged 32K at 64 subs, neonic) |
| vishwamitra trishanku | not computed | 3 of 10 | 1.16 lakh (Parth official, 1.6K subs) |
| arjun urvashi shraap | not computed | 2 of 10 | 34K (animotalez, 334 subs) |
| ghatotkach janm | not computed | 2 of 10 | 34.6K (Krishna Vani channel, 1.5K subs) |
| hidimba kaun thi | not computed | 2 of 10 | 66.7K (Sanatan Kathaye, 7.8K subs, 8.6x, not outlier) |
| ashwatthama mani | not computed | 1 of 10 | 22K (HIDDEN WORLD, 250 subs) |

Autocomplete (YouTube suggest, hl=hi): ~80 seeds, ~64 ne suggestions diye. Kaam ke: urmila ki kahani, trishanku ki kahani, pinaka dhanush story, sudarshan chakra ki kahani, barbarik kaun tha, ghatotkach ka janm, hidimba kaun thi, mandodari vivah ravan, kartavirya arjuna, karn ka kavach kundal, chitrangada arjun, subhadra ka vivah, narakasura vadh, jarasandh ka janm, garud ki kahani, ikshvaku vansh, raja harishchandra ki kahani, bhagirath ganga, shakuni ki kahani, dhritarashtra ka janm, kumbhkaran ka vardaan, hanuman ne shadi kyun nahi ki, gandhari ka shrap, kunti mantra, mura daitya, dhrishtadyumna ka janm, satyavati ka vivah, ghatotkach kaun the, sugriv ki kahani, vibhishan ki kahani.
Khaali (no suggestions): ravan ke das sir kyun, arjun ka shraap, bhishma ka shraap, vishwamitra ki pratigya, shiv dhanush kisne banaya, drona ka janm, kuru vansh ki kahani, nahusha swarg, maharaj bali patal, jamadagni ka yagna, lakshman ki neend, jambavan kaun the.

## New topics list (N01-N73)

Tracker mein yeh Q31-Q103. Evidence: `[measured]` = YouTube search ya autocomplete, `[3rd]` = web page, `[guess]` = general knowledge, edition check nahi hua. `(trad)` = later tradition.

| N | Tracker | Topic (our words) | Source / book | Evidence | Week |
|---|---|---|---|---|---|
| N01 | Q31 | Urmila ki neend: Lakshman 14 saal kaise nahi soye (trad) | Adhyatma / later Ramayana tradition | [measured] 10/10 outlier | 25 S4 |
| N02 | Q32 | Trishanku: Vishwamitra ka naya swarg | Valmiki Bala Kanda (check sarga) | [measured] 1/10 outlier | 35 S4 |
| N03 | Q33 | Pinaka dhanush Mithila kaise pahuncha, Sita ne uthaya | Valmiki Bala Kanda | [measured] 4/10 outlier | 44 S3 |
| N04 | Q34 | Ashwatthama ne Krishna se Sudarshan chakra maanga | Mahabharata Sauptika/Drona (check) | [measured] 9/10 outlier (Sudarshan search) | 36 S3 |
| N05 | Q35 | Sudarshan chakra kahan se bana: Vishvakarma, Shiv ka trishul | Puranic (versions differ) | [3rd] web | 36 S4 |
| N06 | Q36 | Ashwatthama ki mani aur 3000 saal ka shraap | Mahabharata Sauptika (check); mani part trad | [measured] 1/10 outlier | RESERVE/2028 (dup of W42 MP) |
| N07 | Q37 | Barbarik ke teen teer: sab yodha kaise dikhe (trad) | Skanda Purana tradition, NOT Vyasa | [measured] 6/10 outlier | 37 S3 |
| N08 | Q38 | Uttara ke garbh mein Parikshit, Krishna ne Brahmastra se bachaya | Bhagavata 1.8 (per web) | [3rd] | 38 S3 |
| N09 | Q39 | Urvashi ka shraap, Arjun ban gaye Brihannala | Mahabharata (check parva) | [measured] 2/10 outlier | 38 S4 |
| N10 | Q40 | Mandodari ka vivah Ravan se kaise hua | Uttara/ later (check) | [measured] but movie-driven spike | 43 S3 |
| N11 | Q41 | Hidimba aur Bhim ka vivah | Mahabharata Adi | [measured] 2/10 outlier | 26 S4 |
| N12 | Q42 | Ghatotkach ka janm | Mahabharata Adi | [measured] 2/10 outlier | 14 S3 |
| N13 | Q43 | Gandiv dhanush kisne diya: Varun, Agni, ya Brahma (versions differ) | Mahabharata Adi/Khandava (3rd) | [3rd] | 17 S3 |
| N14 | Q44 | Sharanga (Vishnu) vs Pinaka (Shiv) dhanush ka yuddh | Harivansh / Padma Purana (3rd) | [3rd] | 24 S3 |
| N15 | Q45 | Hanuman ne shadi kyun nahi ki (trad) | later tradition | [measured autocomplete] | 19 S3 |
| N16 | Q46 | Chitrangada aur Arjun, Manipur | Mahabharata Adi | [measured autocomplete] | 51 S3 |
| N17 | Q47 | Babhruvahan vs Arjun: beta ne baap ko hraya | Mahabharata Ashvamedhika | [measured autocomplete] | 51 S4 |
| N18 | Q48 | Subhadra ka vivah: Krishna ki chaal | Mahabharata Adi | [measured autocomplete] | 49 S4 |
| N19 | Q49 | Narakasura vadh: Satyabhama aur Krishna | Bhagavata/Vishnu (tradition for Satyabhama) | [measured autocomplete] | 47 S4 |
| N20 | Q50 | Jarasandh ka janm: do tukde jode gaye | Mahabharata Sabha | [measured autocomplete] | 20 S4 |
| N21 | Q51 | Mura daitya aur Krishna (thin) | Bhagavata/ later | [measured autocomplete, thin] | 44 S4 |
| N22 | Q52 | Garuda aur nagpash: Ram ko kaise chhudaya | Ramayana Yuddha (check) | [measured autocomplete] + [guess] | 35 S3 |
| N23 | Q53 | Ulupi aur Arjun: naag kanya ka prem | Mahabharata Adi | [measured autocomplete] | 40 S3 |
| N24 | Q54 | Dhrishtadyumna ka janm: Drupad ka yagna | Mahabharata Adi | [measured autocomplete] | 10 S3 |
| N25 | Q55 | Satyavati ka vivah: Shantanu ki shart | Mahabharata Adi | [measured autocomplete] | 2 S3 |
| N26 | Q56 | Ikshvaku vansh: Ram ka pura vansh | Ramayana Bala Kanda and others | [measured autocomplete] | 5 S4 |
| N27 | Q57 | Harishchandra ki kasam, Vishwamitra ki test (trad) | Markandeya / Bhagavata (check) | [measured autocomplete] | 21 S3 |
| N28 | Q58 | Kunti ka mantra: 4 devta, Karna ka janm | Mahabharata Adi | [measured autocomplete] | 6 S3 |
| N29 | Q59 | Shakuni ki haddi ke paasa (trad) | later tradition | [measured autocomplete] | 23 S3 |
| N30 | Q60 | Karna ka kavach-kundal, Indra ka bhes | Mahabharata Vana | [measured autocomplete] | 6 S4 |
| N31 | Q61 | Dhritarashtra ka janm, Vyas ka vardaan | Mahabharata Adi | [measured autocomplete] | 8 S3 |
| N32 | Q62 | Vyas ka janm: Satyavati ka pehla bachcha | Mahabharata Adi (check) | [guess] | 2 S4 |
| N33 | Q63 | Kumbhakarna ka vardaan: Indra ki jagah Nidra | Ramayana Uttara (check) | [measured autocomplete] | 28 S3 |
| N34 | Q64 | Kumbhakarna aur Vibhishan ka faisla | Ramayana Yuddha | [measured autocomplete] | 7 S4 |
| N35 | Q65 | Nahusha: swarg ka raja, sarp bana | Mahabharata Vana (Ajagara) | [3rd] | 27 S3 |
| N36 | Q66 | Raja Shibi: baaz aur kabootar | Mahabharata Vana | [3rd] | 27 S4 |
| N37 | Q67 | Ashtavakra aur Janak ki sabha | Mahabharata Vana | [3rd] | 46 S4 |
| N38 | Q68 | Somaka: naraka se mukti | Mahabharata Vana | [3rd] | 49 S3 |
| N39 | Q69 | Daksha yagna: Virabhadra ne Daksha ka sir kaata | Shiva Purana (tradition) | [3rd] | 24 S4 |
| N40 | Q70 | Ravan ne Kailash uthaya, Shiv ne ungli se dabaya | Ramayana Uttara (check) | [guess] | 1 S4 |
| N41 | Q71 | Yuyutsu: Kaurav hokar Pandavon ke saath kyun | Mahabharata Udyoga/Bhishma | [guess] | 45 S4 |
| N42 | Q72 | Satyaki aur Bhurishrava: sir kaatne ka gussa | Mahabharata Drona | [guess] | 37 S4 |
| N43 | Q73 | Narayanastra: haath neeche rakhne ka shart | Mahabharata Drona | [guess] | 10 S4 |
| N44 | Q74 | Iravan, Ulupi ka beta, Kali ka bali (trad) | Mahabharata Bhishma; Koothandavar tradition | [guess] | 33 S3 |
| N45 | Q75 | Duryodhan ko Chitrasena ne pakda, Arjun ne chhuda diya | Mahabharata Vana (Ghosha yatra) | [guess] | 33 S4 |
| N46 | Q76 | Gandhari ki aankh par patti kyun (trad) | later tradition | [guess] | 45 S3 |
| N47 | Q77 | Gandhari ki do saal ki garbh kahani | Mahabharata Adi | [guess] | 8 S4 |
| N48 | Q78 | Vishwamitra vs Vashishtha: Shabala gai ka yuddh | Valmiki Bala Kanda | [guess] | 9 S3 |
| N49 | Q79 | Menaka aur Vishwamitra: Shakuntala ki maa | Mahabharata Adi | [guess] | 21 S4 |
| N50 | Q80 | Sita dharti se kaise mili: hal ki nok | Valmiki Bala Kanda | [guess] | 3 S3 |
| N51 | Q81 | Abhimanyu aur Uttara ka vivah | Mahabharata Virat | [guess] | 29 S3 |
| N52 | Q82 | Madhu aur Lavanasura: Mathura kaise bani | Valmiki Uttara | [guess] | 11 S4 |
| N53 | Q83 | Krishna par Syamantak ka chori ka ilzaam | Bhagavata | [measured] (Jambavan search mein 1 outlier) | 47 S3 |
| N54 | Q84 | Pradyumna: Kamdev ka punarjanm (trad) | Bhagavata 10.55 (check) | [guess] | 42 S3 |
| N55 | Q85 | Shalva ka vimana, Dwarka par hamla | Mahabharata Vana/Udyoga | [guess] | 48 S4 |
| N56 | Q86 | Bakasur vadh: Ekachakra nagri | Mahabharata Vana/Adi | [guess] | 42 S4 |
| N57 | Q87 | Kaikeyi ne Dashrath ka rath ka pahiya thama | Ayodhya Kanda (check) | [guess] | 25 S3 |
| N58 | Q88 | Bhim aur Jarasandh ka yuddh | Mahabharata Sabha | [guess] | RESERVE/2028 (dup of W20 MP) |
| N59 | Q89 | Rukmini ka patra: Krishna ko chitthi | Bhagavata 10.52 | [guess] | 16 S4 |
| N60 | Q90 | Vrishasena, Karna ka beta | Mahabharata Drona/Karna | [guess] | 12 S4 |
| N61 | Q91 | Bhagadatta ka haathi Supratik | Mahabharata Sabha/Drona | [guess] | 29 S4 |
| N62 | Q92 | Hanuman aur Rudra avatar (trad) | later tradition | [guess] | 18 S3 |
| N63 | Q93 | Dundubhi-Mayavi: Vali ka pehla jhagda | Valmiki Kishkindha | [guess] | 30 S3 |
| N64 | Q94 | Mayavi ki guha, Sugriv ka dhokha | Valmiki Kishkindha | [guess] | 34 S3 |
| N65 | Q95 | Kamdev bhasm: Shiv ka krodh (trad) | Puranic tradition | [guess] | 46 S3 |
| N66 | Q96 | Meghnad naam Indrajit kaise pada | Valmiki Uttara (check) | [guess] | 32 S4 |
| N67 | Q97 | Vishrava ke teen bete: Ravan, Kumbhakarna, Vibhishan | Valmiki Uttara | [guess] | 18 S4 |
| N68 | Q98 | Sagar ke 60000 bete, Kapil muni | Valmiki Bala Kanda | [guess] | 7 S3 |
| N69 | Q99 | Nikumbhila yagna: Indrajit ka aakhri yagna | Valmiki Yuddha | [guess] | 43 S4 |
| N70 | Q100 | Bharat aur Gandharva Shailush ka vadh | Valmiki Uttara | [guess] | 5 S3 |
| N71 | Q101 | Rukmi aur Krishna: Rukmi ki haar | Bhagavata/Mahabharata Sabha | [guess] | 31 S3 |
| N72 | Q102 | Samba aur Durvasa: Musal ka shraap ka sabab | Bhagavata | [guess] | 48 S3 |
| N73 | Q103 | Angad ka janm: Tara aur Vali | Valmiki Kishkindha | [guess] | 41 S3 |
| N74 | Q104 | Drona ka janm: matke mein, Bharadvaja ka beej | Mahabharata Adi (check) | [guess] | 39 S3 |
| N75 | Q105 | Lakshman ka Shesh roop (trad) | later tradition | [guess] | 52 S4 |
| N76 | Q106 | Ahiravan ne Ram aur Lakshman ko Patal le gaya; Hanuman ne chhudaya (trad) | later tradition (Tulsidas / Adhyatma) | [guess] | 50 S4 |
| N77 | Q107 | Patal ke 7 dwar: Hanuman ne paar kiye (trad) | later tradition | [guess] | 50 S3 |
| N78 | Q108 | Ram ke saath Ayodhya ki praja Sarayu mein gayi | Valmiki Uttara (check) | [guess] | 52 S3 |

## Reserve / 2028
- **Reserve (4):** N06 (Ashwatthama ki mani; W39 se hataya, W42 MP se same topic), N58 (Bhim-Jarasandh; W50 se hataya, W20 MP se same), Q11 (Vibhishan Rajasuya; W40 se hataya, fit nahi), Q22 (Parshuram-Ganesh tusk; W37 se hataya, fit nahi).
- Baaki 104 pool cells bhare hain (28 Q + 76 N). Koi topic do baar nahi.
- Film-type Q rows (Q09, Q12, Q16, Q19, Q20, Q28, Q30) ab Shorts mein hain. Agar owner film chahe to D2 dekhein.
- Sensitive: Jayadrath vadh (B14), Shambuka: yeh is plan mein nahi aaye, owner decides.

## Kya verify nahi hua
- **Facts kisi edition se check nahi kiye.** Har script se pehle scripter book, sarga/parva aur shloka check kare. Khaas: N40, N41, N42, N43, N45, N46, N47, N48, N49, N50, N51, N52, N54, N55, N56, N57, N58, N59, N60, N61, N62, N63, N64, N65, N66, N67, N68, N69, N70, N71, N72, N73, N74, N75, N76, N77, N78 ([guess]).
- **Later traditions** (trad) ko video mein "parampara kehti hai" bolna hoga: N01, N07, N15, N27, N29, N44, N46, N54, N62, N65, N75, N76, N77, Q09, Q13, Q17, Q18, Ber (W35 MP), swarg mein sona wali line (W40 MP), Ganesh (W38), Sita Navami naam (W21).
- **Demand numbers sirf 12 search par hain.** Baaki topics ke liye [guess] hai. Median nahi nikala.
- **Mandodari (N10)** ka outlier movie-driven hai. Real demand ka number nahi.
- **Kuch Short ties loose hain** (week ki film se seedha nahi judte): W3 Q02, W9 Q29, W15 Q15, W18 N62, W35 N22, W42 N56 aur N54, W44 N21, W46 N65, W37 N07, W40 Q09, W48 N72, W52 N75 aur N78. Owner chahe to swap kare.
- **Do repeats check karne hain:**
  - Round 2 mein fix hue (ab koi repeat nahi): Ashwatthama mani (W39 se hata, reserve; W42 MP rahi), Jara (ab W48 mein ek hi, W52 se hata), Jarasandh (W50 se hata, W20 MP rahi), Barbarik (ab W37 aur W40, pehle W50 aur W52 mein tha).
  - W4 festival (Bhishma uttarayan) aur W37 MP "Uttarayan ka intezaar" milte hain.
- Festival dates master plan ki table se hain (pehle se verified). Naye festival topics mein se kuch ke facts check nahi hue.
- Hafte 1 (5 Dec) pehle se fix hai. Production capacity (4 Shorts per week) ka check nahi kiya.

## Decisions

**D1. Poora 52-week Shorts plan approve karein?**
- [ ] Approve
- [ ] Change: sirf pehle 26 hafte abhi, baaki Mar 2027 mein dekhenge
- [ ] Reject / kuch aur: ______
- [ ] Later
- Suggestion: ______

**D2. Top naye finds (Urmila N01, Barbarik N07, Sudarshan-Ashwatthama N04, Pinaka N03, Trishanku N02) ko extra FILM bana dein, Shorts ke bajay?**
- [ ] Approve: paanchon ko film slot mein (master plan ke 52 films fix rahen, ye alag se add hon)
- [ ] Change: sirf Urmila aur Barbarik ko film banao, baaki Shorts
- [x] Reject: sab Shorts hi rahen — **owner decided 2026-12-03: "Shorts hi rahen"**. Paanchon topics apne hafte ke Shorts mein hi rahenge; koi extra film nahi.
- [ ] Later
- Suggestion: ______
