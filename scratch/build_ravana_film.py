import json
import re
import os
import subprocess

def create_script():
    lines = [
        # =====================================================================
        # Scene 1: ch01 - रणक्षेत्र की भोर | Dawn of the Final Field (theme: war)
        # =====================================================================
        {
            "id": "01.00a",
            "part": "hook",
            "scene": "ch01",
            "theme": "war",
            "say": "अस्मिन् मुहूर्ते नचिरात् सत्यं प्रतिशृणोमि वः। अरावणमरामं वा जगद् द्रक्ष्यथ वानराः॥",
            "cap": "Valmiki Ramayana, Yuddha Kanda 6.100.48 — 'In this very hour, I promise you truly: O Vanaras, today the world will see either a world without Ravana, or a world without Rama!'",
            "gv": "en-us-knox~chant",
            "chant": True,
            "pause_after": 1.0,
            "see": "Black frame, one torch lights the red battlefield mist; glowing Sanskrit shloka text floats in gold; frame 0 opens on Rama with bent bow facing Ravana's chariot silhouette"
        },
        {
            "id": "01.01",
            "part": "hook",
            "scene": "ch01",
            "theme": "war",
            "say": "लंका का रणक्षेत्र।",
            "cap": "Lanka's battlefield.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.3,
            "see": "Wide establishing shot: red-black smoky battlefield of Lanka, broken chariot wheels, embers in the wind"
        },
        {
            "id": "01.02",
            "part": "hook",
            "scene": "ch01",
            "theme": "war",
            "say": "धूल में पड़ा सोने का एक मुकुट।",
            "cap": "A golden crown lying in the dust.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.3,
            "see": "Macro insert of a magnificent ten-crested golden crown half-buried in grey dust, sun glinting off rubies"
        },
        {
            "id": "01.03",
            "part": "hook",
            "scene": "ch01",
            "theme": "war",
            "say": "दस सिर, बीस भुजाएँ, पर आँखें निष्प्राण।",
            "cap": "Ten heads, twenty arms, yet lifeless eyes.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.3,
            "see": "Slow push in on the fallen colossus, shadows shifting across motionless faces"
        },
        {
            "id": "01.04",
            "part": "hook",
            "scene": "ch01",
            "theme": "war",
            "say": "ज़मीन पर बिखरे टूटे हुए सोने के बाण।",
            "cap": "Snapped golden arrows scattered upon the earth.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Ground view of snapped golden arrows, divine feathers singed with soot"
        },
        {
            "id": "01.05",
            "part": "hook",
            "scene": "ch01",
            "theme": "war",
            "say": "जिसने तीनों लोकों को झुकाया, वह मिट्टी में कैसे मिला?",
            "cap": "How did the emperor who subdued the three worlds meet the dust?",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.4,
            "see": "Split frame: memories of gods bowing to Ravana's throne versus his fallen body now"
        },
        {
            "id": "01.06",
            "part": "hook",
            "scene": "ch01",
            "theme": "war",
            "say": "कुंभकर्ण मारा जा चुका था।",
            "cap": "Kumbhakarna had already fallen.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Memory orb: giant Kumbhakarna collapsing on the seashore"
        },
        {
            "id": "01.07",
            "part": "hook",
            "scene": "ch01",
            "theme": "war",
            "say": "इंद्रजित रणभूमि में भस्म हो गया।",
            "cap": "Indrajit had turned to ashes on the battlefield.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Memory orb: Indrajit's smoking chariot in the Nikumbhila grove"
        },
        {
            "id": "01.08",
            "part": "hook",
            "scene": "ch01",
            "theme": "war",
            "say": "लंका के सारे महाबली समाप्त हो गए।",
            "cap": "All the supreme warriors of Lanka were gone.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Wide panoramic silhouette of Lanka's silent walls, lonely vultures circling"
        },
        {
            "id": "01.09",
            "part": "hook",
            "scene": "ch01",
            "theme": "war",
            "say": "पर लंकापति का वह अंतिम दिन कैसे बीता?",
            "cap": "Yet how did the Lord of Lanka spend his final day?",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.4,
            "see": "Camera tracks up to Lanka's highest tower where Ravana stands solitary against the blood-red dawn"
        },
        {
            "id": "01.10",
            "part": "hook",
            "scene": "ch01",
            "theme": "war",
            "say": "इसका उत्तर उस भोर से शुरू होता है जब रावण अकेले रणभूमि में उतरा।",
            "cap": "The answer begins at that dawn when Ravana stepped onto the battlefield alone.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.5,
            "see": "Ravana turns around, his ten crowns flashing in torchlight, walking toward the gate"
        },

        # =====================================================================
        # Scene 2: ch02 - पिछली कथा और अकेला राजा | The Solitary King (theme: night)
        # =====================================================================
        {
            "id": "02.01",
            "part": "prev",
            "scene": "ch02",
            "theme": "night",
            "say": "पिछली कथा में हमने देखा कि विभीषण ने लंका छोड़ी, और भाई का अधर्म छोड़ा।",
            "cap": "In the last story we saw Vibhishana leave Lanka, choosing dharma over his brother's sin.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Memory orb: Vibhishana flying across the ocean towards Rama's camp"
        },
        {
            "id": "02.02",
            "part": "prev",
            "scene": "ch02",
            "theme": "night",
            "say": "उस दिन उसने कहा था—रावण का आख़िरी दिन, अगली कहानी में।",
            "cap": "He had promised then—Ravana's final day, in the next story.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.4,
            "see": "Vibhishana's sorrowful face dissolving into the dark ramparts of Lanka"
        },
        {
            "id": "02.03",
            "part": "story",
            "scene": "ch02",
            "theme": "night",
            "say": "लंका का राजमहल।",
            "cap": "The palace of Lanka.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.3,
            "see": "Establishing shot of the dark stone corridors, torches flickering against golden wall reliefs"
        },
        {
            "id": "02.04",
            "part": "story",
            "scene": "ch02",
            "theme": "night",
            "say": "घोर सन्नाटा।",
            "cap": "Deep silence.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Shadow of the empty throne in the massive golden hall"
        },
        {
            "id": "02.05",
            "part": "story",
            "scene": "ch02",
            "theme": "night",
            "say": "रात के अंतिम पहर में केवल एक ही व्यक्ति जाग रहा था।",
            "cap": "In the final watch of the night, only one man remained awake.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Ravana pacing alone in his chamber, twenty fists clenching and unclenching"
        },
        {
            "id": "02.06",
            "part": "story",
            "scene": "ch02",
            "theme": "night",
            "say": "महल के बाहर से वानरों के जयघोष की गूँज आ रही थी।",
            "cap": "From outside the palace echoed the roars of the vanaras.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Sound wave rings rippling from the distance; vanara silhouettes holding flaming torches"
        },
        {
            "id": "02.07",
            "part": "story",
            "scene": "ch02",
            "theme": "night",
            "say": "रावण ने अपने स्वर्ण-कवच को छुआ।",
            "cap": "Ravana touched his golden armour.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Close-up of twenty armored hands fastening the gold and diamond breastplate"
        },
        {
            "id": "02.08",
            "part": "story",
            "scene": "ch02",
            "theme": "night",
            "say": "उसकी आँखों में भय नहीं, केवल धधकती ज्वाला थी।",
            "cap": "In his eyes was no fear, only blazing fire.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.3,
            "see": "Extreme close-up of Ravana's ten pairs of bloodshot eyes burning with fury"
        },
        {
            "id": "02.09",
            "part": "story",
            "scene": "ch02",
            "theme": "night",
            "say": "उसने अपने सारथि को कठोर स्वर में आज्ञा दी।",
            "cap": "In a stern voice he commanded his charioteer.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Ravana turns sharply, his crimson silk cape swirling behind him"
        },
        {
            "id": "02.10",
            "part": "story",
            "scene": "ch02",
            "theme": "night",
            "say": "“आज या तो राम रहेगा, या रावण”!",
            "cap": "“Today either Rama remains, or Ravana!”",
            "gv": "en-us-knox~character",
            "chant": False,
            "pause_after": 0.4,
            "see": "Ravana roars from his balcony, raising his mighty fist toward the sunrise"
        },
        {
            "id": "02.11",
            "part": "story",
            "scene": "ch02",
            "theme": "night",
            "say": "रथ के पहियों की गड़गड़ाहट से लंका की धरती काँप उठी।",
            "cap": "The rumble of chariot wheels shook the earth of Lanka.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.4,
            "see": "Massive iron-rimmed chariot wheels rolling out through the giant iron gates of Lanka"
        },

        # =====================================================================
        # Scene 3: ch03 - शक्ति का वार | The Spear of Maya (theme: war)
        # =====================================================================
        {
            "id": "03.01",
            "part": "story",
            "scene": "ch03",
            "theme": "war",
            "say": "रणभूमि का मध्य भाग।",
            "cap": "The center of the battlefield.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.3,
            "see": "Wide shot: swirling red dust, banners fluttering, two colossal armies facing off"
        },
        {
            "id": "03.02",
            "part": "story",
            "scene": "ch03",
            "theme": "war",
            "say": "धूल का अंधड़।",
            "cap": "A tempest of dust.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Red-orange dust storm kicking up from thousands of marching feet"
        },
        {
            "id": "03.03",
            "part": "story",
            "scene": "ch03",
            "theme": "war",
            "say": "रावण का विशाल रथ वानर सेना पर काल बनकर टूटा।",
            "cap": "Ravana's colossal chariot crashed upon the monkey army like Death incarnate.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.3,
            "see": "Ravana's towering eight-wheeled chariot charging, crushing boulders and scattering troops"
        },
        {
            "id": "03.04",
            "part": "story",
            "scene": "ch03",
            "theme": "war",
            "say": "वानर योद्धा भय से पीछे हटने लगे।",
            "cap": "The vanara warriors began to fall back in terror.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Vanaras retreating under a lethal shower of barbed iron arrows"
        },
        {
            "id": "03.05",
            "part": "story",
            "scene": "ch03",
            "theme": "war",
            "say": "तभी लक्ष्मण ने धनुष तानकर उसका मार्ग रोक दिया।",
            "cap": "Just then, Lakshmana raised his bow and blocked his path.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Lakshmana standing tall in combat stance, golden bow bent into a perfect crescent"
        },
        {
            "id": "03.06",
            "part": "story",
            "scene": "ch03",
            "theme": "war",
            "say": "“राक्षसराज, तेरा सामना पहले मुझसे होगा”!",
            "cap": "“O Rakshasa king, you face me first!”",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Lakshmana shouting boldly, fearless stance facing the giant chariot"
        },
        {
            "id": "03.07",
            "part": "story",
            "scene": "ch03",
            "theme": "war",
            "say": "रावण क्रोध से तमतमा उठा।",
            "cap": "Ravana flushed with fury.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.3,
            "see": "Ravana's ten faces scowling, fangs bared in thunderous anger"
        },
        {
            "id": "03.08",
            "part": "story",
            "scene": "ch03",
            "theme": "war",
            "say": "“छोटे बालक, तू मेरे मार्ग का तिनका है”!",
            "cap": "“Little boy, you are a mere blade of grass in my path!”",
            "gv": "en-us-knox~character",
            "chant": False,
            "pause_after": 0.3,
            "see": "Ravana sneers down from his chariot platform, raising a terrible weapon"
        },
        {
            "id": "03.09",
            "part": "story",
            "scene": "ch03",
            "theme": "war",
            "say": "उसने मयासुर की बनाई अमोघ शक्ति का संधान किया।",
            "cap": "He took up the infallible Shakti spear crafted by Mayasura.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Ravana lifts a blazing eight-belled spear crackling with purple and gold lightning"
        },
        {
            "id": "03.10",
            "part": "story",
            "scene": "ch03",
            "theme": "war",
            "say": "“यह अमोघ शक्ति अब तेरा काल बनेगी”!",
            "cap": "“This unfailing spear shall now become your death!”",
            "gv": "en-us-knox~character",
            "chant": False,
            "pause_after": 0.3,
            "see": "Ravana hurling the spear with all his might, a shockwave tearing through the air"
        },
        {
            "id": "03.11",
            "part": "story",
            "scene": "ch03",
            "theme": "war",
            "say": "बिजली की गति से चमकता हुआ भाला छूटा।",
            "cap": "The spear flew with the velocity of lightning.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.3,
            "see": "A streak of blinding purple fire cutting across the battlefield"
        },
        {
            "id": "03.12",
            "part": "story",
            "scene": "ch03",
            "theme": "war",
            "say": "और वह सीधे लक्ष्मण की छाती में धँस गया।",
            "cap": "And it plunged straight into Lakshmana's chest.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.3,
            "see": "The spear striking Lakshmana's breastplate with sparks; Lakshmana falling backward onto the sand"
        },
        {
            "id": "03.13",
            "part": "story",
            "scene": "ch03",
            "theme": "war",
            "say": "लक्ष्मण निढाल होकर भूमि पर गिर पड़े।",
            "cap": "Lakshmana fell limp to the earth.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.5,
            "see": "Lakshmana lying motionless in the red dust, eyes closing slowly"
        },

        # =====================================================================
        # Scene 4: ch04 - बीस भुजाओं का भार | The Weight of Twenty Arms (theme: war)
        # =====================================================================
        {
            "id": "04.01",
            "part": "story",
            "scene": "ch04",
            "theme": "war",
            "say": "रणभूमि में हाहाकार मच गया।",
            "cap": "Panic erupted across the battlefield.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.3,
            "see": "Vanara leaders crying out in grief, running toward the fallen prince"
        },
        {
            "id": "04.02",
            "part": "story",
            "scene": "ch04",
            "theme": "war",
            "say": "रावण का अट्टहास।",
            "cap": "Ravana's mocking laughter.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Close-up of Ravana's ten heads laughing in cruel triumph"
        },
        {
            "id": "04.03",
            "part": "story",
            "scene": "ch04",
            "theme": "war",
            "say": "वह लक्ष्मण के शरीर को उठाकर लंका ले जाना चाहता था।",
            "cap": "He intended to lift Lakshmana's body and carry it back to Lanka.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Ravana stepping over to Lakshmana, extending twenty massive arms downward"
        },
        {
            "id": "04.04",
            "part": "story",
            "scene": "ch04",
            "theme": "war",
            "say": "उसने अपनी बीसों भुजाओं से लक्ष्मण को जकड़ लिया।",
            "cap": "He gripped Lakshmana with all twenty of his arms.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Twenty clawed arms wrapping under Lakshmana's shoulders and torso"
        },
        {
            "id": "04.05",
            "part": "story",
            "scene": "ch04",
            "theme": "war",
            "say": "जिसने कभी कैलाश पर्वत उठा लिया था, वह आज एक देह को हिला न सका।",
            "cap": "He who had once lifted Mount Kailash could not even budge a single body today.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.3,
            "see": "Veins bulging on Ravana's twenty arms, muscles straining, yet Lakshmana remains anchored like a mountain"
        },
        {
            "id": "04.06",
            "part": "story",
            "scene": "ch04",
            "theme": "war",
            "say": "हाथ काँप गए।",
            "cap": "His hands trembled.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.3,
            "see": "Ravana's fingers trembling in disbelief, sweat pouring from his foreheads"
        },
        {
            "id": "04.07",
            "part": "story",
            "scene": "ch04",
            "theme": "war",
            "say": "“यह कैसा भार है जो हिलाया नहीं जाता”?।",
            "cap": "“What mysterious weight is this that cannot be moved?”",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Ravana gasping in confusion, looking at Lakshmana's tranquil face"
        },
        {
            "id": "04.08",
            "part": "story",
            "scene": "ch04",
            "theme": "war",
            "say": "तभी वायुपुत्र हनुमान वहाँ गर्जना करते हुए पहुँचे।",
            "cap": "Just then, Hanuman, son of the wind, arrived with a thunderous roar.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.3,
            "see": "Hanuman descending from the sky like a falling thunderbolt, eyes flashing gold"
        },
        {
            "id": "04.09",
            "part": "story",
            "scene": "ch04",
            "theme": "war",
            "say": "“दुष्ट, तू धर्म के रक्षक को नहीं छू सकता”!",
            "cap": "“Vile demon, you cannot touch the protector of dharma!”",
            "gv": "en-us-knox~character",
            "chant": False,
            "pause_after": 0.3,
            "see": "Hanuman striking his chest with one hand, pointing his other fist at Ravana"
        },
        {
            "id": "04.10",
            "part": "story",
            "scene": "ch04",
            "theme": "war",
            "say": "हनुमान का वज्र जैसा मुक्का सीधे रावण की छाती पर पड़ा।",
            "cap": "Hanuman's thunderbolt-like fist slammed into Ravana's chest.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.3,
            "see": "Extreme impact shockwave rings as Hanuman's fist strikes Ravana's breastplate, crushing the gold"
        },
        {
            "id": "04.11",
            "part": "story",
            "scene": "ch04",
            "theme": "war",
            "say": "रावण के मुख से रक्त की धार बह निकली।",
            "cap": "A stream of blood gushed from Ravana's mouth.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.3,
            "see": "Ravana staggering back, blood spraying from his mouths as he falls back onto his knees"
        },
        {
            "id": "04.12",
            "part": "story",
            "scene": "ch04",
            "theme": "war",
            "say": "हनुमान ने लक्ष्मण को धीरे से अपनी गोद में उठाया।",
            "cap": "Hanuman gently lifted Lakshmana into his embrace.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.5,
            "see": "Hanuman gently cradling Lakshmana, turning swiftly toward Rama's camp"
        },

        # =====================================================================
        # Scene 5: ch05 - संजीवनी और प्रतिज्ञा | The Breath Returns (theme: grief)
        # =====================================================================
        {
            "id": "05.01",
            "part": "story",
            "scene": "ch05",
            "theme": "grief",
            "say": "श्रीराम का शिविर।",
            "cap": "Sri Rama's camp.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.3,
            "see": "Quiet pavilion of Rama; incense smoke, Lakshmana lying on a bed of fresh leaves"
        },
        {
            "id": "05.02",
            "part": "story",
            "scene": "ch05",
            "theme": "grief",
            "say": "राम अपने भाई का निष्प्राण मुख देखकर रो पड़े।",
            "cap": "Rama wept, beholding his brother's lifeless face.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.3,
            "see": "Rama kneeling beside Lakshmana, tears streaming down his cheeks, clasping Lakshmana's cold hand"
        },
        {
            "id": "05.03",
            "part": "story",
            "scene": "ch05",
            "theme": "grief",
            "say": "“लक्ष्मण, तेरे बिना मेरी अयोध्या सूनी है”।",
            "cap": "“Lakshmana, without you my Ayodhya is empty.”",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Rama resting his forehead against Lakshmana's hand, grief overwhelming him"
        },
        {
            "id": "05.04",
            "part": "story",
            "scene": "ch05",
            "theme": "grief",
            "say": "सुषेण वैद्य ने हिमालय की संजीवनी बूटी का रस लगाया।",
            "cap": "Physician Sushena applied the juice of the Himalayan Sanjeevani herb.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Sushena applying glowing green herbal paste to Lakshmana's chest wound"
        },
        {
            "id": "05.05",
            "part": "story",
            "scene": "ch05",
            "theme": "grief",
            "say": "लक्ष्मण की साँस लौट आई।",
            "cap": "Lakshmana's breath returned.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Lakshmana's chest rising; soft golden glow spreading through his body"
        },
        {
            "id": "05.06",
            "part": "story",
            "scene": "ch05",
            "theme": "grief",
            "say": "“भैया, अधर्म का अंत देखने के लिए मैं जीवित हूँ”।",
            "cap": "“Brother, I live to witness the end of unrighteousness.”",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Lakshmana opening his eyes, faintly smiling and touching Rama's feet"
        },
        {
            "id": "05.07",
            "part": "story",
            "scene": "ch05",
            "theme": "grief",
            "say": "श्रीराम के आँसू सूख गए और आँखों में ज्वाला भड़क उठी।",
            "cap": "Rama's tears dried, and fire blazed in his eyes.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.3,
            "see": "Rama standing upright, his gentle face turning stern and majestic like an avenging deity"
        },
        {
            "id": "05.08",
            "part": "story",
            "scene": "ch05",
            "theme": "grief",
            "say": "उन्होंने समस्त वानरों के सामने भीषण प्रतिज्ञा की।",
            "cap": "He made a fearsome vow before all the vanaras.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Rama raising his Kodanda bow high above the gathering of vanara chiefs"
        },
        {
            "id": "05.09",
            "part": "story",
            "scene": "ch05",
            "theme": "grief",
            "say": "“वानरो, आज तुम रावण-शून्य पृथ्वी देखोगे”!",
            "cap": "“Vanaras, today you shall behold an earth without Ravana!”",
            "gv": "en-us-knox~character",
            "chant": False,
            "pause_after": 0.4,
            "see": "Rama declaring his vow, lightning crackling across the evening clouds behind him"
        },
        {
            "id": "05.10",
            "part": "story",
            "scene": "ch05",
            "theme": "grief",
            "say": "सन्नाटा।",
            "cap": "Silence.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.5,
            "see": "Every vanara warrior standing frozen in awe, listening to the prince's vow"
        },

        # =====================================================================
        # Scene 6: ch06 - मातली का आगमन | Chariot of the Gods (theme: divine)
        # =====================================================================
        {
            "id": "06.01",
            "part": "story",
            "scene": "ch06",
            "theme": "divine",
            "say": "भोर की पहली किरण।",
            "cap": "The first ray of dawn.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.3,
            "see": "Golden dawn breaking over the ocean horizon, lighting the misty battlefield"
        },
        {
            "id": "06.02",
            "part": "story",
            "scene": "ch06",
            "theme": "divine",
            "say": "श्रीराम नंगे पाँव धूल में खड़े थे।",
            "cap": "Sri Rama stood barefoot in the dust.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Close-up of Rama's lotus feet resting directly on the coarse gravel of the battlefield"
        },
        {
            "id": "06.03",
            "part": "story",
            "scene": "ch06",
            "theme": "divine",
            "say": "सामने रावण का विशाल सोने का रथ खड़ा था।",
            "cap": "Before him stood Ravana's colossal golden chariot.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Contrast wide shot: Rama standing humble on foot against Ravana towering on his chariot"
        },
        {
            "id": "06.04",
            "part": "story",
            "scene": "ch06",
            "theme": "divine",
            "say": "स्वर्ग से देवराज इंद्र यह असमान युद्ध देख रहे थे।",
            "cap": "From heaven, Indra, king of gods, was watching this uneven contest.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Clouds parting in the heavens, golden palaces of the gods glowing above"
        },
        {
            "id": "06.05",
            "part": "story",
            "scene": "ch06",
            "theme": "divine",
            "say": "इंद्र ने अपने दिव्य सारथि मातली को तुरंत बुलाया।",
            "cap": "Indra immediately summoned his celestial charioteer Matali.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Indra handing a golden whip and reins to Matali on a platform of light"
        },
        {
            "id": "06.06",
            "part": "story",
            "scene": "ch06",
            "theme": "divine",
            "say": "स्वर्ग से एक चमचमाता हुआ रथ रणभूमि में उतरा।",
            "cap": "A dazzling chariot descended from the heavens onto the battlefield.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.3,
            "see": "A radiant chariot with green-gold divine horses descending through golden clouds"
        },
        {
            "id": "06.07",
            "part": "story",
            "scene": "ch06",
            "theme": "divine",
            "say": "दिव्य रथ।",
            "cap": "The divine chariot.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Close-up of the sun-disk emblem shining on the chariot's golden prow"
        },
        {
            "id": "06.08",
            "part": "story",
            "scene": "ch06",
            "theme": "divine",
            "say": "मातली ने हाथ जोड़कर श्रीराम को प्रणाम किया।",
            "cap": "Matali joined his hands and bowed before Sri Rama.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Matali stepping down from the chariot, bowing at Rama's feet"
        },
        {
            "id": "06.09",
            "part": "story",
            "scene": "ch06",
            "theme": "divine",
            "say": "“हे राघव, देवराज इंद्र ने यह दिव्य रथ आपके लिए भेजा है”।",
            "cap": "“O Raghava, Indra, lord of the gods, has sent this celestial chariot for you.”",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Matali gesturing towards the grand chariot adorned with bells and divine armor"
        },
        {
            "id": "06.10",
            "part": "story",
            "scene": "ch06",
            "theme": "divine",
            "say": "श्रीराम ने रथ की परिक्रमा की और उस पर आरूढ़ हुए।",
            "cap": "Sri Rama circumambulated the chariot and ascended it.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Rama bowing reverently to the chariot, then mounting it with graceful dignity"
        },
        {
            "id": "06.11",
            "part": "story",
            "scene": "ch06",
            "theme": "divine",
            "say": "“मातली, इस धर्म-रथ को सीधे रावण के सम्मुख ले चलो”।",
            "cap": "“Matali, drive this chariot of righteousness straight before Ravana.”",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.5,
            "see": "Rama drawing an arrow from his quiver, looking ahead with absolute calm"
        },

        # =====================================================================
        # Scene 7: ch07 - मुड़ता हुआ रथ | The Turning Chariot (PIVOT at ~45% runtime, theme: talk)
        # =====================================================================
        {
            "id": "07.01",
            "part": "story",
            "scene": "ch07",
            "theme": "talk",
            "say": "दो रथ आमने-सामने आ गए।",
            "cap": "The two chariots stood face to face.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.3,
            "see": "Symmetrical wide shot: Indra's celestial chariot on the left, Ravana's dark demon chariot on the right"
        },
        {
            "id": "07.02",
            "part": "story",
            "scene": "ch07",
            "theme": "talk",
            "say": "दोनों के बाणों से दिशाएँ ढक गईं।",
            "cap": "Arrows from both sides covered the horizons.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Countless streaks of fire crisscrossing between the two chariots in mid-air"
        },
        {
            "id": "07.03",
            "part": "story",
            "scene": "ch07",
            "theme": "talk",
            "say": "श्रीराम ने रावण के ध्वज और धनुष को एक साथ काट दिया।",
            "cap": "Sri Rama severed Ravana's battle-flag and bow in a single breath.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.3,
            "see": "Rama's arrow severing Ravana's flagstaff and shattering the bow in his primary hands"
        },
        {
            "id": "07.04",
            "part": "story",
            "scene": "ch07",
            "theme": "talk",
            "say": "रावण का शरीर काँप उठा।",
            "cap": "Ravana's body shuddered.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.3,
            "see": "Ravana staggering on his platform, head spinning, blood dripping from his shoulder"
        },
        {
            "id": "07.05",
            "part": "story",
            "scene": "ch07",
            "theme": "talk",
            "say": "सारथि ने अपने स्वामी को निढाल होते देखा।",
            "cap": "The charioteer saw his master faltering.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Ravana's charioteer looking back with grave concern, seeing Ravana swooning"
        },
        {
            "id": "07.06",
            "part": "story",
            "scene": "ch07",
            "theme": "talk",
            "say": "उसने तुरंत घोड़ों की लगाम खींचकर रथ को मोड़ लिया।",
            "cap": "He swiftly pulled the reins and turned the chariot away.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "The demon chariot turning sharply, dust clouds rising as it retreats from Rama"
        },
        {
            "id": "07.07",
            "part": "story",
            "scene": "ch07",
            "theme": "talk",
            "say": "रथ घूम गया।",
            "cap": "The chariot turned.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Chariot horses wheeling around in retreat from the front line"
        },
        {
            "id": "07.08",
            "part": "story",
            "scene": "ch07",
            "theme": "talk",
            "say": "होश आते ही रावण क्रोध से पागल हो उठा।",
            "cap": "Upon regaining consciousness, Ravana went wild with fury.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.3,
            "see": "Ravana gripping the rail of the chariot, all ten mouths bellowing at the driver"
        },
        {
            "id": "07.09",
            "part": "story",
            "scene": "ch07",
            "theme": "talk",
            "say": "“तूने मेरा रथ पीछे मोड़कर मुझे कायर सिद्ध कर दिया”!",
            "cap": "“By turning my chariot back, you made me look like a coward!”",
            "gv": "en-us-knox~character",
            "chant": False,
            "pause_after": 0.3,
            "see": "Ravana towering over his driver, eyes burning with shame and indignation"
        },
        {
            "id": "07.10",
            "part": "story",
            "scene": "ch07",
            "theme": "talk",
            "say": "“महाराज, सारथि का धर्म थके हुए स्वामी की रक्षा करना है”।",
            "cap": "“My Lord, a driver's duty is to protect an exhausted master.”",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "The charioteer trembling with folded hands, explaining the ancient martial code"
        },
        {
            "id": "07.11",
            "part": "story",
            "scene": "ch07",
            "theme": "talk",
            "say": "रावण शांत हुआ और उसने मणियों की माला सारथि को दी।",
            "cap": "Ravana grew still and gave a garland of gems to the charioteer.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Ravana unfastening a glittering ruby necklace and placing it around the driver's neck"
        },
        {
            "id": "07.12",
            "part": "story",
            "scene": "ch07",
            "theme": "talk",
            "say": "“सत्य कहा, अब रथ को वापस मृत्यु के मुँह में ले चल”!",
            "cap": "“You spoke truth; now drive the chariot back into the jaws of death!”",
            "gv": "en-us-knox~character",
            "chant": False,
            "pause_after": 0.3,
            "see": "Ravana pointing directly back toward Rama, accepting his irreversible fate"
        },
        {
            "id": "07.13",
            "part": "story",
            "scene": "ch07",
            "theme": "talk",
            "say": "वह जान चुका था कि लौटने का कोई मार्ग नहीं बचा था।",
            "cap": "He knew well that no path of retreat remained.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.5,
            "see": "Close-up of Ravana's primary face: dark, resolved, gazing into inevitable oblivion"
        },

        # =====================================================================
        # Scene 8: ch08 - आदित्य हृदय | Hymn of the Sun (theme: divine)
        # =====================================================================
        {
            "id": "08.01",
            "part": "story",
            "scene": "ch08",
            "theme": "divine",
            "say": "कड़ी दोपहरी।",
            "cap": "Scorching noon.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.3,
            "see": "Sun directly overhead, blazing gold disk beating down upon the dust"
        },
        {
            "id": "08.02",
            "part": "story",
            "scene": "ch08",
            "theme": "divine",
            "say": "लगातार युद्ध से श्रीराम भी थकने लगे थे।",
            "cap": "From relentless fighting, Sri Rama too was feeling weary.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Rama lowering his bow slightly, beads of perspiration on his brow, catching his breath"
        },
        {
            "id": "08.03",
            "part": "story",
            "scene": "ch08",
            "theme": "divine",
            "say": "तभी महर्षि अगस्त्य देवताओं के साथ वहाँ प्रकट हुए।",
            "cap": "Just then, Sage Agastya appeared there along with the gods.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Sage Agastya descending gently in a halo of golden light, carrying a kamandalu"
        },
        {
            "id": "08.04",
            "part": "story",
            "scene": "ch08",
            "theme": "divine",
            "say": "आदित्यहृदयं पुण्यं सर्वशत्रुविनाशनम्। जयावहं जपेन्नित्यम् अक्षय्यं परमं शिवम्॥",
            "cap": "Valmiki Ramayana, Yuddha Kanda 6.105.4 — 'Recite this holy Aditya Hridaya hymn, destroyer of all foes, bringer of victory, imperishable, supreme and auspicious.'",
            "gv": "en-us-knox~chant",
            "chant": True,
            "pause_after": 1.0,
            "see": "Devanagari text of Aditya Hridaya floating against the golden solar disk; Agastya reciting with hand raised in blessing"
        },
        {
            "id": "08.05",
            "part": "story",
            "scene": "ch08",
            "theme": "divine",
            "say": "“राम, इस आदित्य हृदय स्तोत्र से तुम समस्त शत्रुओं को जीतोगे”।",
            "cap": "“Rama, through this Aditya Hridaya hymn you shall conquer all enemies.”",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Agastya whispering the sacred mantra into Rama's ear, touching his shoulder"
        },
        {
            "id": "08.06",
            "part": "story",
            "scene": "ch08",
            "theme": "divine",
            "say": "श्रीराम ने तीन बार जल से आचमन किया।",
            "cap": "Sri Rama sipped water three times in sacred purification.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Rama cupping clear water in his right palm, purifying his senses"
        },
        {
            "id": "08.07",
            "part": "story",
            "scene": "ch08",
            "theme": "divine",
            "say": "उन्होंने सूर्यदेव की ओर देखकर तीन बार इस स्तोत्र का पाठ किया।",
            "cap": "Gazing toward the Sun God, he recited this hymn three times.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Rama looking directly into the sun with joined palms, divine solar rays radiating around his head"
        },
        {
            "id": "08.08",
            "part": "story",
            "scene": "ch08",
            "theme": "divine",
            "say": "चमकता सूरज।",
            "cap": "The radiant sun.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Sun's golden corona pulsing with intense warmth and brilliance"
        },
        {
            "id": "08.09",
            "part": "story",
            "scene": "ch08",
            "theme": "divine",
            "say": "उनके शरीर में नई ऊर्जा का संचार हो गया।",
            "cap": "A surge of fresh divine energy coursed through his body.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "A brilliant golden aura envelops Rama, his fatigue vanishing in an instant"
        },
        {
            "id": "08.10",
            "part": "story",
            "scene": "ch08",
            "theme": "divine",
            "say": "धनुष की प्रत्यंचा की टंकार फिर गूँज उठी।",
            "cap": "The twang of his bowstring resonated once again.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.5,
            "see": "Rama plucking the bowstring of Kodanda, a ringing wave of sound shaking the ground"
        },

        # =====================================================================
        # Scene 9: ch09 - आकाश में महायुद्ध | Duel of the Skies (theme: war)
        # =====================================================================
        {
            "id": "09.01",
            "part": "story",
            "scene": "ch09",
            "theme": "war",
            "say": "युद्ध का अंतिम चरण आरंभ हुआ।",
            "cap": "The final phase of the battle commenced.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.3,
            "see": "Both chariots racing in circles at tremendous speed, leaving trails of sparks"
        },
        {
            "id": "09.02",
            "part": "story",
            "scene": "ch09",
            "theme": "war",
            "say": "रावण ने तामस अस्त्र छोड़ा तो राम ने सौर अस्त्र से उसे काट दिया।",
            "cap": "When Ravana released the Tamasa weapon, Rama neutralized it with the Saura weapon.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Black smoke serpent arrows colliding with flaming solar arrows in mid-air and dissolving"
        },
        {
            "id": "09.03",
            "part": "story",
            "scene": "ch09",
            "theme": "war",
            "say": "आकाश बाणों के जाल से अँधेरा हो गया।",
            "cap": "The sky darkened beneath a dense canopy of arrows.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.3,
            "see": "The sun eclipsed by intersecting flights of golden and black arrows"
        },
        {
            "id": "09.04",
            "part": "story",
            "scene": "ch09",
            "theme": "war",
            "say": "दोनों सेनाओं के सैनिक लड़ना भूलकर केवल यह दृश्य देखने लगे।",
            "cap": "Soldiers of both armies forgot to fight, standing mesmerized by this spectacle.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Vanaras and rakshasas standing side by side, heads tilted back, eyes wide in awe"
        },
        {
            "id": "09.05",
            "part": "story",
            "scene": "ch09",
            "theme": "war",
            "say": "“रावण, अब तेरे पापों का घड़ा भर चुका है”!",
            "cap": "“Ravana, the vessel of your sins is full now!”",
            "gv": "en-us-knox~character",
            "chant": False,
            "pause_after": 0.3,
            "see": "Rama shouting across the clearing, his bow drawn back to his ear"
        },
        {
            "id": "09.06",
            "part": "story",
            "scene": "ch09",
            "theme": "war",
            "say": "“राम, मेरा अंत कोई मनुष्य नहीं कर सकता”!",
            "cap": "“Rama, no mere human can bring my end!”",
            "gv": "en-us-knox~character",
            "chant": False,
            "pause_after": 0.3,
            "see": "Ravana roaring back with ten throats, twenty bows shooting in unison"
        },
        {
            "id": "09.07",
            "part": "story",
            "scene": "ch09",
            "theme": "war",
            "say": "पर श्रीराम का ध्यान केवल एक ही लक्ष्य पर था।",
            "cap": "Yet Sri Rama's focus remained locked upon a single target.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Rama's calm, unblinking eyes reflected in the arrowhead"
        },
        {
            "id": "09.08",
            "part": "story",
            "scene": "ch09",
            "theme": "war",
            "say": "सब कुछ थमा।",
            "cap": "All stood suspended.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.5,
            "see": "Slow motion: dust particles hovering motionless between the two heroes"
        },

        # =====================================================================
        # Scene 10: ch10 - कटते सिर | The Multiplying Heads (theme: war)
        # =====================================================================
        {
            "id": "10.01",
            "part": "story",
            "scene": "ch10",
            "theme": "war",
            "say": "श्रीराम ने एक अर्द्धचंद्र बाण खींचा।",
            "cap": "Sri Rama drew a crescent-shaped arrow.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Close-up of a silver crescent-bladed arrow (Kshurapra) gleaming on the bowstring"
        },
        {
            "id": "10.02",
            "part": "story",
            "scene": "ch10",
            "theme": "war",
            "say": "बाण छूटा और उसने रावण का एक सिर धड़ से अलग कर दिया।",
            "cap": "The arrow flew and severed one of Ravana's heads from his torso.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.3,
            "see": "A crowned head spinning through the air, crashing into the dust below"
        },
        {
            "id": "10.03",
            "part": "story",
            "scene": "ch10",
            "theme": "war",
            "say": "सिर कटकर गिरा।",
            "cap": "The severed head fell.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.3,
            "see": "The head thudding onto the red sand, eyes fluttering shut"
        },
        {
            "id": "10.04",
            "part": "story",
            "scene": "ch10",
            "theme": "war",
            "say": "पर उसी क्षण वहाँ वैसा ही एक नया सिर उग आया।",
            "cap": "Yet at that very instant, an identical new head sprouted in its place.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.3,
            "see": "A burst of dark smoke and a fresh roaring head instantly regenerating on Ravana's neck"
        },
        {
            "id": "10.05",
            "part": "story",
            "scene": "ch10",
            "theme": "war",
            "say": "नया सिर उगा।",
            "cap": "A new head sprouted.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Close-up of the brand new head laughing with mocking arrogance"
        },
        {
            "id": "10.06",
            "part": "story",
            "scene": "ch10",
            "theme": "war",
            "say": "राम ने दूसरा बाण मारा, दूसरा सिर गिरा, पर वह भी तुरंत उग गया।",
            "cap": "Rama shot a second arrow; a second head fell, yet it too sprouted back at once.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Repeat animation: another head sliced off, another instantly blooming into existence"
        },
        {
            "id": "10.07",
            "part": "story",
            "scene": "ch10",
            "theme": "war",
            "say": "एक के बाद एक सौ एक सिर काटे गए।",
            "cap": "One after another, a hundred and one heads were severed.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.3,
            "see": "A mound of fallen crowned heads piling around the chariot wheels, yet Ravana still stands whole"
        },
        {
            "id": "10.08",
            "part": "story",
            "scene": "ch10",
            "theme": "war",
            "say": "धरती सिरों से पट गई, पर रावण का बल कम न हुआ।",
            "cap": "The earth was strewn with heads, yet Ravana's strength did not diminish.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Wide shot: dozens of severed heads in the dust, yet ten heads still roar atop the chariot"
        },
        {
            "id": "10.09",
            "part": "story",
            "scene": "ch10",
            "theme": "war",
            "say": "श्रीराम मन ही मन विस्मित हुए।",
            "cap": "Sri Rama wondered in his heart.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Rama lowering his bow slightly, furrowing his brow in quiet contemplation"
        },
        {
            "id": "10.10",
            "part": "story",
            "scene": "ch10",
            "theme": "war",
            "say": "“सिर कटते ही पुनः उग आने का यह कैसा मायावी रहस्य था”!",
            "cap": "“What mysterious sorcery was this, that heads regenerated the instant they were severed!”",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.5,
            "see": "Rama whispering to himself, inspecting his golden arrows in wonder"
        },

        # =====================================================================
        # Scene 11: ch11 - मातली का गुप्त रहस्य | The Charioteer's Secret (theme: talk)
        # =====================================================================
        {
            "id": "11.01",
            "part": "story",
            "scene": "ch11",
            "theme": "talk",
            "say": "वानर सेना में भय की लहर दौड़ गई।",
            "cap": "A wave of dread rippled through the monkey army.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Vanaras whispering among themselves, gripping their clubs tightly in anxiety"
        },
        {
            "id": "11.02",
            "part": "story",
            "scene": "ch11",
            "theme": "talk",
            "say": "सिर कटने पर भी जब रावण नहीं गिरा, तो सब स्तब्ध रह गए।",
            "cap": "When Ravana did not fall even upon being beheaded, all stood stunned.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.3,
            "see": "Close-up of Sugriva and Angada looking on with tense, troubled expressions"
        },
        {
            "id": "11.03",
            "part": "story",
            "scene": "ch11",
            "theme": "talk",
            "say": "तभी सारथि मातली ने झुककर श्रीराम से कुछ निवेदन किया।",
            "cap": "Then charioteer Matali leaned over and made a humble submission to Sri Rama.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Matali leaning from the driver's seat toward Rama, gesturing toward Rama's quiver"
        },
        {
            "id": "11.04",
            "part": "story",
            "scene": "ch11",
            "theme": "talk",
            "say": "विसृजास्मै वधाय त्वमस्त्रं पैतामहं प्रभो। विनाशकालः कथितो यः सुरैः सोऽद्य वर्तते॥",
            "cap": "Valmiki Ramayana, Yuddha Kanda 6.108.2 — 'O Lord, release upon him for his destruction the missile of Grandsire Brahma; the hour of his doom, foretold by the gods, has now arrived.'",
            "gv": "en-us-knox~chant",
            "chant": True,
            "pause_after": 1.0,
            "see": "Matali speaking with hands folded; Devanagari shloka glowing above the quiver; a divine memory orb of Brahma appears"
        },
        {
            "id": "11.05",
            "part": "story",
            "scene": "ch11",
            "theme": "talk",
            "say": "“प्रभु, इसके सिर नहीं, इसकी छाती में ब्रह्मास्त्र का संधान कीजिए”!",
            "cap": "“Lord, strike not at his heads, but release the Brahmastra into his chest!”",
            "gv": "en-us-knox~character",
            "chant": False,
            "pause_after": 0.3,
            "see": "Matali pointing firmly at Ravana's armor-clad chest"
        },
        {
            "id": "11.06",
            "part": "story",
            "scene": "ch11",
            "theme": "talk",
            "say": "“देवताओं द्वारा निश्चित किया गया इसके विनाश का समय आ चुका है”।",
            "cap": "“The hour of his destruction foretold by the gods has arrived.”",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Matali's eyes urgent and devout, urging Rama to draw the supreme weapon"
        },
        {
            "id": "11.07",
            "part": "story",
            "scene": "ch11",
            "theme": "talk",
            "say": "श्रीराम को ऋषि अगस्त्य का दिया वह दिव्य बाण याद आ गया।",
            "cap": "Sri Rama remembered that divine arrow bestowed by Sage Agastya.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Memory orb: Sage Agastya presenting a gleaming, jewel-encrusted arrow in the Dandaka forest"
        },
        {
            "id": "11.08",
            "part": "story",
            "scene": "ch11",
            "theme": "talk",
            "say": "“ऋषि अगस्त्य का दिया वही अमोघ बाण”!",
            "cap": "“The very unfailing arrow given by Sage Agastya!”",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Rama's hand moving deliberately to the bottom of his golden quiver"
        },
        {
            "id": "11.09",
            "part": "story",
            "scene": "ch11",
            "theme": "talk",
            "say": "अंतिम रहस्य।",
            "cap": "The final secret.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.5,
            "see": "A golden pulse emanates from Rama's quiver as his fingers touch the arrow's feathers"
        },

        # =====================================================================
        # Scene 12: ch12 - ब्रह्मास्त्र का संधान | The Fall of the Titan (PHYSICAL CLIMAX at 78-85%, theme: war)
        # =====================================================================
        {
            "id": "12.01",
            "part": "story",
            "scene": "ch12",
            "theme": "war",
            "say": "श्रीराम ने तरकश से वह महाबाण निकाला।",
            "cap": "Sri Rama drew forth that supreme arrow from his quiver.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Rama pulling out a majestic arrow radiating blinding golden and blue light"
        },
        {
            "id": "12.02",
            "part": "story",
            "scene": "ch12",
            "theme": "war",
            "say": "जिसके पंखों में वायु और नोक पर अग्नि का वास था।",
            "cap": "In its feathers dwelt the Wind, and upon its tip burned Fire.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Macro insert: miniature whirlwinds swirling on the fletching, white fire blazing at the diamond point"
        },
        {
            "id": "12.03",
            "part": "story",
            "scene": "ch12",
            "theme": "war",
            "say": "जिसका मध्य भाग सुमेरु पर्वत की तरह अचल था।",
            "cap": "Whose shaft was firm and immovable as Mount Meru.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "The black and gold shaft carved with sacred Vedic runes glowing with celestial power"
        },
        {
            "id": "12.04",
            "part": "story",
            "scene": "ch12",
            "theme": "war",
            "say": "श्रीराम ने वैदिक मंत्रों से उसका संधान किया।",
            "cap": "Sri Rama invoked it with sacred Vedic mantras.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Devanagari syllables orbiting the arrow as Rama murmurs the ancient invocation"
        },
        {
            "id": "12.05",
            "part": "story",
            "scene": "ch12",
            "theme": "war",
            "say": "धनुष की डोरी कान तक खिंच गई।",
            "cap": "The bowstring was drawn back to his ear.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.3,
            "see": "Extreme close-up of Rama's fingers pulling the golden cord, muscles tensed like iron"
        },
        {
            "id": "12.06",
            "part": "story",
            "scene": "ch12",
            "theme": "war",
            "say": "स विसृष्टो महावेगः शरीरान्तकरः शरः। बिभेद हृदयं तस्य रावणस्य दुरात्मनः॥",
            "cap": "Valmiki Ramayana, Yuddha Kanda 6.108.18 — 'Released with immense velocity, that supreme arrow, ender of bodies, pierced the heart of the evil-minded Ravana.'",
            "gv": "en-us-knox~chant",
            "chant": True,
            "pause_after": 1.0,
            "see": "Slow motion release: the arrow bursts forward in a vortex of flame and wind; Sanskrit verse etched in fire across the sky"
        },
        {
            "id": "12.07",
            "part": "story",
            "scene": "ch12",
            "theme": "war",
            "say": "तीर छूटा।",
            "cap": "The arrow flew.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.3,
            "see": "A white-hot beam of light piercing the battlefield dust at blinding speed"
        },
        {
            "id": "12.08",
            "part": "story",
            "scene": "ch12",
            "theme": "war",
            "say": "उसने सीधे रावण की छाती को चीर दिया।",
            "cap": "It pierced straight through Ravana's chest.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.3,
            "see": "Impact flash: the arrow shattering the golden breastplate and entering Ravana's chest"
        },
        {
            "id": "12.09",
            "part": "story",
            "scene": "ch12",
            "theme": "war",
            "say": "बाण धरती में समाकर वापस राम के तरकश में लौट आया।",
            "cap": "The arrow plunged into the earth and returned purified to Rama's quiver.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "The arrow exiting Ravana's back, entering the ground, and flying cleanly back into Rama's quiver"
        },
        {
            "id": "12.10",
            "part": "story",
            "scene": "ch12",
            "theme": "war",
            "say": "धनुष छूटा।",
            "cap": "The bow slipped.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.3,
            "see": "Ravana's great bow clattering down the steps of his chariot platform"
        },
        {
            "id": "12.11",
            "part": "story",
            "scene": "ch12",
            "theme": "war",
            "say": "बीस भुजाएँ ढीली पड़ गईं।",
            "cap": "Twenty arms went slack.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.3,
            "see": "Ravana's twenty arms dropping heavily to his sides"
        },
        {
            "id": "12.12",
            "part": "story",
            "scene": "ch12",
            "theme": "war",
            "say": "दस सिर झुक गए।",
            "cap": "Ten heads bowed.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.3,
            "see": "The ten crowned heads slumping forward in unison"
        },
        {
            "id": "12.13",
            "part": "story",
            "scene": "ch12",
            "theme": "war",
            "say": "रावण गिरा।",
            "cap": "Ravana fell.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.3,
            "see": "The colossal body falling backward from the chariot, crashing into the dust below"
        },
        {
            "id": "12.14",
            "part": "story",
            "scene": "ch12",
            "theme": "war",
            "say": "धूल का बवंडर।",
            "cap": "A whirlwind of dust.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.3,
            "see": "A dense cloud of grey dust billowing around the fallen giant"
        },
        {
            "id": "12.15",
            "part": "story",
            "scene": "ch12",
            "theme": "war",
            "say": "सन्नाटा।",
            "cap": "Silence.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.8,
            "see": "Wide frozen tableau: the battlefield enveloped in deep, breathless stillness"
        },

        # =====================================================================
        # Scene 13: ch13 - सन्नाटा और विलाप | The Brother Weeps (theme: grief)
        # =====================================================================
        {
            "id": "13.01",
            "part": "story",
            "scene": "ch13",
            "theme": "grief",
            "say": "युद्ध समाप्त हो चुका था।",
            "cap": "The war was over.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Wide shot of the silent battlefield under the fading evening light, flags drooping"
        },
        {
            "id": "13.02",
            "part": "story",
            "scene": "ch13",
            "theme": "grief",
            "say": "वानरों ने अपने हथियार नीचे रख दिए।",
            "cap": "The vanaras set down their weapons.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Vanara warriors letting rocks and clubs slip from their hands onto the sand"
        },
        {
            "id": "13.03",
            "part": "story",
            "scene": "ch13",
            "theme": "grief",
            "say": "कोई जयघोष नहीं हुआ।",
            "cap": "There was no victory cheer.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Solemn faces of Rama, Lakshmana, and Hanuman looking toward the fallen king"
        },
        {
            "id": "13.04",
            "part": "story",
            "scene": "ch13",
            "theme": "grief",
            "say": "विभीषण आगे बढ़े।",
            "cap": "Vibhishana stepped forward.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Vibhishana walking in silhouette through the settling dust, clutching his robe"
        },
        {
            "id": "13.05",
            "part": "story",
            "scene": "ch13",
            "theme": "grief",
            "say": "धूल में पड़े अपने बड़े भाई को देखकर वे बिलख पड़े।",
            "cap": "Seeing his elder brother lying in the dust, he broke down weeping.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.3,
            "see": "Vibhishana falling to his knees beside Ravana's motionless body, tears streaming"
        },
        {
            "id": "13.06",
            "part": "story",
            "scene": "ch13",
            "theme": "grief",
            "say": "“भैया, मैंने आपको बार-बार समझाया था, आपने धर्म नहीं सुना”!",
            "cap": "“Brother, I counseled you again and again, yet you did not heed dharma!”",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Vibhishana clasping Ravana's limp hand, his voice choking with grief"
        },
        {
            "id": "13.07",
            "part": "story",
            "scene": "ch13",
            "theme": "grief",
            "say": "“आज तीनों लोकों का राजा मिट्टी में सो रहा है”।",
            "cap": "“Today the king of three worlds sleeps in the dust.”",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Vibhishana looking at the ten unmoving faces, the royal crowns scattered"
        },
        {
            "id": "13.08",
            "part": "story",
            "scene": "ch13",
            "theme": "grief",
            "say": "आँसू और धूल।",
            "cap": "Tears and dust.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.3,
            "see": "Macro shot: tears falling on the blood-stained breastplate of Ravana"
        },
        {
            "id": "13.09",
            "part": "story",
            "scene": "ch13",
            "theme": "grief",
            "say": "विभीषण का मन ग्लानि और पीड़ा से भर उठा।",
            "cap": "Vibhishana's heart was filled with grief and deep anguish.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.5,
            "see": "Vibhishana bowing his forehead against the earth beside his brother"
        },

        # =====================================================================
        # Scene 14: ch14 - मरणान्तानि वैराणि | Enmity Ends with Death (QUIET MORAL CLIMAX, theme: divine)
        # =====================================================================
        {
            "id": "14.01",
            "part": "story",
            "scene": "ch14",
            "theme": "divine",
            "say": "विभीषण ने रोते हुए अपना सिर झुका लिया।",
            "cap": "Weeping, Vibhishana bowed his head.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.3,
            "see": "Vibhishana seated in grief on the ground beside his fallen brother"
        },
        {
            "id": "14.02",
            "part": "story",
            "scene": "ch14",
            "theme": "divine",
            "say": "“प्रभु, जिसने परस्त्री का हरण किया, उसका संस्कार मैं कैसे करूँ”?।",
            "cap": "“Lord, how can I perform the funeral rites of one who abducted another's wife?”",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Vibhishana turning to Rama with folded, trembling hands, conflicted in soul"
        },
        {
            "id": "14.03",
            "part": "story",
            "scene": "ch14",
            "theme": "divine",
            "say": "श्रीराम आगे बढ़े और उन्होंने विभीषण के कंधे पर हाथ रखा।",
            "cap": "Sri Rama stepped forward and placed a gentle hand on Vibhishana's shoulder.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Rama kneeling beside Vibhishana, his expression filled with immense compassion and grace"
        },
        {
            "id": "14.04",
            "part": "story",
            "scene": "ch14",
            "theme": "divine",
            "say": "मरणान्तानि वैराणि निवृत्तं नः प्रयोजनम्। क्रियतामस्य संस्कारो ममाप्येष यथा तव॥",
            "cap": "Valmiki Ramayana, Yuddha Kanda 6.109.25 — 'Enmities end with death. Our purpose is fulfilled. Perform his funeral rites; he is as much mine now as he is yours.'",
            "gv": "en-us-knox~chant",
            "chant": True,
            "pause_after": 1.0,
            "see": "Devanagari shloka glowing softly above Rama's compassionate hand resting on Vibhishana's shoulder"
        },
        {
            "id": "14.05",
            "part": "story",
            "scene": "ch14",
            "theme": "divine",
            "say": "“विभीषण, मृत्यु के साथ सब वैर समाप्त हो जाते हैं”।",
            "cap": "“Vibhishana, with death all enmities come to an end.”",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Rama speaking with calm, noble dignity, looking at the fallen monarch"
        },
        {
            "id": "14.06",
            "part": "story",
            "scene": "ch14",
            "theme": "divine",
            "say": "“हमारा युद्ध का प्रयोजन पूरा हो गया”।",
            "cap": "“Our purpose of battle has been accomplished.”",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Rama gesturing gently toward the silent battlefield"
        },
        {
            "id": "14.07",
            "part": "story",
            "scene": "ch14",
            "theme": "divine",
            "say": "“इनका विधिवत संस्कार करो, अब यह तुम्हारे ही नहीं, मेरे भी भाई हैं”।",
            "cap": "“Perform his proper rites; he is no longer only your brother, he is mine as well.”",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Rama offering folded hands in solemn respect toward Ravana's body"
        },
        {
            "id": "14.08",
            "part": "story",
            "scene": "ch14",
            "theme": "divine",
            "say": "शांत स्वर।",
            "cap": "A tranquil voice.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.3,
            "see": "Rama's eyes filled with solemn grace, lifting Vibhishana up from the ground"
        },
        {
            "id": "14.09",
            "part": "story",
            "scene": "ch14",
            "theme": "divine",
            "say": "विभीषण ने हाथ जोड़कर भगवान के चरणों को स्पर्श किया।",
            "cap": "Vibhishana joined his hands and touched the Lord's feet.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Vibhishana touching Rama's feet, finding peace amidst sorrow"
        },
        {
            "id": "14.10",
            "part": "story",
            "scene": "ch14",
            "theme": "divine",
            "say": "“प्रभु, आपकी दया असीम है”।",
            "cap": "“Lord, your mercy is boundless.”",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.5,
            "see": "Vibhishana looking up with eyes filled with gratitude and devotion"
        },

        # =====================================================================
        # Scene 15: ch15 - मंदोदरी और अंतिम सच | Mandodari and the Closing Truth (theme: love)
        # =====================================================================
        {
            "id": "15.01",
            "part": "story",
            "scene": "ch15",
            "theme": "love",
            "say": "लंका के द्वार से महारानी मंदोदरी पहुँचीं।",
            "cap": "From the gates of Lanka arrived Queen Mandodari.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Mandodari dressed in simple mourning silk, walking through the silent vanara ranks"
        },
        {
            "id": "15.02",
            "part": "story",
            "scene": "ch15",
            "theme": "love",
            "say": "वे अपने पति के शरीर के पास घुटनों के बल बैठ गईं।",
            "cap": "She fell to her knees beside her husband's body.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.3,
            "see": "Mandodari kneeling beside Ravana, lifting his cold hand to her cheek"
        },
        {
            "id": "15.03",
            "part": "story",
            "scene": "ch15",
            "theme": "love",
            "say": "“तुमने तीनों लोकों को जीत लिया था, पर अपनी इंद्रियों को नहीं जीत पाए”।",
            "cap": "“You had conquered the three worlds, yet you could not conquer your own senses.”",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Mandodari whispering into Ravana's ear, tears falling silently upon his cheek"
        },
        {
            "id": "15.04",
            "part": "story",
            "scene": "ch15",
            "theme": "love",
            "say": "चंदन की लकड़ियों पर पवित्र अग्नि प्रज्वलित की गई।",
            "cap": "The sacred fire was kindled upon the sandalwood pyre.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "A golden flame rising gently from the sandalwood funeral pyre into the twilight sky"
        },
        {
            "id": "15.05",
            "part": "story",
            "scene": "ch15",
            "theme": "love",
            "say": "राख और धुआँ।",
            "cap": "Ash and smoke.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Sacred smoke carrying embers up into the evening breeze"
        },
        {
            "id": "15.06",
            "part": "close",
            "scene": "ch15",
            "theme": "love",
            "say": "रावण को राम के बाण ने बाद में मारा, उसके अपने अहंकार ने पहले मार दिया था।",
            "cap": "Rama's arrow slew Ravana later; his own arrogance had already slain him long before.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.4,
            "see": "Closing truth frame: Ravana's proud shadow fading against the rising sacred flames"
        },
        {
            "id": "15.07",
            "part": "close",
            "scene": "ch15",
            "theme": "love",
            "say": "उसे किसी शत्रु की शक्ति ने नहीं, उसकी अपनी हठ ने गिराया।",
            "cap": "It was not the might of an enemy that felled him, but his own obstinacy.",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.4,
            "see": "The pyre glowing against the darkening sea, smoke ascending straight to the stars"
        },
        {
            "id": "15.08",
            "part": "close",
            "scene": "ch15",
            "theme": "love",
            "say": "धूल में पड़ा वही सोने का मुकुट, जिस पर कभी तीनों लोक सिर झुकाते थे।",
            "cap": "In the dust lies that same golden crown before which the three worlds once bowed.",
            "gv": "en-us-knox",
            "chant": False,
            "pause_after": 0.3,
            "see": "Callback to opening picture: extreme close-up of the ten-crested golden crown resting in the dark sand"
        },
        {
            "id": "15.09",
            "part": "close",
            "scene": "ch15",
            "theme": "love",
            "say": "उस मुकुट पर हवा से उड़कर एक अकेली लाल पंखुड़ी आ गिरी।",
            "cap": "Upon that crown drifted a single red petal carried by the wind.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.3,
            "see": "Final image: a solitary crimson lotus petal landing softly on the ruby crest of the crown, no words"
        },
        {
            "id": "15.10",
            "part": "close",
            "scene": "ch15",
            "theme": "love",
            "say": "शांत।",
            "cap": "Still.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.8,
            "see": "Hold on the crown and petal as the camera slowly pulls back into the twilight mist"
        },

        # =====================================================================
        # Scene 16: ch16 - अगली कथा — राम सेतु | Next Story: Ram Setu (theme: night)
        # =====================================================================
        {
            "id": "16.01",
            "part": "next",
            "scene": "ch16",
            "theme": "night",
            "say": "पर यह वानर सेना उस पार लंका तक पहुँची कैसे थी?",
            "cap": "Yet how did this monkey army cross the vast ocean to reach Lanka in the first place?",
            "gv": "en-us-knox~dramatic",
            "chant": False,
            "pause_after": 0.4,
            "see": "Night ocean under the moon; vast blue waves rolling against the rocky shore"
        },
        {
            "id": "16.02",
            "part": "next",
            "scene": "ch16",
            "theme": "night",
            "say": "अगली कथा में—राम सेतु की कहानी, जहाँ पत्थरों ने तैरना सीखा।",
            "cap": "In the next story—the tale of Ram Setu, where stones learned to float.",
            "gv": "en-us-knox~soft",
            "chant": False,
            "pause_after": 0.6,
            "see": "A floating boulder carved with the name 'RAMA' resting serenely on the ocean waves"
        }
    ]

    chapters = [
        {"t": "0:00", "en": "Dawn of the Final Field", "hi": "रणक्षेत्र की भोर"},
        {"t": "0:48", "en": "The Solitary King", "hi": "पिछली कथा और अकेला राजा"},
        {"t": "1:32", "en": "The Spear of Maya", "hi": "शक्ति का वार"},
        {"t": "2:18", "en": "The Weight of Twenty Arms", "hi": "बीस भुजाओं का भार"},
        {"t": "3:02", "en": "The Breath Returns", "hi": "संजीवनी और प्रतिज्ञा"},
        {"t": "3:45", "en": "Chariot of the Gods", "hi": "मातली का आगमन"},
        {"t": "4:32", "en": "The Turning Chariot", "hi": "मुड़ता हुआ रथ"},
        {"t": "5:20", "en": "Hymn of the Sun", "hi": "आदित्य हृदय"},
        {"t": "6:08", "en": "Duel of the Skies", "hi": "आकाश में महायुद्ध"},
        {"t": "6:52", "en": "The Multiplying Heads", "hi": "कटते सिर"},
        {"t": "7:38", "en": "The Charioteer's Secret", "hi": "मातली का गुप्त रहस्य"},
        {"t": "8:22", "en": "The Fall of the Titan", "hi": "ब्रह्मास्त्र का संधान"},
        {"t": "9:10", "en": "The Brother Weeps", "hi": "सन्नाटा और विलाप"},
        {"t": "9:55", "en": "Enmity Ends with Death", "hi": "मरणान्तानि वैराणि"},
        {"t": "10:42", "en": "Mandodari and the Closing Truth", "hi": "मंदोदरी और अंतिम सच"},
        {"t": "11:28", "en": "Next Story: Ram Setu", "hi": "अगली कथा — राम सेतु"}
    ]

    gstyles = {
        "en-us-knox": "A warm Hindi storyteller telling a sacred old story to a family at night. Steady, clear and intimate, with a gentle natural rise and fall in every sentence, like a grandparent who loves this story. Never flat, never theatrical. Speak in Hindi.",
        "en-us-knox~soft": "Soft, low and slow, close to the listener, with a warm, fully voiced tone (NOT a whisper): the voice drops lower and quieter, heavy with feeling, for grief, silence, a gentle god or a last breath. Unhurried, with the end of each sentence sinking down. Speak in Hindi.",
        "en-us-knox~dramatic": "A gripping storyteller at the most exciting moment: strong, vivid and alive, with a wide rise and fall in pitch and clear emphasis on the key word. Awe and urgency, never shouting. Questions are said firmly and level, because the teller knows the answer. Speak in Hindi.",
        "en-us-knox~character": "Act the quoted words of a character in the story with real emotion. Here: Ravana, a fierce proud king roaring with defiance; Rama, calm, firm and sorrowful; or Lakshmana and Vibhishana. Clearly different from the narrator: higher, firmer, strong stress on key words, wide rise and fall. Not too fast. Speak in Hindi.",
        "en-us-knox~chant": "Recite this Sanskrit verse in correct classical Sanskrit pronunciation, slowly, in a resonant devotional chanting tone, like a pandit reciting a shloka at the start of a prayer, with a steady rising and falling cadence."
    }

    doc = {
        "id": "film-r-ravana-end",
        "kind": "film",
        "title": "How Ravana Really Fell | उसका आख़िरी दिन — रावण का अंत",
        "topic": "epic",
        "music": "brand/music/cinematic.wav",
        "voice": {
            "engine": "gemini",
            "name": "en-us-knox",
            "fallback": "hi-IN-MadhurNeural"
        },
        "chapters": chapters,
        "lines": lines,
        "gstyles": gstyles
    }
    return doc

if __name__ == "__main__":
    d = create_script()
    os.makedirs("channel/scripts/drafts/film-r-ravana-end", exist_ok=True)
    out_path = "channel/scripts/drafts/film-r-ravana-end/script.json"
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(d, f, ensure_ascii=False, indent=2)
    print(f"Wrote {len(d['lines'])} lines to {out_path}")
