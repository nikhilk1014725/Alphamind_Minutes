import json
import re

lines = [
    # Hook (Scene s1)
    {
        "id": "01.01",
        "part": "hook",
        "scene": "s1",
        "theme": "war",
        "say": "रावण ने विभीषण पर घातक शक्ति चलाई, पर लक्ष्मण ढाल बन गए।",
        "cap": "Ravana hurled the deadly spear at Vibhishana, but Lakshmana became the shield.",
        "gv": "en-us-knox~dramatic",
        "chant": False,
        "pause_after": 0.25,
        "see": "FRAME 0 (cover): Ravana atop his war chariot hurling the blazing spear; Lakshmana leaping forward with shield and bow; Vibhishana behind him in shock. Gold title plate 'शक्ति का वार: भाई की ढाल'."
    },
    {
        "id": "01.02",
        "part": "hook",
        "scene": "s1",
        "theme": "war",
        "say": "वह शक्ति शत्रु के लिए नहीं, अपने भाई के लिए निकली थी।",
        "cap": "That weapon had been unleashed not for a foe, but for his own blood brother.",
        "gv": "en-us-knox",
        "chant": False,
        "pause_after": 0.25,
        "see": "Extreme close-up of Ravana's ten pairs of bloodshot eyes burning with vengeance; vision orb showing Vibhishana with joined palms."
    },
    # Shloka (Scene s2)
    {
        "id": "01.03",
        "part": "hook",
        "scene": "s2",
        "theme": "divine",
        "say": "ततो रावणवेगेन सुदूरमवगाढया। शक्त्या निर्भिन्नहृदयः पपात भुवि लक्ष्मणः॥",
        "cap": "Valmiki Ramayana, Yuddha Kanda 6.100.36 — Pierced deep in the chest by that spear hurled with tremendous force by Ravana, Lakshmana fell to the earth.",
        "gv": "en-us-knox~chant",
        "chant": True,
        "pause_after": 0.5,
        "see": "Shloka card on a dark stage with one oil lamp: glowing Devanagari verse, marigold border; small inset orb showing Lakshmana falling into the dust."
    },
    # Setup (Scene s3)
    {
        "id": "02.01",
        "part": "story",
        "scene": "s3",
        "theme": "war",
        "say": "लंका का रणक्षेत्र।",
        "cap": "The battlefield of Lanka.",
        "gv": "en-us-knox",
        "chant": False,
        "pause_after": 0.2,
        "see": "Wide shot: swirling red dust, banners fluttering, two colossal armies in fierce combat."
    },
    {
        "id": "02.02",
        "part": "story",
        "scene": "s3",
        "theme": "war",
        "say": "विभीषण को सामने देखकर रावण की आँखें क्रोध से जल उठीं।",
        "cap": "Seeing Vibhishana before him, Ravana's eyes blazed with fury.",
        "gv": "en-us-knox",
        "chant": False,
        "pause_after": 0.2,
        "see": "Ravana towering on his chariot, pointing a clawed finger down at Vibhishana standing beside Rama."
    },
    {
        "id": "02.03",
        "part": "story",
        "scene": "s3",
        "theme": "war",
        "say": "उसने मयासुर की दी हुई अमोघ शक्ति उठाई।",
        "cap": "He lifted the infallible spear gifted by Mayasura.",
        "gv": "en-us-knox",
        "chant": False,
        "pause_after": 0.2,
        "see": "Macro shot of the eight-belled spear crackling with purple lightning and black flame."
    },
    {
        "id": "02.04",
        "part": "story",
        "scene": "s3",
        "theme": "war",
        "say": "“आज यमराज भी तुझे मुझसे नहीं बचा सकते”!",
        "cap": "“Today even Death cannot save you from me!”",
        "gv": "en-us-knox~character",
        "chant": False,
        "pause_after": 0.3,
        "see": "Ravana bellowing from his chariot platform, drawing his arm back to hurl the weapon."
    },
    # Escalation (Scene s4)
    {
        "id": "03.01",
        "part": "story",
        "scene": "s4",
        "theme": "war",
        "say": "हाथ से छूटते ही वह शक्ति आग का गोला बन गई।",
        "cap": "Leaving his hand, the spear turned into a blazing sphere of fire in the sky.",
        "gv": "en-us-knox",
        "chant": False,
        "pause_after": 0.2,
        "see": "A comet-like beam of purple fire streaking across the sky toward Vibhishana."
    },
    {
        "id": "03.02",
        "part": "story",
        "scene": "s4",
        "theme": "war",
        "say": "विभीषण निहत्थे खड़े थे, और सामने साक्षात मृत्यु थी।",
        "cap": "Vibhishana stood defenseless, facing death itself.",
        "gv": "en-us-knox",
        "chant": False,
        "pause_after": 0.2,
        "see": "Vibhishana frozen in place, eyes reflecting the incoming fireball."
    },
    {
        "id": "03.03",
        "part": "story",
        "scene": "s4",
        "theme": "war",
        "say": "तभी लक्ष्मण बिजली की तरह बीच में कूद पड़े।",
        "cap": "Just then, Lakshmana leaped in between like a bolt of lightning.",
        "gv": "en-us-knox~dramatic",
        "chant": False,
        "pause_after": 0.2,
        "see": "Lakshmana lunging forward, stepping directly in front of Vibhishana with chest forward."
    },
    {
        "id": "03.04",
        "part": "story",
        "scene": "s4",
        "theme": "war",
        "say": "“जब तक मैं जीवित हूँ, शरणागत पर कोई वार नहीं होगा”!",
        "cap": "“As long as I live, no blow shall fall upon one who sought our refuge!”",
        "gv": "en-us-knox",
        "chant": False,
        "pause_after": 0.3,
        "see": "Lakshmana facing the incoming projectile fearlessly, arms spread wide."
    },
    {
        "id": "03.05",
        "part": "story",
        "scene": "s4",
        "theme": "war",
        "say": "भाला सीधे लक्ष्मण की छाती में धँस गया।",
        "cap": "The spear plunged directly into Lakshmana's chest.",
        "gv": "en-us-knox~dramatic",
        "chant": False,
        "pause_after": 0.3,
        "see": "Blinding flash of sparks as the spear pierces Lakshmana's golden breastplate."
    },
    # Twist / Grief (Scene s5)
    {
        "id": "04.01",
        "part": "story",
        "scene": "s5",
        "theme": "grief",
        "say": "लक्ष्मण अचेत होकर भूमि पर गिर पड़े।",
        "cap": "Lakshmana collapsed to the earth, unconscious.",
        "gv": "en-us-knox~soft",
        "chant": False,
        "pause_after": 0.3,
        "see": "Lakshmana falling limp into the red dust; silence falling over the immediate field."
    },
    {
        "id": "04.02",
        "part": "story",
        "scene": "s5",
        "theme": "grief",
        "say": "श्रीराम ने रोते हुए भाई का सिर गोद में रख लिया।",
        "cap": "Sri Rama wept, cradling his brother's head in his lap.",
        "gv": "en-us-knox~soft",
        "chant": False,
        "pause_after": 0.2,
        "see": "Rama kneeling in tears, pressing Lakshmana's cold hand to his cheek."
    },
    {
        "id": "04.03",
        "part": "story",
        "scene": "s5",
        "theme": "divine",
        "say": "तभी हनुमान संजीवनी बूटी लेकर रणभूमि में पहुँचे।",
        "cap": "Then Hanuman arrived upon the battlefield carrying the Sanjeevani herb.",
        "gv": "en-us-knox",
        "chant": False,
        "pause_after": 0.25,
        "see": "Vision orb: Hanuman flying down with the glowing herb emitting a golden mist."
    },
    # Payoff / Close (Scene s6)
    {
        "id": "05.01",
        "part": "story",
        "scene": "s6",
        "theme": "divine",
        "say": "भोर की किरण के साथ लक्ष्मण ने आँखें खोल दीं।",
        "cap": "With the ray of dawn, Lakshmana opened his eyes.",
        "gv": "en-us-knox",
        "chant": False,
        "pause_after": 0.2,
        "see": "Golden dawn breaking over the sea; Lakshmana breathing and looking at Rama with a gentle smile."
    },
    {
        "id": "05.02",
        "part": "story",
        "scene": "s6",
        "theme": "love",
        "say": "त्याग और प्रेम की विजय हुई थी।",
        "cap": "Sacrifice and love had triumphed.",
        "gv": "en-us-knox",
        "chant": False,
        "pause_after": 0.2,
        "see": "The three figures—Rama, Lakshmana, and Vibhishana—embracing under the morning sky."
    },
    {
        "id": "05.03",
        "part": "close",
        "scene": "s6",
        "theme": "love",
        "say": "शत्रु के भाई को बचाने के लिए,",
        "cap": "To save the brother of an enemy,",
        "gv": "en-us-knox~soft",
        "chant": False,
        "pause_after": 0.2,
        "see": "Split frame: Vibhishana with tears of gratitude on the left; Lakshmana standing upright on the right."
    },
    {
        "id": "05.04",
        "part": "close",
        "scene": "s6",
        "theme": "love",
        "say": "लक्ष्मण ने अपनी ही छाती पर वह शक्ति झेल ली।",
        "cap": "Lakshmana bore that deadly spear upon his own chest.",
        "gv": "en-us-knox~dramatic",
        "chant": False,
        "pause_after": 0.35,
        "see": "Extreme close-up of Lakshmana's hand resting on his healed chest, morning light shining behind him."
    }
]

doc = {
    "id": "film-r-ravana-end-s1",
    "kind": "short",
    "title": "Ravana threw the deadly spear. Lakshmana became the shield. | शक्ति का वार",
    "topic": "epic",
    "music": "brand/music/cinematic.wav",
    "voice": {
        "engine": "gemini",
        "name": "en-us-knox",
        "fallback": "hi-IN-MadhurNeural"
    },
    "frame0": "Ravana atop his war chariot hurling the blazing spear; Lakshmana leaping forward with shield and bow; Vibhishana behind him in shock. Gold title plate 'शक्ति का वार: भाई की ढाल'. Instagram cover.",
    "source_film": "film-r-ravana-end",
    "chapters": [],
    "lines": lines,
    "gstyles": {
        "en-us-knox": "A warm Hindi storyteller telling a sacred old story to a family at night. Steady, clear and intimate, with a gentle natural rise and fall in every sentence, like a grandparent who loves this story. Never flat, never theatrical. Speak in Hindi.",
        "en-us-knox~soft": "Soft, low and slow, close to the listener, with a warm, fully voiced tone (NOT a whisper): the voice drops lower and quieter, heavy with feeling, for grief, silence, a gentle god or a last breath. Unhurried, with the end of each sentence sinking down. Speak in Hindi.",
        "en-us-knox~dramatic": "A gripping storyteller at the most exciting moment: strong, vivid and alive, with a wide rise and fall in pitch and clear emphasis on the key word. Awe and urgency, never shouting. Questions are said firmly and level, because the teller knows the answer. Speak in Hindi.",
        "en-us-knox~character": "Act the quoted words of a character in the story with real emotion. Here: Ravana furious and proud, shouting with disdain; or Lakshmana resolute. Clearly different from the narrator: higher, firmer, strong stress on key words, wide rise and fall. Not too fast. Speak in Hindi.",
        "en-us-knox~chant": "Recite this Sanskrit verse in correct classical Sanskrit pronunciation, slowly, in a resonant devotional chanting tone, like a pandit reciting a shloka at the start of a prayer, with a steady rising and falling cadence."
    }
}

with open("channel/scripts/drafts/film-r-ravana-end-s1/script.json", "w", encoding="utf-8") as f:
    json.dump(doc, f, ensure_ascii=False, indent=2)

print("Saved script.json for Short 1")
