#!/usr/bin/env python3
"""Make the YouTube thumbnail for each Short: channel/thumbs/<id>.png (1080x1920 portrait, under 2 MB).

A thumbnail is a hard requirement before any YouTube upload (PRINCIPLES.md rule 12): an eye-catching
Roman Hinglish headline of at most 4 short words per line, a kicker chip, the video's own hero card and the
AlphaMind Minutes mark. The text lives in SPEC below; the picture is the hero card taken from the script.

Usage: make_thumbs.py [--all | <id> ...]      (one Remotion still at a time, 16 GB Mac)
"""
import json
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
STUDIO = ROOT / "studio"
OUT = ROOT / "thumbs"
ACCENT = {"money": "#2BD97C", "self-growth": "#FFD400", "heroes": "#FF9933", "wisdom": "#FFD400",
          "recap": "#FFD400", "ai": "#4DA8FF", "creator": "#FF7AC6"}

# id: (headline lines, '*' marks the gold line, kicker, hero line index in the script)
SPEC = {
    "01-mon-self-growth": (["HABIT", "*TIKTI*", "NAHI?"], "2 MINUTE RULE", 1),
    "02-tue-ai-interview": (["AI SE", "*GRILL*", "HOIYE"], "INTERVIEW KAL HAI?", 3),
    "03-wed-indian-hero": (["SEAT", "NAHI", "*MILI*"], "PHIR BHI MISSILE MAN", 3),
    "04-thu-wisdom": (["RESULT", "KI", "*TENSION?*"], "GITA 2.47", 4),
    "05-fri-creator-hooks": (["EK VIDEO", "*PAANCH*", "HOOK"], "KAUN JEETEGA?", 1),
    "06-sat-money": (["800 LOG", "=", "*1 CRORE*"], "SMALL BUSINESS", 4),
    "07-sun-recap": (["HAFTE KI", "*4*", "BAATEIN"], "WEEK RECAP", 0),
    "08-mon-career-proof": (["DEGREE", "*YA KAAM?*"], "NAUKRI KI SOCH", 0),
    "09-tue-shop-whatsapp": (["DUKAAN", "KA", "*WHATSAPP*", "CHANNEL"], "FREE TIP", 1),
    "10-wed-context-window": (["AI KITNA", "*YAAD*", "RAKHE?"], "CONTEXT WINDOW", 2),
    "11-mon-generalist": (["SIRF EK", "*SKILL*", "KAAFI", "NAHI?"], "AI KA DAUR", 1),
    "12-tue-original": (["COPY YA", "*CREATE?*"], "AI KE DAUR MEIN", 2),
    "13-wed-ten-biz": (["EK BADA", "YA *KAI*", "CHHOTE?"], "BUSINESS SOCH", 0),
    "14-thu-kickstart": (["MOOD KA", "*WAIT*", "MAT KARO"], "SHURU KARO", 2),
    "15-fri-ai-levels": (["AI", "SEEKHO", "*5 LEVEL*"], "BEGINNER GUIDE", 0),
    "16-micro-niche": (["CHHOTI", "*PROBLEM*", "BADA MAUKA"], "CHHOTA BUSINESS", 5),
    "17-peer-group": (["AKELE", "*MAT*", "SEEKHO"], "APNA GROUP BANAO", 1),
    "18-clear-brief": (["EK KAAM", "*DO SAWAAL*", "FARAK DEKHO"], "AI SE BEHTAR JAWAB", 5),
    "19-birsa-munda": (["15 NOV", "*GAURAV*", "DIVAS"], "BIRSA MUNDA KI YAAD", 0),
    "20-padhne-ki-habit": (["PASAND KI", "*KITAAB*", "PADHO"], "PADHNE KI HABIT", 2),
    "21-student-ka-pehla-ai-kaam": (["PEHLA", "*KAAM*", "SAMBHALO"], "STUDENT + AI", 2),
    "22-cv-raman": (["SAMUNDAR", "*NEELA*", "KYUN?"], "C. V. RAMAN", 0),
    "23-diwali-diya": (["DIWALI", "*DIYA*", "KYUN?"], "PARAMPARA", 2),
    "27-birsa-munda-v2": (["15 NOV", "KA", "*MATLAB?*"], "BACHCHE KO 3 BAATEIN", 0),
    "28-roz-ek-english-line": (["ROZ EK", "*ENGLISH*", "LINE"], "10 SECOND KI HABIT", 0),
    "26-interview-kamra-awaaz": (["INTERVIEW", "MEIN KAISE", "*DIKHTE?*"], "3 MINUTE, 3 CHECK", 0),
    "24-ai-quiz-khud-ko": (["AI SE", "*SAWAAL*", "MAANGO"], "PADHAI KA ULTA TARIKA", 2),
    "25-gita-6-5-khud-ko-uthao": (["ALARM BAJE", "*KHUD KO*", "UTHAO"], "GITA 6.5", 2),
    "29-surpanakha-panchavati": (["GUSSA", "*KITNA DOOR*", "GAYA?"], "RAMAYAN KA RASTA", 0),
    # 39: no birth year, no death day in the headline or hero (owner brief). Hero = line 5 (bare stone steps, card
    # 'Sirf tareekhein', no full date shown). The AlphaMind mark sits over the bottom step block (shared Thumb.tsx layout).
    "39-rani-lakshmibai-jhansi": (["JHANSI KI", "*TEEN KADAM*", "YAAD RAKHO"], "RANI KI KAHANI", 5),
    "40-padhai-man-nahi-lagta": (["MAN NAHI?", "*5 MINUTE*", "SHURU KARO"], "PADHAI KA PEHLA KADAM", 0),
    # 41: Salim Ali (normal Short, heroes lane). Date and nickname are sourced (SACON, Wikipedia; see the video's facts).
    # Hero = line 0 'sa_stones_intro' (frame-0 premise: man and sparrow at the stone steps, 'Teen kadam').
    "41-salim-ali-parinde": (["SALIM ALI", "*12 NOV*", "1896"], "BIRDMAN OF INDIA", 0),
    # 42: Roz Rs 50 bachao (normal Short, money lane). Plain saving arithmetic from the script (50 x 365 = 18,250; no returns).
    # Hero = line 0 'bj_shelf_hand' (frame-0 premise: jar, hand with Rs 50 note, calendar). Nothing in it slides off by frame 80.
    "42-roz-50-bachao": (["ROZ", "*RS 50*", "SAAL BHAR?"], "BACHAT KA HISAAB", 0),
    # 43: Guru Nanak ki Ang 1245 (wisdom lane). Respectful: no figure of Guru Nanak Dev Ji anywhere; the name is only
    # text. Hero = line 0 'gn_shop_dusk' (frame-0 premise: dusk shop, shopkeeper, golden roti; no Guru figure).
    "43-guru-nanak-ghaal-khaye": (["SHAAM KO", "KISI KO", "*KUCH DIYA?*"], "GURU NANAK KI SEEKH", 0),
    # Chhath week (normal Shorts, not epic): hero = frame-0 premise card of each video (its own script show).
    "34-chhath-arghya": (["KIS SURAJ", "KO", "*ARGHYA?*"], "CHHATH KE 4 DIN", 0),
    "35-chhath-nahay-khay": (["NAHAY KHAY", "*13 NOV*", "KYA KARTE?"], "CHHATH KA PEHLA DIN", 0),
    "36-chhath-kharna": (["KHEER PEHLE", "*KISE MILTI?*", "14 NOV"], "KHARNA KI KHEER", 0),
    "37-chhath-sandhya-arghya": (["SIRF SUBAH?", "*TEESRA DIN*", "15 NOV"], "SANDHYA ARGHYA", 0),
    "38-chhath-usha-arghya": (["VRAT KAB", "*TOOTEGA?*", "ARGHYA BAAD"], "CHHATH DIN 4", 0),
    # Epic Miniature hero: "epic:<shot>" = that shot of the video's own Epic Miniature scenes (shots30.tsx S0,
    # Sita calm, palms joined, unlit pyre at dusk; the frame-0 cover). No flames or figure of Agni on the thumb.
    "30-sita-agni-pariksha": (["AAG MEIN", "*KADAM*", "KYUN RAKHA?"], "VALMIKI KA JAWAB", "epic:0"),
    # Epic Miniature hero: "epic:9" = S4 of video 31 (shots31.tsx, SHOTS31 index 9): Sita in the arch, head lifted
    # to level, palms joined (namaste), lips moving with the voice. Calm, no gore, no judgement; the earth goddess
    # is not in this shot.
    "31-sita-dharti-mein-samaa": (["SITA NE", "*DHARTI SE*", "KYA MAANGA?"], "VALMIKI KA BAYAAN", "epic:9"),
    # Epic Miniature hero: "epic:0" = S0 of video 32 (shots32.tsx, SHOTS32 index 0): frame 0 cover, Ekalavya with the
    # bow lowered, pranam at the chest, the clay Drona on its mound. No hands close up, no wound, no blood.
    "32-ekalavya-guru-dakshina": (["MITTI KE", "*GURU*", "KYA SEEKHA?"], "MAHABHARAT KI KAHANI", "epic:0"),
    # Epic Miniature hero: "epic:0" = S0 of video 33 (shots33.tsx, SHOTS33 index 0): frame 0 cover, Draupadi calm and
    # front-centre in the sabha at dusk, palms as in the script. No dice-game violence, no gore, no judgement of Duryodhan.
    "33-sabha-dice-game": (["DRAUPADI NE", "*TEESRA*", "MAANGA NAHI?"], "SABHA PARVA KA SAWAAL", "epic:0"),
    # 44: AI seekhne ke 5 kadam, "3 cheezein" (AI & Tech lane, opinion, no tool names, no income claim). Hero = line 0
    # 'skip_rucksack_premise' (frame-0 premise: stuffed school rucksack, card 'Kya chhodein?'). Headline 3 lines, 6 words.
    "44-ai-seekhne-ke-5-kadam": (["AI SEEKHNA?", "*3 CHEEZEIN*", "ABHI CHHODO"], "AI SEEKHNE KA RASTA", 0),
}


def find_script(sid):
    return next(ROOT.glob(f"scripts/week*/{sid}.json"))


def make(sid):
    lines, kicker, hero = SPEC[sid]
    script = json.loads(find_script(sid).read_text())
    if isinstance(hero, str):  # "epic:<shot>": one Epic Miniature shot of this video (studio/src/epic/mini)
        show = {"kind": "epic", "label": sid, "count": int(hero.split(":")[1])}
    else:
        show = script["lines"][hero]["show"]
    props = {"headline": lines, "kicker": kicker, "show": show,
             "accent": ACCENT.get(script["topic"], "#FFD400")}
    OUT.mkdir(exist_ok=True)
    pf = OUT / f".{sid}.props.json"
    pf.write_text(json.dumps(props))
    out = OUT / f"{sid}.png"
    r = subprocess.run(["npx", "remotion", "still", "Thumb", str(out), f"--props={pf}", "--frame=80"],
                       cwd=STUDIO, capture_output=True, text=True)
    pf.unlink(missing_ok=True)
    if r.returncode != 0 or not out.exists():
        print(sid, "FAILED", r.stderr[-400:])
        return False
    print(sid, "->", out.name, f"{out.stat().st_size / 1024:.0f} KB")
    return True


if __name__ == "__main__":
    ids = list(SPEC) if "--all" in sys.argv else [a for a in sys.argv[1:] if not a.startswith("-")]
    if not ids:
        sys.exit(__doc__)
    ok = all([make(i) for i in ids])
    sys.exit(0 if ok else 1)
