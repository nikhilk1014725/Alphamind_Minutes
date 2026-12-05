// Ravana's Curses film, Leela standard (id film-r-ravana-curses).
// Topic B06: Ravana Ke 4 Shraap: Sita Ko Chhu Kyun Na Paya? | Ramayan
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Figure, GOLD, GOLD_D, RED, INK} from '../Figure';
import type {Mood, PoseName, PoseData} from '../Figure';
import {CAST} from '../Cast';
import type {Entry as CastEntry} from '../Cast';
import {Defs, Dust, HangingDeepas, HangingStars} from '../Set';
import {LankaSabha, Ranbhoomi, ShoreCamp, Nikumbhila, Yajnashala, DoveTree} from '../Places';
import {ThemeBackdrop, ThemeId} from '../Theme';
import {LeelaOutro, OUTRO_FILM_SEC, type Platform} from '../Bookends';
import {grounded} from '../motion/Actor';
import {sitCross, kneelHan, GESTURE} from './VibhishanaPoses';
import type {Var} from './VibhishanaPoses';
import timeline from '../../../public/film-r-ravana-curses/timeline.json';
import {ShlokaCard, shlokaVisible} from '../ShlokaCard';
import shotsFile from '../../../../scripts/drafts/film-r-ravana-curses/shots.json';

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
  pic?: string;
  motif?: string;
  sfx?: string;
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
export const RAV_CURSES_FRAMES = Math.round((SHOT_DUR + OUTRO_FILM_SEC) * FPS);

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
  ravana: {x: 1320, y: 860, s: 0.90},
  ravanaYoung: {x: 960, y: 860, s: 0.88},
  sita: {x: 600, y: 880, s: 0.86},
  brahma: {x: 1260, y: 840, s: 0.92},
  kubera: {x: 620, y: 880, s: 0.90},
  nandi: {x: 620, y: 880, s: 0.88},
  shiva: {x: 960, y: 840, s: 0.92},
  vedavati: {x: 640, y: 880, s: 0.86},
  anaranya: {x: 620, y: 880, s: 0.88},
  rambha: {x: 640, y: 880, s: 0.86},
  nalakubara: {x: 1280, y: 880, s: 0.88},
  rama: {x: 540, y: 900, s: 0.90},
  hanuman: {x: 560, y: 900, s: 0.88},
  kumbhakarna: {x: 1320, y: 900, s: 1.02},
  mandodari: {x: 660, y: 920, s: 0.86},
  vanara: {x: 340, y: 920, s: 0.80},
  courtier1: {x: 380, y: 880, s: 0.82},
  courtier2: {x: 1520, y: 880, s: 0.82},
};

const SHOT_SLOT: Record<string, Record<string, Slot>> = {
  '01.01': {ravana: {x: 960, y: 840, s: 0.94}},
  '01.02': {sita: {x: 580, y: 890, s: 0.86}, ravana: {x: 1340, y: 860, s: 0.90, flip: true}},
  '01.07': {sita: {x: 580, y: 890, s: 0.86}, ravana: {x: 1340, y: 860, s: 0.90, flip: true}},
  '01.08': {ravana: {x: 960, y: 860, s: 0.90}},
  '02.04': {brahma: {x: 1240, y: 840, s: 0.92, flip: true}, ravanaYoung: {x: 660, y: 880, s: 0.88}},
  '03.01': {kubera: {x: 620, y: 880, s: 0.88}, ravana: {x: 1320, y: 860, s: 0.90, flip: true}},
  '04.05': {nandi: {x: 600, y: 880, s: 0.88}, ravana: {x: 1320, y: 860, s: 0.90, flip: true}},
  '05.08a': {ravana: {x: 660, y: 890, s: 0.88}, shiva: {x: 1260, y: 840, s: 0.92, flip: true}},
  '06.03': {ravana: {x: 1300, y: 860, s: 0.90, flip: true}, vedavati: {x: 640, y: 880, s: 0.86}},
  '07.03': {anaranya: {x: 600, y: 880, s: 0.88}, ravana: {x: 1320, y: 860, s: 0.90, flip: true}},
  '08.03': {rambha: {x: 620, y: 880, s: 0.86}, ravana: {x: 1320, y: 860, s: 0.90, flip: true}},
  '08.08': {rambha: {x: 620, y: 900, s: 0.86}, nalakubara: {x: 1280, y: 880, s: 0.88, flip: true}},
  '10.09': {ravana: {x: 960, y: 920, s: 0.90, flip: false}},
  '10.10': {ravana: {x: 960, y: 920, s: 0.90, flip: false}},
  '11.01': {mandodari: {x: 640, y: 920, s: 0.86}, ravana: {x: 1120, y: 920, s: 0.90, flip: false}},
  '11.02a': {mandodari: {x: 640, y: 920, s: 0.86}, ravana: {x: 1120, y: 920, s: 0.90, flip: false}},
  '11.02b': {mandodari: {x: 640, y: 920, s: 0.86}, ravana: {x: 1120, y: 920, s: 0.90, flip: false}},
  '11.03': {mandodari: {x: 640, y: 920, s: 0.86}, ravana: {x: 1120, y: 920, s: 0.90, flip: false}},
  '12.01': {sita: {x: 600, y: 890, s: 0.86}, ravana: {x: 1320, y: 860, s: 0.90, flip: true}},
  '12.02': {sita: {x: 660, y: 880, s: 0.86}, rama: {x: 1260, y: 880, s: 0.90, flip: true}},
};

function slotFor(name: string, idx: number, lineId: string, pose?: string): Slot {
  const ov = SHOT_SLOT[lineId]?.[name];
  if (ov) return ov;
  if (pose === 'lie' && name === 'ravana') return {x: 960, y: 920, s: 0.90, flip: false};
  if (DEFAULT_SLOTS[name]) return DEFAULT_SLOTS[name];
  return {x: 420 + ((idx * 240) % 1080), y: 900, s: 0.85};
}

// ---------------------------------------------------------------- Custom Visual Props & Motifs
const DryStraw: React.FC<{x: number; y: number; s?: number; glow?: number; fire?: boolean; t: number}> = ({
  x, y, s = 1, glow = 0.7, fire = false, t,
}) => {
  const sway = Math.sin(t * 2.1) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sway})`}>
      <ellipse cx={0} cy={0} rx={55} ry={18} fill={fire ? '#ff7b29' : '#f6d68a'} opacity={glow * 0.35} />
      <path d="M -38 8 Q -6 -12 42 -6 Q 10 10 -38 8 Z" fill="#d8a848" stroke={INK} strokeWidth={3} />
      <path d="M -26 4 Q 0 -6 30 -3" fill="none" stroke="#fff3b0" strokeWidth={2} opacity={0.8} />
      {fire && (
        <circle cx={0} cy={-16} r={26 + Math.sin(t * 6) * 4} fill="none" stroke="#ff7b29" strokeWidth={4} opacity={0.75} />
      )}
    </g>
  );
};

const CurseMedallions: React.FC<{x: number; y: number; lit: number; t: number; dissolve?: number}> = ({
  x, y, lit, t, dissolve = 0,
}) => {
  const labels = ['नंदी', 'वेदवती', 'अनरण्य', 'नलकूबर'];
  const op = 1 - clamp01(dissolve);
  return (
    <g transform={`translate(${x} ${y})`} opacity={op}>
      {[0, 1, 2, 3].map((i) => {
        const a = (i * Math.PI) / 2 - Math.PI / 4 + t * 0.12;
        const mx = Math.cos(a) * 210;
        const my = Math.sin(a) * 145;
        const on = i < lit;
        return (
          <g key={i} transform={`translate(${mx} ${my})`}>
            <circle r={44} fill={on ? '#3a0a0a' : '#12121a'} stroke={on ? RED : '#4b5563'} strokeWidth={5} />
            {on && <circle r={52} fill="none" stroke="#ff6b4a" strokeWidth={2} opacity={0.45 + 0.25 * Math.sin(t * 4 + i)} />}
            <text y={8} textAnchor="middle" fontFamily="'Shobhika', 'Devanagari MT', serif" fontSize={22} fill={on ? '#ffe27a' : '#6b7280'}>
              {labels[i]}
            </text>
          </g>
        );
      })}
    </g>
  );
};

const VisionOrb: React.FC<{t: number; x?: number; y?: number; r?: number; title?: string; children: React.ReactNode}> = ({
  t, x = 960, y = 440, r = 210, title, children,
}) => {
  const pulse = 1 + Math.sin(t * 3) * 0.02;
  const clipId = `rc-orb-${Math.round(x)}-${Math.round(y)}`;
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

const ShockwaveRings: React.FC<{x: number; y: number; t: number; col?: string}> = ({x, y, t, col = '#f6d68a'}) => (
  <g transform={`translate(${x} ${y})`}>
    {[0, 1, 2].map((i) => {
      const p = (t * 0.85 + i * 0.33) % 1;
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

const ForestStage: React.FC<{theme: ThemeId; f: number; id: string}> = ({theme, f, id}) => (
  <g>
    <ThemeBackdrop theme={theme} t={f} id={id} />
    {[180, 1740].map((tx, i) => (
      <g key={i} transform={`translate(${tx} 0)`}>
        <rect x={-36} y={120} width={72} height={780} fill="#211612" stroke={INK} strokeWidth={3} />
        <circle cx={0} cy={180} r={140} fill="#18261a" opacity={0.85} />
      </g>
    ))}
    <rect x={0} y={870} width={1920} height={210} fill="#191316" stroke={INK} strokeWidth={4} />
    <line x1={0} y1={870} x2={1920} y2={870} stroke="#4a3832" strokeWidth={4} />
  </g>
);

function propFor(lineId: string, lt: number, dur: number, f: number): React.ReactNode {
  if (lineId === '01.01' || lineId === '01.06' || lineId === '01.07' || lineId === '09.04' || lineId === '11.06') {
    return <DryStraw x={960} y={840} s={lineId === '01.01' || lineId === '11.06' ? 2.2 : 1.6} glow={0.95} t={lt} />;
  }
  if (lineId === '12.01') {
    return <DryStraw x={960} y={840} s={1.8} glow={1.0} fire t={lt} />;
  }
  if (lineId === '01.08' || lineId === '01.09') {
    return <CurseMedallions x={960} y={480} lit={lineId === '01.08' ? 4 : 3} t={lt} />;
  }
  if (lineId === '04.11') return <CurseMedallions x={960} y={480} lit={1} t={lt} />;
  if (lineId === '06.12' || lineId === '06.13') return <CurseMedallions x={960} y={480} lit={2} t={lt} />;
  if (lineId === '07.09' || lineId === '07.10' || lineId === '07.11') return <CurseMedallions x={960} y={480} lit={3} t={lt} />;
  if (lineId === '08.12') return <CurseMedallions x={960} y={480} lit={4} t={lt} />;
  if (lineId === '11.03') return <CurseMedallions x={960} y={440} lit={4} t={lt} dissolve={clamp01(lt / Math.max(0.2, dur))} />;

  if (lineId === '01.04') {
    return (
      <VisionOrb t={lt} x={1400} y={400} r={200} title="ब्रह्मा का वरदान">
        <g transform="translate(0 175) scale(0.5)">
          <Figure c={CAST.brahma.c} p="bless" t={f} mood="calm" strings={false} />
        </g>
      </VisionOrb>
    );
  }
  if (lineId === '04.10') {
    return (
      <VisionOrb t={lt} x={1400} y={420} r={200} title="वानर सेना">
        <g transform="translate(0 175) scale(0.52)">
          <Figure c={CAST.hanuman.c} p="angry" t={f} mood="angry" strings={false} />
        </g>
      </VisionOrb>
    );
  }
  if (lineId === '06.11') {
    return (
      <VisionOrb t={lt} x={1400} y={420} r={200} title="अयोनिजा सीता">
        <g transform="translate(0 175) scale(0.52)">
          <Figure c={CAST.sita.c} p="stand" t={f} mood="calm" strings={false} />
        </g>
      </VisionOrb>
    );
  }
  if (lineId === '07.08') {
    return (
      <VisionOrb t={lt} x={1400} y={420} r={200} title="इक्ष्वाकु वंश — राम">
        <g transform="translate(0 175) scale(0.52)">
          <Figure c={CAST.rama.c} p="bow" t={f} mood="calm" strings={false} />
        </g>
      </VisionOrb>
    );
  }
  if (lineId === '08.11a' || lineId === '08.11b') {
    return (
      <VisionOrb t={lt} x={540} y={420} r={200} title="नलकूबर का श्राप">
        <g transform="translate(0 175) scale(0.5)">
          <Figure c={CAST.ravana.c} p="angry" t={f} mood="angry" strings={false} />
        </g>
      </VisionOrb>
    );
  }
  if (lineId === '10.02') {
    return (
      <VisionOrb t={lt} x={1420} y={420} r={195} title="पिछली कथा — कुंभकर्ण">
        <g transform="translate(0 165) scale(0.42)">
          <Figure c={CAST.kumbhakarna.c} p={grounded('lie', CAST.kumbhakarna.c)} t={f} mood="sad" strings={false} />
        </g>
      </VisionOrb>
    );
  }
  if (['02.04', '02.10', '03.08', '04.09', '05.05', '05.07', '10.05', '10.07', '10.08'].includes(lineId)) {
    return <ShockwaveRings x={960} y={520} t={lt} col={lineId.startsWith('10') || lineId === '05.07' ? RED : GOLD} />;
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
          <g key={q.key} filter={dark || q.e.dark ? 'url(#rc-sil)' : undefined}>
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
  if (p.includes('sabha') || p.includes('palace')) return <LankaSabha theme={theme} t={f} id={id} />;
  if (p.includes('ranbhoomi') || p.includes('ayodhya')) return <Ranbhoomi theme={theme} t={f} id={id} />;
  if (p.includes('gokarna')) return <Yajnashala theme={theme} t={f} id={id} />;
  if (p.includes('ashoka') || p.includes('hermitage')) return <DoveTree theme={theme} t={f} id={id} />;
  if (p.includes('kailash')) return <Nikumbhila theme={theme} t={f} id={id} />;
  return <ForestStage theme={theme} f={f} id={id} />;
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
  const act = SHOTS[lineId] ?? {hold: hold.id, type: 'W', place: 'AshokaVatika', theme: 'night', cast: 'none', on_screen_text: '', beat: ''};
  const type = act.type;
  const theme = (act.theme as ThemeId) || 'night';
  const lt = gt - actLine.start;
  const ldur = Math.max(0.1, actLine.end - actLine.start);

  const u = clamp01((gt - hold.start) / Math.max(D, 0.1));
  let z0 = 1, z1 = 1.05, fx = 960, fy = 540;
  if (type === 'C') { z0 = 1.45; z1 = 1.65; fx = 960; fy = 500; }
  else if (type === 'M') { z0 = 1.15; z1 = 1.26; fy = 520; }
  else if (type === 'I') { z0 = 1.05; z1 = 1.12; }

  const z = z0 + (z1 - z0) * u;
  const camX = 960 - fx * z, camY = 540 - fy * z;

  const spot = type === 'C' ? 0.40 : type === 'S' ? 0.32 : 0;
  const chantDim = actLine.chant ? 0.16 : 0;

  return (
    <AbsoluteFill style={{opacity: fade}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <g transform={`translate(${camX} ${camY}) scale(${z})`}>
          <PlaceBackdrop place={act.place} theme={theme} f={f} id={sid} />
          {propFor(lineId, lt, ldur, f)}
          <Entries lineId={lineId} ents={ENTS[lineId] ?? []} f={f} dark={type === 'S'} lineIdx={ai} />
          <Dust t={f} n={24} />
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
const SHLOKA_GLOSS: Record<string, string> = {
  '01.05': 'I have no worry for other beings, O one worshipped by the immortals; to me all creatures, men and the rest, are mere blades of grass.',
  '04.04': 'Turn back, Dashagriva; Shiva sports upon this mountain.',
  '06.10': 'If I have ever done any good deed, given a gift or made an offering, by that merit may I be born, not of a womb, as the virtuous daughter of a righteous man.',
  '07.07': 'In the Ikshvaku family where I was born, in that very family a man named Rama, famed among people, will be born.',
  '08.10': 'When, driven by desire, he forces a woman who does not want him, his head will split into seven pieces.',
};

function highlightCaption(cap: string): React.ReactNode {
  const names = [
    'Ravana', 'Sita', 'Brahma', 'Kubera', 'Nandi', 'Shiva', 'Mahadev', 'Vedavati',
    'Anaranya', 'Rama', 'Rambha', 'Nalakubara', 'Hanuman', 'Kumbhakarna', 'Mandodari', 'Lanka',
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
      <ShlokaCard lines={LINES} t={t} gloss={SHLOKA_GLOSS} format="film" endCap={STORY_END} />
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

// ---------------------------------------------------------------- Main RavanaCursesFilm Composition
export const RavanaCursesFilm: React.FC<{platform?: Platform}> = ({platform = 'yt'}) => (
  <AbsoluteFill style={{background: '#08060e'}}>
    <svg width={0} height={0} style={{position: 'absolute'}}>
      <Defs />
      <defs>
        <filter id="rc-sil" x="-20%" y="-20%" width="140%" height="140%">
          <feComponentTransfer>
            <feFuncR type="linear" slope="0.32" intercept="0.01" />
            <feFuncG type="linear" slope="0.30" intercept="0.01" />
            <feFuncB type="linear" slope="0.42" intercept="0.03" />
          </feComponentTransfer>
        </filter>
      </defs>
    </svg>

    {SEGS.map((s, i) => {
      const from = FR(s.start);
      const last = i === SEGS.length - 1;
      const to = last ? RAV_CURSES_FRAMES : Math.min(RAV_CURSES_FRAMES, FR(s.end) + OVER);
      return (
        <Sequence key={`${s.lines[0]}-${i}`} from={from} durationInFrames={Math.max(1, to - from)}>
          <SegScene seg={s} first={i === 0} />
        </Sequence>
      );
    })}

    <FilmOverlay />

    <Sequence from={FR(STORY_END)} durationInFrames={FR(OUTRO_FILM_SEC)}>
      <LeelaOutro platform={platform} bg={false} nextEn="Agni Pariksha: The Trial by Fire" nextHi="अग्नि परीक्षा" theme="night" />
    </Sequence>

    <Img
      src={staticFile('brand-logo.png')}
      style={{
        position: 'absolute', top: 24, right: 24, width: 72, height: 72,
        opacity: 0.85, pointerEvents: 'none', zIndex: 999,
      }}
    />

    <Audio src={staticFile('film-r-ravana-curses/voice.wav')} />
  </AbsoluteFill>
);
