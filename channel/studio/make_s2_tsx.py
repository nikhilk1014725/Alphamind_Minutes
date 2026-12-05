#!/usr/bin/env python3
"""Generate channel/studio/src/leela/shorts/RavS2.tsx for Short 2:
Aditya Hridaya & The Chariot of Heaven | जब रणभूमि में उतरा स्वर्ग का रथ
Composition: RavS2Short (1080x1920, 30fps, 2104 frames, ~70.1s)
"""

CODE = '''// Ravana Short s2: Aditya Hridaya & The Chariot of Heaven | जब रणभूमि में उतरा स्वर्ग का रथ
// Leela standard, 9:16 vertical, 1080x1920, 30 fps. Id: RavS2Short.
// Bulletproof vertical staging: 200px+ clean headroom, zero text overlap on faces, grounded figures, canonical Ashva horses.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Figure, GOLD, INK, ItemArt, pose as basePose} from '../Figure';
import type {Char, Mood, PoseData, PoseName} from '../Figure';
import {CAST} from '../Cast';
import {Defs, Dust, Orb} from '../Set';
import {Ranbhoomi, ShoreCamp, SeaDusk, LankaSabha} from '../Places';
import type {PlaceProps} from '../Places';
import {ThemeBackdrop, ThemeId} from '../Theme';
import {IndraChariot, RavanaChariot} from '../Props';
import {AshvaFigure} from '../../soft/cast/Ashva.draft';
import {LeelaShortOutro, SHORT_OUTRO_SEC} from '../Bookends';

export const FPS = 30;
export const STORY_END = 65.643;
export const TOTAL_SEC = STORY_END + SHORT_OUTRO_SEC;
export const RAV_S2_FRAMES = Math.round(TOTAL_SEC * FPS);

const FR = (s: number) => Math.round(s * FPS);
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const iv = (v: number, r: number[], o: number[]) => interpolate(v, r, o, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// ---------------------------------------------------------------- Lines from timeline.json
type Line = {
  id: string;
  say: string;
  cap: string;
  start: number;
  end: number;
  next?: number;
  chant?: boolean;
};

const LINES: Line[] = [
  {id: '01.01', start: 0.35, end: 3.90, next: 4.15, say: 'रणभूमि में थके राम के सामने, अचानक स्वर्ग का रथ उतरा।', cap: 'Before weary Rama on the battlefield, the chariot of heaven suddenly descended.'},
  {id: '01.02', start: 4.15, end: 7.51, next: 7.82, say: 'रावण विशाल रथ पर था, और राम नंगे पाँव धूल में।', cap: 'Ravana was mounted on a colossal chariot, while Rama stood barefoot in the dust.'},
  {id: '01.03', start: 7.82, end: 13.49, next: 13.89, chant: true, say: 'आदित्यहृदयं पुण्यं सर्वशत्रुविनाशनम्। जयावहं जपेन्नित्यमक्षयं परमं शिवम्॥', cap: 'Valmiki Ramayana 6.105.4 — This sacred hymn of the Sun destroys all enemies and brings victory.'},
  {id: '02.01', start: 13.89, end: 16.52, next: 16.72, say: 'लंका में अंतिम दिन का महासंग्राम छिड़ा था।', cap: 'On the battlefield of Lanka, the fierce combat of the final day had begun.'},
  {id: '02.02', start: 16.72, end: 19.59, next: 19.79, say: 'रावण सोने के विशाल रथ से बाण बरसा रहा था।', cap: 'Ravana rained down endless arrows from a massive golden chariot.'},
  {id: '02.03', start: 19.79, end: 22.34, next: 22.59, say: 'श्रीराम तपती धूल पर नंगे पाँव डटे थे।', cap: 'Sri Rama stood firm barefoot upon the scorching red dust.'},
  {id: '02.04', start: 22.59, end: 25.21, next: 25.51, say: 'लगातार युद्ध से उनकी भुजाएँ शिथिल थीं।', cap: 'From relentless warfare, his arms had grown weary.'},
  {id: '03.01', start: 25.51, end: 28.50, next: 28.70, say: 'तभी आकाश से महर्षि अगस्त्य रणभूमि में उतरे।', cap: 'Just then, Maharshi Agastya descended onto the battlefield from the heavens.'},
  {id: '03.02', start: 28.70, end: 31.19, next: 31.39, say: 'ऋषि ने श्रीराम को गोपनीय रहस्य बताया।', cap: 'The sage revealed a sacred secret to Sri Rama.'},
  {id: '03.03', start: 31.39, end: 35.01, next: 35.26, say: '“हे राम, प्रत्यक्ष सूर्य की आराधना करो, विजय निश्चित है”!', cap: '“O Rama, worship the living Sun; victory is certain!”'},
  {id: '03.04', start: 35.26, end: 38.50, next: 38.80, say: 'श्रीराम ने तीन बार आचमन कर भास्कर को नमन किया।', cap: 'Sri Rama sipped water three times and bowed to the Sun Lord.'},
  {id: '04.01', start: 38.80, end: 41.58, next: 41.77, say: 'सूर्य-किरणों से उनका रोम-रोम ऊर्जा से भर गया।', cap: 'From the solar rays, every pore of his being filled with divine vigor.'},
  {id: '04.02', start: 41.77, end: 44.74, next: 44.94, say: 'उसी क्षण बादलों को चीरता देवराज का रथ उतरा।', cap: "At that very instant, parting the clouds, King Indra\\'s divine chariot swept downward."},
  {id: '04.03', start: 44.94, end: 48.24, next: 48.44, say: 'दिव्य श्वेत घोड़ों के साथ सारथि मातलि ने हाथ जोड़े।', cap: 'Beside divine white steeds, charioteer Matali folded his hands in reverence.'},
  {id: '04.04', start: 48.44, end: 51.35, next: 51.66, say: '“प्रभु, देवराज ने आपके लिए यह रथ भेजा है”!', cap: '“Lord, the King of Gods has sent this chariot for you!”'},
  {id: '05.01', start: 51.66, end: 54.52, next: 54.73, say: 'श्रीराम परिक्रमा कर पूरे तेज से रथ पर चढ़े।', cap: 'Sri Rama circumambulated the chariot and mounted it in full radiant splendor.'},
  {id: '05.02', start: 54.73, end: 58.14, next: 58.39, say: 'अब युद्ध बराबर था, और धर्म के साथ सारा ब्रह्मांड।', cap: 'Now the duel was on equal terms, and the whole cosmos stood with Dharma.'},
  {id: '05.03', start: 58.39, end: 61.12, next: 61.41, say: 'भीतर का आत्मबल जागते ही राह मिल जाती है।', cap: 'When inner strength awakens, the outer path reveals itself.'},
  {id: '05.04', start: 61.41, end: 64.74, next: 65.64, say: 'सब साधन चूकने पर, सत्य ही स्वर्ग का रथ बनता है।', cap: 'When all earthly means fail, truth itself becomes the chariot of heaven.'},
];

// ---------------------------------------------------------------- Visual Props & Overlays
const ChantCard: React.FC<{ln: Line; t: number; o: number}> = ({ln, t, o}) => (
  <g opacity={o}>
    <rect x={60} y={120} width={960} height={380} rx={28} fill="#0b172a" opacity={0.92} stroke={GOLD} strokeWidth={3} />
    {/* Solar Mandala Inset */}
    <g transform="translate(540 200)">
      <circle cx={0} cy={0} r={42} fill="#ffc107" filter="drop-shadow(0 0 16px rgba(255,193,7,0.8))" />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
        <line
          key={deg}
          x1={0}
          y1={-48}
          x2={0}
          y2={-62}
          stroke="#ffd54f"
          strokeWidth={3.5}
          strokeLinecap="round"
          transform={`rotate(${deg + t * 20})`}
        />
      ))}
      <circle cx={0} cy={0} r={24} fill="#ff9800" />
    </g>
    <text x={540} y={305} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={42} fill="#ffe082" fontWeight="bold">
      आदित्यहृदयं पुण्यं सर्वशत्रुविनाशनम्।
    </text>
    <text x={540} y={360} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={42} fill="#ffe082" fontWeight="bold">
      जयावहं जपेन्नित्यमक्षयं परमं शिवम्॥
    </text>
    <text x={540} y={425} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={26} fill="#fbf1dc" letterSpacing={1.5} fontVariant="small-caps">
      Valmiki Ramayana, Yuddha Kanda 6.105.4
    </text>
    <text x={540} y={465} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={22} fill="#dcd6c8" fontStyle="italic">
      The Sacred Hymn to the Sun that Destroys All Foes
    </text>
  </g>
);

const TopCard: React.FC<{hi: string; en: string; o?: number}> = ({hi, en, o = 1}) => (
  <g opacity={o}>
    <rect x={140} y={100} width={800} height={140} rx={20} fill="#140608" opacity={0.88} stroke={GOLD} strokeWidth={2.5} />
    <text x={540} y={155} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={46} fill="#ffd54f">{hi}</text>
    <text x={540} y={205} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={26} letterSpacing={2} fill="#fbf1dc">{en}</text>
  </g>
);

const TitlePlate: React.FC<{o: number}> = ({o}) => (
  <g opacity={o}>
    <rect x={70} y={100} width={940} height={200} rx={26} fill="#140608" opacity={0.88} stroke={GOLD} strokeWidth={3} />
    <text x={540} y={175} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={66} fill="#ffd54f" stroke="#3a0a06" strokeWidth={1.5}>स्वर्ग का रथ: आदित्य हृदय</text>
    <text x={540} y={232} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={28} fill="#f0d9a0">Before weary Rama in the dust,</text>
    <text x={540} y={270} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={28} fill="#f0d9a0">the chariot of heaven descended.</text>
  </g>
);

// ---------------------------------------------------------------- Scene Building Blocks
type Ctx = {t: number; lt: number; f: number; d: number; u: number; dur: number};
const PL = {ranbhoomi: Ranbhoomi, camp: ShoreCamp, dusk: SeaDusk, sabha: LankaSabha} as const;
const PLACE: Record<keyof typeof PL, React.FC<PlaceProps>> = PL;

const Ext: React.FC<{theme: ThemeId; f: number; id: string}> = ({theme, f, id}) => (
  <g transform="translate(-800 -900)"><ThemeBackdrop theme={theme} t={f} w={3520} h={2900} groundY={1760} id={`${id}-bd`} /></g>
);

const FLOOR: Record<keyof typeof PL, string> = {ranbhoomi: '#220e0a', camp: '#4a3420', dusk: '#1c2a3a', sabha: '#4e1416'};

const Stage: React.FC<{kind: keyof typeof PL; theme: ThemeId; ctx: Ctx; id: string; children?: React.ReactNode}> = ({kind, theme, ctx, id, children}) => {
  const P = PLACE[kind];
  return (
    <>
      <Ext theme={theme} f={ctx.f} id={id} />
      <rect x={-800} y={1040} width={3520} height={1200} fill={FLOOR[kind]} />
      <P theme={theme} t={ctx.f} hold={ctx.dur} id={`${id}-p`} layer="back" />
      {children}
      <P theme={theme} t={ctx.f} hold={ctx.dur} id={`${id}-pf`} layer="front" />
    </>
  );
};

// ---------------------------------------------------------------- The 19 Story Shots
type Shot = {
  id: string;
  t0: number;
  t1: number;
  theme: ThemeId;
  cam: number[][];
  world: (c: Ctx) => React.ReactNode;
  screen?: (c: Ctx) => React.ReactNode;
};

const talkTone = (c: Ctx) => 0.6 * Math.abs(Math.sin(c.f * 0.9));

const SHOTS: Shot[] = [
  // S01 (0.00-4.15s, line 01.01): Cover / Hook
  {
    id: 's01',
    t0: 0.00,
    t1: 4.15,
    theme: 'divine',
    cam: [[0, 540, 680, 1.10], [4.15, 540, 680, 1.14]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="divine" ctx={c} id="s01">
        {/* Barefoot Rama in red dust looking up */}
        <g transform="translate(360 1040) scale(0.88)">
          <Figure c={CAST.rama.c} p="stand" t={c.f} mood="sad" strings={false} />
        </g>
        {/* Indra Chariot descending through golden clouds */}
        <g transform={`translate(640 ${700 + Math.sin(c.lt * 2) * 20}) scale(0.76)`}>
          <IndraChariot t={c.f} s={1.0} x={0} y={0} />
          <g transform="translate(-45 150) scale(0.74)">
            <Figure c={CAST.matali.c} p="fold" t={c.f} mood="calm" strings={false} />
          </g>
        </g>
      </Stage>
    ),
    screen: (c) => <TitlePlate o={iv(c.t, [0, 0.3, 3.5, 4.0], [1, 1, 1, 0])} />,
  },

  // S02 (4.15-7.82s, line 01.02): Split: Ravana on chariot vs Rama barefoot
  {
    id: 's02',
    t0: 4.15,
    t1: 7.82,
    theme: 'war',
    cam: [[4.15, 540, 640, 1.08], [7.82, 540, 640, 1.12]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="war" ctx={c} id="s02">
        {/* Left: Ravana on dark war chariot */}
        <g transform="translate(280 840) scale(-0.76 0.76)">
          <RavanaChariot t={c.f} s={1.0} x={0} y={0} />
          <g transform="translate(-120 -10) scale(0.78)">
            <Figure c={CAST.ravana.c} p="proud" t={c.f} mood="angry" strings={false} />
          </g>
        </g>
        {/* Right: Rama barefoot in dust */}
        <g transform="translate(780 1040) scale(0.88)">
          <Figure c={CAST.rama.c} p="stand" t={c.f} mood="sad" strings={false} />
        </g>
        {/* Golden dividing line */}
        <line x1={540} y1={250} x2={540} y2={1040} stroke={GOLD} strokeWidth={3} strokeDasharray="8 6" opacity={0.65} />
      </Stage>
    ),
    screen: (c) => <TopCard hi="विशाल रथ बनाम नंगे पाँव" en="Chariot vs Bare Feet" o={iv(c.lt, [0, 0.2, 3.2, 3.6], [0, 1, 1, 0])} />,
  },

  // S03 (7.82-13.89s, line 01.03): Shloka card: Aditya Hridaya
  {
    id: 's03',
    t0: 7.82,
    t1: 13.89,
    theme: 'divine',
    cam: [[7.82, 540, 640, 1.05], [13.89, 540, 640, 1.08]],
    world: (c) => (
      <g>
        <rect x={-800} y={-900} width={3520} height={2900} fill="#08101e" />
        <circle cx={540} cy={600} r={460} fill="#ffc107" opacity={0.12} filter="blur(60px)" />
        {/* Surya orb in background */}
        <g transform="translate(540 680)">
          <circle cx={0} cy={0} r={180} fill="url(#s2-sun)" filter="drop-shadow(0 0 40px rgba(255,200,50,0.8))" />
        </g>
      </g>
    ),
    screen: (c) => <ChantCard ln={LINES[2]} t={c.lt} o={iv(c.lt, [0, 0.4, 5.4, 5.9], [0, 1, 1, 0])} />,
  },

  // S04 (13.89-16.72s, line 02.01): Final day battle wide
  {
    id: 's04',
    t0: 13.89,
    t1: 16.72,
    theme: 'war',
    cam: [[13.89, 540, 640, 1.05], [16.72, 540, 640, 1.10]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="war" ctx={c} id="s04">
        {/* Broken chariot wheels and battle debris */}
        <g transform="translate(320 1020) scale(0.7) rotate(-35)">
          <circle cx={0} cy={0} r={70} fill="none" stroke="#684a20" strokeWidth={14} />
        </g>
        <g transform="translate(800 1010) scale(0.6) rotate(25)">
          <circle cx={0} cy={0} r={70} fill="none" stroke="#483214" strokeWidth={12} />
        </g>
      </Stage>
    ),
    screen: (c) => <TopCard hi="अंतिम दिन का महासंग्राम" en="Final Day of Battle" o={iv(c.lt, [0, 0.2, 2.4, 2.8], [0, 1, 1, 0])} />,
  },

  // S05 (16.72-19.79s, line 02.02): Ravana raining arrows
  {
    id: 's05',
    t0: 16.72,
    t1: 19.79,
    theme: 'war',
    cam: [[16.72, 540, 640, 1.15], [19.79, 540, 640, 1.22]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="war" ctx={c} id="s05">
        <g transform="translate(540 840) scale(-0.82 0.82)">
          <RavanaChariot t={c.f} s={1.0} x={0} y={0} />
          <g transform="translate(-120 -10) scale(0.78)">
            <Figure c={CAST.ravana.c} p="bow" t={c.f} mood="angry" strings={false} />
          </g>
        </g>
      </Stage>
    ),
    screen: (c) => <TopCard hi="असंख्य बाणों की वर्षा" en="Raining Endless Arrows" o={iv(c.lt, [0, 0.2, 2.6, 3.0], [0, 1, 1, 0])} />,
  },

  // S06 (19.79-22.59s, line 02.03): Rama standing firm barefoot
  {
    id: 's06',
    t0: 19.79,
    t1: 22.59,
    theme: 'war',
    cam: [[19.79, 540, 640, 1.15], [22.59, 540, 640, 1.20]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="war" ctx={c} id="s06">
        <g transform="translate(540 1040) scale(0.92)">
          <Figure c={CAST.rama.c} p="stand" t={c.f} mood="sad" strings={false} />
        </g>
        {/* Scattered broken golden arrowheads */}
        {[-80, -30, 45, 90].map((ax, i) => (
          <line key={i} x1={540 + ax} y1={1040} x2={540 + ax + 35} y2={1025} stroke={GOLD} strokeWidth={3} />
        ))}
      </Stage>
    ),
    screen: (c) => <TopCard hi="तपती धूल पर नंगे पाँव" en="Barefoot in the Dust" o={iv(c.lt, [0, 0.2, 2.4, 2.8], [0, 1, 1, 0])} />,
  },

  // S07 (22.59-25.51s, line 02.04): Weary arms
  {
    id: 's07',
    t0: 22.59,
    t1: 25.51,
    theme: 'war',
    cam: [[22.59, 540, 640, 1.20], [25.51, 540, 640, 1.26]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="war" ctx={c} id="s07">
        <g transform="translate(540 1040) scale(0.92)">
          <Figure c={CAST.rama.c} p="bow" t={c.f} mood="sad" strings={false} />
        </g>
      </Stage>
    ),
    screen: (c) => <TopCard hi="शिथिल भुजाएँ" en="Weary Arms" o={iv(c.lt, [0, 0.2, 2.5, 2.9], [0, 1, 1, 0])} />,
  },

  // S08 (25.51-28.70s, line 03.01): Sage Agastya descends
  {
    id: 's08',
    t0: 25.51,
    t1: 28.70,
    theme: 'divine',
    cam: [[25.51, 540, 640, 1.10], [28.70, 540, 640, 1.15]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="divine" ctx={c} id="s08">
        {/* Column of celestial light */}
        <polygon points="650,200 750,200 820,1040 580,1040" fill="#fff9db" opacity={0.22} />
        {/* Agastya descending */}
        <g transform="translate(700 1040) scale(-0.84 0.84)">
          <Figure c={CAST.agastya.c} p="bless" t={c.f} mood="calm" strings={false} />
        </g>
        {/* Rama receiving him */}
        <g transform="translate(360 1040) scale(0.88)">
          <Figure c={CAST.rama.c} p="fold" t={c.f} mood="calm" strings={false} />
        </g>
      </Stage>
    ),
    screen: (c) => <TopCard hi="महर्षि अगस्त्य का आगमन" en="Sage Agastya Descends" o={iv(c.lt, [0, 0.2, 2.7, 3.1], [0, 1, 1, 0])} />,
  },

  // S09 (28.70-31.39s, line 03.02): Secret counsel
  {
    id: 's09',
    t0: 28.70,
    t1: 31.39,
    theme: 'divine',
    cam: [[28.70, 540, 640, 1.20], [31.39, 540, 640, 1.25]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="divine" ctx={c} id="s09">
        <g transform="translate(660 1040) scale(-0.84 0.84)">
          <Figure c={CAST.agastya.c} p="point" t={c.f} mood="calm" strings={false} />
        </g>
        <g transform="translate(380 1040) scale(0.88)">
          <Figure c={CAST.rama.c} p="fold" t={c.f} mood="calm" strings={false} />
        </g>
      </Stage>
    ),
    screen: (c) => <TopCard hi="गोपनीय रहस्य" en="The Sacred Secret" o={iv(c.lt, [0, 0.2, 2.3, 2.6], [0, 1, 1, 0])} />,
  },

  // S10 (31.39-35.26s, line 03.03): Worship the living Sun
  {
    id: 's10',
    t0: 31.39,
    t1: 35.26,
    theme: 'divine',
    cam: [[31.39, 540, 640, 1.15], [35.26, 540, 640, 1.20]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="divine" ctx={c} id="s10">
        {/* Radiant golden sun high in sky */}
        <circle cx={540} cy={380} r={75} fill="#ffc107" filter="drop-shadow(0 0 25px rgba(255,193,7,0.9))" />
        <g transform="translate(680 1040) scale(-0.84 0.84)">
          <Figure c={CAST.agastya.c} p="point" t={c.f} mood="calm" strings={false} />
        </g>
        <g transform="translate(360 1040) scale(0.88)">
          <Figure c={CAST.rama.c} p="bless" t={c.f} mood="calm" strings={false} />
        </g>
      </Stage>
    ),
    screen: (c) => <TopCard hi="प्रत्यक्ष सूर्य की आराधना" en="Worship the Living Sun" o={iv(c.lt, [0, 0.2, 3.4, 3.8], [0, 1, 1, 0])} />,
  },

  // S11 (35.26-38.80s, line 03.04): Three sips of water (Aachaman)
  {
    id: 's11',
    t0: 35.26,
    t1: 38.80,
    theme: 'divine',
    cam: [[35.26, 540, 640, 1.25], [38.80, 540, 640, 1.30]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="divine" ctx={c} id="s11">
        {/* Rama doing Aachaman */}
        <g transform="translate(540 1040) scale(0.92)">
          <Figure c={CAST.rama.c} p="hold" t={c.f} mood="calm" strings={false} />
        </g>
        {/* Golden water droplet / rays from cupped hands */}
        <circle cx={510} cy={740} r={18} fill="#e0f7fa" opacity={0.88} filter="drop-shadow(0 0 12px #80deea)" />
      </Stage>
    ),
    screen: (c) => <TopCard hi="तीन बार आचमन" en="Three Sips of Water" o={iv(c.lt, [0, 0.2, 3.1, 3.5], [0, 1, 1, 0])} />,
  },

  // S12 (38.80-41.77s, line 04.01): Solar vigor surging
  {
    id: 's12',
    t0: 38.80,
    t1: 41.77,
    theme: 'divine',
    cam: [[38.80, 540, 640, 1.20], [41.77, 540, 640, 1.28]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="divine" ctx={c} id="s12">
        {/* Solar aura around Rama */}
        <circle cx={540} cy={820} r={190} fill="#ffeb3b" opacity={0.22 + Math.sin(c.lt * 8) * 0.08} filter="blur(24px)" />
        <g transform="translate(540 1040) scale(0.92)">
          <Figure c={CAST.rama.c} p="proud" t={c.f} mood="smile" strings={false} />
        </g>
      </Stage>
    ),
    screen: (c) => <TopCard hi="रोम-रोम में सौर ऊर्जा" en="Filled with Solar Fire" o={iv(c.lt, [0, 0.2, 2.6, 2.9], [0, 1, 1, 0])} />,
  },

  // S13 (41.77-44.94s, line 04.02): Descent of heaven's chariot
  {
    id: 's13',
    t0: 41.77,
    t1: 44.94,
    theme: 'divine',
    cam: [[41.77, 540, 640, 1.10], [44.94, 540, 640, 1.15]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="divine" ctx={c} id="s13">
        {/* Indra's Chariot swooping down with canonical white steeds */}
        <g transform={`translate(540 ${620 + Math.sin(c.lt * 2) * 20}) scale(0.88)`}>
          <IndraChariot t={c.f} s={1.0} x={0} y={0} />
          <g transform="translate(-45 150) scale(0.74)">
            <Figure c={CAST.matali.c} p="fold" t={c.f} mood="calm" strings={false} />
          </g>
        </g>
      </Stage>
    ),
    screen: (c) => <TopCard hi="उतरा स्वर्ग का रथ" en="The Chariot Descends" o={iv(c.lt, [0, 0.2, 2.7, 3.1], [0, 1, 1, 0])} />,
  },

  // S14 (44.94-48.44s, line 04.03): Matali folds hands beside steeds
  {
    id: 's14',
    t0: 44.94,
    t1: 48.44,
    theme: 'divine',
    cam: [[44.94, 540, 640, 1.20], [48.44, 540, 640, 1.25]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="divine" ctx={c} id="s14">
        {/* Steeds in foreground */}
        <g transform="translate(380 920) scale(-0.62 0.62)">
          <AshvaFigure outline />
        </g>
        {/* Matali folding hands */}
        <g transform="translate(720 1040) scale(-0.84 0.84)">
          <Figure c={CAST.matali.c} p="fold" t={c.f} mood="calm" strings={false} />
        </g>
      </Stage>
    ),
    screen: (c) => <TopCard hi="दिव्य श्वेत अश्व" en="Four Divine Steeds" o={iv(c.lt, [0, 0.2, 3.1, 3.5], [0, 1, 1, 0])} />,
  },

  // S15 (48.44-51.66s, line 04.04): Matali offers chariot to Rama
  {
    id: 's15',
    t0: 48.44,
    t1: 51.66,
    theme: 'divine',
    cam: [[48.44, 540, 640, 1.15], [51.66, 540, 640, 1.20]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="divine" ctx={c} id="s15">
        <g transform="translate(380 1040) scale(0.84)">
          <Figure c={CAST.matali.c} p="point" t={c.f} mood="calm" strings={false} />
        </g>
        <g transform="translate(700 1040) scale(-0.88 0.88)">
          <Figure c={CAST.rama.c} p="bless" t={c.f} mood="smile" strings={false} />
        </g>
      </Stage>
    ),
    screen: (c) => <TopCard hi="देवराज का उपहार" en="Gift from King Indra" o={iv(c.lt, [0, 0.2, 2.8, 3.2], [0, 1, 1, 0])} />,
  },

  // S16 (51.66-54.73s, line 05.01): Mounting the chariot
  {
    id: 's16',
    t0: 51.66,
    t1: 54.73,
    theme: 'divine',
    cam: [[51.66, 540, 640, 1.15], [54.73, 540, 640, 1.22]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="divine" ctx={c} id="s16">
        <g transform="translate(460 780) scale(0.82)">
          <IndraChariot t={c.f} s={1.0} x={0} y={0} />
          {/* Matali holding reins */}
          <g transform="translate(60 110) scale(0.74)">
            <Figure c={CAST.matali.c} p="hold" t={c.f} mood="calm" strings={false} />
          </g>
          {/* Rama stepping onto chariot deck (y=866) */}
          <g transform="translate(-80 90) scale(0.80)">
            <Figure c={CAST.rama.c} p="proud" t={c.f} mood="smile" strings={false} />
          </g>
        </g>
      </Stage>
    ),
    screen: (c) => <TopCard hi="स्वर्ग के रथ पर" en="Mounting Heaven's Chariot" o={iv(c.lt, [0, 0.2, 2.7, 3.0], [0, 1, 1, 0])} />,
  },

  // S17 (54.73-58.39s, line 05.02): Duel on equal terms (two chariots)
  {
    id: 's17',
    t0: 54.73,
    t1: 58.39,
    theme: 'war',
    cam: [[54.73, 540, 640, 1.05], [58.39, 540, 640, 1.10]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="war" ctx={c} id="s17">
        {/* Left: Indra Chariot with Rama */}
        <g transform="translate(320 800) scale(0.72)">
          <IndraChariot t={c.f} s={1.0} x={0} y={0} />
          <g transform="translate(-60 100) scale(0.76)">
            <Figure c={CAST.rama.c} p="bow" t={c.f} mood="angry" strings={false} />
          </g>
        </g>
        {/* Right: Ravana War Chariot facing left */}
        <g transform="translate(760 800) scale(-0.72 0.72)">
          <RavanaChariot t={c.f} s={1.0} x={0} y={0} />
          <g transform="translate(-120 -10) scale(0.78)">
            <Figure c={CAST.ravana.c} p="bow" t={c.f} mood="angry" strings={false} />
          </g>
        </g>
      </Stage>
    ),
    screen: (c) => <TopCard hi="बराबर का धर्म युद्ध" en="Duel on Equal Terms" o={iv(c.lt, [0, 0.2, 3.2, 3.6], [0, 1, 1, 0])} />,
  },

  // S18 (58.39-61.41s, line 05.03): Inner strength awakens
  {
    id: 's18',
    t0: 58.39,
    t1: 61.41,
    theme: 'divine',
    cam: [[58.39, 540, 640, 1.25], [61.41, 540, 640, 1.32]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="divine" ctx={c} id="s18">
        {/* Golden sun halo framing Rama */}
        <circle cx={540} cy={760} r={170} fill="#ffc107" opacity={0.28} filter="blur(28px)" />
        <g transform="translate(540 1040) scale(0.92)">
          <Figure c={CAST.rama.c} p="proud" t={c.f} mood="smile" strings={false} />
        </g>
      </Stage>
    ),
    screen: (c) => <TopCard hi="जाग उठा आत्मबल" en="Inner Strength Awakens" o={iv(c.lt, [0, 0.2, 2.6, 2.9], [0, 1, 1, 0])} />,
  },

  // S19 (61.41-65.64s, line 05.04): Truth is Heaven's Chariot (Mirror close)
  {
    id: 's19',
    t0: 61.41,
    t1: 65.64,
    theme: 'divine',
    cam: [[61.41, 540, 640, 1.12], [65.64, 540, 640, 1.18]],
    world: (c) => (
      <Stage kind="ranbhoomi" theme="divine" ctx={c} id="s19">
        <g transform="translate(480 760) scale(0.84)">
          <IndraChariot t={c.f} s={1.0} x={0} y={0} />
          {/* Matali driving */}
          <g transform="translate(70 110) scale(0.74)">
            <Figure c={CAST.matali.c} p="hold" t={c.f} mood="calm" strings={false} />
          </g>
          {/* Rama heroically drawing Kodanda bow atop heaven's chariot */}
          <g transform="translate(-70 90) scale(0.82)">
            <Figure c={CAST.rama.c} p="bow" t={c.f} mood="angry" strings={false} />
          </g>
        </g>
      </Stage>
    ),
    screen: (c) => <TopCard hi="सत्य ही स्वर्ग का रथ" en="Truth Is Heaven's Chariot" o={iv(c.lt, [0, 0.2, 3.8, 4.2], [0, 1, 1, 0])} />,
  },
];

// ---------------------------------------------------------------- Camera & Scene Composition
const ShotView: React.FC<{sh: Shot}> = ({sh}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const lt = t - sh.t0;
  const dur = sh.t1 - sh.t0;
  const u = clamp01(lt / Math.max(dur, 0.1));
  const ctx: Ctx = {t, lt, f, d: Math.round(dur * FPS), u, dur};

  const camA = sh.cam[0];
  const camB = sh.cam[1] ?? camA;
  const fx = iv(u, [0, 1], [camA[1], camB[1]]);
  const fy = iv(u, [0, 1], [camA[2], camB[2]]);
  const z = iv(u, [0, 1], [camA[3], camB[3]]);
  const cx = 540 - fx * z;
  const cy = 960 - fy * z;

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(${cx} ${cy}) scale(${z})`}>
          {sh.world(ctx)}
        </g>
        {sh.screen && sh.screen(ctx)}
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Film Overlay (Subtitles & Cards)
const FilmOverlay: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const cur = LINES.find((l) => t >= l.start - 0.1 && t < (l.next ?? l.end) + 0.2);
  const chant = LINES.find((l) => l.chant && t >= l.start - 0.4 && t < l.end + 0.6);
  const subO = cur && !cur.chant ? iv(t, [cur.start - 0.1, cur.start + 0.02, (cur.next ?? cur.end) - 0.05, (cur.next ?? cur.end) + 0.2], [0, 1, 1, 0]) : 0;
  const chantDim = chant ? iv(t, [chant.start - 0.4, chant.start, chant.end - 0.3, chant.end + 0.5], [0, 0.5, 0.5, 0]) : 0;

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
        {chantDim > 0 && <rect width={1080} height={1920} fill="#000" opacity={chantDim} />}
      </svg>
      {cur && !cur.chant && subO > 0 && (
        <div style={{position: 'absolute', left: 40, right: 40, bottom: 260, opacity: subO, display: 'flex', justifyContent: 'center', pointerEvents: 'none'}}>
          <div style={{background: 'rgba(12,6,4,0.76)', borderRadius: 16, padding: '12px 26px', boxShadow: '0 2px 14px rgba(0,0,0,0.6)', fontFamily: 'Baskerville, Georgia, serif', fontVariant: 'small-caps', fontSize: 52, letterSpacing: 1.5, lineHeight: 1.25, color: '#fbf1dc', textAlign: 'center', textShadow: '0 2px 6px #000'}}>
            {cur.cap}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Master Composition
export const RavS2Short: React.FC = () => (
  <AbsoluteFill style={{background: '#050302'}}>
    <svg width={0} height={0} style={{position: 'absolute'}}>
      <Defs />
      <defs>
        <radialGradient id="s2-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff9c4" />
          <stop offset="40%" stopColor="#ffca28" />
          <stop offset="85%" stopColor="#ff8f00" />
          <stop offset="100%" stopColor="#e65100" />
        </radialGradient>
      </defs>
    </svg>
    {SHOTS.map((sh, i) => {
      const from = FR(sh.t0);
      const last = i === SHOTS.length - 1;
      const to = last ? FR(STORY_END) : FR(sh.t1 + 0.5);
      return (
        <Sequence key={sh.id} from={from} durationInFrames={Math.max(1, to - from)}>
          <ShotView sh={sh} />
        </Sequence>
      );
    })}
    <FilmOverlay />
    <Sequence from={FR(STORY_END)}>
      <LeelaShortOutro />
    </Sequence>
    <Audio src={staticFile('film-r-ravana-end-s2/voice.wav')} />
    <Audio src={staticFile('film-r-ravana-end-s2/music.wav')} volume={0.22} />
  </AbsoluteFill>
);
'''

with open("channel/studio/src/leela/shorts/RavS2.tsx", "w", encoding="utf-8") as f:
    f.write(CODE)
print("Wrote channel/studio/src/leela/shorts/RavS2.tsx successfully!")
