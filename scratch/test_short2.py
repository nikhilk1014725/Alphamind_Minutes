import json

lines = [
    # Scene 1: Hook
    {
        "id": "01.01",
        "scene": "s1",
        "part": "hook",
        "say": "रणभूमि में थके राम के सामने, अचानक स्वर्ग का रथ उतरा।",
        "cap": "Before weary Rama on the battlefield, the chariot of heaven suddenly descended.",
        "gv": "en-us-knox~dramatic",
        "theme": "divine",
        "pause_after": 0.25,
        "see": "FRAME 0 (cover): Sri Rama standing barefoot in Lanka's red dust with lowered bow; towering above him, Indra's celestial chariot descends bathed in golden light with green-maned steeds. Gold title plate 'स्वर्ग का रथ: आदित्य हृदय'."
    },
    {
        "id": "01.02",
        "scene": "s1",
        "part": "hook",
        "say": "रावण विशाल रथ पर था, और राम नंगे पाँव धूल में।",
        "cap": "Ravana was mounted on a colossal chariot, while Rama stood barefoot in the dust.",
        "gv": "en-us-knox",
        "theme": "war",
        "pause_after": 0.3,
        "see": "Split screen: Ravana sneering from atop an eight-wheeled war chariot on the left; Rama standing alone in the bloodstained dust on the right."
    },
    # Scene 2: Shloka
    {
        "id": "01.03",
        "scene": "s2",
        "part": "story",
        "chant": True,
        "say": "आदित्यहृदयं पुण्यं सर्वशत्रुविनाशनम्। जयावहं जपेन्नित्यमक्षयं परमं शिवम्॥",
        "cap": "Valmiki Ramayana, Yuddha Kanda 6.105.4 — This sacred hymn of the Sun destroys all enemies, brings victory, and bestows eternal supreme auspiciousness.",
        "gv": "en-us-knox~chant",
        "theme": "divine",
        "pause_after": 0.4,
        "see": "Shloka card on dark cosmic blue: golden Devanagari verse glowing, framed by solar flares and marigold garlands; small inset of the blazing sun god Surya."
    },
    # Scene 3: Unequal battle & weariness
    {
        "id": "02.01",
        "scene": "s3",
        "part": "story",
        "say": "लंका में अंतिम दिन का महासंग्राम छिड़ा था।",
        "cap": "On the battlefield of Lanka, the fierce combat of the final day had begun.",
        "gv": "en-us-knox",
        "theme": "war",
        "pause_after": 0.2,
        "see": "Wide shot: swirling crimson dust storms, shattered chariots, and arrows crisscrossing the darkening sky of Lanka."
    },
    {
        "id": "02.02",
        "scene": "s3",
        "part": "story",
        "say": "रावण सोने के विशाल रथ से बाण बरसा रहा था।",
        "cap": "Ravana rained down endless arrows from a massive golden chariot.",
        "gv": "en-us-knox",
        "theme": "war",
        "pause_after": 0.2,
        "see": "Low angle: Ravana's colossal chariot rolling forward, bronze wheels crushing armor, twenty arms drawing dark bows."
    },
    {
        "id": "02.03",
        "scene": "s3",
        "part": "story",
        "say": "श्रीराम तपती धूल पर नंगे पाँव डटे थे।",
        "cap": "Sri Rama stood firm barefoot upon the scorching red dust.",
        "gv": "en-us-knox",
        "theme": "war",
        "pause_after": 0.25,
        "see": "Close-up of Rama's bare feet rooted firmly in red sand, arrowheads scattered around him."
    },
    {
        "id": "02.04",
        "scene": "s3",
        "part": "story",
        "say": "लगातार युद्ध से उनकी भुजाएँ शिथिल थीं।",
        "cap": "From relentless warfare, his arms had grown weary.",
        "gv": "en-us-knox~soft",
        "theme": "grief",
        "pause_after": 0.3,
        "see": "Rama lowering his Kodanda bow slightly, chest heaving with exhaustion, sweat and blood on his brow."
    },
    # Scene 4: Agastya and Aditya Hridaya
    {
        "id": "03.01",
        "scene": "s4",
        "part": "story",
        "say": "तभी आकाश से महर्षि अगस्त्य रणभूमि में उतरे।",
        "cap": "Just then, Maharshi Agastya descended onto the battlefield from the heavens.",
        "gv": "en-us-knox",
        "theme": "divine",
        "pause_after": 0.2,
        "see": "A column of celestial white light descending through storm clouds; Sage Agastya stepping onto the field with ascetic radiance."
    },
    {
        "id": "03.02",
        "scene": "s4",
        "part": "story",
        "say": "ऋषि ने श्रीराम को गोपनीय रहस्य बताया।",
        "cap": "The sage revealed a sacred secret to Sri Rama.",
        "gv": "en-us-knox",
        "theme": "divine",
        "pause_after": 0.2,
        "see": "Agastya leaning toward Rama, whispering into his ear with a warm, reassuring smile."
    },
    {
        "id": "03.03",
        "scene": "s4",
        "part": "story",
        "say": "“हे राम, प्रत्यक्ष सूर्य की आराधना करो, विजय निश्चित है”!",
        "cap": "“O Rama, worship the living Sun; victory is certain!”",
        "gv": "en-us-knox~character",
        "theme": "divine",
        "pause_after": 0.25,
        "see": "Agastya pointing his staff toward the radiant midday sun breaking through Lanka's dark smoke."
    },
    {
        "id": "03.04",
        "scene": "s4",
        "part": "story",
        "say": "श्रीराम ने तीन बार आचमन कर भास्कर को नमन किया।",
        "cap": "Sri Rama sipped water three times and bowed to the Sun Lord.",
        "gv": "en-us-knox",
        "theme": "divine",
        "pause_after": 0.3,
        "see": "Rama taking water into his cupped palm, sipping three times with closed eyes, his face illuminating in golden light."
    },
    # Scene 5: Divine Chariot descends
    {
        "id": "04.01",
        "scene": "s5",
        "part": "story",
        "say": "सूर्य-किरणों से उनका रोम-रोम ऊर्जा से भर गया।",
        "cap": "From the solar rays, every pore of his being filled with divine vigor.",
        "gv": "en-us-knox~dramatic",
        "theme": "divine",
        "pause_after": 0.2,
        "see": "Golden energy pulsing through Rama's arms and chest; the weariness vanishing from his eyes as they burn with celestial fire."
    },
    {
        "id": "04.02",
        "scene": "s5",
        "part": "story",
        "say": "उसी क्षण बादलों को चीरता देवराज का रथ उतरा।",
        "cap": "At that very instant, parting the clouds, King Indra's divine chariot swept downward.",
        "gv": "en-us-knox~dramatic",
        "theme": "divine",
        "pause_after": 0.2,
        "see": "A breathtaking celestial chariot of burnished gold and jewels descending through thunderclouds, surrounded by shining devas."
    },
    {
        "id": "04.03",
        "scene": "s5",
        "part": "story",
        "say": "दिव्य श्वेत घोड़ों के साथ सारथि मातलि ने हाथ जोड़े।",
        "cap": "Beside divine white steeds, charioteer Matali folded his hands in reverence.",
        "gv": "en-us-knox",
        "theme": "divine",
        "pause_after": 0.2,
        "see": "Close-up of four magnificent divine steeds stamping golden hooves, and Matali bowing with folded hands."
    },
    {
        "id": "04.04",
        "scene": "s5",
        "part": "story",
        "say": "“प्रभु, देवराज ने आपके लिए यह रथ भेजा है”!",
        "cap": "“Lord, the King of Gods has sent this chariot for you!”",
        "gv": "en-us-knox",
        "theme": "divine",
        "pause_after": 0.3,
        "see": "Matali offering the golden reins and Indra's great bow to Sri Rama."
    },
    # Scene 6: Moral Mirror Close
    {
        "id": "05.01",
        "scene": "s6",
        "part": "close",
        "say": "श्रीराम परिक्रमा कर पूरे तेज से रथ पर चढ़े।",
        "cap": "Sri Rama circumambulated the chariot and mounted it in full radiant splendor.",
        "gv": "en-us-knox",
        "theme": "war",
        "pause_after": 0.2,
        "see": "Rama stepping onto the golden deck of the chariot, his silk uttariya billowing in the wind as he strings the divine bow."
    },
    {
        "id": "05.02",
        "scene": "s6",
        "part": "close",
        "say": "अब युद्ध बराबर था, और धर्म के साथ सारा ब्रह्मांड।",
        "cap": "Now the duel was on equal terms, and the whole cosmos stood with Dharma.",
        "gv": "en-us-knox",
        "theme": "war",
        "pause_after": 0.25,
        "see": "Wide panorama: Two colossal chariots facing each other across the Lanka plain, Rama glowing gold against Ravana's dark chariot."
    },
    {
        "id": "05.03",
        "scene": "s6",
        "part": "close",
        "say": "भीतर का आत्मबल जागते ही राह मिल जाती है।",
        "cap": "When inner strength awakens, the outer path reveals itself.",
        "gv": "en-us-knox~soft",
        "theme": "love",
        "pause_after": 0.3,
        "see": "Quiet portrait of Rama's serene, resolute face, sunbeams framing his serene profile."
    },
    {
        "id": "05.04",
        "scene": "s6",
        "part": "close",
        "say": "सब साधन चूकने पर, सत्य ही स्वर्ग का रथ बनता है।",
        "cap": "When all earthly means fail, truth itself becomes the chariot of heaven.",
        "gv": "en-us-knox~dramatic",
        "theme": "divine",
        "pause_after": 0.3,
        "see": "Final iconic tableau: Rama drawing the bow on Indra's chariot, blazing like the noonday sun above the red dust."
    }
]

doc = {
    "version": "1.0",
    "kind": "short",
    "film_id": "film-r-ravana-end-s2",
    "title": "Aditya Hridaya & The Chariot of Heaven",
    "title_hi": "जब रणभूमि में उतरा स्वर्ग का रथ",
    "lines": lines
}

with open("scratch/test_short2.json", "w", encoding="utf-8") as f:
    json.dump(doc, f, ensure_ascii=False, indent=2)

print("Saved scratch/test_short2.json")
