// Ram Setu film, Leela standard (id film-r-ram-setu).
// Topic R14: Why Ram Prayed 3 Days to the Sea | तीन दिन की विनती और राम सेतु
// Data: channel/studio/public/film-r-ram-setu/timeline.json (167 lines, 708.77 s) and
// channel/scripts/drafts/film-r-ram-setu/shots.json (167 lines, 16 chapters, visual-direction-playbook.md).
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Figure, GOLD, GOLD_D, RED, INK, pose as basePose} from '../Figure';
import type {Mood, PoseName, PoseData} from '../Figure';
import {CAST} from '../Cast';
import type {Entry as CastEntry} from '../Cast';
import {Defs, Dust, HangingDeepas, HangingStars} from '../Set';
import {ThemeBackdrop, ThemeId} from '../Theme';
import {LeelaOutro, OUTRO_FILM_SEC, type Platform} from '../Bookends';
import {ShlokaCard, shlokaVisible} from '../ShlokaCard';
import {grounded} from '../motion/Actor';
import {sitCross, kneelHan, GESTURE} from './VibhishanaPoses';
import type {Var} from './VibhishanaPoses';
import timeline from '../../../public/film-r-ram-setu/timeline.json';
import shotsFile from '../../../../scripts/drafts/film-r-ram-setu/shots.json';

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

// Screen timing aligns to timeline.json voice cuts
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
export const RAM_SETU_FRAMES = Math.round((SHOT_DUR + OUTRO_FILM_SEC) * FPS); // 21713 frames

const FR = (s: number) => Math.round(s * FPS);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const ease = (u: number) => u * u * (3 - 2 * u);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const iv = (t: number, a: number[], b: number[]) =>
  interpolate(t, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

const fadeWindow = (tRel: number, dur: number, maxFade: number = 0.4): number => {
  if (dur <= 0.05) return 1;
  const fade = Math.min(maxFade, dur * 0.25);
  return clamp01(iv(tRel, [0, fade, dur - fade, dur], [0, 1, 1, 0]));
};

// ---------------------------------------------------------------- Cast Parser
const POSES = new Set([
  'stand', 'bless', 'bow', 'fold', 'point', 'hold', 'sit', 'walk', 'proud', 'think',
  'flute', 'veena', 'cradle', 'kneel', 'kneel1', 'lie', 'touch', 'pranam', 'coverMouth',
  'sitFloor', 'sitFloorHold', 'lungeMace', 'kneelHan', 'angry',
]);
const MOODS = new Set(['calm', 'smile', 'angry', 'sad', 'wonder']);

type Ent = {name: string; pose?: string; mood?: Mood; talk: boolean; count: number; dark: boolean};
const bare = (raw: string) => raw.replace(/\([^)]*\)/g, ' ').trim();

function parseCast(raw: string): Ent[] {
  const out: Ent[] = [];
  const b = bare(raw);
  if (b === '' || b === 'none' || b === 'same') return out;
  for (const part0 of raw.split(';')) {
    let part = part0.trim();
    let count = 1;
    const cm = part.match(/\bx\s*(\d+)\b/);
    if (cm) { count = +cm[1]; part = part.replace(cm[0], ' '); }
    if (/\bmany|hundreds\b/i.test(part)) count = 3;
    const dark = /silhouette|dark|shadow/i.test(part);
    part = bare(part);
    const ci = part.indexOf(':');
    const nm = (ci >= 0 ? part.slice(0, ci) : part).trim();
    const rest = ci >= 0 ? part.slice(ci + 1) : '';
    const toks = rest.split(/[,\s]+/).filter(Boolean);
    const pose = toks.find((x) => POSES.has(x));
    const mood = toks.find((x) => MOODS.has(x)) as Mood | undefined;
    const talk = toks.includes('talk');
    const names = nm.split('/').map((s) => s.trim()).filter(Boolean);
    if (names.length > 1) count = 1;
    for (const n of names) {
      const canon = n.toLowerCase();
      // map army aliases to vanara
      if (['vanara', 'vanara1', 'vanara2', 'vanaras'].includes(canon)) {
        out.push({name: 'vanara', pose, mood, talk, count, dark});
      } else if (CAST[canon]) {
        out.push({name: canon, pose, mood, talk, count, dark});
      }
    }
  }
  return out;
}

const HOLDS_ORDER: Record<string, string[]> = {};
const ENTS: Record<string, Ent[]> = {};
for (const l of LINES) {
  const sh = SHOTS[l.id];
  if (sh) (HOLDS_ORDER[sh.hold] ??= []).push(l.id);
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

const SHOT_SLOT: Record<string, Record<string, Slot>> = {
  // 01.00a: Rama lying on darbha grass facing east
  '01.00a': {rama: {x: 820, y: 840, s: 0.92, flip: false}},
  '03.02': {rama: {x: 820, y: 840, s: 0.92, flip: false}, lakshmana: {x: 1360, y: 920, s: 0.86}},
  '03.04': {rama: {x: 820, y: 840, s: 0.92, flip: false}},
  '03.08': {rama: {x: 820, y: 840, s: 0.92, flip: false}, lakshmana: {x: 1380, y: 920, s: 0.86}},
  '03.11': {lakshmana: {x: 620, y: 920, s: 0.88}, rama: {x: 1280, y: 920, s: 0.90}},
  // 04: Rama's wrath - Rama left, Lakshmana right
  '04.02': {rama: {x: 600, y: 920, s: 0.90}, lakshmana: {x: 1400, y: 920, s: 0.86}},
  '04.05': {rama: {x: 600, y: 920, s: 0.92}},
  '04.08': {rama: {x: 600, y: 920, s: 0.92}},
  '04.09': {rama: {x: 600, y: 920, s: 0.92}},
  // 06: Samudra reveal with Ganga and Sindhu
  '06.05': {
    ganga: {x: 620, y: 880, s: 0.84, flip: false},
    samudra: {x: 960, y: 870, s: 0.92},
    sindhu: {x: 1300, y: 880, s: 0.84, flip: true},
  },
  '06.06': {rama: {x: 520, y: 920, s: 0.90}, samudra: {x: 1380, y: 870, s: 0.88, flip: true}},
  // 07: Rama & Samudra dialogue
  '07.01': {rama: {x: 520, y: 920, s: 0.90}, samudra: {x: 1380, y: 870, s: 0.88, flip: true}},
  '07.03': {rama: {x: 520, y: 920, s: 0.90}, samudra: {x: 1380, y: 870, s: 0.88, flip: true}},
  '07.08': {rama: {x: 520, y: 920, s: 0.90}, samudra: {x: 1380, y: 910, s: 0.88, flip: true}},
  // 08: Samudra introduces Nala
  '08.03': {rama: {x: 480, y: 920, s: 0.90}, samudra: {x: 1100, y: 910, s: 0.88}, nala: {x: 1460, y: 920, s: 0.84}},
  '08.05': {rama: {x: 480, y: 920, s: 0.90}, nala: {x: 960, y: 920, s: 0.86}, samudra: {x: 1440, y: 910, s: 0.88, flip: true}},
  // 09: Nala takes charge
  '09.04': {nala: {x: 640, y: 920, s: 0.88}, samudra: {x: 1360, y: 910, s: 0.88, flip: true}},
  '09.07': {nala: {x: 700, y: 920, s: 0.88}, rama: {x: 1260, y: 920, s: 0.90}},
  // 12: Valmiki
  '12.01': {valmiki: {x: 960, y: 870, s: 0.90}},
  // 13: Squirrel and Rama
  '13.06': {rama: {x: 960, y: 860, s: 0.90}},
};

const SHORE_SLOTS: Record<string, Slot> = {
  rama: {x: 540, y: 920, s: 0.90},
  lakshmana: {x: 1380, y: 920, s: 0.86},
  samudra: {x: 1360, y: 900, s: 0.90},
  ganga: {x: 1180, y: 900, s: 0.84},
  sindhu: {x: 1540, y: 900, s: 0.84},
  nala: {x: 860, y: 920, s: 0.86},
  nila: {x: 1040, y: 920, s: 0.86},
  hanuman: {x: 420, y: 920, s: 0.88},
  sugriva: {x: 320, y: 920, s: 0.86},
  angada: {x: 240, y: 920, s: 0.84},
  jambavan: {x: 720, y: 920, s: 0.86},
  valmiki: {x: 960, y: 870, s: 0.90},
  vishwakarma: {x: 960, y: 870, s: 0.88},
  vanara: {x: 280, y: 920, s: 0.82},
  ravana: {x: 1400, y: 910, s: 0.86},
  kumbhakarna: {x: 960, y: 860, s: 0.95},
  sita: {x: 960, y: 880, s: 0.86},
};

function slotFor(name: string, idx: number, lineId: string, pose?: string): Slot {
  const ov = SHOT_SLOT[lineId]?.[name];
  if (ov) return ov;
  if (pose === 'lie' && name === 'rama') return {x: 820, y: 840, s: 0.92, flip: false};
  if (SHORE_SLOTS[name]) return SHORE_SLOTS[name];
  return {x: 400 + ((idx * 260) % 1100), y: 920, s: 0.85};
}

// ---------------------------------------------------------------- Visual Props & Components

// Kusha / Darbha Grass Mat & Kodanda Bow
const DarbhaGrassMat: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* Shadow on beach sand */}
    <ellipse cx={0} cy={16} rx={270} ry={36} fill="#000000" opacity={0.35} />
    {/* Woven Darbha / Kusha Grass Blades */}
    <ellipse cx={0} cy={6} rx={255} ry={30} fill="#546b38" stroke={INK} strokeWidth={4} />
    <ellipse cx={0} cy={2} rx={240} ry={24} fill="#708c48" />
    {/* Grass fibers texture */}
    {Array.from({length: 18}, (_, i) => {
      const gx = -220 + i * 26;
      return (
        <path
          key={i}
          d={`M ${gx} -14 Q ${gx + 8} 12 ${gx + 4} 24 M ${gx + 12} -12 Q ${gx + 18} 10 ${gx + 14} 22`}
          stroke="#3d5225"
          strokeWidth={2.5}
          fill="none"
          opacity={0.85}
        />
      );
    })}
    {/* Kodanda Bow resting in the sand beside the mat */}
    <g transform="translate(180 8) rotate(-14)">
      <ellipse cx={0} cy={8} rx={70} ry={8} fill="#000" opacity={0.3} />
      <path d="M -90 -6 Q 0 24 90 -6" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <path d="M -90 -6 Q 0 24 90 -6" fill="none" stroke={GOLD} strokeWidth={6} strokeLinecap="round" />
      <line x1={-90} y1={-6} x2={90} y2={-6} stroke="#f0efe8" strokeWidth={2} opacity={0.8} />
      <circle cx={-90} cy={-6} r={5} fill={RED} />
      <circle cx={90} cy={-6} r={5} fill={RED} />
    </g>
  </g>
);

// Fiery Brahmastra Arrow on Kodanda Bow
const BrahmastraShot: React.FC<{t: number; s?: number}> = ({t, s = 1}) => {
  const pulse = Math.sin(t * 12) * 0.15 + 0.85;
  const rayRot = (t * 40) % 360;
  return (
    <g transform={`scale(${s})`}>
      {/* Concentric expanding shockwave energy rings */}
      {Array.from({length: 4}, (_, i) => {
        const rad = 140 + i * 110 + ((t * 90 + i * 60) % 180);
        const op = Math.max(0, 0.7 - i * 0.16);
        return (
          <ellipse
            key={i}
            cx={0}
            cy={0}
            rx={rad * 1.3}
            ry={rad * 0.8}
            fill="none"
            stroke="#ff9e00"
            strokeWidth={5 - i}
            opacity={op}
          />
        );
      })}
      {/* Radiant golden fiery core glow */}
      <circle r={220 * pulse} fill="url(#lz-glow)" opacity={0.9} />
      <circle r={90} fill="#ffffff" opacity={0.95} />
      <circle r={45} fill="#fff4cc" />
      {/* Blazing energy flare rays */}
      <g transform={`rotate(${rayRot})`}>
        {Array.from({length: 16}, (_, i) => {
          const a = (i / 16) * Math.PI * 2;
          const r1 = i % 2 === 0 ? 260 : 160;
          return (
            <line
              key={i}
              x1={0}
              y1={0}
              x2={Math.cos(a) * r1}
              y2={Math.sin(a) * r1}
              stroke={i % 2 === 0 ? GOLD : RED}
              strokeWidth={i % 2 === 0 ? 5 : 3}
              opacity={0.85}
            />
          );
        })}
      </g>
      {/* Arrow shaft pierced forward */}
      <g transform="rotate(-6)">
        <line x1={-380} y1={0} x2={260} y2={0} stroke={INK} strokeWidth={16} strokeLinecap="round" />
        <line x1={-376} y1={0} x2={256} y2={0} stroke="#2a1005" strokeWidth={10} strokeLinecap="round" />
        <line x1={-376} y1={-2} x2={256} y2={-2} stroke={GOLD} strokeWidth={3} strokeLinecap="round" />
        {/* Diamond arrowhead radiating divine light */}
        <polygon points="250,-24 330,0 250,24 265,0" fill="#ffffff" stroke={INK} strokeWidth={3} />
        <polygon points="255,-14 315,0 255,14" fill="#ffd166" />
        {/* Tail fletching */}
        <g transform="translate(-360 0)">
          <path d="M -50 -10 L 0 -45 L 45 -12 Z" fill="#ffffff" stroke={INK} strokeWidth={2.5} />
          <path d="M -50 10 L 0 45 L 45 12 Z" fill="#ffffff" stroke={INK} strokeWidth={2.5} />
          <line x1={-45} y1={-10} x2={40} y2={-10} stroke={GOLD} strokeWidth={3} />
          <line x1={-45} y1={10} x2={40} y2={10} stroke={GOLD} strokeWidth={3} />
        </g>
      </g>
    </g>
  );
};

// Inscribed Floating Stone with "राम"
const FloatingRamStone: React.FC<{x: number; y: number; s?: number; t: number; delay?: number}> = ({
  x, y, s = 1, t, delay = 0,
}) => {
  const bob = Math.sin((t + delay) * 2.2) * 10;
  const rot = Math.sin((t + delay) * 1.4) * 2.5;
  return (
    <g transform={`translate(${x} ${y + bob}) rotate(${rot}) scale(${s})`}>
      {/* Water reflection ripples */}
      <ellipse cx={0} cy={60} rx={180} ry={28} fill="#051426" opacity={0.55} />
      <ellipse cx={0} cy={62} rx={210} ry={34} fill="none" stroke="#68b4e0" strokeWidth={3} opacity={0.65} />
      {/* Stone boulder body */}
      <path
        d="M -160 10 Q -180 -70 -110 -115 Q -20 -140 80 -120 Q 170 -90 160 15 Q 140 85 30 95 Q -100 95 -160 10 Z"
        fill="#ba9160"
        stroke={INK}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      <path
        d="M -145 5 Q -165 -60 -100 -100 Q -15 -125 70 -105 Q 150 -80 145 10 Q 125 70 25 80 Q -90 80 -145 5 Z"
        fill="#cfab78"
      />
      {/* Weathered rock cracks */}
      <path d="M -110 -30 Q -70 -10 -50 45 M 20 -70 Q 50 -25 80 30" stroke="#7a5528" strokeWidth={3} fill="none" />
      {/* Glowing Sacred Inscription "राम" */}
      <g transform="translate(0 -5)">
        <text
          x={0}
          y={20}
          textAnchor="middle"
          fontFamily="'Shobhika', 'Devanagari MT', serif"
          fontSize={68}
          fontWeight="bold"
          fill="#591d09"
          stroke={INK}
          strokeWidth={4}
          paintOrder="stroke fill"
        >
          राम
        </text>
        <text
          x={0}
          y={18}
          textAnchor="middle"
          fontFamily="'Shobhika', 'Devanagari MT', serif"
          fontSize={68}
          fontWeight="bold"
          fill="#ffdf7a"
        >
          राम
        </text>
      </g>
    </g>
  );
};

// Little Squirrel (Gilahri) Puppet
const SquirrelPuppet: React.FC<{s?: number; stripes?: boolean; t: number}> = ({s = 1, stripes = false, t}) => {
  const breath = Math.sin(t * 8) * 2;
  const tailWag = Math.sin(t * 5) * 8;
  return (
    <g transform={`scale(${s})`}>
      {/* Shadow */}
      <ellipse cx={0} cy={30} rx={42} ry={10} fill="#000" opacity={0.35} />
      {/* Bushy arching tail */}
      <g transform={`translate(-20 10) rotate(${tailWag})`}>
        <path
          d="M 0 0 C -35 -20 -55 -70 -30 -105 C -10 -130 15 -115 10 -90 C 5 -60 15 -30 0 0 Z"
          fill="#82522c"
          stroke={INK}
          strokeWidth={4}
        />
        <path d="M -8 -15 C -25 -35 -40 -75 -22 -95 C -8 -110 5 -95 0 -80 Z" fill="#b07a4a" />
      </g>
      {/* Squirrel Body */}
      <ellipse cx={0} cy={10 + breath} rx={28} ry={22} fill="#82522c" stroke={INK} strokeWidth={4} />
      <ellipse cx={2} cy={12 + breath} rx={22} ry={16} fill="#b07a4a" />
      {/* Squirrel Head */}
      <circle cx={24} cy={-2 + breath} r={16} fill="#82522c" stroke={INK} strokeWidth={3.5} />
      <circle cx={26} cy={0 + breath} r={12} fill="#b07a4a" />
      {/* Tiny ear */}
      <polygon points="26,-18 34,-12 28,-8" fill="#693b19" stroke={INK} strokeWidth={2.5} />
      {/* Bright almond eye */}
      <circle cx={30} cy={-4 + breath} r={3} fill="#000" />
      <circle cx={31} cy={-5 + breath} r={1} fill="#fff" />
      {/* Tiny paws */}
      <ellipse cx={20} cy={26} rx={7} ry={4} fill="#693b19" stroke={INK} strokeWidth={2} />
      <ellipse cx={-6} cy={28} rx={8} ry={5} fill="#693b19" stroke={INK} strokeWidth={2} />
      {/* Three Sacred Golden Stripes on Back */}
      {stripes && (
        <g transform="translate(-4 2)" stroke={GOLD} strokeWidth={3.5} strokeLinecap="round" fill="none">
          <path d="M -12 0 Q 0 -6 12 0" />
          <path d="M -10 6 Q 2 0 14 6" />
          <path d="M -8 12 Q 4 6 16 12" />
        </g>
      )}
    </g>
  );
};

// Ram's Palm Lifting Squirrel Close-up
const SquirrelInRamaPalm: React.FC<{t: number}> = ({t}) => {
  const glow = 0.85 + 0.15 * Math.sin(t * 3);
  return (
    <g transform="translate(960 560)">
      {/* Warm divine radiant aura */}
      <circle cx={0} cy={40} r={460} fill="url(#lz-glow)" opacity={glow * 0.75} />
      {/* Sri Rama's Divine Blue Hand & Palm */}
      <g transform="translate(-140 180) rotate(-16) scale(2.2)">
        {/* Forearm */}
        <path d="M -140 100 L -40 20 L -10 50 L -100 130 Z" fill="#2c699a" stroke={INK} strokeWidth={5} />
        <path d="M -135 102 L -42 24 L -15 50 L -98 128 Z" fill="#3f8fbf" />
        {/* Gold armband & wristband */}
        <rect x={-55} y={20} width={22} height={42} rx={6} fill={GOLD} stroke={INK} strokeWidth={4} />
        {/* Palm & Fingers gently cradling */}
        <ellipse cx={40} cy={20} rx={60} ry={38} fill="#2c699a" stroke={INK} strokeWidth={5} />
        <ellipse cx={40} cy={18} rx={54} ry={32} fill="#3f8fbf" />
        {/* 4 Gently curled fingers holding squirrel */}
        <path d="M 60 4 Q 110 -10 130 15 Q 110 32 70 28" fill="#3f8fbf" stroke={INK} strokeWidth={4} />
        <path d="M 50 18 Q 100 8 124 32 Q 100 48 60 40" fill="#3f8fbf" stroke={INK} strokeWidth={4} />
        <path d="M 40 32 Q 85 24 105 48 Q 85 62 50 50" fill="#3f8fbf" stroke={INK} strokeWidth={4} />
        {/* Thumb */}
        <path d="M 5 -10 Q 25 -35 50 -30 Q 55 -10 25 10 Z" fill="#3f8fbf" stroke={INK} strokeWidth={4} />
        {/* Hand auspicious lotus mark */}
        <circle cx={40} cy={20} r={8} fill="#f08aa6" opacity={0.6} />
      </g>
      {/* Squirrel sitting comfortably in palm */}
      <g transform="translate(-20 60)">
        <SquirrelPuppet s={2.6} stripes={true} t={t} />
      </g>
      {/* 3 Divine Golden Light Flares over the Stripes */}
      <g transform="translate(-30 40)" opacity={glow}>
        <line x1={-50} y1={-20} x2={30} y2={-20} stroke="#ffffff" strokeWidth={4} strokeLinecap="round" />
        <line x1={-45} y1={0} x2={35} y2={0} stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
        <line x1={-40} y1={20} x2={40} y2={20} stroke={GOLD} strokeWidth={5} strokeLinecap="round" />
      </g>
    </g>
  );
};

// Finished 100-Yojana Ram Setu Causeway View
const RamSetuCausewayView: React.FC<{t: number; theme: ThemeId}> = ({t, theme}) => {
  const waveShift = Math.sin(t * 1.6) * 20;
  return (
    <g>
      {/* Ocean Water Layer */}
      <rect x={0} y={540} width={1920} height={540} fill={theme === 'war' ? '#1c0f0a' : '#0a233d'} />
      {/* Animated Ocean Ripples */}
      {Array.from({length: 6}, (_, i) => {
        const wy = 580 + i * 80;
        const col = theme === 'war' ? '#8a2d1d' : '#215c8f';
        return (
          <path
            key={i}
            d={`M 0 ${wy} Q ${480 + waveShift} ${wy - 18} ${960 + waveShift} ${wy} Q ${1440 + waveShift} ${wy + 18} 1920 ${wy}`}
            fill="none"
            stroke={col}
            strokeWidth={10}
            opacity={0.65 - i * 0.08}
          />
        );
      })}
      {/* The 100-Yojana Grand Causeway Roadway Perspective */}
      {/* Causeway spans from bottom-left forward to distant Mount Suvela horizon */}
      <polygon
        points="780,560 1140,560 1840,1080 80,1080"
        fill="#b38a5b"
        stroke={INK}
        strokeWidth={7}
      />
      {/* Stone Pavers Pavement Structure */}
      {Array.from({length: 12}, (_, i) => {
        const py = 560 + i * 44 + ((i * i) * 1.4);
        const wLeft = lerp(780, 80, i / 11);
        const wRight = lerp(1140, 1840, i / 11);
        return (
          <g key={i}>
            <line x1={wLeft} y1={py} x2={wRight} y2={py} stroke="#6e4f30" strokeWidth={4} />
            {/* Massive side parapet boulders */}
            <rect x={wLeft - 24} y={py - 16} width={36} height={28} rx={6} fill="#85613d" stroke={INK} strokeWidth={3} />
            <rect x={wRight - 12} y={py - 16} width={36} height={28} rx={6} fill="#85613d" stroke={INK} strokeWidth={3} />
          </g>
        );
      })}
      {/* Distant Mount Suvela & Golden Towers of Lanka */}
      <g transform="translate(960 550)">
        {/* Mount Suvela crag */}
        <polygon points="-120,10 -30,-80 40,-40 110,10" fill="#2d1d33" stroke={INK} strokeWidth={4} />
        {/* Distant Lanka golden spires */}
        <polygon points="-15,-40 -5,-75 5,-75 15,-40" fill={GOLD_D} stroke={INK} strokeWidth={2} />
        <polygon points="20,-30 28,-60 36,-60 44,-30" fill={GOLD_D} stroke={INK} strokeWidth={2} />
      </g>
      {/* Fluttering army banners along the causeway */}
      {Array.from({length: 6}, (_, i) => {
        const bx = 320 + i * 240;
        const by = 820 + (i % 2) * 50;
        const wave = Math.sin(t * 7 + i) * 8;
        return (
          <g key={i} transform={`translate(${bx} ${by})`}>
            <line x1={0} y1={-120} x2={0} y2={20} stroke="#4a2e16" strokeWidth={5} />
            <path
              d={`M 0 -115 Q ${35 + wave} ${-95 + wave} 70 -115 L 60 -75 Q ${30 + wave} ${-55 + wave} 0 -75 Z`}
              fill={i % 2 === 0 ? '#e0762a' : RED}
              stroke={INK}
              strokeWidth={2.5}
            />
          </g>
        );
      })}
    </g>
  );
};

// Memory Vision Orb
const VisionOrb: React.FC<{
  t: number;
  r?: number;
  title?: string;
  children: React.ReactNode;
}> = ({t, r = 240, title, children}) => {
  const pulse = 1 + Math.sin(t * 3) * 0.02;
  return (
    <g transform="translate(960 480)">
      {/* Outer Glow */}
      <circle r={r * 1.25} fill="url(#lz-glow)" opacity={0.6} />
      {/* Orb Frame Clip */}
      <clipPath id="orb-clip">
        <circle r={r * pulse} />
      </clipPath>
      <circle r={r * pulse} fill="#140b07" stroke={GOLD} strokeWidth={8} />
      <g clipPath="url(#orb-clip)">
        {children}
      </g>
      {/* Glass orb reflection arc */}
      <path
        d={`M ${-r * 0.7} ${-r * 0.5} A ${r * 0.8} ${r * 0.8} 0 0 1 ${r * 0.5} ${-r * 0.7}`}
        fill="none"
        stroke="#ffffff"
        strokeWidth={10}
        opacity={0.35}
        strokeLinecap="round"
      />
      {title && (
        <g transform={`translate(0 ${r + 45})`}>
          <rect x={-180} y={-24} width={360} height={48} rx={12} fill="#140b07" stroke={GOLD} strokeWidth={2} opacity={0.9} />
          <text
            y={8}
            textAnchor="middle"
            fontFamily="'Shobhika', 'Devanagari MT', serif"
            fontSize={26}
            fill="#ffdf7a"
          >
            {title}
          </text>
        </g>
      )}
    </g>
  );
};

// ---------------------------------------------------------------- Props / Custom Visual per Shot
function propFor(lineId: string, lt: number, ldur: number): React.ReactNode {
  switch (lineId) {
    // 01.00a & 03: Rama on Darbha Grass
    case '01.00a':
    case '03.02':
    case '03.04':
    case '03.08':
      return (
        <g>
          <DarbhaGrassMat x={820} y={840} s={1.1} />
        </g>
      );

    // 01.06: Sun and moon on strings arcing over the sky
    case '01.06':
      return (
        <g transform="translate(960 400)">
          {/* Hanging string */}
          <line x1={-300} y1={-400} x2={-300} y2={-50} stroke="#d4af37" strokeWidth={2} strokeDasharray="6 6" />
          <line x1={300} y1={-400} x2={300} y2={-50} stroke="#d4af37" strokeWidth={2} strokeDasharray="6 6" />
          {/* Golden Sun Prop */}
          <g transform={`translate(-300 ${Math.sin(lt * 2) * 15 - 50})`}>
            <circle r={85} fill="#ffb703" stroke={INK} strokeWidth={6} />
            <circle r={65} fill="#ffd166" />
            {Array.from({length: 12}, (_, i) => (
              <line
                key={i}
                x1={0}
                y1={0}
                x2={Math.cos((i / 12) * Math.PI * 2) * 115}
                y2={Math.sin((i / 12) * Math.PI * 2) * 115}
                stroke={GOLD}
                strokeWidth={5}
              />
            ))}
          </g>
          {/* Silver Moon Prop */}
          <g transform={`translate(300 ${Math.cos(lt * 2) * 15 - 50})`}>
            <circle r={75} fill="#e0f2fe" stroke={INK} strokeWidth={6} />
            <path d="M 0 -75 A 75 75 0 0 1 75 0 A 75 75 0 0 1 0 75 A 55 55 0 0 0 0 -75 Z" fill="#93c5fd" opacity={0.6} />
          </g>
        </g>
      );

    // 02.01: Ravana in dust / Sita in Ashoka Vatika memory orb
    case '02.01':
    case '02.04':
      return (
        <VisionOrb t={lt} title="अशोक वाटिका — जानकी">
          <ThemeBackdrop theme="grief" t={lt * 30} id={`orb_${lineId}`} />
          <g transform="translate(0 140) scale(0.85)">
            <Figure c={CAST.sita.c} p="fold" t={lt * 30} mood="sad" strings={false} />
          </g>
        </VisionOrb>
      );

    // 04.08 & 04.09: Rama drawing Brahmastra
    case '04.08':
    case '04.09':
      return (
        <g transform="translate(740 760)">
          <BrahmastraShot t={lt} s={1.1} />
        </g>
      );

    // 05.01 - 05.04: Boiling Sea with surging shockwaves & steam
    case '05.01':
    case '05.02':
    case '05.03':
      return (
        <g transform="translate(960 620)">
          {/* Churning crimson boiling water rings */}
          {Array.from({length: 8}, (_, i) => {
            const rx = 180 + i * 110;
            const ry = 40 + i * 26;
            const wShift = Math.sin(lt * 6 + i) * 18;
            return (
              <ellipse
                key={i}
                cx={0}
                cy={wShift}
                rx={rx}
                ry={ry}
                fill="none"
                stroke={i % 2 === 0 ? '#e63946' : '#f77f00'}
                strokeWidth={8 - i * 0.6}
                opacity={0.8}
              />
            );
          })}
          {/* Rising steam vapor bubbles */}
          {Array.from({length: 14}, (_, i) => {
            const vx = -400 + i * 65;
            const vy = -60 - ((lt * 120 + i * 40) % 280);
            return (
              <circle key={i} cx={vx} cy={vy} r={18 + (i % 3) * 8} fill="#ffffff" opacity={0.4} filter="url(#lz-glow)" />
            );
          })}
        </g>
      );

    // 07.04 & 07.05: Drumakulya northern desert orb
    case '07.04':
    case '07.05':
      return (
        <VisionOrb t={lt} title="द्रुमकुल्य — पवित्र मरुभूमि">
          <ThemeBackdrop theme="talk" t={lt * 30} id={`drum_${lineId}`} />
          {/* Desert dunes and distant oasis */}
          <path d="M -300 120 Q -100 20 100 100 Q 200 40 300 110 L 300 300 L -300 300 Z" fill="#d4a373" stroke={INK} strokeWidth={4} />
          <path d="M -240 180 Q -40 90 140 160 Q 220 110 300 170 L 300 300 L -300 300 Z" fill="#e9c46a" stroke={INK} strokeWidth={4} />
          {/* Healed green tree of sacred oasis */}
          <circle cx={-40} cy={110} r={48} fill="#2f7a4a" stroke={INK} strokeWidth={3} />
          <rect x={-46} y={130} width={12} height={45} fill="#5c3d1e" />
        </VisionOrb>
      );

    // 08.06 & 09.02: Vishwakarma blessing on Mount Mandara
    case '08.06':
    case '09.02':
      return (
        <VisionOrb t={lt} title="विश्वकर्मा का वरदान">
          <ThemeBackdrop theme="divine" t={lt * 30} id={`vishwa_${lineId}`} />
          <g transform="translate(0 140) scale(0.85)">
            <Figure c={CAST.vishwakarma.c} p="bless" t={lt * 30} mood="smile" strings={false} />
          </g>
        </VisionOrb>
      );

    // 11.02 & 11.03: Floating Stone inscribed with Ram
    case '11.02':
    case '11.03':
      return (
        <g transform="translate(960 680)">
          <FloatingRamStone x={0} y={0} s={1.3} t={lt} />
        </g>
      );

    // 11.06 - 11.10: Causeway Construction & Day Progress
    case '11.06':
    case '11.07':
    case '11.08':
    case '11.09':
    case '11.10':
      return (
        <g>
          {/* Multiple stones floating and interlocking */}
          <FloatingRamStone x={520} y={690} s={0.9} t={lt} delay={0.2} />
          <FloatingRamStone x={960} y={710} s={1.1} t={lt} delay={0.8} />
          <FloatingRamStone x={1400} y={690} s={0.95} t={lt} delay={1.4} />
        </g>
      );

    // 13.01 - 13.03: Squirrel beside boulder
    case '13.01':
    case '13.02':
    case '13.03':
      return (
        <g transform="translate(960 880)">
          {/* Huge boulder on shore */}
          <ellipse cx={-180} cy={20} rx={160} ry={70} fill="#826644" stroke={INK} strokeWidth={6} />
          <ellipse cx={-180} cy={12} rx={145} ry={60} fill="#9c7d55" />
          {/* Tiny squirrel */}
          <g transform="translate(80 15)">
            <SquirrelPuppet s={1.1} stripes={false} t={lt} />
          </g>
        </g>
      );

    // 13.09 - 13.11: Close-up of Squirrel lifted in Rama's palm
    case '13.09':
    case '13.10':
    case '13.11':
      return <SquirrelInRamaPalm t={lt} />;

    // 14.01 - 14.06: Completed Causeway with marching army
    case '14.01':
    case '14.02':
    case '14.03':
    case '14.04':
    case '14.05':
    case '14.06':
    case '15.01':
    case '15.02':
      return <RamSetuCausewayView t={lt} theme="war" />;

    default:
      return null;
  }
}

// ---------------------------------------------------------------- Entries Component
type Placed = {
  key: string;
  name: string;
  x: number;
  y: number;
  s: number;
  e: Ent;
  c: number;
  pose: PoseData | PoseName;
  poseName: string;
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

function Entries({lineId, ents, f, lt, dur, dark, lineIdx}: {
  lineId: string;
  ents: Ent[];
  f: number;
  lt: number;
  dur: number;
  dark: boolean;
  lineIdx: number;
}) {
  const placed: Placed[] = [];

  ents.forEach((e, idx) => {
    const crowd = e.count > 1;
    const copies = crowd ? Math.min(e.count, 6) : 1;
    const sl0 = slotFor(e.name, idx, lineId, e.pose);

    for (let c = 0; c < copies; c++) {
      let x = sl0.x, y = sl0.y, s = sl0.s;
      if (crowd) {
        x = sl0.x + (c - (copies - 1) / 2) * 140;
        y = sl0.y + (c % 2) * 12;
      }
      const ch0 = CAST[e.name];
      let ch = ch0;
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
          // motion tool: grounded lying pose
          pose = grounded(want as PoseName, ch0.c);
        }
      }

      const lying = want === 'lie' || want === 'pranam';
      placed.push({
        key: `${lineIdx}-${idx}-${c}`,
        name: e.name,
        x, y, s, e, c,
        pose,
        poseName: typeof pose === 'string' ? pose : want,
        talk: e.talk ? 0.9 : 0,
        mood: (e.mood ?? ch0?.mood ?? 'calm') as Mood,
        ch,
        flip: false,
        ground,
        person: !!ch0,
        fixedFace: lying,
        forceFlip: sl0.flip,
      });
    }
  });

  // Facing Rule (Principle 47): left of centre faces right, right of centre faces left
  const people = placed.filter((q) => q.person && !q.fixedFace);
  const gx = people.length > 1 ? people.reduce((a, o) => a + o.x, 0) / people.length : 960;
  people.forEach((q) => {
    if (q.forceFlip !== undefined) { q.flip = q.forceFlip; return; }
    if (people.length === 1 && q.name === 'samudra') q.flip = true;
    else if (people.length === 1 && q.name === 'rama') q.flip = false;
    else if (Math.abs(q.x - gx) > 30 || people.length === 1) q.flip = q.x > gx;
    else {
      const others = people.filter((o) => o !== q);
      if (others.length) {
        const nr = others.reduce((b, o) => (Math.abs(o.x - q.x) < Math.abs(b.x - q.x) ? o : b));
        q.flip = nr.x < q.x;
      }
    }
  });

  const out: React.ReactNode[] = [];
  const order = [...placed].sort((a, b) => a.y - b.y);
  order.forEach((q) => {
    if (!q.ch) return;
    const talkAmt = q.talk ? q.talk * Math.abs(Math.sin(f * 0.9)) : 0;
    out.push(
      <g key={q.key} filter={dark || q.e.dark ? 'url(#rs-sil)' : undefined}>
        {q.ground === 'shadow' && (
          <ellipse cx={q.x} cy={q.y + 6} rx={140 * q.s} ry={20 * q.s} fill="#000" opacity={0.32} />
        )}
        <g transform={`translate(${q.x} ${q.y}) scale(${q.flip ? -q.s : q.s} ${q.s})`}>
          <Figure c={q.ch.c} p={q.pose} t={f} mood={q.mood} talk={talkAmt} strings={false} />
        </g>
      </g>
    );
  });

  return <>{out}</>;
}

// ---------------------------------------------------------------- Shore & Sea Environment
const SeaShoreScene: React.FC<{
  theme: ThemeId;
  f: number;
  dFr: number;
  id: string;
}> = ({theme, f, dFr, id}) => {
  const t = f / FPS;
  const waveShift = Math.sin(t * 1.5) * 35;
  const isNight = theme === 'night';
  const isWar = theme === 'war';
  const isDivine = theme === 'divine';

  return (
    <g>
      {/* Theme Backdrop (sky, clouds, stars, sun) */}
      <ThemeBackdrop theme={theme} t={f} id={`ts_${id}`} />

      {/* Divine Sunburst Halo in ch06 */}
      {isDivine && (
        <g transform="translate(960 480)">
          <circle r={420} fill="url(#lz-glow)" opacity={0.75} />
          {Array.from({length: 16}, (_, i) => (
            <line
              key={i}
              x1={0}
              y1={0}
              x2={Math.cos((i / 16) * Math.PI * 2) * 580}
              y2={Math.sin((i / 16) * Math.PI * 2) * 580}
              stroke={GOLD}
              strokeWidth={4}
              opacity={0.65}
            />
          ))}
        </g>
      )}

      {/* Distant Sea Horizon */}
      <rect
        x={0}
        y={620}
        width={1920}
        height={460}
        fill={isWar ? '#260a08' : isNight ? '#051324' : isDivine ? '#0a3052' : '#0e3a63'}
      />

      {/* Rolling Waves Layers */}
      {Array.from({length: 6}, (_, i) => {
        const wy = 650 + i * 42;
        const waveCol = isWar ? '#8a2318' : isDivine ? '#409ad6' : '#1d5a8c';
        return (
          <path
            key={i}
            d={`M -100 ${wy} Q ${420 + waveShift} ${wy - 20} ${960 + waveShift} ${wy} Q ${1500 + waveShift} ${wy + 20} 2020 ${wy}`}
            fill="none"
            stroke={waveCol}
            strokeWidth={12 - i}
            opacity={0.7 - i * 0.08}
          />
        );
      })}

      {/* Sandy Beach Shore Foreground */}
      <path
        d="M -100 850 Q 420 830 960 845 Q 1520 830 2020 850 L 2020 1080 L -100 1080 Z"
        fill={isWar ? '#42281a' : isNight ? '#1b2636' : '#bfa27a'}
        stroke={INK}
        strokeWidth={6}
      />
      {/* Wet Sand & Surf Foam Line */}
      <path
        d="M -100 848 Q 420 828 960 843 Q 1520 828 2020 848"
        fill="none"
        stroke="#ffffff"
        strokeWidth={7}
        opacity={isNight ? 0.45 : 0.75}
      />

      {/* Foreground Beach Boulders */}
      <ellipse cx={120} cy={960} rx={140} ry={60} fill="#54402e" stroke={INK} strokeWidth={5} />
      <ellipse cx={1820} cy={970} rx={160} ry={70} fill="#54402e" stroke={INK} strokeWidth={5} />
    </g>
  );
};

// ---------------------------------------------------------------- Holds & Segments
type Hold = {id: string; start: number; end: number; lines: string[]};
const HOLDS: Hold[] = [];
for (const l of LINES) {
  const sh = SHOTS[l.id];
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

// ---------------------------------------------------------------- Segment Scene (Picture)
const SegScene: React.FC<{seg: Seg; first: boolean}> = ({seg, first}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const gt = seg.start + t;

  const hold = seg.hold;
  const D = hold.end - hold.start;
  const dFr = Math.round(D * FPS);
  const fade = first ? 1 : interpolate(t, [0, OVER / FPS], [0, 1], {extrapolateRight: 'clamp'});
  const sid = seg.lines[0].replace(/\W/g, '_');

  let ai = 0;
  seg.lines.forEach((id, i) => { if (gt >= (LINE[id]?.start ?? 0) - 0.05) ai = i; });
  const lineId = seg.lines[ai] ?? seg.lines[0];
  const actLine = LINE[lineId] ?? LINES[0];
  const act = SHOTS[lineId] ?? {
    hold: hold.id, type: 'W', place: 'SeaShore', theme: 'night',
    cast: 'none', on_screen_text: '', beat: '',
  };
  const type = act.type;
  const theme = (act.theme as ThemeId) || 'night';
  const lt = gt - actLine.start;
  const ldur = actLine.end - actLine.start;

  // Camera drift per hold
  const holdType = act.type;
  const u = clamp01((gt - hold.start) / Math.max(D, 0.1));
  let z0 = 1, z1 = 1.05, fx = 960, fy = 540;

  if (holdType === 'C') {
    z0 = 1.7; z1 = 1.95;
    fx = 960; fy = 520;
  } else if (holdType === 'M') {
    z0 = 1.25; z1 = 1.38;
    fy = 530;
  } else if (holdType === 'I') {
    z0 = 1.05; z1 = 1.12;
    fx = 960;
  }

  const z = z0 + (z1 - z0) * u;
  const camX = 960 - fx * z, camY = 540 - fy * z;

  const propNode = propFor(lineId, lt, ldur);
  const figs = (
    <Entries
      lineId={lineId}
      ents={ENTS[lineId] ?? []}
      f={f}
      lt={lt}
      dur={ldur}
      dark={type === 'S'}
      lineIdx={ai}
    />
  );

  const spot = type === 'C' ? 0.45 : type === 'S' ? 0.35 : 0;
  const chantDim = actLine.chant ? 0.15 : 0;

  return (
    <AbsoluteFill style={{opacity: fade}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <g transform={`translate(${camX} ${camY}) scale(${z})`}>
          {/* Base Environment */}
          <SeaShoreScene theme={theme} f={f} dFr={dFr} id={sid} />
          {/* Custom Visual Props */}
          {propNode}
          {/* Actors */}
          {figs}
          {/* Dust and atmospheric particles */}
          <Dust t={f} n={28} />
        </g>
        {spot > 0 && <rect width={1920} height={1080} fill="url(#lz-spot)" opacity={spot} />}
        {chantDim > 0 && <rect width={1920} height={1080} fill="#000" opacity={chantDim} />}
        {/* Volumetric godray light rays */}
        <polygon points="180,0 520,0 1420,1080 760,1080" fill="url(#lz-godray)" opacity={0.6} pointerEvents="none" />
        {/* Hanging lamps framing upper stage corners */}
        <HangingDeepas t={f} />
        {/* Night / grief hanging stars */}
        {(theme === 'night' || theme === 'grief' || theme === 'divine') && (
          <HangingStars t={f} opacity={theme === 'night' ? 0.85 : 0.45} />
        )}
        <rect width={1920} height={1080} fill="url(#lz-vig)" opacity={0.65} />
        <rect width={1920} height={1080} filter="url(#lz-paper)" opacity={0.4} />
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Caption Highlighting
function highlightCaption(cap: string): React.ReactNode {
  const names = [
    'Rama', 'Raghava', 'Lakshmana', 'Samudra', 'Ocean', 'Nala', 'Vishwakarma',
    'Hanuman', 'Sugriva', 'Angada', 'Jambavan', 'Valmiki', 'Ganga', 'Sindhu',
    'Lanka', 'Suvela', 'Kodanda', 'Brahmastra', 'Ram Setu',
  ];
  const regex = new RegExp(`\\b(${names.join('|')})\\b`, 'gi');
  const parts = cap.split(regex);
  return parts.map((part, i) => {
    if (names.some((n) => n.toLowerCase() === part.toLowerCase())) {
      return <span key={i} style={{color: '#f6d68a', fontWeight: 600}}>{part}</span>;
    }
    return part;
  });
}

// ---------------------------------------------------------------- Film Overlay
const FilmOverlay: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t > STORY_END) return null;

  let cur: Line | undefined;
  for (const l of LINES) {
    const s = l.start;
    const e = l.next ?? l.end;
    if (t >= s && t < e) { cur = l; break; }
  }

  const chant = cur?.chant;
  const dur = cur ? Math.max(0, (cur.next ?? cur.end) - cur.start) : 0;
  const txt = cur ? SHOTS[cur.id]?.on_screen_text : '';
  const txtO = cur ? fadeWindow(t - cur.start, dur, 0.4) : 0;
  const tp = txt ? txt.split(' / ') : [];
  const shlokaOn = shlokaVisible(LINES, t, STORY_END);

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <ShlokaCard lines={LINES} t={t} format="film" endCap={STORY_END} />
      {!chant && cur && (
        <div style={{
          position: 'absolute',
          left: 120,
          right: 120,
          bottom: 50,
          textAlign: 'center',
          fontFamily: 'Baskerville, Georgia, serif',
          fontSize: 32,
          lineHeight: 1.4,
          color: '#fbf1dc',
          textShadow: '0 2px 10px rgba(0,0,0,0.95), 0 0 3px #000',
        }}>
          {highlightCaption(cur.cap)}
        </div>
      )}
      {txt && txtO > 0 && !shlokaOn && (
        <div style={{
          position: 'absolute',
          left: 96,
          top: 56,
          textAlign: 'left',
          opacity: txtO,
        }}>
          <div style={{
            fontFamily: "'Shobhika', 'Devanagari MT', serif",
            fontSize: 46,
            color: '#f6d68a',
            textShadow: '0 2px 12px rgba(0,0,0,0.95)',
          }}>
            {tp[0]}
          </div>
          {tp[1] && (
            <div style={{
              fontFamily: 'Baskerville, Georgia, serif',
              fontSize: 24,
              letterSpacing: 2,
              color: '#fbf1dc',
              fontVariant: 'small-caps',
              textShadow: '0 2px 8px #000',
              marginTop: 2,
            }}>
              {tp[1]}
            </div>
          )}
          <div style={{
            width: 140,
            height: 2,
            background: 'linear-gradient(90deg, #f6d68a, transparent)',
            marginTop: 8,
          }} />
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Main RamSetuFilm Composition
export const RamSetuFilm: React.FC<{platform?: Platform}> = ({platform = 'yt'}) => (
  <AbsoluteFill style={{background: '#040b17'}}>
    <svg width={0} height={0} style={{position: 'absolute'}}>
      <Defs />
      <defs>
        <filter id="rs-sil" x="-20%" y="-20%" width="140%" height="140%">
          {/* Principle 51: dim puppets (~70% luminance) with warm rim, no flat black silhouettes */}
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
      const to = last ? RAM_SETU_FRAMES : Math.min(RAM_SETU_FRAMES, FR(s.end) + OVER);
      return (
        <Sequence key={`${s.lines[0]}-${i}`} from={from} durationInFrames={Math.max(1, to - from)}>
          <SegScene seg={s} first={i === 0} />
        </Sequence>
      );
    })}

    <FilmOverlay />

    <Sequence from={FR(STORY_END)} durationInFrames={FR(OUTRO_FILM_SEC)}>
      <LeelaOutro platform={platform} bg={false} nextEn="Kumbhakarna: The Sleeping Giant" nextHi="कुंभकर्ण" theme="night" />
    </Sequence>

    {/* AlphaMind Minutes brand logo persistent top-right throughout video */}
    <Img
      src={staticFile('brand-logo.png')}
      style={{
        position: 'absolute',
        top: 24,
        right: 24,
        width: 72,
        height: 72,
        opacity: 0.85,
        pointerEvents: 'none',
        zIndex: 999,
      }}
    />

    <Audio src={staticFile('film-r-ram-setu/voice.wav')} />
    <Audio
      src={staticFile('film-r-ram-setu/music.wav')}
      loop
      volume={(fr) =>
        interpolate(fr, [0, 30, FR(STORY_END) - 30, FR(STORY_END)], [0, 0.14, 0.14, 0], {extrapolateRight: 'clamp'})
      }
    />
  </AbsoluteFill>
);
