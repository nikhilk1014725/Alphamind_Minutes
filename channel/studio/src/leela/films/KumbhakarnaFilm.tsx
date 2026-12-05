// Kumbhakarna film, Leela standard (id film-r-kumbhakarna).
// Topic B05: Why Kumbhakarna Slept for 6 Months | छह महीने की नींद — कुंभकर्ण की आख़िरी जंग
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Figure, GOLD, GOLD_D, RED, INK} from '../Figure';
import type {Mood, PoseName, PoseData} from '../Figure';
import {CAST} from '../Cast';
import type {Entry as CastEntry} from '../Cast';
import {ElephantLanka} from '../Creatures';
import {Defs, Dust, HangingDeepas, HangingStars} from '../Set';
import {LankaSabha, Ranbhoomi, ShoreCamp, Nikumbhila, Yajnashala} from '../Places';
import {ThemeBackdrop, ThemeId} from '../Theme';
import {LeelaOutro, OUTRO_FILM_SEC, type Platform} from '../Bookends';
import {ShlokaCard, shlokaVisible} from '../ShlokaCard';
import {grounded} from '../motion/Actor';
import {sitCross, kneelHan, GESTURE} from './VibhishanaPoses';
import type {Var} from './VibhishanaPoses';
import timeline from '../../../public/film-r-kumbhakarna/timeline.json';
import shotsFile from '../../../../scripts/drafts/film-r-kumbhakarna/shots.json';

const FPS = 30;
const OVER = 30; // 1 s dissolve between scene segments

export type Line = {
  id: string;
  say: string;
  cap: string;
  chant: boolean;
  start: number;
  end: number;
  next?: number;
  theme: string;
};

export type Shot = {
  shot_num: number;
  id: string;
  chapter: string;
  hold: string;
  type: string;
  place: string;
  theme: string;
  cast: string;
  camera: string;
  on_screen_text: string;
  sound_cue?: string;
  beat: string;
  say: string;
  cap: string;
  chant: boolean;
  voice_start: number;
  voice_end: number;
  next: number;
  screen_start?: number;
  screen_end?: number;
};

const LINES = timeline.lines as unknown as Line[];
const LINE: Record<string, Line> = Object.fromEntries(LINES.map((l) => [l.id, l]));
const SHOTS = shotsFile.shots as unknown as Record<string, Shot>;

LINES.forEach((l, i) => {
  const sh = SHOTS[l.id];
  if (sh) {
    sh.screen_start = i === 0 ? 0 : (LINES[i - 1].next ?? LINES[i - 1].end);
    sh.screen_end = l.next ?? l.end;
  }
});

const LAST_LINE = LINES[LINES.length - 1];
const SHOT_DUR: number = LAST_LINE.next ?? LAST_LINE.end;
export const STORY_END = SHOT_DUR;
export const KUMBH_FRAMES = Math.round((SHOT_DUR + OUTRO_FILM_SEC) * FPS);

const FR = (s: number) => Math.round(s * FPS);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const fadeWindow = (lt: number, d: number, f = 0.35) =>
  Math.min(clamp01(lt / f), clamp01((d - lt) / f));

// ---------------------------------------------------------------- Cast Parsing
type Ent = {name: string; pose?: string; mood?: Mood; talk?: boolean; dark?: boolean; count: number};

const bare = (s: string) => s.replace(/[\s,]+$/, '').trim();

function parseCast(raw: string): Ent[] {
  const s = bare(raw);
  if (!s || s === 'none' || s === 'same') return [];
  const segs = s.split(';').map((x) => x.trim()).filter(Boolean);
  const out: Ent[] = [];
  for (const seg of segs) {
    const clean = seg.replace(/\([^)]*\)/g, ' ');
    const tokens = clean.split(/[\s,]+/).filter(Boolean);
    for (let i = 0; i < tokens.length; i++) {
      const tk = tokens[i];
      const [base, sub] = tk.split(':');
      if (CAST[base]) {
        const ent: Ent = {name: base, count: 1};
        if (sub) {
          if (['calm', 'smile', 'sad', 'angry', 'wonder'].includes(sub)) ent.mood = sub as Mood;
          else ent.pose = sub;
        }
        if (/\bdim\b|\bdark\b/i.test(seg)) ent.dark = true;
        if (/\btalk\b/i.test(seg)) ent.talk = true;
        const mCount = seg.match(/\bx(\d+)\b/i);
        if (mCount) ent.count = parseInt(mCount[1], 10);
        // Check next token for mood or pose if comma-separated after :
        const next = tokens[i + 1];
        if (next && !CAST[next.split(':')[0]]) {
          if (['calm', 'smile', 'sad', 'angry', 'wonder'].includes(next)) ent.mood = next as Mood;
          else if (['lie', 'stand', 'fold', 'bless', 'angry', 'proud', 'think', 'sit', 'sitCross', 'sitFloor', 'sitFloorHold', 'kneel', 'kneelHan', 'pranam', 'bow', 'veena', 'hold', 'point'].includes(next)) ent.pose = next;
        }
        out.push(ent);
      }
    }
  }
  return out;
}

const ENTS: Record<string, Ent[]> = {};
const HOLDS_ORDER: Record<string, string[]> = {};
for (const l of LINES) {
  const sh = SHOTS[l.id];
  if (!sh) continue;
  (HOLDS_ORDER[sh.hold] = HOLDS_ORDER[sh.hold] || []).push(l.id);
}
for (const l of LINES) {
  const sh = SHOTS[l.id];
  if (!sh) { ENTS[l.id] = []; continue; }
  if (bare(sh.cast) === 'same') {
    const seq = HOLDS_ORDER[sh.hold];
    const i = seq.indexOf(l.id);
    ENTS[l.id] = i > 0 ? ENTS[seq[i - 1]] : [];
  } else {
    ENTS[l.id] = parseCast(sh.cast);
  }
}

// ---------------------------------------------------------------- Staging Slots
type Slot = {x: number; y: number; s: number; flip?: boolean};

const DEFAULT_SLOTS: Record<string, Slot> = {
  kumbhakarna: {x: 960, y: 880, s: 1.05},
  ravana: {x: 560, y: 860, s: 0.90},
  ravanaYoung: {x: 640, y: 860, s: 0.88},
  vibhishana: {x: 1360, y: 900, s: 0.86},
  rama: {x: 520, y: 910, s: 0.90},
  lakshmana: {x: 680, y: 910, s: 0.86},
  hanuman: {x: 420, y: 920, s: 0.88},
  sugriva: {x: 560, y: 920, s: 0.88},
  angada: {x: 480, y: 920, s: 0.86},
  brahma: {x: 960, y: 840, s: 0.92},
  valmiki: {x: 960, y: 860, s: 0.90},
  saraswati: {x: 960, y: 860, s: 0.88},
  sita: {x: 960, y: 880, s: 0.86},
  courtier1: {x: 320, y: 880, s: 0.82},
  courtier2: {x: 1460, y: 880, s: 0.82},
  courtier3: {x: 1620, y: 880, s: 0.82},
  prahasta: {x: 1380, y: 880, s: 0.86},
  vanara: {x: 340, y: 920, s: 0.80},
  nala: {x: 420, y: 920, s: 0.84},
  nila: {x: 1460, y: 920, s: 0.84},
  jambavan: {x: 1300, y: 920, s: 0.86},
  anala: {x: 360, y: 920, s: 0.82},
  panasa: {x: 1480, y: 920, s: 0.82},
  sampati: {x: 1580, y: 920, s: 0.82},
  pramati: {x: 260, y: 920, s: 0.82},
};

const SHOT_SLOT: Record<string, Record<string, Slot>> = {
  '01.00a': {kumbhakarna: {x: 960, y: 840, s: 1.05, flip: false}},
  '01.02': {kumbhakarna: {x: 960, y: 840, s: 1.05, flip: false}},
  '01.05': {kumbhakarna: {x: 960, y: 840, s: 1.05, flip: false}},
  '02.03': {ravana: {x: 960, y: 740, s: 0.90}},
  '03.02': {kumbhakarna: {x: 920, y: 840, s: 1.05, flip: false}, courtier1: {x: 1500, y: 880, s: 0.78}},
  '03.05': {courtier1: {x: 420, y: 890, s: 0.80}, courtier2: {x: 680, y: 890, s: 0.80}, kumbhakarna: {x: 1120, y: 840, s: 1.05, flip: true}},
  '03.09': {kumbhakarna: {x: 960, y: 840, s: 1.05, flip: false}},
  '04.04': {brahma: {x: 1220, y: 840, s: 0.92, flip: true}, kumbhakarna: {x: 640, y: 890, s: 0.92}},
  '04.07': {brahma: {x: 1260, y: 840, s: 0.92, flip: true}, ravanaYoung: {x: 620, y: 880, s: 0.86}, kumbhakarna: {x: 420, y: 890, s: 0.92}},
  '05.03': {ravana: {x: 1280, y: 840, s: 0.88, flip: true}, kumbhakarna: {x: 660, y: 890, s: 1.02}},
  '05.04': {ravana: {x: 1280, y: 840, s: 0.88, flip: true}, kumbhakarna: {x: 660, y: 890, s: 1.02}},
  '06.02a': {kumbhakarna: {x: 620, y: 890, s: 1.02}, ravana: {x: 1320, y: 840, s: 0.88, flip: true}},
  '06.06': {kumbhakarna: {x: 620, y: 890, s: 1.02}, ravana: {x: 1320, y: 840, s: 0.88, flip: true}},
  '07.06': {kumbhakarna: {x: 620, y: 890, s: 1.02}, ravana: {x: 1320, y: 840, s: 0.88, flip: true}},
  '08.06': {rama: {x: 520, y: 920, s: 0.90}, vibhishana: {x: 840, y: 920, s: 0.86}, kumbhakarna: {x: 1420, y: 900, s: 1.05, flip: true}},
  '09.02': {angada: {x: 640, y: 900, s: 0.90}, vanara: {x: 1280, y: 920, s: 0.80}},
  '10.01': {sugriva: {x: 560, y: 900, s: 0.88}, kumbhakarna: {x: 1320, y: 900, s: 1.05, flip: true}},
  '11.02': {vibhishana: {x: 560, y: 920, s: 0.86}, kumbhakarna: {x: 1320, y: 900, s: 1.05, flip: true}},
  '11.06': {vibhishana: {x: 560, y: 920, s: 0.86}, kumbhakarna: {x: 1320, y: 900, s: 1.05, flip: true}},
  '12.02': {lakshmana: {x: 520, y: 920, s: 0.88}, kumbhakarna: {x: 1340, y: 900, s: 1.05, flip: true}},
  '13.01': {rama: {x: 480, y: 920, s: 0.90}, kumbhakarna: {x: 1360, y: 900, s: 1.05, flip: true}},
  '13.11': {rama: {x: 480, y: 920, s: 0.90}, kumbhakarna: {x: 1220, y: 920, s: 1.05, flip: true}},
  '14.03': {vibhishana: {x: 620, y: 930, s: 0.88}, kumbhakarna: {x: 1220, y: 920, s: 1.05, flip: true}},
  '14.07': {rama: {x: 480, y: 920, s: 0.90}, vibhishana: {x: 780, y: 930, s: 0.86}, kumbhakarna: {x: 1260, y: 920, s: 1.05, flip: true}},
};

function slotFor(name: string, idx: number, lineId: string, pose?: string): Slot {
  const ov = SHOT_SLOT[lineId]?.[name];
  if (ov) return ov;
  if (pose === 'lie' && name === 'kumbhakarna') return {x: 960, y: 840, s: 1.05, flip: false};
  if (DEFAULT_SLOTS[name]) return DEFAULT_SLOTS[name];
  return {x: 400 + ((idx * 240) % 1100), y: 900, s: 0.85};
}

// ---------------------------------------------------------------- Custom Visual Props
const IronShula: React.FC<{x: number; y: number; rot?: number; s?: number; glow?: number}> = ({
  x, y, rot = -12, s = 1, glow = 0,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {glow > 0 && <ellipse cx={0} cy={-160} rx={45} ry={140} fill={GOLD} opacity={glow * 0.25} />}
    {/* Iron shaft */}
    <rect x={-10} y={-220} width={20} height={460} rx={6} fill="#3a3f4b" stroke={INK} strokeWidth={5} />
    <rect x={-4} y={-220} width={6} height={460} fill="#6b7280" opacity={0.45} />
    {/* Brass rings */}
    <rect x={-16} y={-140} width={32} height={14} rx={4} fill={GOLD_D} stroke={INK} strokeWidth={3} />
    <rect x={-16} y={80} width={32} height={14} rx={4} fill={GOLD_D} stroke={INK} strokeWidth={3} />
    {/* Three-pronged / spearhead blade */}
    <path
      d="M 0 -360 L -36 -220 L -14 -220 L 0 -250 L 14 -220 L 36 -220 Z"
      fill="#9ca3af"
      stroke={INK}
      strokeWidth={5}
    />
    <path d="M 0 -350 L -14 -235 L 0 -250 Z" fill="#e5e7eb" opacity={0.7} />
  </g>
);

const SandglassSixMoons: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx={0} cy={0} r={95} fill="#0e1424" stroke={GOLD_D} strokeWidth={4} opacity={0.85} />
    {Array.from({length: 6}, (_, i) => {
      const a = (i * Math.PI) / 3 + t * 0.15;
      const mx = Math.cos(a) * 58;
      const my = Math.sin(a) * 58;
      return (
        <g key={i} transform={`translate(${mx} ${my})`}>
          <circle r={12} fill="#f6d68a" opacity={0.85} />
          <circle cx={4} cy={-2} r={10} fill="#0e1424" />
        </g>
      );
    })}
    <circle cx={0} cy={0} r={16} fill={GOLD} opacity={0.9} />
  </g>
);

const ShockwaveRings: React.FC<{x: number; y: number; t: number; col?: string}> = ({x, y, t, col = '#f6d68a'}) => (
  <g transform={`translate(${x} ${y})`}>
    {[0, 1, 2].map((i) => {
      const p = ((t * 0.8 + i * 0.33) % 1);
      return (
        <circle
          key={i}
          r={80 + p * 380}
          fill="none"
          stroke={col}
          strokeWidth={6 * (1 - p)}
          opacity={0.7 * (1 - p)}
        />
      );
    })}
  </g>
);

const VisionOrb: React.FC<{t: number; x?: number; y?: number; r?: number; title?: string; children: React.ReactNode}> = ({
  t, x = 960, y = 460, r = 220, title, children,
}) => {
  const pulse = 1 + Math.sin(t * 3) * 0.02;
  const clipId = `kb-orb-${Math.round(x)}-${Math.round(y)}`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r * 1.22} fill="url(#lz-glow)" opacity={0.55} />
      <clipPath id={clipId}>
        <circle r={r * pulse} />
      </clipPath>
      <circle r={r * pulse} fill="#140b07" stroke={GOLD} strokeWidth={8} />
      <g clipPath={`url(#${clipId})`}>{children}</g>
      <path
        d={`M ${-r * 0.7} ${-r * 0.5} A ${r * 0.8} ${r * 0.8} 0 0 1 ${r * 0.5} ${-r * 0.7}`}
        fill="none"
        stroke="#ffffff"
        strokeWidth={9}
        opacity={0.32}
        strokeLinecap="round"
      />
      {title && (
        <g transform={`translate(0 ${r + 42})`}>
          <rect x={-190} y={-22} width={380} height={44} rx={10} fill="#140b07" stroke={GOLD} strokeWidth={2} opacity={0.9} />
          <text y={8} textAnchor="middle" fontFamily="'Shobhika', 'Devanagari MT', serif" fontSize={24} fill="#ffdf7a">
            {title}
          </text>
        </g>
      )}
    </g>
  );
};

// Kumbhakarna's dark cavern backdrop with traditional Lanka arches + oil lamps
const KumbhaChamber: React.FC<{theme: ThemeId; f: number; id: string}> = ({theme, f, id}) => (
  <g>
    <ThemeBackdrop theme={theme} t={f} id={id} />
    {/* Carved stone cavern arches */}
    <path d="M 0 0 L 1920 0 L 1920 220 Q 1440 120 960 200 Q 480 120 0 220 Z" fill="#120c18" opacity={0.88} />
    {[240, 1680].map((px, i) => (
      <g key={i} transform={`translate(${px} 0)`}>
        <rect x={-48} y={140} width={96} height={740} fill="#1e1526" stroke={INK} strokeWidth={4} />
        <rect x={-62} y={120} width={124} height={34} rx={6} fill="#3a2838" stroke={INK} strokeWidth={3} />
        <rect x={-62} y={840} width={124} height={42} rx={6} fill="#3a2838" stroke={INK} strokeWidth={3} />
        {/* Carved diya niche */}
        <circle cx={0} cy={460} r={24} fill={GOLD} opacity={0.22 + 0.08 * Math.sin(f * 0.2 + i)} />
        <path d="M -18 470 Q 0 486 18 470 Z" fill={GOLD_D} stroke={INK} strokeWidth={2} />
      </g>
    ))}
    {/* Stone floor */}
    <rect x={0} y={860} width={1920} height={220} fill="#1a121e" stroke={INK} strokeWidth={4} />
    <line x1={0} y1={860} x2={1920} y2={860} stroke="#4a364c" strokeWidth={4} />
  </g>
);

function propFor(lineId: string, lt: number, dur: number, f: number): React.ReactNode {
  if (lineId === '01.02') return <SandglassSixMoons x={1480} y={360} t={lt} />;
  if (lineId === '01.03') return <IronShula x={1460} y={640} rot={-14} s={1.15} glow={0.7} />;
  if (lineId === '01.04' || lineId === '03.05' || lineId === '08.02') {
    return <ShockwaveRings x={960} y={540} t={lt} col={lineId === '08.02' ? RED : '#f6d68a'} />;
  }
  if (lineId === '01.08') {
    return (
      <VisionOrb t={lt} x={1420} y={420} r={200} title="कड़वा सच">
        <g transform="translate(0 180) scale(0.55)">
          <Figure c={CAST.ravana.c} p="angry" t={f} mood="angry" strings={false} />
        </g>
      </VisionOrb>
    );
  }
  if (lineId === '02.01') {
    return (
      <VisionOrb t={lt} x={960} y={450} r={230} title="राम सेतु">
        <g transform="translate(0 180) scale(0.5)">
          <Figure c={CAST.rama.c} p="bless" t={f} mood="calm" strings={false} />
        </g>
      </VisionOrb>
    );
  }
  if (lineId === '02.06' || lineId === '04.08') {
    return <SandglassSixMoons x={1480} y={380} t={lt} />;
  }
  if (lineId === '03.09' || lineId === '03.11') {
    const dir = lineId === '03.11' ? 1 : 0;
    const shift = lineId === '03.11' ? clamp01(lt / Math.max(0.1, dur)) * 420 : (lt * 40) % 120;
    return (
      <g>
        {[-220, 40, 300].map((ox, i) => (
          <g key={i} transform={`translate(${760 + ox + shift} 700) scale(${dir ? -0.42 : 0.42} 0.42)`}>
            <ElephantLanka t={f + i * 10} turn={dir} />
          </g>
        ))}
      </g>
    );
  }
  if (lineId === '04.02') {
    return (
      <VisionOrb t={lt} x={1420} y={420} r={210} title="वाल्मीकि रामायण">
        <g transform="translate(0 175) scale(0.52)">
          <Figure c={CAST.valmiki.c} p="sitFloorHold" t={f} mood="calm" strings={false} />
        </g>
      </VisionOrb>
    );
  }
  if (lineId === '04.09') {
    return (
      <VisionOrb t={lt} x={960} y={450} r={230} title="लोक कथा — सरस्वती">
        <g transform="translate(0 180) scale(0.52)">
          <Figure c={CAST.saraswati.c} p="veena" t={f} mood="calm" strings={false} />
        </g>
      </VisionOrb>
    );
  }
  if (lineId === '06.04') {
    return (
      <VisionOrb t={lt} x={960} y={420} r={200} title="विभीषण की सलाह">
        <g transform="translate(0 175) scale(0.52)">
          <Figure c={CAST.vibhishana.c} p="fold" t={f} mood="sad" strings={false} />
        </g>
      </VisionOrb>
    );
  }
  if (lineId === '07.03') {
    // Sag-point SplitMedallion: Vibhishana + Rama (gold) vs. Ravana (crimson)
    return (
      <g>
        <VisionOrb t={lt} x={520} y={450} r={200} title="धर्म — विभीषण">
          <g transform="translate(0 175) scale(0.5)">
            <Figure c={CAST.vibhishana.c} p="fold" t={f} mood="calm" strings={false} />
          </g>
        </VisionOrb>
        <VisionOrb t={lt} x={1400} y={450} r={200} title="अधर्म — रावण">
          <g transform="translate(0 175) scale(0.5)">
            <Figure c={CAST.ravana.c} p="proud" t={f} mood="angry" strings={false} />
          </g>
        </VisionOrb>
      </g>
    );
  }
  if (lineId === '07.05' || lineId === '09.07') {
    return <IronShula x={780} y={620} rot={lineId === '09.07' ? 28 : 10} s={1.1} glow={0.9} />;
  }
  if (lineId === '13.04' || lineId === '13.06' || lineId === '13.08' || lineId === '13.10') {
    const prog = clamp01(lt / Math.max(0.1, dur));
    const ax = 540 + prog * 860;
    return (
      <g>
        <line x1={480} y1={660} x2={ax} y2={620} stroke={GOLD} strokeWidth={10} opacity={0.9} />
        <circle cx={ax} cy={620} r={28} fill="#fff3b0" opacity={0.85} />
        <ShockwaveRings x={ax} y={620} t={lt} col={GOLD} />
      </g>
    );
  }
  if (lineId === '13.07' || lineId === '15.04' || lineId === '15.05') {
    return <IronShula x={960} y={880} rot={84} s={1.1} glow={lineId === '13.07' ? 0.6 : 0.25} />;
  }
  if (lineId === '15.01') {
    return (
      <VisionOrb t={lt} x={1440} y={420} r={200} title="गहरी नींद">
        <g transform="translate(0 170) scale(0.45)">
          <Figure c={CAST.kumbhakarna.c} p={grounded('lie', CAST.kumbhakarna.c)} t={f} mood="calm" strings={false} />
        </g>
      </VisionOrb>
    );
  }
  return null;
}

// ---------------------------------------------------------------- Actor / Figure Placement
type Placed = {
  key: string;
  name: string;
  x: number;
  y: number;
  s: number;
  e: Ent;
  pose: PoseData | PoseName;
  talk: number;
  mood: Mood;
  ch: CastEntry | undefined;
  flip: boolean;
  ground: 'mat' | 'shadow' | null;
  person: boolean;
  fixedFace: boolean;
  forceFlip?: boolean;
};

const NT_VARS: Var[] = ['rest', 'fold', 'think'];
const TALK_VARS: Var[] = ['talk', 'point', 'talk', 'fold'];

function Entries({lineId, ents, f, dark, lineIdx}: {
  lineId: string;
  ents: Ent[];
  f: number;
  dark: boolean;
  lineIdx: number;
}) {
  const placed: Placed[] = [];

  ents.forEach((e, idx) => {
    const crowd = e.count > 1;
    const copies = crowd ? Math.min(e.count, 5) : 1;
    const sl0 = slotFor(e.name, idx, lineId, e.pose);

    for (let c = 0; c < copies; c++) {
      let x = sl0.x, y = sl0.y, s = sl0.s;
      if (crowd) {
        x = sl0.x + (c - (copies - 1) / 2) * 145;
        y = sl0.y + (c % 2) * 12;
      }
      const ch0 = CAST[e.name];
      let want = (e.pose ?? ch0?.p ?? 'stand') as string;
      let pose: PoseData | PoseName = want as PoseName;
      let ground: Placed['ground'] = null;

      if (ch0) {
        if (want === 'sit' || want === 'sitFloor' || want === 'sitFloorHold' || want === 'sitCross') {
          const v: Var = e.talk ? TALK_VARS[(idx + lineIdx) % TALK_VARS.length] : NT_VARS[(idx + lineIdx) % NT_VARS.length];
          pose = sitCross(v);
          ground = 'mat';
          want = 'sitCross';
        } else if (want === 'kneelHan' || want === 'kneel' || want === 'kneel1') {
          pose = kneelHan(e.talk ? 'talk' : 'fold');
          ground = 'shadow';
        } else if (e.talk && want === 'stand') {
          pose = GESTURE[(lineIdx + idx) % GESTURE.length] as PoseName;
        } else if (want === 'lie' || want === 'pranam') {
          pose = grounded(want as PoseName, ch0.c);
        }
      }

      const lying = want === 'lie' || want === 'pranam';
      placed.push({
        key: `${lineIdx}-${idx}-${c}`,
        name: e.name,
        x, y, s, e,
        pose,
        talk: e.talk ? 0.9 : 0,
        mood: (e.mood ?? ch0?.mood ?? 'calm') as Mood,
        ch: ch0,
        flip: false,
        ground,
        person: !!ch0,
        fixedFace: lying,
        forceFlip: sl0.flip,
      });
    }
  });

  // Facing rule (Principle 47): left of centre faces right, right of centre faces left
  const people = placed.filter((q) => q.person && !q.fixedFace);
  const gx = people.length > 1 ? people.reduce((a, o) => a + o.x, 0) / people.length : 960;
  people.forEach((q) => {
    if (q.forceFlip !== undefined) { q.flip = q.forceFlip; return; }
    if (people.length === 1 && q.name === 'rama') q.flip = false;
    else if (Math.abs(q.x - gx) > 30 || people.length === 1) q.flip = q.x > gx;
    else {
      const others = people.filter((o) => o !== q);
      if (others.length) {
        const nr = others.reduce((b, o) => (Math.abs(o.x - q.x) < Math.abs(b.x - q.x) ? o : b));
        q.flip = nr.x < q.x;
      }
    }
  });

  const order = [...placed].sort((a, b) => a.y - b.y);
  return (
    <>
      {order.map((q) => {
        if (!q.ch) return null;
        const talkAmt = q.talk ? q.talk * Math.abs(Math.sin(f * 0.9)) : 0;
        return (
          <g key={q.key} filter={dark || q.e.dark ? 'url(#kb-sil)' : undefined}>
            {q.ground === 'shadow' && (
              <ellipse cx={q.x} cy={q.y + 6} rx={140 * q.s} ry={20 * q.s} fill="#000" opacity={0.32} />
            )}
            <g transform={`translate(${q.x} ${q.y}) scale(${q.flip ? -q.s : q.s} ${q.s})`}>
              <Figure c={q.ch.c} p={q.pose} t={f} mood={q.mood} talk={talkAmt} strings={false} />
            </g>
          </g>
        );
      })}
    </>
  );
}

// ---------------------------------------------------------------- Holds & Segments
type Hold = {id: string; start: number; end: number; lines: string[]};
const HOLDS: Hold[] = [];
for (const l of LINES) {
  const sh = SHOTS[l.id];
  if (!sh) continue;
  let cur = HOLDS[HOLDS.length - 1];
  if (!cur || cur.id !== sh.hold) {
    cur = {id: sh.hold, start: sh.screen_start ?? l.start, end: sh.screen_end ?? l.end, lines: []};
    HOLDS.push(cur);
  }
  cur.lines.push(l.id);
  cur.end = sh.screen_end ?? l.end;
}
const HOLD_BY_ID: Record<string, Hold> = Object.fromEntries(HOLDS.map((h) => [h.id, h]));

type Seg = {hold: Hold; lines: string[]; start: number; end: number};
const SEGS: Seg[] = [];
{
  let prev: {hold: string; place: string; theme: string; type: string; chant: boolean} | null = null;
  for (const l of LINES) {
    const sh = SHOTS[l.id];
    if (!sh) continue;
    const cur = {hold: sh.hold, place: sh.place, theme: sh.theme, type: sh.type, chant: !!l.chant};
    const same = !!prev && prev.hold === cur.hold && prev.place === cur.place && prev.theme === cur.theme &&
      (prev.type === 'I') === (cur.type === 'I') && !cur.chant && !prev.chant;
    if (!same) {
      SEGS.push({hold: HOLD_BY_ID[sh.hold], lines: [l.id], start: sh.screen_start ?? l.start, end: sh.screen_end ?? l.end});
    } else {
      const s = SEGS[SEGS.length - 1];
      s.lines.push(l.id);
      s.end = sh.screen_end ?? l.end;
    }
    prev = cur;
  }
}

const PlaceBackdrop: React.FC<{place: string; theme: ThemeId; f: number; id: string}> = ({place, theme, f, id}) => {
  const p = place.toLowerCase();
  if (p.includes('court') || p.includes('sabha') && !p.includes('brahma')) return <LankaSabha theme={theme} t={f} id={id} />;
  if (p.includes('battlefield') || p.includes('gate') || p.includes('split') || p.includes('ranbhoomi')) return <Ranbhoomi theme={theme} t={f} id={id} />;
  if (p.includes('seashore') || p.includes('camp')) return <ShoreCamp theme={theme} t={f} id={id} />;
  if (p.includes('brahma') || p.includes('divine') || p.includes('valmiki') || p.includes('village') || p.includes('yajna')) return <Yajnashala theme={theme} t={f} id={id} />;
  if (p.includes('nikumbhila')) return <Nikumbhila theme={theme} t={f} id={id} />;
  return <KumbhaChamber theme={theme} f={f} id={id} />;
};

const SegScene: React.FC<{seg: Seg; first: boolean}> = ({seg, first}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const gt = seg.start + t;

  const hold = seg.hold;
  const D = hold.end - hold.start;
  const fade = first ? 1 : interpolate(t, [0, OVER / FPS], [0, 1], {extrapolateRight: 'clamp'});
  const sid = seg.lines[0].replace(/\W/g, '_');

  let ai = 0;
  seg.lines.forEach((id, i) => { if (gt >= (LINE[id]?.start ?? 0) - 0.05) ai = i; });
  const lineId = seg.lines[ai] ?? seg.lines[0];
  const actLine = LINE[lineId] ?? LINES[0];
  const act = SHOTS[lineId] ?? {hold: hold.id, type: 'W', place: 'chamber', theme: 'night', cast: 'none', on_screen_text: '', beat: ''};
  const type = act.type;
  const theme = (act.theme as ThemeId) || 'night';
  const lt = gt - actLine.start;
  const ldur = Math.max(0.1, actLine.end - actLine.start);

  const u = clamp01((gt - hold.start) / Math.max(D, 0.1));
  let z0 = 1, z1 = 1.05, fx = 960, fy = 540;
  if (type === 'C') { z0 = 1.6; z1 = 1.82; fx = 960; fy = 500; }
  else if (type === 'M') { z0 = 1.2; z1 = 1.32; fy = 520; }
  else if (type === 'I') { z0 = 1.05; z1 = 1.12; }

  const z = z0 + (z1 - z0) * u;
  const camX = 960 - fx * z, camY = 540 - fy * z;

  const spot = type === 'C' ? 0.42 : type === 'S' ? 0.35 : 0;
  const chantDim = actLine.chant ? 0.16 : 0;

  return (
    <AbsoluteFill style={{opacity: fade}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <g transform={`translate(${camX} ${camY}) scale(${z})`}>
          <PlaceBackdrop place={act.place} theme={theme} f={f} id={sid} />
          {propFor(lineId, lt, ldur, f)}
          <Entries lineId={lineId} ents={ENTS[lineId] ?? []} f={f} dark={type === 'S'} lineIdx={ai} />
          <Dust t={f} n={26} />
        </g>
        {spot > 0 && <rect width={1920} height={1080} fill="url(#lz-spot)" opacity={spot} />}
        {chantDim > 0 && <rect width={1920} height={1080} fill="#000" opacity={chantDim} />}
        <polygon points="180,0 520,0 1420,1080 760,1080" fill="url(#lz-godray)" opacity={0.55} pointerEvents="none" />
        <HangingDeepas t={f} />
        {(theme === 'night' || theme === 'grief' || theme === 'divine') && (
          <HangingStars t={f} opacity={theme === 'night' ? 0.85 : 0.45} />
        )}
        <rect width={1920} height={1080} fill="url(#lz-vig)" opacity={0.65} />
        <rect width={1920} height={1080} filter="url(#lz-paper)" opacity={0.4} />
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- ChantCard & Overlay
function highlightCaption(cap: string): React.ReactNode {
  const names = [
    'Kumbhakarna', 'Ravana', 'Vibhishana', 'Rama', 'Lakshmana', 'Angada', 'Sugriva',
    'Hanuman', 'Brahma', 'Saraswati', 'Valmiki', 'Lanka', 'Sita', 'Indra',
  ];
  const regex = new RegExp(`\\b(${names.join('|')})\\b`, 'gi');
  return cap.split(regex).map((part, i) =>
    names.some((n) => n.toLowerCase() === part.toLowerCase())
      ? <span key={i} style={{color: '#f6d68a', fontWeight: 600}}>{part}</span>
      : part,
  );
}

const FilmOverlay: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t > STORY_END) return null;

  let cur: Line | undefined;
  if (t < (LINES[0]?.start ?? 0)) {
    cur = LINES[0];
  } else {
    for (const l of LINES) {
      const s = l.start;
      const e = l.next ?? l.end;
      if (t >= s && t < e) { cur = l; break; }
    }
  }

  const chant = cur?.chant;
  const dur = cur ? Math.max(0, (cur.next ?? cur.end) - cur.start) : 0;
  const txt = cur ? SHOTS[cur.id]?.on_screen_text : '';
  const txtO = cur ? fadeWindow(Math.max(0.2, t - cur.start), dur, 0.4) : 0;
  const tp = txt ? txt.split(' / ') : [];
  const shlokaOn = shlokaVisible(LINES, t, STORY_END);

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <ShlokaCard lines={LINES} t={t} format="film" endCap={STORY_END} />
      {!chant && cur && (
        <div style={{
          position: 'absolute', left: 120, right: 120, bottom: 50, textAlign: 'center',
          fontFamily: 'Baskerville, Georgia, serif', fontSize: 32, lineHeight: 1.4,
          color: '#fbf1dc', textShadow: '0 2px 10px rgba(0,0,0,0.95), 0 0 3px #000',
        }}>
          {highlightCaption(cur.cap)}
        </div>
      )}
      {txt && txtO > 0 && !shlokaOn && (
        <div style={{position: 'absolute', left: 96, top: 56, textAlign: 'left', opacity: txtO}}>
          <div style={{fontFamily: "'Shobhika', 'Devanagari MT', serif", fontSize: 46, color: '#f6d68a', textShadow: '0 2px 12px rgba(0,0,0,0.95)'}}>
            {tp[0]}
          </div>
          {tp[1] && (
            <div style={{fontFamily: 'Baskerville, Georgia, serif', fontSize: 24, letterSpacing: 2, color: '#fbf1dc', fontVariant: 'small-caps', textShadow: '0 2px 8px #000', marginTop: 2}}>
              {tp[1]}
            </div>
          )}
          <div style={{width: 140, height: 2, background: 'linear-gradient(90deg, #f6d68a, transparent)', marginTop: 8}} />
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Main KumbhakarnaFilm Composition
export const KumbhakarnaFilm: React.FC<{platform?: Platform}> = ({platform = 'yt'}) => (
  <AbsoluteFill style={{background: '#08060e'}}>
    <svg width={0} height={0} style={{position: 'absolute'}}>
      <Defs />
      <defs>
        <filter id="kb-sil" x="-20%" y="-20%" width="140%" height="140%">
          <feComponentTransfer>
            <feFuncR type="linear" slope="0.72" intercept="0.01" />
            <feFuncG type="linear" slope="0.70" intercept="0.01" />
            <feFuncB type="linear" slope="0.78" intercept="0.02" />
          </feComponentTransfer>
        </filter>
      </defs>
    </svg>

    {SEGS.map((s, i) => {
      const from = FR(s.start);
      const last = i === SEGS.length - 1;
      const to = last ? KUMBH_FRAMES : Math.min(KUMBH_FRAMES, FR(s.end) + OVER);
      return (
        <Sequence key={`${s.lines[0]}-${i}`} from={from} durationInFrames={Math.max(1, to - from)}>
          <SegScene seg={s} first={i === 0} />
        </Sequence>
      );
    })}

    <FilmOverlay />

    <Sequence from={FR(STORY_END)} durationInFrames={FR(OUTRO_FILM_SEC)}>
      <LeelaOutro platform={platform} bg={false} nextEn="Ravana's Past & Curses" nextHi="रावण के श्राप" theme="night" />
    </Sequence>

    <Img
      src={staticFile('brand-logo.png')}
      style={{
        position: 'absolute', top: 24, right: 24, width: 72, height: 72,
        opacity: 0.85, pointerEvents: 'none', zIndex: 999,
      }}
    />

    <Audio src={staticFile('film-r-kumbhakarna/mix.wav')} />
  </AbsoluteFill>
);
