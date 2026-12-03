// Ravana film, Leela standard (id film-r-ravana-end).
// Topic R15: How Ravana Really Fell | उसका आख़िरी दिन — रावण का अंत
// Data: channel/studio/public/film-r-ravana-end/timeline.json (168 lines, 710.165 s) and
// channel/scripts/drafts/film-r-ravana-end/shots.json (168 lines, 108 holds, visual-plan.md).
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Figure, GOLD, GOLD_D, RED, INK, pose as basePose} from '../Figure';
import type {Mood, PoseName, PoseData} from '../Figure';
import {CAST, crowdCitizen} from '../Cast';
import type {Entry as CastEntry} from '../Cast';
import {Defs, Fire, Dust, Sub, Orb, Lanka, HangingDeepas, HangingStars} from '../Set';
import {
  Ranbhoomi, Chita, LankaSabha, SeaDusk, ShoreCamp, RamaCouncil,
  RANA_FALLEN, RANA_VIBHISHANA, RANA_RAMA, CHITA_PYRE, CHITA_BODY, CHITA_VIBHISHANA, CHITA_MOURNERS,
} from '../Places';
import type {PlaceProps} from '../Places';
import {ThemeBackdrop, ThemeId} from '../Theme';
import {
  CrownDust, BrahmastraArrow, ShaktiSpear, IndraChariot, RavanaChariot,
  FloatingStone, SanjeevaniPaste, SeveredHeadsPile, GemNecklace, LotusPetal,
  HandsThread, DiyaMacro,
} from '../Props';
import {LeelaOutro, OUTRO_FILM_SEC, type Platform} from '../Bookends';
import {ShlokaCard, shlokaVisible} from '../ShlokaCard';
import {grounded} from '../motion/Actor';
import {sitCross, sitThrone, kneelHan, GESTURE} from './VibhishanaPoses';
import type {Var, KVar} from './VibhishanaPoses';
import timeline from '../../../public/film-r-ravana-end/timeline.json';
import shotsFile from '../../../../scripts/drafts/film-r-ravana-end/shots.json';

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
export const RAV_FRAMES = Math.round((SHOT_DUR + OUTRO_FILM_SEC) * FPS); // exactly 21755 frames

const FR = (s: number) => Math.round(s * FPS);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const ease = (u: number) => u * u * (3 - 2 * u);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const iv = (t: number, a: number[], b: number[]) => interpolate(t, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// ---------------------------------------------------------------- cast parser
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
    if (/\bmany\b/.test(part)) count = 3;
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
    for (const n of names) out.push({name: n, pose, mood, talk, count, dark});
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
  } else ENTS[l.id] = parseCast(sh.cast);
}

// ---------------------------------------------------------------- environments and kinds
type Kind = 'rana' | 'duel' | 'sabha' | 'camp' | 'chita' | 'dusk' | 'insert';

function kindOf(placeRaw: string): Kind {
  const p = placeRaw.toLowerCase();
  if (p.includes('rathduel')) return 'duel';
  if (p.includes('chita')) return 'chita';
  if (p.includes('camp')) return 'camp';
  if (p.includes('sabha') || p.includes('palace') || p.includes('terrace') || p.includes('gate') || p.includes('city')) return 'sabha';
  if (p.includes('seadusk') || p.includes('ocean')) return 'dusk';
  if (p.includes('insert')) return 'insert';
  return 'rana';
}

type Slot = {x: number; y: number; s: number; flip?: boolean};

// Staging fixes (2026-11-21). Local copies, because Places.tsx RANA_FALLEN / RANA_VIBHISHANA also feed VibhishanaFilm and VibS3.
// The fallen Ravana lies higher on the frame so the whole body (heads, crowns, feet) clears the subtitle band at the bottom.
const FALLEN = {x: RANA_FALLEN.x, y: 830};
const VIB_FALLEN = {x: RANA_VIBHISHANA.x, y: 838};   // Vibhishana beside the fallen Ravana (13.05, 13.07, 13.09 only)
const VIB_LOW = new Set(['13.05', '13.07', '13.09']);
// Lakshmana on the camp bed: clear of the camp fire (x 1130) and the small fire (x 330), so no flames rise through him.
const LAK_BED: Slot = {x: 700, y: 830, s: 0.8};
// Per-shot overrides: line id -> person -> slot. flip forces the facing.
const SHOT_SLOT: Record<string, Record<string, Slot>> = {
  // kneelers sit BESIDE the bed on the far side (drawn first, y 790 < body y 830): chest side, one hand reaches his chest
  '05.01': {lakshmana: LAK_BED, sushena: {x: 640, y: 750, s: 0.84}},
  '05.02': {lakshmana: LAK_BED, rama: {x: 610, y: 750, s: 0.86}},
  '05.04': {lakshmana: LAK_BED, sushena: {x: 640, y: 750, s: 0.84}},
  '15.02': {mandodari: {x: 1120, y: 842, s: 0.86, flip: true}},   // kneels at his chest side in front, facing him, hands reach toward him
  '04.04': {lakshmana: {x: 720, y: 850, s: 0.86}},    // lying body raised above the subtitle band (same rule as the fallen Ravana)
  // Fix 1 (2026-11-21): spread Rama (stage-left) and Matali (stage-right) so they don't overlap in the gift scene.
  // PRINCIPLES 47: left-of-centre faces right, right-of-centre faces left — handled by the Facing Rule below.
  '06.08': {rama: {x: 460, y: 920, s: 0.88}, matali: {x: 1460, y: 920, s: 0.84}},
  '06.09': {rama: {x: 460, y: 920, s: 0.88}, matali: {x: 1460, y: 920, s: 0.84}},
  '06.11': {rama: {x: 460, y: 920, s: 0.88}, matali: {x: 1460, y: 920, s: 0.84}},
  // Fix 1b: Ravana and Sarathi confrontation (07.09, 07.10) - Ravana stage-right, Sarathi stage-left facing each other
  '07.09': {sarathi: {x: 520, y: 920, s: 0.84}, ravana: {x: 1400, y: 910, s: 0.86}},
  '07.10': {sarathi: {x: 520, y: 920, s: 0.84}, ravana: {x: 1400, y: 910, s: 0.86}},
  // Fix 1c: Rama and Matali consultation (10.10)
  '10.10': {rama: {x: 460, y: 920, s: 0.88}, matali: {x: 1460, y: 920, s: 0.84}},
  // Fix 1d: Hanuman, Rama, Lakshmana victory wide (13.03)
  '13.03': {hanuman: {x: 400, y: 920, s: 0.86}, rama: {x: 960, y: 920, s: 0.88}, lakshmana: {x: 1500, y: 920, s: 0.86}},
  // Fix 1e: Rama and Vibhishana dialogue (14.03, 14.04, 14.07, 14.09)
  '14.03': {rama: {x: 480, y: 920, s: 0.88}, vibhishana: {x: 1440, y: 920, s: 0.86}},
  '14.04': {rama: {x: 480, y: 920, s: 0.88}, vibhishana: {x: 1440, y: 920, s: 0.86}},
  '14.07': {rama: {x: 480, y: 920, s: 0.88}, vibhishana: {x: 1440, y: 920, s: 0.86}},
  '14.09': {rama: {x: 480, y: 920, s: 0.88}, vibhishana: {x: 1440, y: 920, s: 0.86}},
  // Fix 1f: Sugriva and Angada duo shots
  '04.01': {angada: {x: 300, y: 920, s: 0.84}, sugriva: {x: 580, y: 920, s: 0.86}},
  '11.02': {angada: {x: 300, y: 920, s: 0.84}, sugriva: {x: 580, y: 920, s: 0.86}},
};

const RANA_SLOTS: Record<string, Slot> = {
  rama: {x: 540, y: 920, s: 0.88},
  ravana: {x: 1380, y: 910, s: 0.86},
  lakshmana: {x: 720, y: 920, s: 0.86},
  hanuman: {x: 460, y: 920, s: 0.88},
  sugriva: {x: 360, y: 920, s: 0.86},
  angada: {x: 260, y: 920, s: 0.84},
  sushena: {x: 640, y: 920, s: 0.86},
  matali: {x: 640, y: 920, s: 0.84},
  agastya: {x: 1200, y: 940, s: 0.82},
  sarathi: {x: 1260, y: 890, s: 0.84},
  vibhishana: {x: 720, y: 920, s: 0.86},
  mandodari: {x: 720, y: 920, s: 0.86},
  vanara: {x: 300, y: 920, s: 0.82},
};

const DUEL_SLOTS: Record<string, Slot> = {
  rama: {x: 280, y: 710, s: 0.82},
  matali: {x: 400, y: 730, s: 0.78},
  ravana: {x: 1580, y: 735, s: 0.75},
  sarathi: {x: 1420, y: 735, s: 0.75},
};

const CAMP_SLOTS: Record<string, Slot> = {
  lakshmana: {x: 960, y: 920, s: 0.9},
  rama: {x: 720, y: 920, s: 0.88},
  sushena: {x: 1200, y: 920, s: 0.86},
  hanuman: {x: 440, y: 920, s: 0.9},
  sugriva: {x: 300, y: 920, s: 0.88},
  angada: {x: 220, y: 920, s: 0.86},
  vanara: {x: 260, y: 920, s: 0.82},
};

const SABHA_SLOTS: Record<string, Slot> = {
  ravana: {x: 960, y: 820, s: 0.86},
  sarathi: {x: 1340, y: 840, s: 0.82},
};

function slotFor(kind: Kind, name: string, idx: number, lineId: string, pose?: string): Slot {
  const ov = SHOT_SLOT[lineId]?.[name];
  if (ov) return ov;
  // Aftermath fallen colossus scenes (chapters 13, 14, 15)
  if (kind === 'rana' || kind === 'chita') {
    const isLate = lineId >= '13.01';
    if (name === 'ravana' && (pose === 'lie' || isLate)) return {x: FALLEN.x, y: FALLEN.y, s: 0.95};
    if (name === 'vibhishana' && isLate) {
      return VIB_LOW.has(lineId) ? {x: VIB_FALLEN.x, y: VIB_FALLEN.y, s: 0.88} : {x: RANA_VIBHISHANA.x, y: RANA_VIBHISHANA.y, s: 0.88};
    }
    if (name === 'rama' && isLate) return {x: RANA_RAMA.x, y: RANA_RAMA.y, s: 0.9};
    if (name === 'mandodari' && isLate) return {x: 680, y: 940, s: 0.86};
  }
  if (kind === 'chita') {
    if (name === 'ravana') return {x: CHITA_BODY.x, y: CHITA_BODY.y, s: 0.95};
    if (name === 'vibhishana') return CHITA_VIBHISHANA;
    if (name === 'mandodari') return {x: 720, y: 960, s: 0.88};
    return CHITA_MOURNERS[idx % CHITA_MOURNERS.length];
  }
  if (kind === 'duel') {
    if (DUEL_SLOTS[name]) return DUEL_SLOTS[name];
  }
  if (kind === 'camp') {
    if (CAMP_SLOTS[name]) return CAMP_SLOTS[name];
  }
  if (kind === 'sabha') {
    if (SABHA_SLOTS[name]) return SABHA_SLOTS[name];
  }
  if (RANA_SLOTS[name]) return RANA_SLOTS[name];
  return {x: 400 + ((idx * 240) % 1100), y: 920, s: 0.85};
}

// Memory / Vision Insets
const INSET: Record<string, {r?: number; figs: [string, string][]}> = {
  '01.06': {figs: [['kumbhakarna', 'lie']]},
  '01.07': {figs: [['indrajit', 'bow']]},
  '02.01': {r: 220, figs: [['vibhishana', 'fold']]},
  '04.05': {figs: [['ravana', 'proud']]},
  '06.04': {r: 210, figs: [['indra', 'sitThrone']]},
  '06.05': {r: 210, figs: [['indra', 'point'], ['matali', 'fold']]},
  '11.04': {r: 210, figs: [['brahma', 'bless']]},
  '11.07': {r: 220, figs: [['agastya', 'hold'], ['rama', 'fold']]},
};

// ---------------------------------------------------------------- Mat component
const Mat: React.FC<{s: number; kind: 'mat' | 'shadow'}> = ({s, kind}) => kind === 'shadow'
  ? <ellipse cx={0} cy={4} rx={150 * s} ry={20 * s} fill="#000" opacity={0.32} />
  : (
    <g transform={`scale(${s})`}>
      <ellipse cx={0} cy={12} rx={196} ry={32} fill="#000" opacity={0.35} />
      <ellipse cx={0} cy={6} rx={186} ry={30} fill="#9c6a3a" stroke={INK} strokeWidth={4} />
      <ellipse cx={0} cy={3} rx={172} ry={24} fill="#c28a50" />
    </g>
  );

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

function Entries({lineId, ents, kind, f, lt, dur, dark, lineIdx}: {
  lineId: string;
  ents: Ent[];
  kind: Kind;
  f: number;
  lt: number;
  dur: number;
  dark: boolean;
  lineIdx: number;
}) {
  if (kind === 'duel') return null;
  const placed: Placed[] = [];

  ents.forEach((e, idx) => {
    const crowd = e.count > 1;
    const copies = crowd ? Math.min(e.count, 6) : 1;
    const sl0 = slotFor(kind, e.name, idx, lineId, e.pose);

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
          if (kind === 'sabha' && e.name === 'ravana') {
            pose = sitThrone(e.mood === 'angry' ? 'angry' : e.mood === 'smile' ? 'smile' : e.talk ? 'talk' : 'rest');
          } else {
            const v: Var = e.talk ? TALK_VARS[(idx + lineIdx) % TALK_VARS.length] : NT_VARS[(idx + lineIdx) % NT_VARS.length];
            pose = sitCross(v);
            ground = 'mat';
          }
          want = 'sitCross';
        } else if (want === 'kneelHan' || want === 'kneel' || want === 'kneel1') {
          // Mandodari (saree): a true two-knee kneel, so the skirt pools on the ground and the head is at kneeling height; arms reach toward him
          pose = e.name === 'mandodari'
            ? grounded({...basePose('kneel'), shR: -72, elR: -22, handR: 'open', shL: -48, elL: -36, handL: 'open'}, ch0.c)
            : kneelHan(e.talk ? 'talk' : 'fold');
          ground = 'shadow';
        } else if (e.talk && want === 'stand') {
          pose = GESTURE[(lineIdx + idx) % GESTURE.length] as PoseName;
        } else if (want === 'lie' || want === 'pranam') {
          // motion tool: the lying body sits exactly on its ground line (no sink, no float)
          pose = grounded(want as PoseName, ch0.c);
        }
        // a lying Lakshmana has no bow across his body (the bow is dropped while he lies)
        if (want === 'lie' && e.name === 'lakshmana') ch = {...ch0, c: {...ch0.c, itemR: 'none'}};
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

  // Facing Rule (Principle 47): left faces right, right faces left
  const people = placed.filter((q) => q.person && !q.fixedFace);
  const gx = people.length > 1 ? people.reduce((a, o) => a + o.x, 0) / people.length : 960;
  people.forEach((q) => {
    if (q.forceFlip !== undefined) { q.flip = q.forceFlip; return; }
    if (people.length === 1 && q.name === 'ravana') q.flip = true;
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
      <g key={q.key} filter={dark || q.e.dark ? 'url(#rf-sil)' : undefined}>
        {q.ground && <g transform={`translate(${q.x} ${q.y})`}><Mat s={q.s} kind={q.ground} /></g>}
        <g transform={`translate(${q.x} ${q.y}) scale(${q.flip ? -q.s : q.s} ${q.s})`}>
          <Figure c={q.ch.c} p={q.pose} t={f} mood={q.mood} talk={talkAmt} strings={false} />
          {/* Brahmastra Chest Impact for line 12.08 / 12.09 */}
          {(lineId === '12.08' || lineId === '12.09') && q.name === 'ravana' && (
            <g transform="translate(0 -150)">
              {/* Arrow shaft piercing straight through chest */}
              <g transform="rotate(4)">
                {/* Arrow entering from left, exiting through right back */}
                <line x1={-380} y1={0} x2={220} y2={0} stroke={INK} strokeWidth={16} strokeLinecap="round" />
                <line x1={-376} y1={0} x2={216} y2={0} stroke="#17121c" strokeWidth={10} strokeLinecap="round" />
                <line x1={-376} y1={-2} x2={216} y2={-2} stroke={GOLD} strokeWidth={3} strokeLinecap="round" />
                {/* Exiting glowing arrowhead */}
                <polygon points="210,-18 280,0 210,18 225,0" fill="#ffffff" stroke={INK} strokeWidth={3} />
                <polygon points="215,-10 260,0 215,10" fill="#c4f0ff" />
                {/* Tail fletching on the left */}
                <g transform="translate(-360 0)">
                  <path d="M -50 -8 L 0 -40 L 40 -10 Z" fill="#ffffff" stroke={INK} strokeWidth={2.5} />
                  <path d="M -50 8 L 0 40 L 40 10 Z" fill="#ffffff" stroke={INK} strokeWidth={2.5} />
                  <line x1={-45} y1={-8} x2={35} y2={-8} stroke={GOLD} strokeWidth={2.5} />
                  <line x1={-45} y1={8} x2={35} y2={8} stroke={GOLD} strokeWidth={2.5} />
                </g>
              </g>

              {/* Incandescent Radiant Golden Flash Explosion at Chest Impact Point */}
              <circle r={140} fill="url(#lz-glow)" opacity={0.95} />
              <circle r={60} fill="#ffffff" opacity={0.95} />
              <circle r={35} fill="#fff7cc" />

              {/* 16 Radiating Golden Energy Flare Rays */}
              {Array.from({length: 16}, (_, k) => {
                const a = (k / 16) * Math.PI * 2;
                const len = k % 2 === 0 ? 190 : 120;
                return (
                  <line
                    key={`ray_${k}`}
                    x1={0}
                    y1={0}
                    x2={Math.cos(a) * len}
                    y2={Math.sin(a) * len}
                    stroke={k % 2 === 0 ? '#ffffff' : GOLD}
                    strokeWidth={k % 2 === 0 ? 4.5 : 2.5}
                    strokeLinecap="round"
                    opacity={0.9}
                  />
                );
              })}

              {/* Impact Shockwave Rings */}
              <ellipse rx={220} ry={75} fill="none" stroke="#ffe082" strokeWidth={5} opacity={0.8} />
              <ellipse rx={160} ry={50} fill="none" stroke="#ffffff" strokeWidth={3} opacity={0.9} />

              {/* Flying Shattered Golden Armor Shards & Crimson Sparks */}
              {[-60, -40, -20, 20, 45, 65].map((sx, i) => (
                <polygon
                  key={`shard_${i}`}
                  points={`${sx},-20 ${sx + 15},-35 ${sx + 8},-12`}
                  fill={GOLD}
                  stroke={INK}
                  strokeWidth={1.5}
                />
              ))}
              {Array.from({length: 14}, (_, k) => {
                const sa = (k / 14) * Math.PI * 2;
                const dist = 70 + (k % 5) * 25;
                return (
                  <circle
                    key={`spk_${k}`}
                    cx={Math.cos(sa) * dist}
                    cy={Math.sin(sa) * dist}
                    r={k % 2 === 0 ? 4 : 2.5}
                    fill={k % 3 === 0 ? '#ff1744' : '#ffd54f'}
                  />
                );
              })}
            </g>
          )}
        </g>
      </g>
    );
  });

  return <g data-line={lineId}>{out}</g>;
}

// ---------------------------------------------------------------- InsetWin (Memory / Vision Orbs)
const InsetWin: React.FC<{lineId: string; f: number; open: number; id: string}> = ({lineId, f, open, id}) => {
  const d = INSET[lineId];
  if (!d) return null;
  const is1104 = lineId === '11.04' || lineId.startsWith('11.');
  const r = is1104 ? 125 : (d.r ?? 160);
  const n = d.figs.length;
  const fs = (n === 1 ? 0.44 : 0.34) * (r / 160);
  // For 11.04 (Brahma memory orb during duel): position in open center sky between two armies
  let orbX = 1620, orbY = 280;
  if (is1104) {
    orbX = 960;
    orbY = 440;
  } else if (lineId === '14.01' || lineId.startsWith('14.')) {
    orbX = 340;
    orbY = 280;
  }
  return (
    <Orb x={orbX} y={orbY} r={r} open={open} t={f} id={id}>
      <g>
        {d.figs.map(([name, pose], i) => {
          const dx = n === 1 ? 0 : (i - (n - 1) / 2) * (r * 0.7);
          const ch = CAST[name];
          if (!ch) return null;
          const flip = dx > 8;
          return (
            <g key={i} transform={`translate(${dx} ${r * 0.7}) scale(${flip ? -fs : fs} ${fs})`}>
              <Figure c={ch.c} p={pose as PoseName} t={f} mood={ch.mood ?? 'calm'} strings={false} />
            </g>
          );
        })}
      </g>
    </Orb>
  );
};

// ---------------------------------------------------------------- Prop Selector
function propFor(lineId: string, lt: number, dur: number): React.ReactNode {
  const u = clamp01(lt / Math.max(dur, 0.1));
  switch (lineId) {
    case '01.02':
    case '15.08':
      return <CrownDust t={lt} petal={false} id={`cd_${lineId}`} />;
    case '15.09':
      return <CrownDust t={lt} petal={true} petalProgress={u} id={`cd_${lineId}`} />;
    case '15.10':
      return <CrownDust t={lt} petal={true} petalProgress={1.0} id={`cd_${lineId}`} />;
    case '03.09':
    case '03.11':
      return <ShaktiSpear t={lt} id={`ss_${lineId}`} />;
    case '05.04':
      return <SanjeevaniPaste t={lt} id={`sp_${lineId}`} />;
    case '07.11':
      return <GemNecklace t={lt} id={`gn_${lineId}`} />;
    case '10.07':
    case '10.08':
      return <SeveredHeadsPile t={lt} id={`shp_${lineId}`} />;
    case '11.07':
    case '11.09':
    case '12.01':
    case '12.02':
    case '12.03':
    case '12.07':
      return <BrahmastraArrow t={lt} id={`ba_${lineId}`} />;
    case '16.02':
      return <FloatingStone t={lt} id={`fs_${lineId}`} />;
    default:
      return null;
  }
}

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
      (prev.type === 'I') === (cur.type === 'I') && (prev.type === 'B') === (cur.type === 'B') && !cur.chant && !prev.chant;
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

// ---------------------------------------------------------------- Frame 0 & Cold Open Hook Scene
const HookScene: React.FC<{f: number}> = ({f}) => {
  const t = f / FPS;
  // Frame 0 cover tableau (0 - 0.35 s): Rama vs Ravana chariot silhouette with title plate
  const coverO = t < 0.35 ? 1 : iv(t, [0.35, 0.7], [1, 0]);
  const darkO = iv(t, [0.35, 1.2], [0, 1]);
  const lamp = darkO * (0.94 + 0.06 * Math.sin(t * 9));
  const z = 1 + 0.04 * clamp01(t / 14.8);

  return (
    <AbsoluteFill style={{background: '#080302'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <ThemeBackdrop theme="war" t={f} id="hook_bg" />
        <g transform={`translate(${960 - 960 * z} ${540 - 540 * z}) scale(${z})`}>
          {/* Distant smoke and battlefield mist */}
          <circle cx={960} cy={860} r={640} fill="url(#lz-glow)" opacity={lamp * 0.85} />
          {/* Ground brazier */}
          <Fire x={960} y={900} s={1.1} t={f} />
          {/* Battlefield silhouettes */}
          <g filter="url(#rf-sil)" opacity={0.9}>
            <g transform="translate(420 920) scale(0.92)">
              <Figure c={CAST.rama.c} p="bow" t={f} mood="angry" strings={false} />
            </g>
            <g transform="translate(1540 750) scale(0.84)">
              <RavanaChariot t={f} s={0.88} />
              <g transform="translate(0 20) scale(0.82)">
                <Figure c={CAST.ravana.c} p="proud" t={f} mood="angry" strings={false} />
              </g>
            </g>
          </g>
          <Dust t={f} n={36} />
        </g>
        {/* Frame 0 Title Plate */}
        {coverO > 0 && (
          <g opacity={coverO} pointerEvents="none">
            <rect x={460} y={120} width={1000} height={140} rx={24} fill="#180a06" opacity={0.88} stroke={GOLD} strokeWidth={4} />
            <text x={960} y={185} textAnchor="middle" fontFamily="'Shobhika', 'Devanagari MT', serif" fontSize={56} fill="#ffe08a" fontWeight="bold">
              उसका आख़िरी दिन
            </text>
            <text x={960} y={232} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={30} letterSpacing={5} fill="#f0d9a0">
              HIS LAST DAY — HOW RAVANA FELL
            </text>
          </g>
        )}
        <rect width={1920} height={1080} fill="url(#lz-vig)" opacity={0.8} />
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Split Scene (01.05)
const SplitScene: React.FC<{f: number}> = ({f}) => {
  return (
    <g>
      {/* Left half: LankaSabha Golden Glory */}
      <g clipPath="url(#split-left)">
        <ThemeBackdrop theme="talk" t={f} id="split_l" />
        <LankaSabha theme="talk" t={f} hold={150} id="sabha_split" layer="back" />
        <g transform="translate(480 760) scale(0.95)">
          <Figure c={CAST.ravana.c} p={sitThrone('proud')} t={f} mood="angry" strings={false} />
        </g>
        <LankaSabha theme="talk" t={f} hold={150} id="sabha_split_f" layer="front" />
      </g>
      {/* Right half: Ranbhoomi Dust & Fall */}
      <g clipPath="url(#split-right)">
        <ThemeBackdrop theme="war" t={f} id="split_r" />
        <Ranbhoomi theme="war" t={f} hold={150} id="rana_split" layer="back" />
        <g transform={`translate(1440 ${FALLEN.y}) scale(0.95)`}>
          <Figure c={CAST.ravana.c} p="lie" t={f} mood="sad" strings={false} />
        </g>
        <Ranbhoomi theme="war" t={f} hold={150} id="rana_split_f" layer="front" />
      </g>
      {/* Golden divider */}
      <line x1={960} y1={0} x2={960} y2={1080} stroke={GOLD} strokeWidth={6} />
      {/* Left/Right labels */}
      <g transform="translate(480 240)">
        <rect x={-200} y={-36} width={400} height={72} rx={16} fill="#180a06" opacity={0.88} stroke={GOLD_D} strokeWidth={2} />
        <text textAnchor="middle" y={10} fontFamily="'Shobhika', 'Devanagari MT', serif" fontSize={34} fill="#f6d68a">अहंकार का वैभव</text>
      </g>
      <g transform="translate(1440 240)">
        <rect x={-200} y={-36} width={400} height={72} rx={16} fill="#180a06" opacity={0.88} stroke={GOLD_D} strokeWidth={2} />
        <text textAnchor="middle" y={10} fontFamily="'Shobhika', 'Devanagari MT', serif" fontSize={34} fill="#f6d68a">धूल में पतन</text>
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- Segment Scene (Picture)
const SegScene: React.FC<{seg: Seg; first: boolean}> = ({seg, first}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const gt = seg.start + t;

  if (seg.lines[0] === '01.00a') return <HookScene f={f} />;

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
    hold: hold.id, type: 'W', place: 'Ranbhoomi', theme: 'war',
    cast: 'none', on_screen_text: '', beat: '',
  };
  const type = act.type;
  const theme = (act.theme as ThemeId) || 'war';
  const lt = gt - actLine.start;
  const ldur = actLine.end - actLine.start;
  const pk = kindOf(act.place);

  // Camera drift per hold
  const holdType = act.type;
  const u = clamp01((gt - hold.start) / Math.max(D, 0.1));
  let z0 = 1, z1 = 1.06, fx = 960, fy = 540;

  if (holdType === 'C') {
    z0 = 1.85; z1 = 2.1;
    fy = 480;
    fx = 960;
  } else if (holdType === 'M') {
    z0 = 1.15; z1 = 1.28;
    fy = 520;
  } else if (holdType === 'I') {
    z0 = 1.05; z1 = 1.14;
    fx = 960;
  } else if (holdType === 'S') {
    z0 = 1.0; z1 = 1.05;
  } else if (holdType === 'B') {
    z0 = 1.0; z1 = 1.04;
  }

  // Keep wide dual chariot duel frames stable with safe sky headroom
  if (pk === 'duel') {
    z0 = 1.0;
    z1 = 1.04;
    fy = 540;
    fx = 960;
  }

  const z = z0 + (z1 - z0) * u;
  const camX = 960 - fx * z, camY = 540 - fy * z;

  let content: React.ReactNode = null;
  const propNode = propFor(lineId, lt, ldur);

  if (type === 'B' || lineId === '01.05') {
    content = <SplitScene f={f} />;
  } else if (type === 'I' && propNode) {
    content = propNode;
  } else {
    // Environment backgrounds
    const backPlace = pk === 'sabha' ? (
      <g>
        <ThemeBackdrop theme={theme} t={f} id={`hd${sid}`} />
        <LankaSabha theme={theme} t={f} hold={dFr} id={`hd${sid}`} layer="back" />
      </g>
    ) : pk === 'chita' ? (
      <g>
        <ThemeBackdrop theme={theme} t={f} id={`hd${sid}`} />
        <Chita theme={theme} t={f} hold={dFr} id={`hd${sid}`} layer="back" />
      </g>
    ) : pk === 'camp' ? (
      <g>
        <ThemeBackdrop theme={theme} t={f} id={`hd${sid}`} />
        <ShoreCamp theme={theme} t={f} hold={dFr} id={`hd${sid}`} layer="back" />
      </g>
    ) : pk === 'dusk' ? (
      <g>
        <ThemeBackdrop theme={theme} t={f} id={`hd${sid}`} />
        <SeaDusk theme={theme} t={f} hold={dFr} id={`hd${sid}`} layer="back" />
      </g>
    ) : (
      <g>
        <ThemeBackdrop theme={theme} t={f} id={`hd${sid}`} />
        <Ranbhoomi theme={theme} t={f} hold={dFr} id={`hd${sid}`} layer="back" />
      </g>
    );

    const frontPlace = pk === 'sabha' ? (
      <LankaSabha theme={theme} t={f} hold={dFr} id={`hd${sid}`} layer="front" />
    ) : pk === 'chita' ? (
      <Chita theme={theme} t={f} hold={dFr} id={`hd${sid}`} layer="front" />
    ) : pk === 'camp' ? (
      <ShoreCamp theme={theme} t={f} hold={dFr} id={`hd${sid}`} layer="front" />
    ) : pk === 'dusk' ? (
      <SeaDusk theme={theme} t={f} hold={dFr} id={`hd${sid}`} layer="front" />
    ) : (
      <Ranbhoomi theme={theme} t={f} hold={dFr} id={`hd${sid}`} layer="front" />
    );

    // Chariots for duel & key vehicle actions
    const ents = ENTS[lineId] ?? [];
    let chariots: React.ReactNode = null;
    if (pk === 'duel') {
      const mataliEnt = ents.find((e) => e.name === 'matali');
      const ramaEnt = ents.find((e) => e.name === 'rama');
      const ravanaEnt = ents.find((e) => e.name === 'ravana');
      const sarathiEnt = ents.find((e) => e.name === 'sarathi');

      const mataliPose = (mataliEnt?.pose ?? 'hold') as PoseName;
      const ramaPose = (ramaEnt?.pose ?? 'hold') as PoseName;
      const ravanaPose = (ravanaEnt?.pose ?? 'proud') as PoseName;
      const sarathiPose = (sarathiEnt?.pose ?? 'hold') as PoseName;

      const mataliMood = mataliEnt?.mood ?? 'calm';
      const ramaMood = ramaEnt?.mood ?? 'angry';
      const ravanaMood = ravanaEnt?.mood ?? 'angry';
      const sarathiMood = sarathiEnt?.mood ?? 'angry';

      chariots = (
        <g>
          {/* Indra's Chariot with Rama and Matali */}
          <IndraChariot t={f} s={0.82} x={360} y={740} />
          {/* Grounded on Indra Chariot deck (y=866) */}
          <g transform="translate(420 866) scale(0.74)">
            <Figure c={CAST.matali.c} p={mataliPose} t={f} mood={mataliMood} strings={false} />
          </g>
          <g transform="translate(280 866) scale(0.78)">
            <Figure c={CAST.rama.c} p={ramaPose} t={f} mood={ramaMood} strings={false} />
          </g>

          {/* Ravana's War Chariot with Sarathi and Ravana facing LEFT towards Rama */}
          <g transform="translate(1540 740) scale(-0.84 0.84)">
            <RavanaChariot t={f} s={1.0} x={0} y={0} />
            {/* Sarathi on front driver perch */}
            <g transform="translate(120 30) scale(0.74)">
              <Figure c={CAST.sarathi.c} p={sarathiPose} t={f} mood={sarathiMood} strings={false} />
            </g>
            {/* Ravana commanding high battledeck */}
            <g transform="translate(-120 -10) scale(0.78)">
              <Figure c={CAST.ravana.c} p={ravanaPose} t={f} mood={ravanaMood} strings={false} />
            </g>
          </g>
        </g>
      );
    } else if (lineId === '06.06' || lineId === '06.06a') {
      const uDesc = clamp01(lt / Math.max(ldur, 0.1));
      const cy = lerp(460, 680, ease(uDesc));
      chariots = (
        <g transform={`translate(960 ${cy}) scale(0.90)`}>
          <IndraChariot t={f} s={1.0} x={0} y={0} />
          <g transform="translate(-45 150) scale(0.74)">
            <Figure c={CAST.matali.c} p="bless" t={f} mood="calm" strings={false} />
          </g>
        </g>
      );
    } else if (lineId === '07.06' || lineId === '07.07') {
      const uTurn = clamp01(lt / Math.max(ldur, 0.1));
      const cx = lerp(1300, 680, ease(uTurn));
      chariots = (
        <g transform={`translate(${cx} 740) scale(-1.0 1.0)`}>
          <RavanaChariot t={f} s={0.88} x={0} y={0} />
          {/* Sarathi on front driver perch */}
          <g transform="translate(120 30) scale(0.78)">
            <Figure c={CAST.sarathi.c} p="hold" t={f} mood="angry" strings={false} />
          </g>
          {/* Ravana commanding high battledeck, spaced far behind Sarathi, sword held skyward */}
          <g transform="translate(-120 -10) scale(0.82)">
            <Figure c={CAST.ravana.c} p="proud" t={f} mood="angry" strings={false} />
          </g>
          {/* Front chariot fortified railing over their lower legs */}
          <rect x={-180} y={15} width={340} height={38} rx={6} fill="#18151f" stroke={INK} strokeWidth={4} opacity={0.92} />
        </g>
      );
    }

    const figs = (
      <Entries
        lineId={lineId}
        ents={ENTS[lineId] ?? []}
        kind={pk}
        f={f}
        lt={lt}
        dur={ldur}
        dark={type === 'S'}
        lineIdx={ai}
      />
    );

    content = (
      <>
        {backPlace}
        {chariots}
        {figs}
        {frontPlace}
      </>
    );
  }

  const spot = type === 'C' ? 0.45 : type === 'S' ? 0.35 : 0;
  const chantDim = actLine.chant ? 0.1 : 0;

  return (
    <AbsoluteFill style={{opacity: fade}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <clipPath id="split-left"><rect x={0} y={0} width={960} height={1080} /></clipPath>
          <clipPath id="split-right"><rect x={960} y={0} width={960} height={1080} /></clipPath>
        </defs>
        <g transform={`translate(${camX} ${camY}) scale(${z})`}>
          {content}
        </g>
        {INSET[lineId] && (
          <InsetWin
            lineId={lineId}
            f={f}
            open={clamp01(iv(gt, [actLine.start, actLine.start + 0.8], [0, 1]))}
            id={`iw_${sid}`}
          />
        )}
        {spot > 0 && <rect width={1920} height={1080} fill="url(#lz-spot)" opacity={spot} />}
        {chantDim > 0 && <rect width={1920} height={1080} fill="#000" opacity={chantDim} />}
        {/* Volumetric diagonal light rays cutting across the frame */}
        <polygon points="140,0 480,0 1380,1080 720,1080" fill="url(#lz-godray)" opacity={0.65} pointerEvents="none" />
        {/* Proscenium hanging lamps framing the upper wings */}
        <HangingDeepas t={f} />
        {/* Night / grief sky hanging stars */}
        {(theme === 'night' || theme === 'grief' || theme === 'war') && (
          <HangingStars t={f} opacity={theme === 'night' ? 0.85 : 0.45} />
        )}
        <rect width={1920} height={1080} fill="url(#lz-vig)" opacity={0.68} />
        <rect width={1920} height={1080} filter="url(#lz-paper)" opacity={0.42} />
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Subtitle Keyword Highlighting
const HIGHLIGHT_MAP: Array<{re: RegExp; col: string}> = [
  // Cyan/teal highlight for divine weapons, celestial entities, cosmic motifs (#4dd0e1)
  {re: /\b(Brahmastra|Shakti|arrow|arrows|celestial|Indra|Brahma|divine|immortality|amrita|nectar|boon|curse|Aditya Hridaya|Agastya|Matali)\b/i, col: '#4dd0e1'},
  // Radiant gold highlight for heroes, royalty, moral climax, fire, dust (#ffd54f)
  {re: /\b(Ravana|Rama|Lakshmana|Hanuman|Vibhishana|Kumbhakarna|Indrajit|golden crown|crown|battlefield|ashes|dust|pyre|fire|three worlds|emperor|heart|navel|lifeless|brother|destiny|ocean|bridge|lotus petal|lotus)\b/i, col: '#ffd54f'},
];

function highlightCaption(text: string): React.ReactNode {
  for (const {re, col} of HIGHLIGHT_MAP) {
    const m = text.match(re);
    if (m && m.index !== undefined) {
      const before = text.slice(0, m.index);
      const match = m[0];
      const after = text.slice(m.index + match.length);
      const isCyan = col === '#4dd0e1';
      return (
        <>
          {before}
          <span style={{
            color: col,
            fontWeight: 700,
            textShadow: isCyan
              ? '0 0 16px rgba(77, 208, 225, 0.85), 0 2px 6px #000'
              : '0 0 16px rgba(255, 213, 79, 0.85), 0 2px 6px #000',
          }}>
            {match}
          </span>
          {after}
        </>
      );
    }
  }

  // Fallback: highlight the most prominent word (length >= 5)
  const words = text.split(/\s+/);
  let bestIdx = -1, bestLen = 0;
  words.forEach((w, i) => {
    const clean = w.replace(/[^a-zA-Z]/g, '');
    if (clean.length > bestLen && !/^(the|and|for|with|from|this|that|into|upon|their|about)$/i.test(clean)) {
      bestLen = clean.length;
      bestIdx = i;
    }
  });

  if (bestIdx >= 0) {
    return words.map((w, i) => {
      if (i === bestIdx) {
        return (
          <React.Fragment key={i}>
            <span style={{
              color: '#ffd54f',
              fontWeight: 700,
              textShadow: '0 0 16px rgba(255, 213, 79, 0.85), 0 2px 6px #000',
            }}>
              {w}
            </span>
            {' '}
          </React.Fragment>
        );
      }
      return <React.Fragment key={i}>{w} </React.Fragment>;
    });
  }

  return text;
}

// ---------------------------------------------------------------- Film Overlay (Subtitles & Headers)
const FilmOverlay: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (!(t < STORY_END)) return null;

  const cur = LINES.find((l) => t >= l.start - 0.1 && t < (l.next ?? l.end) + 0.2);
  const chant = LINES.find((l) => l.chant && t >= l.start - 0.4 && t < l.end + 0.6);

  let subO = 0;
  if (cur && !cur.chant) {
    subO = iv(t, [cur.start - 0.1, cur.start + 0.15, (cur.next ?? cur.end) - 0.05, (cur.next ?? cur.end) + 0.2], [0, 1, 1, 0]);
  }

  // On-screen title chip
  let txt: string | null = null;
  let txtO = 0;
  if (cur && !cur.chant && SHOTS[cur.id]?.on_screen_text) {
    const rawTxt = SHOTS[cur.id].on_screen_text;
    const parts = rawTxt.split(/\s+\+\s+/);
    const local = t - cur.start;
    const idx = Math.floor(local / 3.0);
    if (idx < parts.length) {
      txt = parts[idx];
      const a = idx * 3.0;
      txtO = iv(local, [a, a + 0.3, a + 2.5, a + 3.0], [0, 1, 1, 0]);
    }
  }

  const tp = txt ? txt.split(/\s*\/\s*|\s*\|\s*/) : [];
  const shlokaOn = shlokaVisible(LINES, t, STORY_END);

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <ShlokaCard lines={LINES} t={t} format="film" endCap={STORY_END} />
      {cur && !cur.chant && subO > 0 && (
        <div style={{
          position: 'absolute',
          left: 100,
          right: 100,
          bottom: 68,
          textAlign: 'center',
          opacity: subO,
          fontFamily: 'Baskerville, Georgia, serif',
          fontVariant: 'small-caps',
          fontSize: 44,
          letterSpacing: 1.5,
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

// ---------------------------------------------------------------- Main RavanaFilm Composition
export const RavanaFilm: React.FC<{platform?: Platform}> = ({platform = 'yt'}) => (
  <AbsoluteFill style={{background: '#050302'}}>
    <svg width={0} height={0} style={{position: 'absolute'}}>
      <Defs />
      <defs>
        <filter id="rf-sil" x="-20%" y="-20%" width="140%" height="140%">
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
      const to = last ? RAV_FRAMES : Math.min(RAV_FRAMES, FR(s.end) + OVER);
      return (
        <Sequence key={`${s.lines[0]}-${i}`} from={from} durationInFrames={Math.max(1, to - from)}>
          <SegScene seg={s} first={i === 0} />
        </Sequence>
      );
    })}

    <FilmOverlay />

    <Sequence from={FR(STORY_END)} durationInFrames={FR(OUTRO_FILM_SEC)}>
      <LeelaOutro platform={platform} bg={false} nextEn="Ram Setu: The Floating Bridge" nextHi="राम सेतु" theme="night" />
    </Sequence>

    {/* Fix 2 (2026-11-21): AlphaMind Minutes brand logo — persistent throughout film including outro.
        Outside FilmOverlay (which stops at STORY_END) so it shows during the outro too.
        Rule: editor.md "Channel icon (owner, 2026-11-21)". */}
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

    <Audio src={staticFile('film-r-ravana-end/voice.wav')} />
    <Audio
      src={staticFile('film-r-ravana-end/music.wav')}
      loop
      volume={(fr) => interpolate(fr, [0, 30, FR(STORY_END) - 30, FR(STORY_END)], [0, 0.14, 0.14, 0], {extrapolateRight: 'clamp'})}
    />
  </AbsoluteFill>
);
