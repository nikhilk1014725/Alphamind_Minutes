// Vibhishana film, Leela standard (id film-r-vibhishana-leela). Built 2026-11-18 by the editor.
// Data: public/film-r-vibhishana-leela/timeline.json (line times, subtitles, shloka) and
// channel/scripts/drafts/film-r-vibhishana-leela/shots.json (place, type, cast, theme, on-screen text, new assets).
// Owner decision D1: film opens normally (dark stage, one lamp, verse card). Frame 0 cover is for Shorts only.
// Placeholders: every <Missing name="..."/> is an asset still being made (other agents). Swap = replace that
// one <Missing> call with the real component. Full list with line ids: channel/scripts/drafts/film-r-vibhishana-leela/build-notes.md
// PLACEHOLDERS (35 names, 2026-11-18). Name: line ids where it shows (ranges rounded; exact ids in build-notes.md).
//   place:chita 14.01-14.07 | place:dovetree 07.01-07.05 | place:nikumbhila 11.01-11.08 | place:ranbhoomi 12.01-13.16, 16.01
//   place:yajnashala 03.01-03.06 | courtier 01.02-04.11, 12.04, 15.03 | pandit 03.02-03.03 | hunter 07.01-07.05
//   dove 07.01-07.05 | lankaCitizen 14.05 | ravanaYoung 13.07 | jackal 03.06 | elephantLanka 03.05
//   kneelPose 08.08, 13.01-13.10 | liePose 12.12-12.15, 13.01, 13.16 | touchPose 09.04, 13.10 | pranamPose 03.08, 08.08
//   coverMouth 11.12 | handsThread 01.04, 14.04, 15.06 | diyaMacro 05.09, 15.02, 15.06 | hawanKund 03.03
//   mapTable 04.07 | mapSand 09.11 | lotusDrop 04.08 | dryCloud 04.09 | ladduThali 05.04 | shadowNoose 05.06
//   eyeArrows 05.07 | crownRock 06.09, 10.02 | crownDust 16.02 | cageNet 07.03 | kalash 09.15
//   orbGrove 01.12 | orbDove 06.12 | orbPenance 13.07
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Figure, INK, GOLD} from '../Figure';
import type {Mood, PoseName} from '../Figure';
import {CAST} from '../Cast';
import {Defs, Fire, Lanka, Dust, Sub, Orb} from '../Set';
import {LankaSabha, ShoreCamp, SeaDusk, RamaCouncil} from '../Places';
import {ThemeBackdrop, ThemeId} from '../Theme';
import {Ashva, Crow} from '../Creatures';
import {LeelaOutro, OUTRO_FILM_SEC} from '../Bookends';
import timeline from '../../../public/film-r-vibhishana-leela/timeline.json';
import shotsFile from '../../../../scripts/drafts/film-r-vibhishana-leela/shots.json';

const FPS = 30;
const OVER = 18; // frames each hold keeps playing under the next one (cross-fade)

type Line = {id: string; say: string; cap: string; chant: boolean; start: number; end: number; next?: number; theme: string};
type Shot = {hold: string; type: string; place: string; theme: string; cast: string; on_screen_text: string; new_assets?: string[]; screen_start: number; screen_end: number; chapter: string};

const LINES = (timeline.lines as unknown as Line[]);
const LINE: Record<string, Line> = Object.fromEntries(LINES.map((l) => [l.id, l]));
const SHOTS = shotsFile.shots as unknown as Record<string, Shot>;
const SHOT_DUR: number = shotsFile.duration;
export const STORY_END = SHOT_DUR;
export const VIB_FRAMES = Math.round((SHOT_DUR + OUTRO_FILM_SEC) * FPS);
const FR = (s: number) => Math.round(s * FPS);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const iv = (t: number, a: number[], b: number[]) => interpolate(t, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// ---------------------------------------------------------------- cast language (shots.json "cast" text)
const POSES = new Set(['stand', 'bless', 'bow', 'fold', 'point', 'hold', 'sit', 'walk', 'proud', 'think', 'flute', 'veena', 'cradle', 'kneel', 'lie', 'touch', 'pranam', 'coverMouth']);
const MOODS = new Set(['calm', 'smile', 'angry', 'sad', 'wonder']);
// characters that do not exist yet (Cast.tsx / Creatures.tsx) -> placeholder
const MISSING_NAMES = new Set(['courtier', 'pandit', 'hunter', 'lankaCitizen', 'ravanaYoung', 'dove', 'jackal', 'elephantLanka']);
// poses that do not exist yet in Figure.tsx -> placeholder named after the pose asset
const MISSING_POSE: Record<string, string> = {kneel: 'kneelPose', lie: 'liePose', pranam: 'pranamPose', touch: 'touchPose', coverMouth: 'coverMouth'};
const ALIAS: Record<string, string[]> = {
  'courtier shadows': ['courtier'], ministers: ['courtier'], 'rakshasa fighters': ['courtier'],
  'five silhouettes': ['anala', 'panasa', 'sampati', 'pramati'], 'ten shadows': ['ravana'],
};
const ASSET_PLACES = new Set(['yajnashala', 'dovetree', 'nikumbhila', 'ranbhoomi', 'chita']);

type Entry = {name: string; pose: string; mood: Mood; talk: boolean; count: number; dark: boolean};

const bare = (raw: string) => raw.replace(/\([^)]*\)/g, ' ').trim();

function parseCast(raw: string): Entry[] {
  const out: Entry[] = [];
  const b = bare(raw);
  if (b === '' || b === 'none' || b === 'same') return out;
  for (const part0 of raw.split(';')) {
    if (/light only/.test(part0)) continue;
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
    const pose = toks.find((x) => POSES.has(x)) ?? 'stand';
    const mood = (toks.find((x) => MOODS.has(x)) ?? 'calm') as Mood;
    const talk = toks.includes('talk');
    const names = ALIAS[nm] ?? nm.split('/').map((s) => s.trim()).filter(Boolean);
    for (const n of names) out.push({name: n, pose, mood, talk, count, dark});
  }
  return out;
}

// ---------------------------------------------------------------- places
type Kind = 'sabha' | 'camp' | 'dusk' | 'council' | 'insert' | 'missing';
function kindOf(place: string): {kind: Kind; name: string} {
  if (place === 'SABHA') return {kind: 'sabha', name: ''};
  if (place === 'CAMP') return {kind: 'camp', name: ''};
  if (place === 'DUSK') return {kind: 'dusk', name: ''};
  if (place === 'COUNCIL') return {kind: 'council', name: ''};
  if (place.startsWith('NEW PLACE NEEDED:')) return {kind: 'missing', name: place.split(':')[1].trim()};
  return {kind: 'insert', name: ''};
}

type Slot = {x: number; y: number; s: number};
const SLOTS: Record<string, Record<string, Slot>> = {
  sabha: {
    ravana: {x: 960, y: 716, s: 0.92}, vibhishana: {x: 600, y: 800, s: 0.84}, lakshmana: {x: 470, y: 800, s: 0.84},
    prahasta: {x: 1340, y: 800, s: 0.86}, indrajit: {x: 1340, y: 800, s: 0.86}, kumbhakarna: {x: 1340, y: 800, s: 1.0},
    mandodari: {x: 1300, y: 800, s: 0.84}, surpanakha: {x: 1300, y: 800, s: 0.84},
  },
  camp: {
    rama: {x: 1420, y: 975, s: 0.9}, vibhishana: {x: 880, y: 975, s: 0.84}, sugriva: {x: 1080, y: 968, s: 0.92},
    hanuman: {x: 1260, y: 968, s: 0.92}, angada: {x: 1190, y: 975, s: 0.88}, lakshmana: {x: 1580, y: 975, s: 0.86},
    jambavan: {x: 1000, y: 980, s: 0.9}, sharabha: {x: 1400, y: 960, s: 0.9}, mainda: {x: 1520, y: 950, s: 0.9},
  },
  dusk: {
    vibhishana: {x: 960, y: 400, s: 0.6}, anala: {x: 600, y: 470, s: 0.55}, panasa: {x: 760, y: 380, s: 0.55},
    sampati: {x: 1180, y: 470, s: 0.55}, pramati: {x: 1330, y: 390, s: 0.55}, ravana: {x: 960, y: 520, s: 0.7},
  },
  council: {
    rama: {x: 960, y: 720, s: 0.92}, hanuman: {x: 600, y: 860, s: 0.9}, sugriva: {x: 1320, y: 860, s: 0.9},
    angada: {x: 470, y: 960, s: 0.88}, sharabha: {x: 1440, y: 960, s: 0.88}, mainda: {x: 1560, y: 870, s: 0.86},
    jambavan: {x: 300, y: 900, s: 0.9}, vibhishana: {x: 720, y: 880, s: 0.84}, anala: {x: 1200, y: 930, s: 0.8},
    panasa: {x: 1500, y: 990, s: 0.84}, lakshmana: {x: 520, y: 980, s: 0.84},
  },
};
const SABHA_SPARE = [330, 1560, 220, 1680, 440, 1450];
function slotFor(kind: Kind, name: string, idx: number): Slot {
  const hit = SLOTS[kind]?.[name];
  if (hit) return hit;
  if (kind === 'dusk') return {x: 560 + ((idx * 210) % 900), y: 420 + (idx % 2) * 90, s: 0.55};
  if (kind === 'camp') return {x: 300 + ((idx * 260) % 1500), y: 960, s: 0.8};
  if (kind === 'council') return {x: 300 + ((idx * 260) % 1300), y: 900, s: 0.8};
  return {x: SABHA_SPARE[idx % SABHA_SPARE.length], y: 800, s: 0.78};
}

// ---------------------------------------------------------------- orbs (memory / vision insets)
const ORB: Record<string, {x: number; y: number; r: number}> = {
  '01.12': {x: 1300, y: 430, r: 200}, '02.05': {x: 960, y: 330, r: 230}, '06.12': {x: 1480, y: 390, r: 260},
  '07.01': {x: 960, y: 540, r: 1000}, '10.02': {x: 1560, y: 400, r: 190}, '13.07': {x: 1380, y: 420, r: 210},
  '14.06': {x: 700, y: 520, r: 230}, '14.07': {x: 960, y: 520, r: 260},
};

// ---------------------------------------------------------------- placeholder
export const Missing: React.FC<{name: string; x?: number; y?: number; w?: number; h?: number; o?: number}> = ({name, x = 960, y = 540, w = 260, h = 340, o = 0.9}) => {
  const fs = Math.max(16, Math.min(30, w / 9));
  return (
    <g opacity={o}>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={10} fill="#120a06" fillOpacity={0.55} stroke={GOLD} strokeWidth={3} strokeDasharray="12 8" />
      <text x={x} y={y - fs * 0.3} textAnchor="middle" fontFamily="monospace" fontSize={fs * 0.8} fill={GOLD}>MISSING</text>
      <text x={x} y={y + fs * 0.9} textAnchor="middle" fontFamily="monospace" fontSize={fs} fill="#fbf1dc">{name}</text>
    </g>
  );
};

// ---------------------------------------------------------------- holds (camera moves)
type Hold = {id: string; start: number; end: number; lines: string[]};
const HOLDS: Hold[] = [];
for (const l of LINES) {
  const sh = SHOTS[l.id];
  let cur = HOLDS[HOLDS.length - 1];
  if (!cur || cur.id !== sh.hold) {
    cur = {id: sh.hold, start: sh.screen_start, end: sh.screen_end, lines: []};
    HOLDS.push(cur);
  }
  cur.lines.push(l.id);
  cur.end = sh.screen_end;
}

// entries for line i of a hold ('same' repeats the previous line)
function entriesOf(lines: string[], i: number): Entry[] {
  const raw = SHOTS[lines[i]].cast;
  if (bare(raw) === 'same') return i > 0 ? entriesOf(lines, i - 1) : [];
  return parseCast(raw);
}

// ---------------------------------------------------------------- figure drawing
const SIL = 'url(#vf-sil)';
const COPY_DX = 170;

function Entries({ents, kind, f, dark, lineIdx, dim}: {ents: Entry[]; kind: Kind; f: number; dark: boolean; lineIdx: number; dim?: boolean}) {
  const out: React.ReactNode[] = [];
  // crowds (count > 1) are drawn first, spread along a back row; single figures go in front
  const order = ents.map((e, idx) => ({e, idx})).sort((a, b) => (b.e.count > 1 ? 1 : 0) - (a.e.count > 1 ? 1 : 0));
  order.forEach(({e, idx}) => {
    const sl0 = slotFor(kind, e.name, idx);
    const crowd = e.count > 1;
    const copies = crowd ? Math.min(e.count, 6) : 1;
    const sl = crowd ? {x: sl0.x, y: sl0.y - 40, s: sl0.s * 0.78} : sl0;
    for (let c = 0; c < copies; c++) {
      const x = crowd ? 240 + (copies > 1 ? c * (1440 / (copies - 1)) : 0) : sl0.x;
      const y = crowd ? sl.y + (c % 2) * 14 : sl0.y;
      const key = `${lineIdx}-${idx}-${c}`;
      const pose = MISSING_POSE[e.pose];
      const grp = (inner: React.ReactNode) => (
        <g key={key} filter={dark || e.dark ? SIL : undefined} opacity={dim ? 0.8 : 1}>
          <g transform={`translate(${x} ${y}) scale(${sl.s})`}>{inner}</g>
        </g>
      );
      if (e.name === 'ashva') { out.push(grp(<g transform="scale(0.5) translate(-60 -150)"><Ashva t={f} /></g>)); continue; }
      if (e.name === 'crow') { out.push(grp(<g transform="scale(0.45) translate(-80 -240)"><Crow t={f} /></g>)); continue; }
      if (MISSING_NAMES.has(e.name) || pose) {
        out.push(<Missing key={key} name={pose ?? e.name} x={x} y={y - 150 * sl.s} w={170 * sl.s} h={300 * sl.s} />);
        continue;
      }
      const ch = CAST[e.name];
      if (!ch) { out.push(<Missing key={key} name={e.name} x={x} y={y - 150 * sl.s} w={170 * sl.s} h={300 * sl.s} />); continue; }
      const talkAmt = e.talk ? 0.9 * Math.abs(Math.sin(f * 0.9)) : 0;
      out.push(grp(<Figure c={ch.c} p={e.pose as PoseName} t={f} mood={e.mood} talk={talkAmt} strings={false} />));
    }
  });
  return <>{out}</>;
}

// ---------------------------------------------------------------- one hold (picture)
const HookScene: React.FC<{f: number}> = ({f}) => {
  const t = f / FPS;
  const lamp = iv(t, [0.35, 1.6], [0, 1]) * (0.94 + 0.06 * Math.sin(t * 9));
  const z = 1 + 0.08 * clamp01(t / 16.6);
  return (
    <AbsoluteFill style={{background: '#050302'}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <g transform={`translate(${960 - 960 * z} ${540 - 540 * z}) scale(${z})`}>
          <circle cx={960} cy={860} r={620} fill="url(#lz-glow)" opacity={lamp * 0.9} />
          <Fire x={960} y={880} s={1.0} t={f} />
          <Dust t={f} n={24} />
        </g>
        <rect width={1920} height={1080} fill="url(#lz-vig)" opacity={0.9} />
      </svg>
    </AbsoluteFill>
  );
};

const HoldScene: React.FC<{hold: Hold; first: boolean}> = ({hold, first}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const gt = hold.start + t;
  const D = hold.end - hold.start;
  const dFr = Math.round(D * FPS);
  const fade = first ? 1 : interpolate(t, [0, 0.6], [0, 1], {extrapolateRight: 'clamp'});

  if (hold.lines[0] === '01.00a') return <HookScene f={f} />;

  // active line = last line that has started
  let ai = 0;
  hold.lines.forEach((id, i) => { if (gt >= LINE[id].start - 0.05) ai = i; });
  const act = SHOTS[hold.lines[ai]];
  const actLine = LINE[hold.lines[ai]];
  const type = act.type;
  const theme = act.theme as ThemeId;
  const hid = hold.id.replace(/[^A-Za-z0-9]/g, '');
  const pk = kindOf(act.place);

  // hold camera (set by the hold's first non-insert line)
  const firstNI = hold.lines.findIndex((id) => SHOTS[id].type !== 'I');
  const focEnts = firstNI >= 0 ? entriesOf(hold.lines, firstNI) : [];
  const focKind = firstNI >= 0 ? kindOf(SHOTS[hold.lines[firstNI]].place).kind : 'sabha';
  const holdType = SHOTS[hold.lines[0]].type;
  const foc = focEnts.length ? slotFor(focKind, focEnts[0].name, 0) : {x: 960, y: 540, s: 1};
  let z0 = 1, z1 = 1.07, fx = 960, fy = 540;
  if (holdType === 'C') { z0 = 1.9; z1 = 2.2; fx = foc.x; fy = foc.y - 230 * foc.s; }
  else if (holdType === 'M') { z0 = 1.2; z1 = 1.34; fx = foc.x; fy = foc.y - 170 * foc.s; }
  else if (holdType === 'I') { z0 = 1.1; z1 = 1.22; }
  else if (holdType === 'B') { z1 = 1.05; }
  else if (holdType === 'O') { z1 = 1.08; }
  const z = z0 + (z1 - z0) * clamp01(t / Math.max(D, 0.1));
  // keep the frame covered at the smallest zoom of this move
  fx = Math.max(960 / z0, Math.min(1920 - 960 / z0, fx));
  fy = Math.max(540 / z0, Math.min(1080 - 540 / z0, fy));
  const camX = 960 - fx * z, camY = 540 - fy * z;

  // ----- line content
  const ents = entriesOf(hold.lines, ai);
  const assets = (act.new_assets ?? []).filter((a) => !ASSET_PLACES.has(a) && !a.startsWith('orb'));
  const orbAsset = (act.new_assets ?? []).find((a) => a.startsWith('orb'));
  const layers: React.ReactNode[] = [];
  let back: React.ReactNode = null;
  let front: React.ReactNode = null;
  let figs: React.ReactNode = null;
  let extras: React.ReactNode = null;
  let orb: React.ReactNode = null;

  if (type === 'I') {
    back = <ThemeBackdrop theme={theme} t={f} id={`hd${hid}`} />;
    const n = assets.length;
    if (n) {
      const w = Math.min(860, 1800 / n - 40);
      front = assets.map((a, i) => <Missing key={a} name={a} x={960 + (i - (n - 1) / 2) * (w + 40)} y={540} w={w} h={520} />);
    } else {
      front = <Fire x={960} y={800} s={2.2} t={f} />;
    }
    front = <g>
      <rect width={1920} height={1080} fill="#000" opacity={0.25} />
      {front}
    </g>;
  } else {
    if (pk.kind === 'missing') {
      back = <g>
        <ThemeBackdrop theme={theme} t={f} id={`hd${hid}`} />
        <Missing name={`place: ${pk.name}`} x={960} y={540} w={1800} h={1000} o={0.35} />
      </g>;
    } else if (pk.kind === 'insert') {
      back = <ThemeBackdrop theme={theme} t={f} id={`hd${hid}`} />;
    } else {
      const P = pk.kind === 'sabha' ? LankaSabha : pk.kind === 'camp' ? ShoreCamp : pk.kind === 'dusk' ? SeaDusk : RamaCouncil;
      back = <P theme={theme} t={f} hold={dFr} id={`hd${hid}`} layer="back" />;
      front = <P theme={theme} t={f} hold={dFr} id={`hd${hid}`} layer="front" />;
    }
    const consumed = new Set<string>();
    ents.forEach((e) => { consumed.add(e.name); if (MISSING_POSE[e.pose]) consumed.add(MISSING_POSE[e.pose]); });
    const leftover = (act.new_assets ?? []).filter((a) => !consumed.has(a) && !ASSET_PLACES.has(a) && !a.startsWith('orb'));
    const kindForFig: Kind = pk.kind === 'missing' || pk.kind === 'insert' ? 'sabha' : pk.kind;
    figs = <Entries ents={ents} kind={kindForFig} f={f} dark={type === 'S'} lineIdx={ai} />;
    const fs0 = ents.length ? slotFor(kindForFig, ents[0].name, 0) : {x: 960, y: 540, s: 1};
    extras = leftover.map((a, i) => <Missing key={a} name={a} x={fs0.x + 200 + i * 240} y={fs0.y - 330 * fs0.s} w={220} h={150} />);
    if (type === 'O') {
      const oc = ORB[hold.lines[ai]] ?? {x: 1400, y: 420, r: 220};
      orb = <Orb x={oc.x} y={oc.y} r={oc.r} open={clamp01(iv(gt, [actLine.start, actLine.start + 1.0], [0, 1]))} t={f} id={`od${hid}`}>
        {orbAsset ? <Missing name={orbAsset} x={0} y={0} w={oc.r * 1.5} h={oc.r * 1.5} /> : <Fire x={0} y={oc.r * 0.4} s={0.9} t={f} />}
      </Orb>;
    }
  }

  const spot = type === 'C' ? 0.6 : type === 'S' ? 0.35 : 0;
  const chantDim = actLine.chant ? 0.5 : 0;

  return (
    <AbsoluteFill style={{opacity: fade}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <g transform={`translate(${camX} ${camY}) scale(${z})`}>
          {back}
          {figs}
          {extras}
          {front}
          {orb}
          {type === 'B' && <g>
            <rect x={0} y={0} width={960} height={1080} fill="#000" opacity={0.55} />
            <line x1={960} y1={0} x2={960} y2={1080} stroke={GOLD} strokeWidth={4} />
          </g>}
        </g>
        {spot > 0 && <rect width={1920} height={1080} fill="url(#lz-spot)" opacity={spot} />}
        {chantDim > 0 && <rect width={1920} height={1080} fill="#000" opacity={chantDim} />}
        <rect width={1920} height={1080} fill="url(#lz-vig)" opacity={0.7} />
        <rect width={1920} height={1080} filter="url(#lz-paper)" opacity={0.45} />
      </svg>
      {layers}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- global text layer (shloka cards, captions, on-screen text)
const ChantCard: React.FC<{ln: Line; t: number; reveal: number[]; meaningAt: number; o: number}> = ({ln, t, reveal, meaningAt, o}) => {
  const verses = ln.say.split(/(?<=[।॥])\s*/).map((s) => s.trim()).filter(Boolean);
  const total = verses.join(' ').split(/\s+/).length;
  const p = clamp01(t / Math.max(0.1, (ln.end - ln.start) * 0.92));
  const lit = Math.floor(p * total) + 1;
  let w = 0;
  const cut = ln.cap.indexOf(' — ');
  const ref = cut >= 0 ? ln.cap.slice(0, cut) : '';
  const meaning = cut >= 0 ? ln.cap.slice(cut + 3) : ln.cap;
  const boxA = iv(t, [Math.max(0, (reveal[0] ?? 0) - 0.5), (reveal[0] ?? 0) + 0.5], [0, 1]);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: '50%', transform: 'translateY(-50%)', textAlign: 'center', opacity: o, pointerEvents: 'none'}}>
      <div style={{display: 'inline-block', maxWidth: 1500, padding: '36px 60px', background: `rgba(18,8,6,${0.72 * boxA})`, border: `3px solid rgba(242,193,78,${boxA})`, borderRadius: 26}}>
        {ref && <div style={{fontFamily: 'Baskerville, Georgia, serif', letterSpacing: 4, fontSize: 26, color: '#f0d9a0', marginBottom: 16, opacity: iv(t, [0.2, 0.9], [0, 1])}}>{ref}</div>}
        {verses.map((v, vi) => (
          <div key={vi} style={{fontFamily: "Shobhika, 'Devanagari MT', serif", fontSize: 66, lineHeight: 1.35, opacity: iv(t, [reveal[vi] ?? 0, (reveal[vi] ?? 0) + 0.8], [0, 1])}}>
            {v.split(/\s+/).map((word, wi) => {
              w++;
              const on = w <= lit;
              return <span key={wi} style={{color: on ? '#ffe08a' : '#7a5a30', textShadow: on ? '0 0 18px rgba(255,200,90,0.8)' : 'none', marginRight: 14}}>{word}</span>;
            })}
          </div>
        ))}
        <div style={{fontFamily: 'Baskerville, Georgia, serif', fontSize: 34, color: '#fbf1dc', marginTop: 22, lineHeight: 1.35, opacity: iv(t, [meaningAt, meaningAt + 0.9], [0, 1])}}>{meaning}</div>
      </div>
    </div>
  );
};

const FilmOverlay: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const inStory = t < STORY_END;
  if (!inStory) return null;
  const cur = LINES.find((l) => t >= l.start - 0.1 && t < (l.next ?? l.end) + 0.2);
  const chant = LINES.find((l) => l.chant && t >= l.start - 0.4 && t < l.end + 0.6);
  // subtitles (English) for speech lines
  let subO = 0;
  if (cur && !cur.chant) subO = iv(t, [cur.start - 0.1, cur.start + 0.15, (cur.next ?? cur.end) - 0.05, (cur.next ?? cur.end) + 0.2], [0, 1, 1, 0]);
  // on-screen text (Devanagari / English labels), 2.6 s per part
  const withText = LINES.filter((l) => l.start <= t && !l.chant && SHOTS[l.id].on_screen_text && !/^-$|^none$/.test(SHOTS[l.id].on_screen_text.trim()));
  const tl = withText[withText.length - 1];
  let txt: string | null = null; let txtO = 0;
  if (tl) {
    const parts = SHOTS[tl.id].on_screen_text.split(/\s+\+\s+/);
    const local = t - tl.start;
    const idx = Math.floor(local / 2.6);
    if (idx < parts.length) {
      txt = parts[idx];
      const a = idx * 2.6;
      txtO = iv(local, [a, a + 0.3, a + 2.2, a + 2.6], [0, 1, 1, 0]);
    }
  }
  const tp = txt ? txt.split(/\s\/\s|\s\|\s/) : [];
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {chant && <ChantCard ln={chant} t={t - chant.start} reveal={chant.id === '01.00a' ? [2, 7] : [0, 0]} meaningAt={chant.id === '01.00a' ? 14 : 0}
        o={iv(t, [chant.start - 0.4, chant.start, chant.end - 0.3, chant.end + 0.5], [0, 1, 1, 0])} />}
      {cur && !cur.chant && subO > 0 && <Sub text={cur.cap} o={subO} bottom={74} size={46} />}
      {txt && txtO > 0 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', opacity: txtO}}>
          <div style={{fontFamily: "Shobhika, 'Devanagari MT', serif", fontSize: 60, color: '#f6d68a', textShadow: '0 2px 10px #000'}}>{tp[0]}</div>
          {tp[1] && <div style={{fontFamily: 'Baskerville, Georgia, serif', fontSize: 30, letterSpacing: 2, color: '#fbf1dc', fontVariant: 'small-caps', textShadow: '0 2px 8px #000'}}>{tp[1]}</div>}
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- film
export const VibhishanaFilm: React.FC = () => (
  <AbsoluteFill style={{background: '#050302'}}>
    <svg width={0} height={0} style={{position: 'absolute'}}>
      <Defs />
      <defs>
        <filter id="vf-sil" x="-20%" y="-20%" width="140%" height="140%">
          <feColorMatrix type="matrix" values="0 0 0 0 0.12  0 0 0 0 0.07  0 0 0 0 0.05  0 0 0 1 0" />
        </filter>
      </defs>
    </svg>
    {HOLDS.map((h, i) => {
      const from = FR(h.start);
      const last = i === HOLDS.length - 1;
      const to = last ? VIB_FRAMES : Math.min(VIB_FRAMES, FR(h.end) + OVER);
      return (
        <Sequence key={h.id + i} from={from} durationInFrames={Math.max(1, to - from)}>
          <HoldScene hold={h} first={i === 0} />
        </Sequence>
      );
    })}
    <FilmOverlay />
    <Sequence from={FR(STORY_END)}>
      <LeelaOutro bg={false} nextEn="Ravana's End" nextHi="रावण का अंत" />
    </Sequence>
    <Audio src={staticFile('film-r-vibhishana-leela/voice.wav')} />
    <Audio src={staticFile('film-r-vibhishana-leela/music.wav')} loop volume={(fr) => interpolate(fr, [0, 30, FR(STORY_END) - 30, FR(STORY_END)], [0, 0.14, 0.14, 0], {extrapolateRight: 'clamp'})} />
  </AbsoluteFill>
);
