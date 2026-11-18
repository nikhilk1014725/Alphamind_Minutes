// Vibhishana film, Leela standard (id film-r-vibhishana-leela).
// Data: public/film-r-vibhishana-leela/timeline.json (line times, subtitles, shloka) and
// channel/scripts/drafts/film-r-vibhishana-leela/shots.json (hold, place, type, cast, theme, on-screen text, assets).
// Owner D1: film opens normally (dark stage, one lamp). Frame 0 cover is for Shorts only.
// v1 (2026-11-18): all assets wired in, 0 placeholders. Scene segments dissolve 1 s when place, theme or picture kind changes.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Figure, GOLD} from '../Figure';
import type {Mood, PoseName} from '../Figure';
import {CAST, crowdCitizen} from '../Cast';
import type {Entry as CastEntry} from '../Cast';
import {Defs, Fire, Dust, Sub, Orb, Lanka} from '../Set';
import {
  LankaSabha, ShoreCamp, SeaDusk, RamaCouncil, Yajnashala, DoveTree, Nikumbhila, Ranbhoomi, Chita,
  YAJNA_SEATS, DOVE_BRANCH, DOVE_HUNTER, NIKU_SEAT, RANA_FALLEN, RANA_VIBHISHANA, RANA_RAMA, CHITA_VIBHISHANA, CHITA_MOURNERS,
} from '../Places';
import type {PlaceProps} from '../Places';
import {ThemeBackdrop, ThemeId} from '../Theme';
import {Ashva, Crow, Dove, Jackal, ElephantLanka} from '../Creatures';
import {HandsThread, DiyaMacro, HawanKund, MapTable, MapSand, LotusDrop, DryCloud, LadduThali, ShadowNoose, EyeArrows, CrownRock, CrownDust, CageNet, Kalash} from '../Props';
import {LeelaOutro, OUTRO_FILM_SEC} from '../Bookends';
import timeline from '../../../public/film-r-vibhishana-leela/timeline.json';
import shotsFile from '../../../../scripts/drafts/film-r-vibhishana-leela/shots.json';

const FPS = 30;
const OVER = 30; // 1 s dissolve between scene segments (theme blend)

type Line = {id: string; say: string; cap: string; chant: boolean; start: number; end: number; next?: number; theme: string};
type Shot = {hold: string; type: string; place: string; theme: string; cast: string; on_screen_text: string; new_assets?: string[]; screen_start: number; screen_end: number; chapter: string};

const LINES = timeline.lines as unknown as Line[];
const LINE: Record<string, Line> = Object.fromEntries(LINES.map((l) => [l.id, l]));
const SHOTS = shotsFile.shots as unknown as Record<string, Shot>;
const SHOT_DUR: number = shotsFile.duration;
export const STORY_END = SHOT_DUR;
export const VIB_FRAMES = Math.round((SHOT_DUR + OUTRO_FILM_SEC) * FPS);
const FR = (s: number) => Math.round(s * FPS);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const iv = (t: number, a: number[], b: number[]) => interpolate(t, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// ---------------------------------------------------------------- cast text (shots.json "cast")
const POSES = new Set(['stand', 'bless', 'bow', 'fold', 'point', 'hold', 'sit', 'walk', 'proud', 'think', 'flute', 'veena', 'cradle',
  'kneel', 'kneel1', 'lie', 'touch', 'pranam', 'coverMouth', 'sitFloor', 'sitFloorHold']);
const MOODS = new Set(['calm', 'smile', 'angry', 'sad', 'wonder']);
const ALIAS: Record<string, string[]> = {
  'courtier shadows': ['courtier'], ministers: ['courtier'], 'rakshasa fighters': ['courtier'],
  'five silhouettes': ['anala', 'panasa', 'sampati', 'pramati'], 'ten shadows': ['ravana'],
};
const CREATURES = new Set(['ashva', 'crow', 'dove', 'jackal', 'elephantLanka']);
const PROP_NAMES = new Set(['handsThread', 'diyaMacro', 'hawanKund', 'mapTable', 'mapSand', 'lotusDrop', 'dryCloud', 'ladduThali', 'shadowNoose',
  'eyeArrows', 'crownRock', 'crownDust', 'cageNet', 'kalash']);

type Ent = {name: string; pose?: string; mood?: Mood; talk: boolean; count: number; dark: boolean};
const bare = (raw: string) => raw.replace(/\([^)]*\)/g, ' ').trim();

function parseCast(raw: string): Ent[] {
  const out: Ent[] = [];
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
    const pose = toks.find((x) => POSES.has(x));
    const mood = toks.find((x) => MOODS.has(x)) as Mood | undefined;
    const talk = toks.includes('talk');
    const names = ALIAS[nm] ?? nm.split('/').map((s) => s.trim()).filter(Boolean);
    for (const n of names) out.push({name: n, pose, mood, talk, count, dark});
  }
  return out;
}

// entries per line; 'same' copies the previous line of the same hold
const HOLDS_ORDER: Record<string, string[]> = {};
const ENTS: Record<string, Ent[]> = {};
for (const l of LINES) {
  const sh = SHOTS[l.id];
  (HOLDS_ORDER[sh.hold] ??= []).push(l.id);
}
for (const l of LINES) {
  const sh = SHOTS[l.id];
  if (bare(sh.cast) === 'same') {
    const seq = HOLDS_ORDER[sh.hold];
    const i = seq.indexOf(l.id);
    ENTS[l.id] = i > 0 ? ENTS[seq[i - 1]] : [];
  } else ENTS[l.id] = parseCast(sh.cast);
}

// owner fix (stills-v2): 10.02 asks about Vibhishana, so he is the figure on screen (crownRock orb kept)
ENTS['10.02'] = parseCast('vibhishana:stand,calm');

// ---------------------------------------------------------------- places and slots
type Kind = 'sabha' | 'camp' | 'dusk' | 'council' | 'yajna' | 'dovetree' | 'niku' | 'rana' | 'chita' | 'insert';
const NEW_KIND: Record<string, Kind> = {yajnashala: 'yajna', dovetree: 'dovetree', nikumbhila: 'niku', ranbhoomi: 'rana', chita: 'chita'};
function kindOf(place: string): Kind {
  if (place === 'SABHA') return 'sabha';
  if (place === 'CAMP') return 'camp';
  if (place === 'DUSK') return 'dusk';
  if (place === 'COUNCIL') return 'council';
  if (place.startsWith('NEW PLACE NEEDED:')) return NEW_KIND[place.split(':')[1].trim()] ?? 'insert';
  return 'insert';
}
const PLACE_COMP: Record<Exclude<Kind, 'insert'>, React.FC<PlaceProps>> = {
  sabha: LankaSabha, camp: ShoreCamp, dusk: SeaDusk, council: RamaCouncil, yajna: Yajnashala, dovetree: DoveTree, niku: Nikumbhila, rana: Ranbhoomi, chita: Chita,
};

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
function slotFor(kind: Kind, name: string, idx: number, pose?: string): Slot {
  if (kind === 'rana') {
    if (name === 'vibhishana') return pose === 'kneel' || pose === 'kneel1' ? {x: RANA_VIBHISHANA.x, y: RANA_VIBHISHANA.y, s: 0.9} : {x: 700, y: 900, s: 0.84};
    if (name === 'ravana') return {x: RANA_FALLEN.x, y: RANA_FALLEN.y, s: 0.9};
    if (name === 'rama') return {x: RANA_RAMA.x, y: RANA_RAMA.y, s: 0.9};
    return {x: 560 + ((idx * 260) % 900), y: 900, s: 0.85};
  }
  if (kind === 'chita') return name === 'vibhishana' ? CHITA_VIBHISHANA : CHITA_MOURNERS[idx % CHITA_MOURNERS.length];
  if (kind === 'niku') {
    if (name === 'indrajit') return {x: NIKU_SEAT.x, y: NIKU_SEAT.y, s: 0.95};
    if (name === 'vibhishana') return {x: 640, y: 846, s: 0.84};
    if (name === 'lakshmana') return {x: 1280, y: 846, s: 0.84};
    return {x: 1400 + idx * 120, y: 846, s: 0.84};
  }
  if (kind === 'dovetree') {
    if (name === 'dove') return pose === 'bow' ? {x: 800, y: 900, s: 0.55} : {x: DOVE_BRANCH.x, y: DOVE_BRANCH.y, s: 0.5};
    if (name === 'hunter') return {x: DOVE_HUNTER.x, y: DOVE_HUNTER.y, s: 0.95};
    return {x: 690 + idx * 220, y: 936, s: 0.95};
  }
  if (kind === 'yajna') {
    if (name === 'elephantLanka') return {x: 460, y: 800, s: 0.6};
    if (name === 'ashva') return {x: 1400, y: 820, s: 0.9};
    if (name === 'jackal') return {x: 1600, y: 520, s: 0.6};
    return YAJNA_SEATS[idx % YAJNA_SEATS.length];
  }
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

// on-screen text from shots.json is sometimes a plan note ("none (silent punch)", "-", "n/a", "—"): draw nothing for those
const isOnScreenText = (raw: string | undefined): boolean => {
  if (!raw) return false;
  const core = raw.replace(/\([^)]*\)/g, ' ').trim();
  return !(core === '' || core === '-' || core === '—' || /^(none|n\/a)\b/i.test(core));
};
// ---------------------------------------------------------------- picture pieces
const SIL = 'url(#vf-sil)';
function charFor(name: string, c: number): CastEntry | undefined {
  if (name === 'courtier') return CAST[`courtier${(c % 3) + 1}`];
  if (name === 'pandit') return CAST[`pandit${(c % 2) + 1}`];
  if (name === 'lankaCitizen') return crowdCitizen(c);
  return CAST[name];
}

function Entries({lineId, ents, kind, f, lt, dur, dark, lineIdx}: {lineId: string; ents: Ent[]; kind: Kind; f: number; lt: number; dur: number; dark: boolean; lineIdx: number}) {
  const out: React.ReactNode[] = [];
  const order = ents.map((e, idx) => ({e, idx})).sort((a, b) => (b.e.count > 1 ? 1 : 0) - (a.e.count > 1 ? 1 : 0));
  order.forEach(({e, idx}) => {
    const crowd = e.count > 1;
    const copies = crowd ? Math.min(e.count, 8) : 1;
    const sl0 = slotFor(kind, e.name, idx, e.pose);
    for (let c = 0; c < copies; c++) {
      let x = sl0.x, y = sl0.y, s = sl0.s;
      if (crowd) {
        if (kind === 'chita') { const m = CHITA_MOURNERS[c % CHITA_MOURNERS.length]; x = m.x; y = m.y; s = m.s; }
        else if (e.name === 'crow') { x = 200 + c * (1500 / Math.max(1, copies - 1)); y = 300 + (c % 2) * 40; s = 0.42; }
        else { x = 240 + (copies > 1 ? c * (1440 / (copies - 1)) : 0); y = sl0.y - 40 + (c % 2) * 14; s = sl0.s * 0.78; }
      }
      const key = `${lineIdx}-${idx}-${c}`;
      const wrap = (inner: React.ReactNode) => (
        <g key={key} filter={dark || e.dark ? SIL : undefined}>
          <g transform={`translate(${x} ${y}) scale(${s})`}>{inner}</g>
        </g>
      );
      const n = e.name;
      if (n === 'ashva') { out.push(wrap(<g transform="scale(0.5) translate(-60 -150)"><Ashva t={f} /></g>)); continue; }
      if (n === 'crow') { out.push(wrap(<g transform="translate(-80 -240)"><Crow t={f} /></g>)); continue; }
      if (n === 'dove') { out.push(wrap(<Dove t={f} mode={e.pose === 'bow' ? 'bow' : 'perch'} />)); continue; }
      if (n === 'jackal') { out.push(wrap(<Jackal t={f} wall />)); continue; }
      if (n === 'elephantLanka') { out.push(wrap(<ElephantLanka t={f} turn={clamp01(lt / Math.max(dur, 0.1))} />)); continue; }
      const ch = charFor(n, c);
      if (!ch) continue;
      const pose = (e.pose ?? ch.p ?? 'stand') as PoseName;
      const mood = (e.mood ?? ch.mood ?? 'calm') as Mood;
      const talkAmt = e.talk ? 0.9 * Math.abs(Math.sin(f * 0.9)) : 0;
      out.push(wrap(<Figure c={ch.c} p={pose} t={f} mood={mood} talk={talkAmt} strings={false} />));
    }
  });
  return <g data-line={lineId}>{out}</g>;
}

// full-frame prop picture for an insert line (lt = seconds into the line)
function propFor(asset: string, lineId: string, lt: number, dur: number): React.ReactNode {
  const u = clamp01(lt / Math.max(dur, 0.1));
  switch (asset) {
    case 'handsThread': return <HandsThread t={lt} />;
    case 'diyaMacro':
      if (lineId === '05.09') return <DiyaMacro t={lt} state="out" />;
      if (lineId === '15.02' || lineId === '15.04') return <DiyaMacro t={lt} setup="two" />;
      if (lineId === '15.06') return <DiyaMacro t={lt} setup="cupped" state="steady" />;
      return <DiyaMacro t={lt} state="lit" />;
    case 'hawanKund': return <HawanKund t={lt} state="smoke" pour={lineId === '03.03'} />;
    case 'mapTable': return <MapTable t={lt} progress={u} />;
    case 'mapSand': return <MapSand t={lt} route={u} />;
    case 'lotusDrop': return <LotusDrop t={lt} />;
    case 'dryCloud': return <DryCloud t={lt} />;
    case 'ladduThali': return <LadduThali t={lt} push={u} />;
    case 'shadowNoose': return <ShadowNoose t={lt} close={u} />;
    case 'eyeArrows': return <EyeArrows t={lt} />;
    case 'crownRock': return <CrownRock t={lt} />;
    case 'crownDust': return <CrownDust t={lt} />;
    case 'cageNet': return <CageNet t={lt} dove={<Dove t={lt} mode="perch" caged />} />;
    case 'kalash': return <Kalash t={lt} />;
    default: return null;
  }
}

// ---------------------------------------------------------------- holds: camera per hold (continuous over its segments)
type Hold = {id: string; start: number; end: number; lines: string[]};
const HOLDS: Hold[] = [];
for (const l of LINES) {
  const sh = SHOTS[l.id];
  let cur = HOLDS[HOLDS.length - 1];
  if (!cur || cur.id !== sh.hold) { cur = {id: sh.hold, start: sh.screen_start, end: sh.screen_end, lines: []}; HOLDS.push(cur); }
  cur.lines.push(l.id);
  cur.end = sh.screen_end;
}
const HOLD_BY_ID: Record<string, Hold> = Object.fromEntries(HOLDS.map((h) => [h.id, h]));

// ---------------------------------------------------------------- segments: runs of lines with the same hold, place, theme and picture kind
type Seg = {hold: Hold; lines: string[]; start: number; end: number};
const SEGS: Seg[] = [];
{
  let prev: {hold: string; place: string; theme: string; type: string; chant: boolean} | null = null;
  for (const l of LINES) {
    const sh = SHOTS[l.id];
    const cur = {hold: sh.hold, place: sh.place, theme: sh.theme, type: sh.type, chant: !!l.chant};
    const same = !!prev && prev.hold === cur.hold && prev.place === cur.place && prev.theme === cur.theme &&
      (prev.type === 'I') === (cur.type === 'I') && (prev.type === 'O') === (cur.type === 'O') && !cur.chant && !prev.chant;
    if (!same) SEGS.push({hold: HOLD_BY_ID[sh.hold], lines: [l.id], start: sh.screen_start, end: sh.screen_end});
    else { const s = SEGS[SEGS.length - 1]; s.lines.push(l.id); s.end = sh.screen_end; }
    prev = cur;
  }
}

// ---------------------------------------------------------------- hook (01.00a): black stage, one lamp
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

// ---------------------------------------------------------------- one segment (picture)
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
  seg.lines.forEach((id, i) => { if (gt >= LINE[id].start - 0.05) ai = i; });
  const lineId = seg.lines[ai];
  const actLine = LINE[lineId];
  const act = SHOTS[lineId];
  const type = act.type;
  const theme = act.theme as ThemeId;
  const lt = gt - actLine.start;
  const ldur = actLine.end - actLine.start;
  const pk = kindOf(act.place);
  const assets = act.new_assets ?? [];
  const propName = assets.find((a) => PROP_NAMES.has(a)) ?? null;
  const orbAssets = assets.filter((a) => a.startsWith('orb'));

  // hold camera: set by the hold's first non-insert line
  const firstNI = hold.lines.find((id) => SHOTS[id].type !== 'I');
  const focEnt = firstNI ? ENTS[firstNI][0] : undefined;
  const focKind = firstNI ? kindOf(SHOTS[firstNI].place) : 'sabha';
  const holdType = SHOTS[hold.lines[0]].type;
  const foc = focEnt ? slotFor(focKind, focEnt.name, 0, focEnt.pose) : {x: 960, y: 540, s: 1};
  let z0 = 1, z1 = 1.07, fx = 960, fy = 540;
  if (holdType === 'C') { z0 = 1.9; z1 = 2.2; fx = foc.x; fy = foc.y - 230 * foc.s; }
  else if (holdType === 'M') { z0 = 1.2; z1 = 1.34; fx = foc.x; fy = foc.y - 170 * foc.s; }
  else if (holdType === 'I') { z0 = 1.1; z1 = 1.22; }
  else if (holdType === 'B') { z1 = 1.05; }
  else if (holdType === 'O') { z1 = 1.08; }
  const u = clamp01((gt - hold.start) / Math.max(D, 0.1));
  const z = z0 + (z1 - z0) * u;
  fx = Math.max(960 / z0, Math.min(1920 - 960 / z0, fx));
  fy = Math.max(540 / z0, Math.min(1080 - 540 / z0, fy));
  const camX = 960 - fx * z, camY = 540 - fy * z;

  const ents = ENTS[lineId];
  let content: React.ReactNode;
  let overlay: React.ReactNode = null;
  if (type === 'I') {
    const pic = propName ? propFor(propName, lineId, lt, ldur) : null;
    content = pic ?? <g><ThemeBackdrop theme={theme} t={f} id={`hd${sid}`} /><Fire x={960} y={800} s={2.2} t={f} /></g>;
  } else {
    const isOrbDove = type === 'O' && (pk === 'dovetree' || orbAssets.includes('orbDove'));
    const backPlace = type === 'O' && pk === 'dovetree'
      ? <ThemeBackdrop theme={theme} t={f} id={`hd${sid}`} />
      : pk === 'insert' ? <ThemeBackdrop theme={theme} t={f} id={`hd${sid}`} />
      : React.createElement(PLACE_COMP[pk], {theme, t: f, hold: dFr, id: `hd${sid}`, layer: 'back'});
    const frontPlace = pk === 'insert' || (type === 'O' && pk === 'dovetree') ? null
      : React.createElement(PLACE_COMP[pk], {theme, t: f, hold: dFr, id: `hd${sid}`, layer: 'front'});
    const figs = isOrbDove ? null : <Entries lineId={lineId} ents={ents} kind={pk === 'insert' ? 'sabha' : pk} f={f} lt={lt} dur={ldur} dark={type === 'S'} lineIdx={ai} />;

    let orb: React.ReactNode = null;
    let inset: React.ReactNode = null;
    if (type === 'O') {
      const oc = ORB[lineId] ?? {x: 1400, y: 420, r: 220};
      const big = oc.r >= 900;
      const k = big ? 1 : oc.r / 380;
      const cx = big ? 960 : 865, cy = big ? 540 : 670;
      let oc2: React.ReactNode = <Fire x={0} y={oc.r * 0.4} s={0.9} t={f} />;
      if (isOrbDove) {
        oc2 = <g transform={`scale(${k}) translate(${-cx} ${-cy})`}>
          <DoveTree theme={theme} t={f} hold={dFr} id={`od${sid}`} />
          <Entries lineId={lineId} ents={ents} kind="dovetree" f={f} lt={lt} dur={ldur} dark={false} lineIdx={ai} />
        </g>;
      } else if (lineId === '02.05') {
        // Hanuman's tail over Lanka: burning rooftops inside the memory orb
        oc2 = <g transform={`scale(${oc.r / 380}) translate(-960 -620)`}>
          <Lanka t={f} x={960} y={690} s={0.9} />
          <Fire x={760} y={800} s={1.1} t={f} />
          <Fire x={1180} y={780} s={1.0} t={f} ph={1.3} />
          <g transform="translate(1000 820)"><Figure c={CAST.hanuman.c} p="proud" t={f} strings={false} /></g>
        </g>;
      } else if (orbAssets.includes('orbGrove')) {
        const k2 = oc.r / 380;
        oc2 = <g transform={`scale(${k2}) translate(-960 -700)`}><Nikumbhila theme={theme} t={f} hold={dFr} id={`od${sid}`} /></g>;
      } else if (orbAssets.includes('orbPenance')) {
        const k2 = oc.r / 300;
        oc2 = <g transform={`scale(${k2}) translate(-960 -760)`}>
          <g transform="translate(960 860)"><Figure c={CAST.ravanaYoung.c} p="sitFloor" t={f} strings={false} /></g>
          <Fire x={960} y={900} s={0.8} t={f} />
        </g>;
      } else if (propName || lineId === '14.06' || lineId === '14.07') {
        const pname = propName ?? 'handsThread';
        oc2 = <g transform={`scale(${oc.r / 480}) translate(-960 -540)`}>{propFor(pname, lineId, lt, ldur)}</g>;
      }
      orb = <Orb x={oc.x} y={oc.y} r={oc.r} open={clamp01(iv(gt, [actLine.start, actLine.start + 1.0], [0, 1]))} t={f} id={`od${sid}`}>{oc2}</Orb>;
    } else if (propName) {
      // small object shown as an inset next to the figures (e.g. the kalash)
      inset = <Orb x={1640} y={300} r={150} open={1} t={f} id={`in${sid}`}>
        <g transform="scale(0.31) translate(-960 -540)">{propFor(propName, lineId, lt, ldur)}</g>
      </Orb>;
    }
    content = <>
      {backPlace}
      {figs}
      {frontPlace}
      {orb}
      {inset}
    </>;
    if (type === 'B') overlay = <g><rect x={0} y={0} width={960} height={1080} fill="#000" opacity={0.55} /><line x1={960} y1={0} x2={960} y2={1080} stroke={GOLD} strokeWidth={4} /></g>;
  }
  const spot = type === 'C' ? 0.6 : type === 'S' ? 0.35 : 0;
  const chantDim = actLine.chant ? 0.5 : 0;

  return (
    <AbsoluteFill style={{opacity: fade}}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <g transform={`translate(${camX} ${camY}) scale(${z})`}>
          {content}
          {overlay}
        </g>
        {spot > 0 && <rect width={1920} height={1080} fill="url(#lz-spot)" opacity={spot} />}
        {chantDim > 0 && <rect width={1920} height={1080} fill="#000" opacity={chantDim} />}
        <rect width={1920} height={1080} fill="url(#lz-vig)" opacity={0.7} />
        <rect width={1920} height={1080} filter="url(#lz-paper)" opacity={0.45} />
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- shloka card (HTML, global text layer)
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
  if (!(t < STORY_END)) return null;
  const cur = LINES.find((l) => t >= l.start - 0.1 && t < (l.next ?? l.end) + 0.2);
  const chant = LINES.find((l) => l.chant && t >= l.start - 0.4 && t < l.end + 0.6);
  let subO = 0;
  if (cur && !cur.chant) subO = iv(t, [cur.start - 0.1, cur.start + 0.15, (cur.next ?? cur.end) - 0.05, (cur.next ?? cur.end) + 0.2], [0, 1, 1, 0]);
  const withText = LINES.filter((l) => l.start <= t && !l.chant && isOnScreenText(SHOTS[l.id].on_screen_text));
  const tl = withText[withText.length - 1];
  let txt: string | null = null;
  let txtO = 0;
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
          {/* owner 2026-11-18: no flat shadows; dread shots keep the full puppet, only dimmed and cooled */}
          <feComponentTransfer>
            <feFuncR type="linear" slope="0.72" intercept="0.01" />
            <feFuncG type="linear" slope="0.7" intercept="0.01" />
            <feFuncB type="linear" slope="0.78" intercept="0.02" />
          </feComponentTransfer>
        </filter>
      </defs>
    </svg>
    {SEGS.map((s, i) => {
      const from = FR(s.start);
      const last = i === SEGS.length - 1;
      const to = last ? VIB_FRAMES : Math.min(VIB_FRAMES, FR(s.end) + OVER);
      return (
        <Sequence key={`${s.lines[0]}-${i}`} from={from} durationInFrames={Math.max(1, to - from)}>
          <SegScene seg={s} first={i === 0} />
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
