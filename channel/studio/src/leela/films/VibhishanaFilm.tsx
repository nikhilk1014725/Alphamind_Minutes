// Vibhishana film, Leela standard (id film-r-vibhishana-leela).
// Data: public/film-r-vibhishana-leela/timeline.json (line times, subtitles, shloka) and
// channel/scripts/drafts/film-r-vibhishana-leela/shots.json (hold, place, type, cast, theme, on-screen text, assets).
// Owner D1: film opens normally (dark stage, one lamp). Frame 0 cover is for Shorts only.
// v1 (2026-11-18): all assets wired in, 0 placeholders. Scene segments dissolve 1 s when place, theme or picture kind changes.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Figure, GOLD, pose as basePose} from '../Figure';
import type {Mood, PoseName} from '../Figure';
import {CAST, crowdCitizen} from '../Cast';
import type {Entry as CastEntry} from '../Cast';
import {Defs, Fire, Dust, Sub, Orb, Lanka} from '../Set';
import {
  LankaSabha, ShoreCamp, SeaDusk, RamaCouncil, Yajnashala, DoveTree, Nikumbhila, Ranbhoomi, Chita,
  COUNCIL_SEATS, YAJNA_SEATS, DOVE_BRANCH, DOVE_HUNTER, NIKU_SEAT, RANA_FALLEN, RANA_VIBHISHANA, RANA_RAMA, CHITA_VIBHISHANA, CHITA_MOURNERS,
} from '../Places';
import type {PlaceProps} from '../Places';
import {ThemeBackdrop, ThemeId} from '../Theme';
import {Ashva, Crow, Dove, Jackal, ElephantLanka} from '../Creatures';
import {HandsThread, DiyaMacro, HawanKund, MapTable, MapSand, LotusDrop, DryCloud, LadduThali, ShadowNoose, EyeArrows, CrownRock, CrownDust, CageNet, Kalash} from '../Props';
import {LeelaOutro, OUTRO_FILM_SEC} from '../Bookends';
import {sitCross, sitThrone, kneelHan, GESTURE} from './VibhishanaPoses';
import type {Var, KVar} from './VibhishanaPoses';
import type {PoseData} from '../Figure';
import {INK} from '../Figure';
import timeline from '../../../public/film-r-vibhishana-leela/timeline.json';
import shotsFile from '../../../../scripts/drafts/film-r-vibhishana-leela/shots.json';

const FPS = 30;
const OVER = 30; // 1 s dissolve between scene segments (theme blend)

type Line = {id: string; say: string; cap: string; chant: boolean; start: number; end: number; next?: number; theme: string};
type Shot = {hold: string; type: string; place: string; theme: string; cast: string; on_screen_text: string; new_assets?: string[]; screen_start: number; screen_end: number; chapter: string};

const LINES = timeline.lines as unknown as Line[];
const LINE: Record<string, Line> = Object.fromEntries(LINES.map((l) => [l.id, l]));
const SHOTS = shotsFile.shots as unknown as Record<string, Shot>;
// v3: shots.json times belong to the OLD voice (672 s). Screen times now follow timeline.json (voice sped up 1.1x):
// a line's picture starts when the previous line's gap ends (its `next`) and runs to its own `next`.
LINES.forEach((l, i) => {
  const sh = SHOTS[l.id];
  sh.screen_start = i === 0 ? 0 : (LINES[i - 1].next ?? LINES[i - 1].end);
  sh.screen_end = l.next ?? l.end;
});
const SHOT_DUR: number = LINES[LINES.length - 1].next ?? LINES[LINES.length - 1].end;
export const STORY_END = SHOT_DUR;
export const VIB_FRAMES = Math.round((SHOT_DUR + OUTRO_FILM_SEC) * FPS);
const FR = (s: number) => Math.round(s * FPS);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const iv = (t: number, a: number[], b: number[]) => interpolate(t, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// ---------------------------------------------------------------- v3 line overrides (owner fix pass 2026-11-18)
// NAMED = SHOWN: when the voice names a character, that character is in the picture. Plan text in shots.json stays the source for everything else.
type Ovr = {type?: string; cast?: string; place?: string};
const OVR: Record<string, Ovr> = {
  '05.01': {type: 'M', place: 'SABHA', cast: 'ravana:sit,angry; vibhishana:lungeMace,angry'},          // "Vibhishana took up his mace"
  '05.02': {cast: 'vibhishana:hold,sad'},
  '05.10': {cast: 'vibhishana/anala/panasa/sampati/pramati: stand (silhouettes); vanara:stand x6; rama:stand,calm'}, // "Rama's army"
  '04.06': {cast: 'ravana:sit,angry,talk'},
  '06.05': {cast: 'vanara:hold,angry,talk x6'},
  '06.08': {cast: 'hanuman:kneelHan,calm,talk'},
  '06.09': {type: 'M', cast: 'hanuman:kneelHan,calm,talk'},                                              // "Hanuman said plainly"
  '06.11': {type: 'M', cast: 'rama:sit,smile; hanuman:kneelHan,smile'},                                   // "Hanuman's honesty pleased him"
  '07.11': {cast: 'rama:sit,calm,talk'},
  '08.05': {cast: 'rama:sit,calm,talk; sugriva:sit,sad'},
  '13.05': {cast: 'vibhishana:kneel,sad,talk'},
  '07.07': {type: 'C', cast: 'rama:sit,calm,talk'},                                                       // "Rama spoke his own vow"
  '08.01': {cast: 'rama:sit,calm,talk; sugriva:sit,calm; vanara:stand x2'},                              // "Rama told Sugriva"
  '08.08': {type: 'M', cast: 'vibhishana:kneel,sad; rama:sit,calm'},                                     // head at Rama's feet: kneeling bow beside the fire, not over it
  '08.09': {type: 'W', cast: 'vibhishana:kneel,calm; anala/panasa/sampati/pramati: kneel'},
  '09.04': {type: 'M', cast: 'rama:sit,calm,talk; vibhishana:sit,sad'},
  '09.06': {cast: 'vibhishana:sit,wonder; rama:sit,calm,talk'},
  '09.07': {type: 'M', cast: 'vibhishana:sit,calm,talk; rama:sit,calm'},                                  // "Vibhishana counted off name by name"
  '09.08': {type: 'M', cast: 'vibhishana:sit,calm,talk; rama:sit,calm'},                                  // + inset Kumbhakarna
  '09.09': {type: 'M', cast: 'vibhishana:sit,calm,talk; rama:sit,calm'},                                  // + inset Indrajit
  '09.10': {type: 'M', cast: 'vibhishana:sit,calm,talk; rama:sit,calm'},                                  // + inset Ravana
  '10.03': {cast: 'sugriva:stand,calm; hanuman:stand,calm; vibhishana:sit,calm'},                          // "asked Vibhishana"
  '11.06': {cast: 'vibhishana:stand,calm,talk; lakshmana:bow,calm'},
  '12.03': {type: 'W'},
  '12.04': {type: 'W', cast: 'prahasta:lie; kumbhakarna:lie; indrajit:lie'},                              // heroes fall one by one
  '12.05': {type: 'M', cast: 'kumbhakarna:lie,sad'},                                                       // "Kumbhakarna."
  '12.06': {type: 'M', cast: 'indrajit:lie,sad'},                                                          // "Indrajit."
  '12.07': {type: 'W', cast: 'none'}, '12.08': {type: 'W', cast: 'none'}, '12.10': {type: 'W', cast: 'none'},
};
for (const [id, o] of Object.entries(OVR)) Object.assign(SHOTS[id], o);
// small round windows (memory / thought) that show a NAMED character the shot does not otherwise carry: [name, pose]
const INSET: Record<string, {r?: number; figs: [string, string][]}> = {
  '02.04': {figs: [['rama', 'stand'], ['vanara', 'stand']]}, '02.09': {figs: [['sita', 'fold']]}, '03.03': {figs: [['ravana', 'proud']]},
  '05.07': {figs: [['rama', 'bow']]}, '08.04': {figs: [['vibhishana', 'fold'], ['ravana', 'angry']]}, '08.06': {figs: [['ravana', 'proud']]},
  '09.01': {figs: [['ravana', 'angry']]}, '09.05': {r: 190, figs: [['kumbhakarna', 'angry'], ['ravana', 'angry'], ['indrajit', 'bow']]},
  '09.08': {r: 190, figs: [['kumbhakarna', 'angry']]}, '09.09': {r: 190, figs: [['indrajit', 'bow']]}, '09.10': {r: 190, figs: [['ravana', 'proud']]},
  '09.11': {figs: [['ravana', 'angry']]}, '09.14': {figs: [['ravana', 'angry']]}, '09.17': {figs: [['ravana', 'proud']]},
};
const FIRE_WORDS = /fire|lamp|pyre|flame|lit\b|smoke|burn|diya/i;
const MACE_LINES = new Set(['05.01', '05.02', '05.03']);   // Vibhishana carries his mace here
// per-line standing spots (keep clear of the camp fire at x 1030 to 1230)
const SLOT_OVR: Record<string, Record<string, Slot>> = {
  '05.01': {vibhishana: {x: 470, y: 800, s: 0.84}},
  '08.08': {vibhishana: {x: 1330, y: 968, s: 0.86}, rama: {x: 1530, y: 968, s: 0.9}},
};
const SKY_LINES = new Set(['05.10']);                       // the five flyers are far away in the sky above the shore

// ---------------------------------------------------------------- cast text (shots.json "cast")
const POSES = new Set(['stand', 'bless', 'bow', 'fold', 'point', 'hold', 'sit', 'walk', 'proud', 'think', 'flute', 'veena', 'cradle',
  'kneel', 'kneel1', 'lie', 'touch', 'pranam', 'coverMouth', 'sitFloor', 'sitFloorHold', 'lungeMace', 'kneelHan']);
const MOODS = new Set(['calm', 'smile', 'angry', 'sad', 'wonder']);
const ALIAS: Record<string, string[]> = {
  'courtier shadows': ['courtier'], ministers: ['courtier'], 'rakshasa fighters': ['courtier'],
  'five silhouettes': ['vibhishana', 'anala', 'panasa', 'sampati', 'pramati'], 'ten shadows': ['ravana'],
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
    // v3 (owner: "4 copies of one figure"): "a/b/c/d: fold x4" means the four NAMED people once each, never x4 crowd copies of each
    if (names.length > 1) count = 1;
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
const CS = COUNCIL_SEATS; // 8 kusha mats round the council fire: 0 front-left, 1 left, 2 left-back, 3 back-left, 4 back-right, 5 right-back, 6 right, 7 front-right
const seat = (k: number): Slot => ({x: CS[k].x, y: CS[k].y + 4, s: CS[k].s});
const SLOTS: Record<string, Record<string, Slot>> = {
  sabha: {
    ravana: {x: 960, y: 716, s: 0.92}, vibhishana: {x: 600, y: 800, s: 0.84}, lakshmana: {x: 470, y: 800, s: 0.84},
    prahasta: {x: 1340, y: 800, s: 0.86}, indrajit: {x: 1340, y: 800, s: 0.86}, kumbhakarna: {x: 1340, y: 800, s: 1.0},
    mandodari: {x: 1300, y: 800, s: 0.84}, surpanakha: {x: 1300, y: 800, s: 0.84},
  },
  // the camp fire sits at x 1130 (92 px half width): nobody stands or sits at x 1030 to 1230
  camp: {
    rama: {x: 1440, y: 968, s: 0.9}, vibhishana: {x: 900, y: 968, s: 0.86}, sugriva: {x: 600, y: 968, s: 0.92},
    hanuman: {x: 1320, y: 968, s: 0.92}, angada: {x: 480, y: 968, s: 0.88}, lakshmana: {x: 1620, y: 968, s: 0.86},
    jambavan: {x: 700, y: 972, s: 0.9}, sharabha: {x: 1560, y: 962, s: 0.9}, mainda: {x: 1700, y: 960, s: 0.9},
    anala: {x: 230, y: 972, s: 0.84}, panasa: {x: 420, y: 976, s: 0.84}, sampati: {x: 610, y: 972, s: 0.84}, pramati: {x: 800, y: 978, s: 0.84},
  },
  dusk: {
    vibhishana: {x: 960, y: 400, s: 0.6}, anala: {x: 600, y: 470, s: 0.55}, panasa: {x: 760, y: 380, s: 0.55},
    sampati: {x: 1180, y: 470, s: 0.55}, pramati: {x: 1330, y: 390, s: 0.55}, ravana: {x: 960, y: 520, s: 0.7},
  },
  // council: the named sitters take a kusha mat each (figure origin = mat centre); standing figures keep to the back band
  council: {
    rama: seat(6), hanuman: seat(0), sugriva: seat(7), angada: seat(1), sharabha: seat(3), jambavan: seat(4), mainda: seat(5),
    vibhishana: seat(2), lakshmana: seat(2), anala: seat(2), panasa: seat(2),
  },
};
// the five flyers high over the shore (05.10): small and far
const SKY: Record<string, Slot> = {
  vibhishana: {x: 960, y: 330, s: 0.34}, anala: {x: 760, y: 380, s: 0.3}, panasa: {x: 860, y: 300, s: 0.3}, sampati: {x: 1060, y: 300, s: 0.3}, pramati: {x: 1160, y: 380, s: 0.3},
};
const SABHA_SPARE = [330, 1560, 220, 1680, 440, 1450];
const COUNCIL_BACK = [300, 1620, 440, 1480];
// heroes who fall on the battlefield (12.04 to 12.06), lying head to the left
const RANA_HEROES: Record<string, Slot> = {prahasta: {x: 470, y: 905, s: 0.85}, kumbhakarna: {x: 1010, y: 940, s: 0.9}, indrajit: {x: 1500, y: 912, s: 0.85}};
function slotFor(kind: Kind, name: string, idx: number, pose?: string): Slot {
  if (kind === 'rana') {
    if (name === 'vibhishana') return pose === 'kneel' || pose === 'kneel1' ? {x: RANA_VIBHISHANA.x + 190, y: RANA_VIBHISHANA.y + 6, s: 0.9} : {x: 700, y: 900, s: 0.84};   // beside Ravana's feet, not on his legs
    if (name === 'ravana') return {x: RANA_FALLEN.x, y: RANA_FALLEN.y, s: 0.9};
    if (name === 'rama') return {x: RANA_RAMA.x + 190, y: RANA_RAMA.y, s: 0.9};
    if (RANA_HEROES[name]) return RANA_HEROES[name];
    return {x: 560 + ((idx * 260) % 900), y: 900, s: 0.85};
  }
  if (kind === 'chita') return name === 'vibhishana' ? CHITA_VIBHISHANA : CHITA_MOURNERS[idx % CHITA_MOURNERS.length];
  if (kind === 'niku') {
    // Indrajit sits on the ground in front of the dead altar (not on it)
    if (name === 'indrajit') return {x: NIKU_SEAT.x, y: NIKU_SEAT.y + 70, s: 0.95};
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
  if (kind === 'camp' && name === 'vibhishana' && pose === 'kneel') return {x: 985, y: 968, s: 0.86};
  const hit = SLOTS[kind]?.[name];
  if (hit) return hit;
  if (kind === 'dusk') return {x: 560 + ((idx * 210) % 900), y: 420 + (idx % 2) * 90, s: 0.55};
  if (kind === 'camp') return {x: 300 + ((idx * 260) % 700), y: 968, s: 0.8};
  if (kind === 'council') return {x: COUNCIL_BACK[idx % COUNCIL_BACK.length], y: 730 + (idx % 2) * 16, s: 0.8};
  return {x: SABHA_SPARE[idx % SABHA_SPARE.length], y: 800, s: 0.78};
}
// crowd copies: spread over the floor but never over the camp fire
function crowdX(kind: Kind, c: number, n: number): number {
  const u = n > 1 ? c / (n - 1) : 0.5;
  if (kind === 'camp') { const span = 760 + 420, pos = u * span; return pos < 760 ? 220 + pos : 1280 + (pos - 760); }
  return 240 + u * 1440;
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
const VANARA_LOOKS = [
  {skin: '#b88a58', skinD: '#8c6232', hc: '#8a5a2a', lc: '#7a3a2a', lcD: '#5a2a1c'},
  {skin: '#8f8a86', skinD: '#6a6662', hc: '#6a6662', lc: '#3a5a7a', lcD: '#274260', muzzle: '#e6ddd0'},
  {skin: '#c99a4a', skinD: '#9c7430', hc: '#a8782a', lc: '#4a6a3a', lcD: '#334a28'},
  {skin: '#7a5238', skinD: '#583824', hc: '#3a2418', lc: '#8a6a2a', lcD: '#664c1a'},
  {skin: '#d8b078', skinD: '#b0884e', hc: '#b8802a', lc: '#5a3a6a', lcD: '#3e2650'},
  {skin: '#a8784a', skinD: '#7c5630', hc: '#5a3a1a', lc: '#2a6a6a', lcD: '#1c4e4e'},
];
function charFor(name: string, c: number): CastEntry | undefined {
  if (name === 'courtier') return CAST[`courtier${(c % 3) + 1}`];
  if (name === 'pandit') return CAST[`pandit${(c % 2) + 1}`];
  if (name === 'lankaCitizen') return crowdCitizen(c);
  if (name === 'vanara' && c > 0) {   // soldiers of one army, six different monkeys: fur, cloth and crown colour change per copy
    const base = CAST.vanara, v = VANARA_LOOKS[c % VANARA_LOOKS.length];
    return {...base, c: {...base.c, id: `vanara${c}`, ...v}};
  }
  return CAST[name];
}

// ---------------------------------------------------------------- mats (ground sitters never float: a mat or a soft shadow is under every one)
const Mat: React.FC<{s: number; kind: 'mat' | 'shadow'}> = ({s, kind}) => kind === 'shadow'
  ? <ellipse cx={0} cy={4} rx={150 * s} ry={20 * s} fill="#000" opacity={0.32} />
  : (
    <g transform={`scale(${s})`}>
      <ellipse cx={0} cy={12} rx={196} ry={32} fill="#000" opacity={0.35} />
      <ellipse cx={0} cy={6} rx={186} ry={30} fill="#9c6a3a" stroke={INK} strokeWidth={4} />
      <ellipse cx={0} cy={3} rx={172} ry={24} fill="#c28a50" />
      {Array.from({length: 16}, (_, i) => { const a = (i / 16) * Math.PI * 2 + 0.4; const r = 0.35 + ((i * 37) % 10) / 16; return <ellipse key={i} cx={Math.cos(a) * 140 * r} cy={3 + Math.sin(a) * 15 * r} rx={9} ry={4.5} fill="#f2dcae" opacity={0.85} />; })}
    </g>
  );

// ---------------------------------------------------------------- pose picking (v3)
const STAND_FAMILY = new Set(['stand', 'hold', 'proud', 'bless', 'fold', 'think', 'point']);
const STAND_ALT = ['stand', 'proud', 'hold', 'bless', 'think'];
const NT_VARS: Var[] = ['rest', 'fold', 'think'];
const TALK_VARS: Var[] = ['talk', 'point', 'talk', 'fold'];
const NUMK = ['hipY', 'pelvis', 'torso', 'head', 'hipL', 'knL', 'footL', 'hipR', 'knR', 'footR', 'shL', 'elL', 'shR', 'elR', 'wrL', 'wrR', 'rot', 'ox'] as const;
function blendPose(a: PoseData, b: PoseData, u: number): PoseData {
  const o: Record<string, unknown> = {...(u < 0.5 ? a : b)};
  for (const k of NUMK) o[k] = ((a[k] as number | undefined) ?? 0) * (1 - u) + ((b[k] as number | undefined) ?? 0) * u;
  return o as unknown as PoseData;
}
const holdNum = (lineId: string) => parseInt(SHOTS[lineId].hold.replace(/\D+/g, ''), 10) || 0;

type Placed = {key: string; name: string; x: number; y: number; s: number; e: Ent; c: number; pose: PoseData | PoseName; poseName: string; talk: number; mood: Mood; ch: CastEntry | undefined;
  flip: boolean; ground: 'mat' | 'shadow' | null; person: boolean; fixedFace: boolean; kv: KVar | null};

function Entries({lineId, ents, kind, f, lt, dur, dark, lineIdx}: {lineId: string; ents: Ent[]; kind: Kind; f: number; lt: number; dur: number; dark: boolean; lineIdx: number}) {
  const hn = holdNum(lineId);
  const sky = SKY_LINES.has(lineId);
  const placed: Placed[] = [];
  ents.forEach((e, idx) => {
    const crowd = e.count > 1;
    const copies = crowd ? Math.min(e.count, 8) : 1;
    const sl0 = SLOT_OVR[lineId]?.[e.name] ?? (sky && SKY[e.name] ? SKY[e.name] : slotFor(kind, e.name, idx, e.pose));
    const creature = CREATURES.has(e.name);
    for (let c = 0; c < copies; c++) {
      let x = sl0.x, y = sl0.y, s = sl0.s;
      if (crowd) {
        if (kind === 'chita') { const m = CHITA_MOURNERS[c % CHITA_MOURNERS.length]; x = m.x; y = m.y; s = m.s; }
        else if (e.name === 'crow') { x = 200 + c * (1500 / Math.max(1, copies - 1)); y = 300 + (c % 2) * 40; s = 0.42; }
        else { x = crowdX(kind, c, copies); y = sl0.y - 40 + (c % 2) * 14; s = sl0.s * 0.78; }
      }
      const ch0 = creature ? undefined : charFor(e.name, c);
      let ch = ch0;
      // Vibhishana carries his mace in the mace lines; seated and kneeling figures lay their weapon aside (it would float)
      let want = (e.pose ?? ch0?.p ?? 'stand') as string;
      if (ch0 && e.name === 'vibhishana' && MACE_LINES.has(lineId)) ch = {...ch0, c: {...ch0.c, itemR: 'gada'}};
      let pose: PoseData | PoseName = want as PoseName;
      let ground: Placed['ground'] = null;
      let kv: KVar | null = null;
      if (ch0 && !creature) {
        if (want === 'sit' || want === 'sitFloor' || want === 'sitFloorHold') {
          if (kind === 'sabha' && e.name === 'ravana') pose = sitThrone(e.mood === 'angry' ? 'angry' : e.mood === 'smile' ? 'smile' : e.talk ? 'talk' : 'rest');
          else {
            const v: Var = e.name.startsWith('pandit') || want === 'sitFloorHold' ? 'hold' : e.talk ? TALK_VARS[(idx + hn) % TALK_VARS.length] : e.name === 'hunter' ? 'fold' : NT_VARS[(idx + hn) % NT_VARS.length];
            pose = sitCross(v);
            ground = kind === 'council' ? null : kind === 'sabha' ? 'shadow' : 'mat';
          }
          want = 'sitCross';
          ch = {...(ch ?? ch0), c: {...(ch ?? ch0).c, itemL: 'none', itemR: want === 'sitCross' && e.name.startsWith('pandit') ? (ch ?? ch0).c.itemR : 'none'}};
        } else if (want === 'kneelHan' || want === 'kneel' || want === 'kneel1') {
          // every kneel in the film is the audited one-knee kneel (the old both-knee `kneel` has an ankle value past the plantarflexion limit)
          if (want === 'kneel' && lineId === '13.01') { pose = sitCross('fold'); ground = 'shadow'; }   // "he sat beside his brother"
          else { pose = kneelHan(e.talk ? 'talk' : 'fold'); ground = 'shadow'; kv = e.talk ? 'talk' : 'fold'; }
          ch = {...(ch ?? ch0), c: {...(ch ?? ch0).c, itemR: 'none', itemL: 'none'}};
        } else if (e.talk && STAND_FAMILY.has(want) && !(ch ?? ch0).c.itemR && !(ch ?? ch0).c.itemL) pose = GESTURE[(hn + idx) % GESTURE.length] as PoseName;
      }
      const person = !!ch0 && !creature;
      const lying = want === 'lie' || want === 'pranam';
      placed.push({key: `${lineIdx}-${idx}-${c}`, name: e.name, x, y, s, e, c, pose, poseName: typeof pose === 'string' ? pose : want === 'kneel' || want === 'kneel1' ? 'kneelHan' : want, talk: e.talk ? 0.9 : 0, mood: (e.mood ?? ch0?.mood ?? 'calm') as Mood, ch,
        flip: false, ground, person, fixedFace: lying, kv});
    }
  });

  // FACING (owner): a figure left of centre faces right, right of centre faces left; near the centre it faces the others; alone it faces the centre
  const people = placed.filter((q) => q.person && !q.fixedFace);
  // (the "centre" is the middle of the group on screen; a lone figure uses the middle of the frame)
  const gx = people.length > 1 ? people.reduce((a, o) => a + o.x, 0) / people.length : 960;
  people.forEach((q) => {
    const others = people.filter((o) => o !== q);
    if (people.length === 1 && kind === 'sabha' && q.name === 'ravana') q.flip = true;   // alone on the throne he still faces Vibhishana's side (left)
    else if (Math.abs(q.x - gx) > 40 || people.length === 1) q.flip = q.x > gx;
    else if (others.length) { const nr = others.reduce((b, o) => (Math.abs(o.x - q.x) < Math.abs(b.x - q.x) ? o : b)); q.flip = nr.x < q.x; }
  });
  // variety: two neighbours (left to right) never share the identical standing pose
  const row = [...people].sort((a, b) => a.x - b.x);
  for (let i = 1; i < row.length; i++) {
    const q = row[i], pv = row[i - 1];
    if (typeof q.pose === 'string' && typeof pv.pose === 'string' && q.pose === pv.pose && STAND_FAMILY.has(q.pose) && !q.talk) {
      const nx = row[i + 1]?.pose;
      q.pose = (STAND_ALT.find((a) => a !== pv.pose && a !== nx && a !== q.pose) ?? 'stand') as PoseName;
      q.poseName = q.pose;
    } else if (q.kv && pv.kv && q.kv === pv.kv && q.kv !== 'talk') {
      q.kv = q.kv === 'fold' ? 'bow' : 'fold'; q.pose = kneelHan(q.kv);   // neighbours kneel differently: hands folded upright / a modest bow
    }
  }
  // falling heroes (12.04): one by one, each takes 0.8 s to go down
  const fall = lineId === '12.04';

  const out: React.ReactNode[] = [];
  const order = [...placed].sort((a, b) => a.y - b.y);
  order.forEach((q) => {
    const wrap = (inner: React.ReactNode) => (
      <g key={q.key} filter={dark || q.e.dark ? SIL : undefined}>
        {q.ground && <g transform={`translate(${q.x} ${q.y})`}><Mat s={q.s} kind={q.ground} /></g>}
        <g transform={`translate(${q.x} ${q.y}) scale(${q.flip ? -q.s : q.s} ${q.s})`}>{inner}</g>
      </g>
    );
    const n = q.name;
    if (n === 'ashva') { out.push(wrap(<g transform="scale(0.5) translate(-60 -150)"><Ashva t={f} /></g>)); return; }
    if (n === 'crow') { out.push(wrap(<g transform="translate(-80 -240)"><Crow t={f} /></g>)); return; }
    if (n === 'dove') { out.push(wrap(<Dove t={f} mode={q.e.pose === 'bow' ? 'bow' : 'perch'} />)); return; }
    if (n === 'jackal') { out.push(wrap(<Jackal t={f} wall />)); return; }
    if (n === 'elephantLanka') { out.push(wrap(<ElephantLanka t={f} turn={clamp01(lt / Math.max(dur, 0.1))} />)); return; }
    if (!q.ch) return;
    let pose = q.pose;
    if (pose === 'coverMouth') pose = {...basePose('coverMouth'), elR: -140};   // old value -150 is past the 145 elbow limit
    if (pose === 'fold') pose = {...basePose('fold'), elR: -140};   // old fold has the elbow 1 degree past the 145 limit
    if (fall && q.poseName === 'lie') {
      const k = Object.keys(RANA_HEROES).indexOf(n);
      const u = clamp01((lt - (0.25 + k * 1.0)) / 0.8);
      pose = blendPose(basePose('stand', f), basePose('lie', f), u * u);
    }
    const talkAmt = q.talk ? q.talk * Math.abs(Math.sin(f * 0.9)) : 0;
    out.push(wrap(<Figure c={q.ch.c} p={pose} t={f} mood={q.mood} talk={talkAmt} strings={false} />));
  });
  return <g data-line={lineId}>{out}</g>;
}

// small round window with named characters (screen space, top right): the voice names someone the shot does not carry
const InsetWin: React.FC<{lineId: string; f: number; open: number; id: string}> = ({lineId, f, open, id}) => {
  const d = INSET[lineId];
  if (!d) return null;
  const r = d.r ?? 150;
  const n = d.figs.length;
  const fs = (n === 1 ? 0.4 : n === 2 ? 0.34 : 0.27) * (r / 150);
  return (
    <Orb x={1640} y={300} r={r} open={open} t={f} id={id}>
      <g>
        {d.figs.map(([name, pose], i) => {
          const dx = n === 1 ? 0 : (i - (n - 1) / 2) * (r * (n === 2 ? 0.6 : 0.66));
          const ch = charFor(name, i);
          if (!ch) return null;
          const flip = dx > 8;
          return <g key={i} transform={`translate(${dx} ${r * 0.7}) scale(${flip ? -fs : fs} ${fs})`}><Figure c={ch.c} p={pose as PoseName} t={f} mood={ch.mood ?? 'calm'} strings={false} /></g>;
        })}
      </g>
    </Orb>
  );
};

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

  // hold camera: starts on the hold's first non-insert line and drifts to its last one (a slow pan / reaction); long holds push harder
  const niLines = hold.lines.filter((id) => SHOTS[id].type !== 'I');
  const firstNI = niLines[0];
  const lastNI = niLines[niLines.length - 1];
  const focOf = (id: string | undefined) => {
    const e0 = id ? ENTS[id][0] : undefined;
    if (!id || !e0) return null;
    const k0 = kindOf(SHOTS[id].place);
    const sl = SLOT_OVR[id!]?.[e0.name] ?? slotFor(k0, e0.name, 0, e0.pose);
    const lying = e0.pose === 'lie' || e0.pose === 'pranam';
    // a group of three or more: frame the whole group, not the first figure
    const named = ENTS[id].filter((e) => !CREATURES.has(e.name) && e.count === 1);
    if (named.length >= 3 && SHOTS[id].type !== 'C') {
      const sls = named.map((e, i) => SLOT_OVR[id!]?.[e.name] ?? slotFor(k0, e.name, i, e.pose));
      return {x: sls.reduce((a, q) => a + q.x, 0) / sls.length, y: sls.reduce((a, q) => a + q.y, 0) / sls.length, s: sl.s, lying, group: true};
    }
    return {...sl, lying, group: false};
  };
  const foc0 = focOf(firstNI) ?? {x: 960, y: 540, s: 1, lying: false, group: false};
  const foc1 = focOf(lastNI) ?? foc0;
  const holdType = SHOTS[hold.lines[0]].type;
  const u = clamp01((gt - hold.start) / Math.max(D, 0.1));
  const long = Math.min(2.2, Math.max(1, D / 5));
  let z0 = 1, z1 = 1.07, fy = 540;
  const dy = foc0.lying ? 40 : 170;
  let fx = foc0.x + (foc1.x - foc0.x) * u * (holdType === 'C' ? 0.3 : 1);
  if (holdType === 'C') { z0 = 1.9; z1 = 2.2; fy = foc0.y - 230 * foc0.s; }
  else if (holdType === 'M') { z0 = foc0.group ? 1.04 : 1.2; z1 = foc0.group ? 1.14 : 1.34; fy = foc0.group ? foc0.y - 60 : foc0.y - dy * foc0.s; }
  else if (holdType === 'I') { z0 = 1.1; z1 = 1.22; fx = 960; }
  else if (holdType === 'B') { z1 = 1.05; fx = 960; }
  else if (holdType === 'O') { z1 = 1.08; fx = 960; }
  else { fx = 960 + (fx - 960) * 0.25; }
  z1 = z0 + (z1 - z0) * long;
  if (!(holdType === 'W' || holdType === 'S')) { /* keep fx */ } else if (D > 6) fx += ((holdNum(hold.lines[0]) % 2) ? 1 : -1) * Math.min(70, (D - 6) * 9) * (u - 0.5);
  const z = z0 + (z1 - z0) * u;
  fx = Math.max(960 / z0, Math.min(1920 - 960 / z0, fx));
  fy = Math.max(540 / z0, Math.min(1080 - 540 / z0, fy));
  const camX = 960 - fx * z, camY = 540 - fy * z;

  let ents = ENTS[lineId];
  let content: React.ReactNode;
  let overlay: React.ReactNode = null;
  // v3 (owner: "only fire was shown"): an insert with no prop picture shows its place, or the previous real picture of the chapter; the bare fire is kept only for lines about fire / lamp
  let useType = type;
  let usePk = pk;
  if (type === 'I' && !propName) {
    if (pk === 'insert' && FIRE_WORDS.test(actLine.cap)) useType = 'I';
    else {
      useType = 'M';
      if (pk === 'insert') {
        const i0 = LINES.findIndex((l) => l.id === lineId);
        for (let i = i0 - 1; i >= 0; i--) {
          const sh = SHOTS[LINES[i].id];
          if (LINES[i].chant || sh.chapter !== act.chapter) break;
          if (sh.type !== 'I' && kindOf(sh.place) !== 'insert') { usePk = kindOf(sh.place); ents = ENTS[LINES[i].id]; break; }
        }
        if (usePk === 'insert') useType = 'I';
      }
    }
  }
  if (useType === 'I' && type === 'I' && !propName) {
    content = <g><ThemeBackdrop theme={theme} t={f} id={`hd${sid}`} /><Fire x={960} y={800} s={2.2} t={f} /></g>;
  } else if (type === 'I' && propName) {
    content = propFor(propName, lineId, lt, ldur) ?? <g><ThemeBackdrop theme={theme} t={f} id={`hd${sid}`} /><Fire x={960} y={800} s={2.2} t={f} /></g>;
  } else {
    const isOrbDove = type === 'O' && (pk === 'dovetree' || orbAssets.includes('orbDove'));
    const backPlace = type === 'O' && pk === 'dovetree'
      ? <ThemeBackdrop theme={theme} t={f} id={`hd${sid}`} />
      : usePk === 'insert' ? <ThemeBackdrop theme={theme} t={f} id={`hd${sid}`} />
      : React.createElement(PLACE_COMP[usePk], {theme, t: f, hold: dFr, id: `hd${sid}`, layer: 'back'});
    const frontPlace = usePk === 'insert' || (type === 'O' && pk === 'dovetree') ? null
      : React.createElement(PLACE_COMP[usePk], {theme, t: f, hold: dFr, id: `hd${sid}`, layer: 'front'});
    const figs = isOrbDove ? null : <Entries lineId={lineId} ents={ents} kind={usePk === 'insert' ? 'sabha' : usePk} f={f} lt={lt} dur={ldur} dark={type === 'S'} lineIdx={ai} />;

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
        // 01.12 names Indrajit: he lies fallen in the grove inside the memory orb
        oc2 = <g transform={`scale(${k2}) translate(-960 -700)`}>
          <Nikumbhila theme={theme} t={f} hold={dFr} id={`od${sid}`} />
          <g transform="translate(900 905) scale(0.95)"><Figure c={CAST.indrajit.c} p="lie" t={f} mood="sad" strings={false} /></g>
        </g>;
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
        {INSET[lineId] && <InsetWin lineId={lineId} f={f} open={clamp01(iv(gt, [actLine.start, actLine.start + 0.8], [0, 1]))} id={`iw${sid}`} />}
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
