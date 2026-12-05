# Research: saal bhar ka epic calendar (Dec 2026 se Nov 2027)

Owner ask (2026-11-28): "hamari epic stories ke around hyped topics search karwao jo bhi aate hain pure saal mein, kyunki phir hum unhi videos ko schedule karenge".
Research agent ne likha, 2026-11-28. Kuch publish ya schedule nahi kiya. Sirf padha aur likha.

## Verdict (pehle yeh padho)
- **29 dated moments mile, 12 mahine mein.** 27 ki date panchang/government se check hui. 1 (Nashik Kumbh) sirf news se. 3 cheezein "date not verified" hain (Khatu Shyam janmotsav, Dev Deepawali alag date, Kalki Jayanti).
- **Sabse bada demand: Ganesh (median 71 lakh views), Hanuman (50 lakh), Kaliya Naag/Krishna (43 lakh), Mahashivratri (19 lakh), Janmashtami (19 lakh), Tulsi Vivah (19 lakh).** Matlab in topics par aam Short bhi lakhon mein jaata hai.
- **Abhi turant: agli film "Ravana's Curses" (Kumbhakarna outro ka vaada) hi banegi.** Demand pakki hai: "ravan ke shraap" par ek 35 hazaar subscriber channel ka Short 51 lakh views.
- **Plan ka tareeka:** har chain film ka outro ("agli katha") agle calendar slot ki film ka vaada kare. Is tarah outro rule bhi nahi tootega aur film festival se 7-14 din pehle aayegi. Jo dated topic film slot mein fit na ho, woh Shorts se cover hoga (Shorts par outro rule nahi lagta).
- **Kamzor demand wale festivals:** Gita Jayanti, Diwali (Ram ki wapsi), Ganga Dussehra, Bhishma, Vaman/Onam, Dev Deepawali. Inke liye film nahi, sirf Shorts.

**Honest limit:** koi "viral" predict nahi kar sakta. Yeh proof of demand hai, guarantee nahi. Aur API search sirf 3 min tak ke videos (Shorts) dikhata hai, isliye film ka demand Shorts ke numbers se andaza hai.

## Kaise check kiya
- `yt_api.py search` 33 baar (last 365 din, sabse zyada views wale 25 videos, India/Hindi). Quota: 33 of 100 aaj (tool limit 90).
- `yt_api.py suggest` 25 seeds (free). Isse dikha log kya type karte hain, jaise "ravan ka shrap", "pitru paksha karna story", "bhishma pitamah aur parshuram ka yuddh", "vivah panchami katha".
- Dates: Drik Panchang 2026 aur 2027 calendar (New Delhi) + DoPT 2027 holiday list (gazetted + restricted, O.M. 16.07.2026). Jahan dono mein ek din ka farak hai, dono likhe hain.
- "Median" = un 25 videos ke beech wala view count. Yeh batata hai ki aam video kitna chalta hai, sirf top wala nahi.
- "Outlier" = channel ke subscribers se 20 guna ya zyada views (hamara test rule).

## Month-by-month calendar

Priority: **A** = film + Shorts, bada demand. **B** = Shorts pakka, film optional. **C** = sirf 1 Short ya skip.
"Upload-by" = festival se 7-14 din pehle ki window.

### December 2026
| Date (verified?) | Moment | Story tie-in | Proposed title (English \| देवनागरी) + Short angles | Upload-by | Demand proof | Done? | Pri |
|---|---|---|---|---|---|---|---|
| koi date nahi (chain) | **Agli chain film** | Ravana's curses (B06, Uttara) | **Ravana Was Cursed Five Times \| रावण के पाँच श्राप** · Shorts: (1) Nalakubara ka shraap (2) Vedavati ka shraap (3) Nandi ka shraap aur vanar | Dec 1-7 | "ravan ke shraap": median 1.53 lakh, 10 of 25 outliers; top 50.9 lakh views (35.1K subs channel); "How many times Ravana was cursed" 46.9 lakh (189K subs). Autocomplete: "ravan ka shrap", "ravan shrap story" | Kumbhakarna outro ne vaada kiya, not started | **A** |
| Mon 14 Dec 2026 (Drik: verified) | Vivah Panchami | Ram-Sita vivah, Shiv dhanush (R04, researched) | Shorts only: (1) "Shiv ka dhanush kisi se hila bhi nahi, Ram ne tod diya" (2) "Janak ki shart kya thi?" | Nov 30 - Dec 7 (tight) | median 1.02 lakh, 7 of 23 outliers; top 8.4 lakh (15.7K subs), 8.4 lakh (23.4K subs). Autocomplete: "vivah panchami katha", "vivah panchami kab hai 2026" | Not done | B |
| Sun 20 Dec 2026 (Drik: verified; Mokshada Ekadashi same day) | Gita Jayanti | Gita, Arjun sees cosmic form (A06, M12) | Shorts: (1) "Arjun ne Krishna ka virat roop dekha, kaanp gaya" (2) "Gita ka pehla shlok kisne bola? Dhritarashtra ne" | Dec 6-13 | Phrase kamzor: median 32K. Top 2.8 crore wala video Gita par nahi (bacchi ka talent). Krishna ka demand evergreen hai (neeche dekho) | Not done | B |

### January 2027
| Date (verified?) | Moment | Story tie-in | Title + Short angles | Upload-by | Demand proof | Done? | Pri |
|---|---|---|---|---|---|---|---|
| 14 Jan (DoPT RH) / 15 Jan (Drik) 2027 | Makar Sankranti (Uttarayan) | Bhishma waited on the arrow bed for Uttarayan (M19) | **Why Bhishma Waited 58 Days to Die \| भीष्म ने मृत्यु को क्यों रोका** (58 din ka number script mein edition se check karna) · Shorts: (1) Ichha mrityu ka vardaan (2) Arjun ne teer se paani nikala | Dec 31 - Jan 7 | "bhishma pitamah shar shaiya": median sirf 12K. Lekin "Pitamah Bhishma ka sabse bada sach" 43 lakh (193K subs). Autocomplete mein "bhishma pitamah aur parshuram ka yuddh", "bhishma pitamah pratigya" | Not done | B |
| Sun 14 Feb 2027 (Drik: verified) | Bhishma Ashtami (dusra peak) | same Bhishma | Upar wali film ke Shorts dobara is date ke paas | Jan 31 - Feb 7 | same | - | C |

### February - March 2027
| Date (verified?) | Moment | Story tie-in | Title + Short angles | Upload-by | Demand proof | Done? | Pri |
|---|---|---|---|---|---|---|---|
| Sat 6 Mar 2027 (Drik + DoPT: verified) | **Maha Shivratri** | The endless pillar: Brahma and Vishnu search for Shiva's end (P15, Linga Purana) | **The Pillar That Had No End \| जिस स्तंभ का कोई अंत नहीं था** · Shorts: (1) Ketaki ke phool ka jhooth (2) Brahma ka paanchva sir (3) Shiv-Parvati vivah (A10) | Feb 20-27 | median 18.9 lakh, 12 of 23 outliers; top 1.45 crore (112K subs), 88 lakh (150K subs). Autocomplete "mahashivratri katha" bahut variants | Not done | **A** |
| Holika Dahan 21 Mar (Drik) / 22 Mar (DoPT); Holi 22 Mar (Drik) / 23 Mar (DoPT) | **Holi** | Prahlad, Holika, Narasimha (P01) | **The Boy Fire Could Not Burn \| जिसे आग भी नहीं जला सकी** · Shorts: (1) Holika ki chaadar (2) Khambha phata, Narasimha aaye (3) Hiranyakashipu ka vardaan ka loophole | Mar 7-14 | median 73K, 8 of 23 outliers; top 46.8 lakh (sirf 8.6K subs), 43.9 lakh (9.2K subs). Chhote channel, bade views = strong signal | Not done | **A** |

### April 2027
| Date (verified?) | Moment | Story tie-in | Title + Short angles | Upload-by | Demand proof | Done? | Pri |
|---|---|---|---|---|---|---|---|
| Thu 15 Apr 2027 (Drik + DoPT: verified) | Ram Navami | Dashrath's yagna, four sons born (R01) | **The Kheer That Gave Four Sons \| जिस खीर से जन्मे चार भाई** · Shorts: (1) Shravan Kumar ka shraap jo Dashrath par tha (B01) (2) Charon bhaiyon mein kitna antar | Apr 1-8 | median 84K; top 6.8 lakh (date wale videos); "Ram, Lakshman, Bharat, Shatrughna ke janm mein kitna antar" 5 lakh (285K subs) | Not done | B |
| Tue 20 Apr 2027 (Drik: verified; DoPT list mein nahi) | **Hanuman Jayanti** | Hanuman's leap and Lanka burning (R11, R12) | **One Leap Across the Ocean \| एक छलांग, सौ योजन** · Shorts: (1) Hanuman ko apni shakti kyun yaad nahi thi (2) Poonch mein aag, Lanka jali (3) Sanjeevani parvat (R14) | Apr 6-13 | median 50.5 lakh, 16 of 24 outliers; top 1.67 crore (45.5K subs). Sanjeevani search: median 5.9 lakh, 13 outliers, top 31.7 lakh (156K subs) | Not done | **A** |

### May - June 2027
| Date (verified?) | Moment | Story tie-in | Title + Short angles | Upload-by | Demand proof | Done? | Pri |
|---|---|---|---|---|---|---|---|
| Parashurama Jayanti Sat 8 May; Akshaya Tritiya Sun 9 May 2027 (Drik: verified) | **Parashurama Jayanti** | Parashurama meets Ram after the bow breaks; or Parashurama vs Bhishma | **When Parashurama Met Ram \| जब परशुराम राम के सामने आए** · Shorts: (1) Lakshman ka jawab (2) Bhishma aur Parashurama ka 23 din ka yuddh (number edition se check) (3) Akshaya Tritiya: Ganesh ne Mahabharat likhna shuru kiya (tradition, waise hi bolna) | Apr 24 - May 1 | median 10.1 lakh, 8 of 24 outliers; top 46.5 lakh (1.09M subs), 29.9 lakh (77K subs). Autocomplete "bhishma pitamah aur parshuram ka yuddh" | Not done | **A** |
| Fri 14 May 2027 (Drik: verified) | Sita Navami | Sita found in the earth by Janak | Short: "Hal chalate hue Janak ko dharti mein kya mila?" | Apr 30 - May 7 | Search nahi chalaya (quota bachaya): demand measured nahi | Not done | C |
| Tue 18 May 2027 (Drik: verified) | Narasimha Jayanti | Prahlad film (Holi) se | Holi film ke 1-2 naye Shorts | May 4-11 | Holi row dekho | - | B |
| Fri 4 Jun 2027 (Drik: verified) | Vat Savitri | Savitri and Satyavan (A02) | **She Argued With Death and Won \| जब सावित्री ने यमराज को हराया** · Shorts: (1) Teen vardaan ki chaal (2) Bargad ka ped kyun | May 21-28 | median 1.55 lakh, 4 outliers; top 1.3 crore (2.76M subs), 46.9 lakh (614K subs). Bade channels hi jeet rahe | Not done | B |
| Sun 13 Jun 2027 (Drik: verified) | Ganga Dussehra | Bhagirath and the Ganga (P10) | Short: "Ganga Shiv ki jataon mein kyun ruki?" | May 30 - Jun 6 | median 31K (kamzor); top 5.4 lakh (1.83M subs) | Not done | C |

### July - August 2027
| Date (verified?) | Moment | Story tie-in | Title + Short angles | Upload-by | Demand proof | Done? | Pri |
|---|---|---|---|---|---|---|---|
| Sun 18 Jul 2027 (Drik: verified) | Guru Purnima (Vyasa Purnima) | Vyasa dictates, Ganesh writes the Mahabharata. **Mahabharat chain yahan se shuru ho sakti hai** | **The Condition Ganesh Set for Vyasa \| गणेश की शर्त, व्यास की चाल** · Shorts: (1) Ganesh ne apna daant tod kar likha (2) Vyasa kaun the | Jul 4-11 | median 1.53 lakh, 5 outliers; "Guru Purnima ko Vedvyas ka janm kyun" 10.7 lakh (25.5K subs) | Not done | B |
| Mon 2 Aug 2027 (pehla Amrit Snan; **news se, government notice khud nahi padha**) | Nashik-Trimbakeshwar Simhastha Kumbh | Samudra Manthan, drops of amrit (P04) | **The Churning That Gave Poison First \| पहले विष, फिर अमृत** · Shorts: (1) Shiv ne vish kyun piya (Neelkanth) (2) Amrit ki boondein kahan giri (3) Mohini | Jul 19-26 | median 4.9 lakh, 10 outliers; top 1.35 crore "samudra manthan se Kumbh mele ka rahasya" (78K subs). Baaki snan: 31 Aug, 11/12 Sep (news) | Not done | **A** |
| Fri 6 Aug 2027 (Drik: verified) | Nag Panchami | Krishna and Kaliya Naag (P16) | **The Serpent in the Yamuna \| यमुना का कालिया** · Shorts: (1) Kaliya Yamuna mein kyun aaya (Garuda ka darr) (2) Kaliya ki patniyon ki vinti | Jul 23-30 | Kaliya: median 42.7 lakh, 15 of 24 outliers; top 3.64 crore (1.56M subs). "nag panchami katha": median 7.8 lakh, top 62 lakh (16.7K subs) | Not done | **A** |
| Tue 17 Aug 2027 (Drik + DoPT: verified) | Raksha Bandhan | Draupadi tears her sari for Krishna's finger; Lakshmi ties rakhi to Bali | Shorts only: (1) "Saari ka ek tukda, sabha mein laaj bachi" (2) "Lakshmi ne Bali ko rakhi kyun baandhi" | Aug 3-10 | median 6.4 lakh, 13 outliers; top 37.3 lakh (11.6K subs); Lakshmi-Bali video 47.2 lakh (761K subs) | Not done (sabha Short #33 old look, alag angle) | **A** (Shorts) |
| Wed 25 Aug 2027 (Drik + DoPT: verified) | **Janmashtami** | Krishna born in Kamsa's prison (A11) | **The Night the Prison Doors Opened \| जिस रात कारागार के दरवाज़े खुले** · Shorts: (1) Yamuna ne raasta diya (2) Yogmaya ne Kamsa ko kya kaha | Aug 11-18 | median 18.9 lakh, 13 outliers; top outlier 48.4 lakh (34.4K subs) "usi raat hua Shri Krishna ka janm" | Not done | **A** |

### September - October 2027
| Date (verified?) | Moment | Story tie-in | Title + Short angles | Upload-by | Demand proof | Done? | Pri |
|---|---|---|---|---|---|---|---|
| Sat 4 Sep 2027 (Drik + DoPT: verified) | **Ganesh Chaturthi** | Ganesh's head; Ganesh and Kartikeya's race (P08) | **Why Ganesh Has an Elephant Head \| गणेश का मस्तक** · Shorts: (1) Mata-pita ki parikrama, race jeeti (2) Chandrama ko shraap | Aug 21-28 | median 71.3 lakh, 18 of 25 outliers; top 4.8 crore (2.76M subs), 3.68 crore (476K subs) | Not done | **A** |
| Sun 12 Sep 2027 (DoPT RH: verified) | Onam | Vaman and Bali (P05) | Short: "Teen kadam mein teen lok" | Aug 29 - Sep 5 | median 36K, 1 outlier (kamzor) | Not done | C |
| Pitru Paksha Thu 16 Sep - Sarva Pitru Amavasya Wed 29 Sep 2027 (Drik: verified) | **Pitru Paksha** | Karna in heaven gets only gold, no food, so he comes back for 15 days (tradition). Karna film draft already hai (M04) | **The Question That Made Karna a King \| वह सवाल, जिसने कर्ण को अंगराज बना दिया** (draft ready) · Shorts: (1) "Swarg mein Karna ko khaana kyun nahi mila" (2) Kavach-kundal daan (3) Rath ka pahiya (B18) | Sep 2-9 | Karna: top 4.83 crore (481K subs) "kyun dhansa Karna ka rath"; "surya putra karna" median 15 lakh, 12 outliers; "pitru paksha" search median 6.9 lakh. Autocomplete: "pitru paksha karna story" | Film draft hai (film-m04-karna), build nahi hua | **A** |
| Navratri Thu 30 Sep 2027 (Drik) | **Navratri** | Devi and Mahishasur (P14) | **The Demon No God Could Kill \| जिसे कोई देवता नहीं मार सका** · Shorts: (1) Mahishasur ka vardaan (2) Devtaon ki shakti se Durga bani | Sep 16-23 | median 11.5 lakh, 13 outliers; top outlier 1.32 crore (120K subs) | Not done | **A** |
| Sat 9 Oct 2027 (Drik + DoPT: verified) | **Dussehra** | Ravana's end (film #54 already live) | Nayi film nahi. 2-3 naye Shorts + #54 ko dobara push: (1) "Ravan ke 10 sir ka matlab" (2) "Ravan ne marte waqt Lakshman ko kya sikhaya" (later tradition, waise hi bolna) | Sep 25 - Oct 2 | median 1.1 crore (zyada tar vlog/putla videos); "Ravan ki asli kahani" 50.9 lakh (35.1K subs) | Film done (#54) | **A** (Shorts) |
| Fri 15 Oct 2027 (DoPT RH: verified) | Valmiki Jayanti | Valmiki: robber to rishi; the krauncha bird and the first shloka | Short: "Duniya ka pehla shlok gusse mein bola gaya tha" | Oct 1-8 | Search nahi chalaya: demand measured nahi | Not done | B |
| Fri 29 Oct 2027 (Drik + DoPT: verified) | Diwali | Ram's return to Ayodhya; Bharat's wait (R06) | **Fourteen Years on a Pair of Sandals \| चौदह साल, दो खड़ाऊँ** · Shorts: (1) Bharat ne kaha "agar ek din der hui to agni mein" (2) Pushpak se Ayodhya | Oct 15-22 | Story phrase kamzor: median 26K; top 7 lakh (59.6K subs), 6.6 lakh (sirf 3.2K subs, outlier) | Not done | B |

### November 2027
| Date (verified?) | Moment | Story tie-in | Title + Short angles | Upload-by | Demand proof | Done? | Pri |
|---|---|---|---|---|---|---|---|
| Thu 4 Nov 2027 (Drik + DoPT: verified) | Chhath | Surya and Karna (Karna ka roz nadi mein arghya) | Shorts: (1) "Karna roz Surya ko arghya deta tha, usi waqt daan maango to milta" (2) Kunti aur Surya | Oct 21-28 | Karna numbers upar. Chhath ke 5 purane non-epic Shorts bane the (#34-38), yeh epic angle naya hai | Not done | B |
| Dev Uthani Ekadashi Wed 10 Nov; Tulsi Vivah Thu 11 Nov 2027 (Drik: verified) | **Tulsi Vivah** | Vrinda, Jalandhar and Vishnu (Shiva/Padma Purana) | **Why Vishnu Married a Plant \| तुलसी से विष्णु का विवाह** · Shorts: (1) Vrinda ka shraap: Vishnu patthar bane (Shaligram) (2) Jalandhar kaun tha | Oct 28 - Nov 4 | median 18.7 lakh, 15 of 22 outliers; top 1.24 crore (50.7K subs) | Not done | **A** |
| Dev Uthani Ekadashi (Khatu Shyam janmotsav: **date not verified**, sirf parampara) | Barbarik / Khatu Shyam | Barbarik's head watched the whole war | Short: "Teen baan, aur sar kaat kar de diya" | Oct 27 - Nov 3 | median 4.3 lakh, 15 of 23 outliers; top 55 lakh (127K subs), 27 lakh (71.8K subs) | Not done | B |
| Sun 14 Nov 2027 Kartik Purnima (Drik + DoPT Guru Nanak: verified). Dev Deepawali alag se list nahi: **date not verified** | Dev Deepawali | Shiva destroys Tripura (Tripurasur) | Short: "Ek baan, teen nagar" | Oct 31 - Nov 7 | median 20K (kamzor); top 12.4 lakh (132K subs) | Not done | C |

Agle saal ke liye note: Vivah Panchami Fri 3 Dec 2027, Gita Jayanti Thu 9 Dec 2027 (Drik).

## Evergreen topics (saal bhar chalte hain, kisi date ki zaroorat nahi)
In se khaali hafte bharo, khaas kar June-July (kam festivals).

| Topic | Story | Proof (last 365 din) | Fit |
|---|---|---|---|
| Hanuman | Ahiravan, Sanjeevani, Lanka | median 50.5 lakh, 16 of 24 outliers | Ramayana chain mein seedha |
| Ganesh | Gayasur, mastak, race | median 71.3 lakh, 18 of 25 outliers | Puranas |
| Krishna-Kaliya | Vrindavan leelas | median 42.7 lakh, 15 of 24 outliers | Krishna track |
| Karna | Kavach, rath, Surya | top 4.83 crore; median 15 lakh | Film draft ready |
| Ashwatthama | Night attack, curse, Brahmastra (M16) | median 13.9 lakh, 11 of 22 outliers; top 2.31 crore (35.7K subs) | Mahabharat; **June slot ke liye best** |
| Kalki | Future avatar | median 7.8 lakh, 9 outliers; top 98 lakh (1.36M subs). Kalki Jayanti: date not verified | Careful: prophecy, claim nahi |
| Barbarik | Head on the hill | median 4.3 lakh, 15 outliers | Mahabharat |
| Ravana ke raaz | Curses, Jay-Vijay | median 1.53 lakh, 10 outliers | Agli film |
| Mahabharat yudh "18 din" | War facts | median 1.1 lakh, 5 outliers (kamzor) | Sirf Shorts |

## Ramayana chain ke saath kaise jodein (outro rule safe)
1. **Ab:** Ravana's Curses (Kumbhakarna ka vaada). Upload Dec 1-7.
2. Ravana's Curses ka outro: Bhishma (Makar Sankranti, Jan) ka vaada **ya** Ramayana mein reh kar Hanuman (Sundara) ka. Ramayana mein Jan-Feb ke liye koi bada festival nahi, isliye do raaste: (a) Jan-Feb mein Ramayana khatam karo (Sita agni pariksha, Ayodhya wapsi, Lav-Kush), phir Mahashivratri film; (b) Bhishma film se Mahabharat ka chhota detour, phir wapas.
3. **Mar-May = Ramayana season:** Ram Navami (15 Apr) + Hanuman Jayanti (20 Apr) + Sita Navami (14 May). Ram ki kahani shuru se (janm) ek "prequel" ki tarah aa sakti hai.
4. **Jul-Dec = Mahabharat + Krishna season:** Guru Purnima (Vyasa) se Mahabharat chain shuru, Janmashtami, Pitru Paksha (Karna), Gita Jayanti 2027 (9 Dec) par Gita film se chain ka climax.
5. Puranas wali films (Shivratri, Holi, Kumbh, Ganesh, Navratri, Tulsi) beech mein aati hain. Har ek ka outro agle slot ka vaada kare. Shorts har hafte dated hook pakadte rahein.

## Top 10 (date ke hisaab se nahi, priority ke hisaab se)
| # | Peak date | Topic | Upload-by | Proof |
|---|---|---|---|---|
| 1 | koi date nahi (chain, ab) | Ravana's Curses film | Dec 1-7, 2026 | top 50.9 lakh (35.1K subs), median 1.53 lakh |
| 2 | 6 Mar 2027 | Mahashivratri: endless pillar | Feb 20-27 | median 18.9 lakh, top 1.45 crore (112K subs) |
| 3 | 20 Apr 2027 | Hanuman Jayanti: the leap, Lanka | Apr 6-13 | median 50.5 lakh, 16 of 24 outliers |
| 4 | 4 Sep 2027 | Ganesh Chaturthi: Ganesh's head | Aug 21-28 | median 71.3 lakh, 18 of 25 outliers |
| 5 | 21-23 Mar 2027 | Holi: Prahlad and Narasimha | Mar 7-14 | top 46.8 lakh (8.6K subs) |
| 6 | 25 Aug 2027 | Janmashtami: Krishna's birth | Aug 11-18 | median 18.9 lakh, outlier 48.4 lakh (34.4K subs) |
| 7 | 16 Sep 2027 | Pitru Paksha: Karna film (draft ready) | Sep 2-9 | Karna top 4.83 crore; median 15 lakh |
| 8 | 2 Aug 2027 (news) | Kumbh: Samudra Manthan | Jul 19-26 | top 1.35 crore (78K subs), median 4.9 lakh |
| 9 | 11 Nov 2027 | Tulsi Vivah: Vrinda and Vishnu | Oct 28 - Nov 4 | median 18.7 lakh, top 1.24 crore (50.7K subs) |
| 10 | 6 Aug 2027 | Nag Panchami: Kaliya Naag | Jul 23-30 | median 42.7 lakh, top 3.64 crore |

Peeche hi khade: Navratri/Mahishasur (A), Parashurama Jayanti (A), Raksha Bandhan Shorts (A), Dussehra Shorts (A).

## Evidence links (internal only, kabhi video/caption mein nahi)
- Ravan ke shraap: https://www.youtube.com/watch?v=QeyH9UqYMnA , https://www.youtube.com/watch?v=smG3R8qs0Ac
- Mahashivratri: https://www.youtube.com/watch?v=Sb3YTBELYDc , https://www.youtube.com/watch?v=iOfEmz6Z5Jc
- Hanuman: https://www.youtube.com/watch?v=aSH_Fl9IIqY ; Sanjeevani: https://www.youtube.com/watch?v=oDtGUJcZ6Bg
- Ganesh: https://www.youtube.com/watch?v=vNa04a6IW1k
- Holi/Prahlad: https://www.youtube.com/watch?v=fATRRcMADps , https://www.youtube.com/watch?v=5b0L98jv-To
- Janmashtami: https://www.youtube.com/watch?v=qxNw-atBDbU
- Karna: https://www.youtube.com/watch?v=I4WzRPyZUdM
- Samudra Manthan/Kumbh: https://www.youtube.com/watch?v=2Ix-9IclOVo
- Tulsi Vivah: https://www.youtube.com/watch?v=iRSK6VcgSgI
- Kaliya: https://www.youtube.com/watch?v=nrCLamgtjf0 ; Nag Panchami: https://www.youtube.com/watch?v=tIOgEuaSJD8
- Durga: https://www.youtube.com/watch?v=a8FuVkEiuHU
- Parashurama: https://www.youtube.com/watch?v=jPtZfjGy6ws , https://www.youtube.com/watch?v=ojE2CO--zug
- Raksha Bandhan: https://www.youtube.com/watch?v=WBwuPia_S2U
- Ashwatthama: https://www.youtube.com/watch?v=EOmPHj9FkQ4
- Vivah Panchami: https://www.youtube.com/watch?v=jPUmR0kqVtk , https://www.youtube.com/watch?v=De_L2jeDPQI
- Guru Purnima/Vyasa: https://www.youtube.com/watch?v=Ej02pYCRrh8
- Raw search output: scratchpad (session temp), not kept in repo.

## Date sources
- Drik Panchang 2027 (New Delhi): https://www.drikpanchang.com/calendars/hindu/hinducalendar.html?year=2027
- Drik Panchang 2026 (Dec dates): https://www.drikpanchang.com/calendars/hindu/hinducalendar.html?year=2026
- Drik Sita Navami 2027: https://www.drikpanchang.com/festivals/sita-navami/sita-navami-date-time.html?year=2027
- Drik Bhishma Ashtami 2027: https://www.drikpanchang.com/festivals/bhishma-ashtami/bhishma-ashtami-date-time.html?year=2027
- DoPT 2027 gazetted list (O.M. 16.07.2026, copy): https://www.staffnews.in/2026/07/list-of-holidays-for-the-year-2027-gazetted.html
- DoPT 2027 restricted list (copy): https://www.staffnews.in/2026/07/list-of-restricted-holidays-for-the-year-2027.html
- Nashik Kumbh (news, [3rd]): https://www.deccanherald.com/india/maharashtra/cm-fadnavis-announces-schedule-of-simhastha-kumbh-mela-3567647 , https://www.lokmattimes.com/nashik/nashik-kumbh-mela-2027-cm-devendra-fadnavis-announces-amrit-snan-dates-preparations-begin-in-full-swing-a519

**Dates ka hisaab:** 29 calendar rows mein se 27 verified (Drik aur/ya DoPT). 1 sirf news (Kumbh). 3 not verified (Khatu Shyam janmotsav, Dev Deepawali alag date, Kalki Jayanti). Vaman Jayanti ka Drik page nahi khula (404), isliye Onam (DoPT) use kiya.
**Do jagah sources mein 1 din ka farak:** Makar Sankranti (DoPT 14 Jan, Drik 15 Jan) aur Holi (DoPT 23 Mar, Drik 22 Mar; Holika Dahan DoPT 22, Drik 21). Upload-by dono se pehle rakha hai, isliye farak se fark nahi padta.

## Kya check nahi hua
- Film-length (8-12 min) videos ka demand: API sirf 3 min tak ke videos dikhata hai.
- Sita Navami, Valmiki Jayanti: quota bachane ke liye search nahi chalaya.
- Google Trends (kab search shuru hota hai): nahi dekha. 7-14 din wali window hamara rule hai, measure nahi kiya.
- Kahani ke facts (58 din, 23 din yuddh, Karna ka swarg) abhi kisi edition se check nahi. Script se pehle scripter check kare.
- Instagram nahi dekha (owner rule 2026-11-21).
- Production speed: ek film + Shorts mein kitne din lagte hain, maine assume nahi kiya. Manager check kare ki har window mein film ban sakti hai.

## Next step
Owner neeche decisions chune. Uske baad manager in slots ko weekly brief mein daale; scripter Ravana's Curses ka draft shuru kare (pehle se agla vaada hai).

## Decisions

**D1. Calendar ko master plan maanein?** (har chain film ka outro agle calendar slot ka vaada kare)
- [ ] Approve
- [ ] Change (kya badlein: ______)
- [ ] Reject (sirf chain chalao, calendar sirf Shorts ke liye)
- [ ] Later
- Suggestion: ______

**D2. Ravana's Curses ke baad (Jan-Feb) kaunsa raasta?**
- [ ] (a) Ramayana poori karo Jan-Feb mein (agni pariksha, Ayodhya, Lav-Kush), phir Mahashivratri
- [ ] (b) Bhishma film (Makar Sankranti) ka detour, phir Ramayana
- [ ] Change: ______
- [ ] Later
- Suggestion: ______

**D3. Dec ke dated Shorts (Vivah Panchami 14 Dec, Gita Jayanti 20 Dec) banayein?**
- [ ] Approve dono
- [ ] Sirf Vivah Panchami
- [ ] Reject (Ravana's Curses par focus)
- [ ] Later
- Suggestion: ______

**D4. Karna film (draft ready) ko Pitru Paksha (Sep 2027) tak rok kar rakhein?**
- [ ] Approve (Sep 2-9 upload)
- [ ] Change: pehle bana do, Sep mein naye Shorts
- [ ] Reject
- [ ] Later
- Suggestion: ______

**D5. Top 5 ko bank.md mein add kiya hai (research rule). Theek hai?**
- [ ] Approve
- [ ] Change: ______
- [ ] Reject (hata do)
- [ ] Mark reviewed / Keep open
- Suggestion: ______
