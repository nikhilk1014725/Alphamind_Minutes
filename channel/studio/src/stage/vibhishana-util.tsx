import React from 'react';
import {ShotDef, PSpec} from './shots';
import type {Cam} from './Stage';
import type {FxConfig, DecorName} from '../soft/Fx';
import type {ShlokaCfg} from '../soft/ShlokaCard';
import {ramp} from './props';
import {INDRA3_SHOTS} from './indrajit3';
export {Black, Flash, YOUTH} from './indra3-util';
export {VIB, HAN, JAM, RAV, RAM, LAK, IND, INDY, SIT, SUGV, ANGV, SHARV, MAINV, COMP1, COMP2, COMP3, COMP4, COMPS, MINISTER, YOUNG} from './vib-cast';
export {ramp};

// Shared helpers for the Vibhishana film shot files (soft style + effects layer). Plan: scripts/drafts/film-r-vibhishana/visual-plan.md.
// A shot starts at the real start of line `at` (timeline.json) plus `dt` seconds; every stage that needs its own camera is its own ShotDef.
export const cam = (x0: number, y0: number, z0: number, x1 = x0, y1 = y0, z1 = z0): [Cam, Cam] => [{x: x0, y: y0, zoom: z0}, {x: x1, y: y1, zoom: z1}];
export const WIDE = cam(960, 640, 1.0, 960, 640, 1.04);
export const V = (id: string, at: string, o: Partial<ShotDef> = {}): ShotDef => ({id, at, t0: 0, set: 'akh', puppets: [], cam: WIDE, ...o});
export type Who = Omit<PSpec, 'id' | 'x' | 'y'>;
// a lit puppet and a silhouette (black cut-out, no back glow)
export const P = (id: string, who: object, x: number, y: number, o: Partial<PSpec> = {}): PSpec => ({id, ...(who as Who), x, y, scale: 1, ...o} as PSpec);
export const SL = (id: string, who: object, x: number, y: number, o: Partial<PSpec> = {}): PSpec => P(id, who, x, y, {sil: true, glow: false, ...o});
// close-up of one face, centred (world y of the head is about 505)
export const CU = (id: string, at: string, who: object, o: Partial<ShotDef> & {p?: Partial<PSpec>; z?: [number, number]} = {}): ShotDef => {
  const {p, z, ...rest} = o;
  return V(id, at, {puppets: [P('p', who, 960, 1040, {scale: 1.2, ...p})], cam: cam(960, 520, z?.[0] ?? 3.2, 960, 520, z?.[1] ?? 3.7), ...rest});
};

// ---- the five who hang in the sky (Vibhishana with the mace, then four companions) ----
export const FIVE_X = [560, 760, 960, 1160, 1360];
export const fiveSil = (VIBW: object, COMPW: object[], y: number, scale = 0.6): PSpec[] => [
  SL('f0', VIBW, 960, y, {scale: scale * 1.1, pose: 'up'}),
  ...[560, 760, 1160, 1360].map((x, i) => SL(`f${i + 1}`, COMPW[i], x, y + (i % 2 ? 30 : -30), {scale, pose: 'rest'})),
];

// ---- effects presets per chapter (visual-plan section 4). Variants drop layers where a shot needs stillness or a flat room. ----
const dc = (items: DecorName[], alpha: number, tint?: string) => ({items, alpha, ...(tint ? {tint} : {})});
export const P01: FxConfig = {glow: {color: '#ff8a2e', strength: 1.1}, clouds: {layers: 3, tint: '#e9a07a'}, stars: {kind: 'lamp', n: 5, maxY: 0.35}, embers: {n: 22}, vignette: 0.6, grain: 0.4, tone: 'dusk', decor: dc(['bells', 'diyas', 'smoke', 'frame'], 0.7)};
export const P02: FxConfig = {glow: {color: '#ff7a30', strength: 0.8}, stars: {kind: 'lamp', n: 6}, embers: {n: 14, size: 0.8}, vignette: 0.62, grain: 0.45, tone: 'warm', decor: dc(['pillars', 'arches', 'smoke', 'bells', 'frame'], 0.65, '#b8913c')};
export const P03: FxConfig = {glow: {color: '#e0402a', strength: 0.7}, embers: {n: 10, color: '#ff6a40', size: 0.7}, vignette: 0.78, grain: 0.7, tone: {color: '#6a1a1a', a: 0.2}, decor: dc(['arches', 'smoke', 'bells', 'diyas'], 0.55)};
export const P04: FxConfig = {clouds: {layers: 3, tint: '#f2b6c0'}, stars: {kind: 'star', n: 5}, glow: {color: '#ff9a7a', strength: 0.9}, embers: {kind: 'leaf', n: 12, size: 0.8}, vignette: 0.5, grain: 0.35, tone: 'dusk', decor: dc(['arches', 'pillars', 'toran', 'bells'], 0.7)};
export const P04h: FxConfig = {...P04, clouds: false, stars: false, decor: dc(['rangoli', 'diyas', 'frame'], 0.7)};
export const P05: FxConfig = {stars: {n: 6}, clouds: {layers: 2, tint: '#c9b0e0', alpha: 0.8}, glow: {color: '#ff9a3a', strength: 0.8}, embers: {n: 20}, vignette: 0.58, grain: 0.45, tone: 'cool', decor: dc(['bells', 'diyas', 'feather', 'frame'], 0.65)};
export const P06: FxConfig = {glow: {x: 0.5, y: 0.8, r: 0.5, color: '#ff9a3a', strength: 1.2}, embers: {n: 40}, vignette: 0.68, grain: 0.5, tone: 'warm', decor: dc(['diyas', 'smoke', 'rangoli', 'frame'], 0.6)};
export const P07: FxConfig = {glow: {color: '#ffc84a', strength: 1.3}, stars: {kind: 'lamp', n: 8, color: '#ffd870'}, embers: {kind: 'leaf', n: 30, color: '#f2a31a'}, vignette: 0.35, grain: 0.3, tone: 'warm', decor: dc(['toran', 'bells', 'diyas', 'rangoli', 'frame'], 0.8)};
export const P08: FxConfig = {clouds: {layers: 2, tint: '#6a7aa8', alpha: 0.5, speed: 0.5}, glow: {x: 0.5, y: 0.78, r: 0.3, color: '#ff7a30', strength: 0.7}, embers: {n: 12}, vignette: 0.78, grain: 0.6, tone: 'cool', decor: dc(['smoke', 'diyas', 'bells', 'frame'], 0.5, '#7a8ab0')};
export const P09: FxConfig = {glow: {color: '#ff5a22', strength: 1.4}, embers: {n: 44, size: 1.1}, vignette: 0.62, grain: 0.5, tone: {color: '#a02a10', a: 0.18}, decor: dc(['pillars', 'smoke', 'bells', 'frame'], 0.6)};
export const P10: FxConfig = {glow: {x: 0.5, y: 0.4, color: '#e0502a', strength: 1.1}, vignette: 0.82, grain: 0.8, tone: 'ash', decor: dc(['toran', 'smoke', 'frame'], 0.35)};
export const P11: FxConfig = {embers: {color: '#bdb6b0', n: 24, size: 0.7}, glow: {color: '#c07a3a', strength: 0.5}, vignette: 0.7, grain: 0.55, tone: 'ash', decor: dc(['smoke', 'diyas', 'lotus', 'frame'], 0.5)};
export const P12a: FxConfig = {glow: {color: '#ff9a3a', strength: 0.8}, embers: {n: 20, size: 0.8}, vignette: 0.6, grain: 0.4, tone: 'warm', decor: dc(['smoke', 'diyas', 'lotus', 'frame'], 0.6)};
export const P12b: FxConfig = {glow: {color: '#ffc84a', strength: 1.2}, stars: {kind: 'lamp', n: 8}, embers: {kind: 'leaf', n: 34, color: '#f2a31a'}, vignette: 0.3, grain: 0.25, tone: 'warm', decor: dc(['arches', 'toran', 'diyas', 'rangoli', 'bells', 'pillars', 'frame'], 0.85)};
export const P13: FxConfig = {stars: {kind: 'mix', n: 7}, glow: {color: '#ffb04a', strength: 0.9}, clouds: {layers: 2, tint: '#e8c8d8', alpha: 0.8}, embers: {kind: 'leaf', n: 14, size: 0.7}, vignette: 0.45, grain: 0.3, tone: 'dusk', decor: dc(['diyas', 'rangoli', 'lotus', 'bells', 'frame'], 0.75)};
// variants
export const still = (p: FxConfig): FxConfig => ({...p, embers: false});                    // silhouette shots: no embers (stillness)
export const flat = (p: FxConfig): FxConfig => ({...p, clouds: false, stars: false});       // home and doorstep shots
export const macro = (p: FxConfig, c: string = '#ff9a3a', a = 1): FxConfig => ({...p, clouds: false, stars: false, glow: {x: 0.5, y: 0.55, r: 0.4, color: c, strength: a}});

// ---- screen pieces ----
export const OverQ: React.FC<{k: number}> = ({k}) => k <= 0 ? null : (
  <div style={{position: 'absolute', right: 90, bottom: 150, opacity: k, textAlign: 'right'}}>
    <div style={{font: '800 70px/1.1 sans-serif', color: '#fff', textShadow: '0 4px 0 rgba(40,20,60,0.7), 0 0 30px rgba(255,190,90,0.6)'}}>भेदी या सच का साथी?</div>
    <div style={{font: '700 32px Georgia, serif', color: '#ffd98a', letterSpacing: 6, textShadow: '0 3px 0 rgba(40,20,60,0.7)'}}>TRAITOR, OR TRUTH?</div>
  </div>
);
export const OverNext: React.FC<{k: number}> = ({k}) => k <= 0 ? null : (
  <div style={{position: 'absolute', right: 90, bottom: 150, opacity: k, textAlign: 'right'}}>
    <div style={{font: '800 64px/1.1 sans-serif', color: '#fff', textShadow: '0 4px 0 rgba(40,20,60,0.7), 0 0 30px rgba(255,190,90,0.6)'}}>अगली कहानी</div>
    <div style={{font: '700 32px Georgia, serif', color: '#ffd98a', letterSpacing: 6, textShadow: '0 3px 0 rgba(40,20,60,0.7)'}}>NEXT STORY</div>
  </div>
);
export const Fade: React.FC<{a: number}> = ({a}) => a <= 0 ? null : <div style={{position: 'absolute', inset: 0, background: '#000', opacity: a}} />;

// ---- shloka cards (visual-plan section 6; times measured on the real chant audio, voice.wav) ----
const REF1 = 'VALMIKI RAMAYANA, YUDDHA KANDA 6.18.33';
const W1 = ['सकृदेव', 'प्रपन्नाय', 'तवास्मीति', 'च', 'याचते', 'अभयं', 'सर्वभूतेभ्यो', 'ददाम्येतद्व्रतं', 'मम'];
const G2 = ['only once', 'to one who takes refuge', 'I am yours, he says', 'and', 'and asks', 'fearlessness', 'from all beings', 'I give: this is the vow', 'mine'];
const words = (g: string[] | null, n = 9) => W1.slice(0, n).map((w, i) => ({w, gloss: g ? g[i] : ''}));
// card 1 (ch01): no gloss on purpose, the gloss arrives at ch07. Pada 1 ends at the real silence 9.28 to 10.02 s, so the cut v01 > v02 is at 9.65 s.
export const SHL1A: ShlokaCfg = {ref: REF1, words: words(null), meaning: '', times: [0.34, 2.34, 5.1, 7.0, 7.5, 10.4, 12.0, 14.5, 17.3]};
export const SHL1B: ShlokaCfg = {ref: REF1, words: words(null), meaning: '', times: [-9.3, -7.3, -4.55, -2.65, -2.15, 0.37, 1.75, 4.61, 7.35]};
// card 2 (ch07): with gloss. v53 starts 07.03.2 (314.93); the pada break is at 326.97 s.
export const SHL2A: ShlokaCfg = {ref: REF1, words: words(G2), meaning: '', times: [3.51, 5.39, 7.87, 9.54, 9.96, 13.0, 14.5, 16.5, 18.5]};
export const SHL2B: ShlokaCfg = {ref: REF1, words: words(G2), meaning: '', times: [-8.5, -6.6, -4.1, -2.4, -2.0, 0.41, 1.82, 4.63, 7.06]};
// card 3 (ch12): 6.109.25 first line, 5 words. v94 starts at 12.02 (581.69 s).
export const SHL3: ShlokaCfg = {
  ref: 'VALMIKI RAMAYANA, YUDDHA KANDA 6.109.25',
  words: [{w: 'मरणान्तानि', gloss: 'ending at death'}, {w: 'वैराणि', gloss: 'enmities'}, {w: 'निर्वृत्तं', gloss: 'has been fulfilled'}, {w: 'नः', gloss: 'our'}, {w: 'प्रयोजनम्', gloss: 'purpose'}],
  meaning: '', times: [0.67, 2.87, 4.71, 5.75, 6.81], end: 8.8,
};
// card 4 (ch13): the echo, pada 1 only (five words). v105 starts at 13.09 (672.79 s).
export const SHL4: ShlokaCfg = {ref: REF1, words: words(G2, 5), meaning: '', times: [0.03, 1.83, 4.09, 5.77, 6.19], end: 7.9};

// Reuse of an Indrajit-film shot: its set, grade, puppets, camera and props are kept; the original object is never changed (spread into a new one).
const BASE: Record<string, ShotDef> = {};
INDRA3_SHOTS.forEach((x) => { BASE[x.id] = x; });
export const reuse = (src: string, id: string, at: string, over: Partial<ShotDef> = {}): ShotDef => {
  const b = BASE[src];
  if (!b) throw new Error(`Indrajit shot ${src} not found`);
  return {...b, screen: undefined, filter: undefined, id, at, dt: undefined, t0: 0, ...over};
};
