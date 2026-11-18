import React, {createContext} from 'react';
import {V2Figure, V2_CAST, V2Pose, V2Mood} from '../soft/cast/V2Cast';
import {VibhishanFigure, VibPose, VibMood} from '../soft/cast/Vibhishan.v2.draft';
import type {PSpec} from './shots';

// Adapter: draws a soft-shot PSpec with the v2 cast instead of SoftPuppet. Only on when SoftShotView sets V2Swap (film-r-vibhishana-g4, chapters 1-2).
export const V2Swap = createContext(false);

// Old soft puppet is about 726 units tall (head top near -726, about -858 with a crown); a v2 figure is about 492 units. 1.5 x 0.72 keeps sizes close.
export const V2_SCALE = 1.5 * 0.72;
const SIL = '#241420';
const COMP_SC = ['#8a2a3a', '#c8982a', '#2a8a8a', '#8a8a92']; // COMPS order in vib-cast.ts (comp1..comp4)
const HANU_SC: Record<string, string> = {'#2a5a9a': 'sugriva', '#7a3aa0': 'angada', '#3a7a4a': 'sharabha', '#8a6a3a': 'mainda'};
const DEFKIND: Record<string, string> = {warrior: 'laks', king: 'ram', sage: 'vib', queen: 'sita'};
const POSE: Record<string, V2Pose> = {rest: 'stand', namaste: 'namaste', point: 'point', up: 'raise', raise: 'raise', walk: 'walk', bow: 'bow', sit: 'sit', cheer: 'cheer', heart: 'heart'};
const MOOD: Record<string, V2Mood> = {calm: 'calm', neutral: 'calm', smile: 'smile', sad: 'grave', fear: 'grave', smirk: 'firm', angry: 'angry', shout: 'angry', grit: 'angry', wonder: 'wonder'};

const hash = (s: string) => { let h = 0; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) | 0; return Math.abs(h); };

// Which v2 figure replaces this puppet. 'vib' = Vibhishana, 'youth' = the young diner (v2 youth preset, sc #f2f0ea). 'sita' = Sita (queen), 'ramaKing' = Rama with a king's crown (ram + kind king). null = keep the old puppet (others).
const target = (p: PSpec): string | null => {
  const sk = (p.sk as string | undefined) ?? DEFKIND[p.kind as string];
  const sc = p.sc as string | undefined;
  const ci = sc ? COMP_SC.indexOf(sc) : -1;
  switch (sk) {
    case 'vib': return 'vib';
    case 'ram': return p.kind === 'king' ? 'ramaKing' : 'rama';
    case 'sita': return 'sita';
    case 'laks': return sc === '#f2f0ea' ? 'youth' : ci >= 0 ? `comp${ci + 1}` : 'lakshmana';
    case 'hanu': return (sc && HANU_SC[sc]) || 'hanuman';
    case 'jamb': return 'jambavan';
    case 'ravan': return 'ravana';
    case 'indra': return p.kavach === false ? `comp${(ci >= 0 ? ci : hash(p.id) % 4) + 1}` : 'indrajit';
    default: return null;
  }
};

// World y of the v2 face centre for this puppet (feet at p.y). Brows y -453, mouth y -401 in v2 units, so the face centre is about -430.
// The old puppet's face centre sits at the same height (-650 x 0.72), so the v2 face already lands where the old one did. Null = old puppet kept.
export const v2FaceY = (p: PSpec): number | null => (target(p) ? p.y - 430 * (p.scale ?? 1) * V2_SCALE : null);

// Motion options from SoftShotView (all optional). head = degrees (already has beats + tremor), lean = degrees about the feet,
// talk = 0..1 mouth, f = frame, pose2 = raw poseTo name, k = 0..1 pose change progress.
export type V2Motion = {head?: number; lean?: number; talk?: number; f?: number; pose2?: string; k?: number};

// Returns the v2 drawing (feet at x,y; same flip, rotation and size rules as SoftPuppet), or null = keep the old puppet.
// Always-on idle motion: slow breathing (chest 0..3 units), a small head sway (1.2 deg), phase set per figure from p.id.
export const v2Puppet = (p: PSpec, x: number, y: number, pose0: string, mood: string, dir: 1 | -1, sil: boolean | undefined, rot0: number, o: V2Motion = {}): React.ReactNode | null => {
  const t = target(p);
  if (!t) return null;
  const s = (p.scale ?? 1) * V2_SCALE;
  const f = o.f ?? 0;
  const seed = (hash(p.id) % 628) / 100; // 0..6.28, different per figure
  const k = o.k ?? 0;
  const lean0 = o.lean ?? 0;
  // Old puppets leaned at the waist (up to 40 deg for a deep bow). A v2 figure would tip over if tilted that far at the feet,
  // so a deep lean (15 deg or more) becomes the v2 'bow' pose, and the tilt itself is kept small (a quarter, at most 4 deg) toward the facing side.
  const pose1 = o.pose2 && k >= 0.5 ? o.pose2 : pose0; // pose change: switch at the middle of the window
  const pose = Math.abs(lean0) >= 15 && t !== 'vib' ? 'bow' : pose1;
  // Small nod (+4 deg, smooth) while the pose changes.
  const nod = o.pose2 && k > 0.3 && k < 0.7 ? 4 * Math.sin(((k - 0.3) / 0.4) * Math.PI) : 0;
  const head = (o.head ?? 0) + 2 * Math.sin(f / 55 + seed) + nod;
  const breath = Math.sin(f / 38 + seed);
  const talkAmt = o.talk ?? 0;
  const rot = rot0 + dir * Math.sign(lean0) * Math.min(Math.abs(lean0) * 0.25, 4);
  // Owner 2026-11-16: "bhut characters dark like shadow kyu hain?" -> v2 cast is always drawn lit, never as a silhouette.
  const mono = undefined as string | undefined; void sil; void SIL;
  let fig: React.ReactNode;
  if (t === 'vib') {
    const vp: VibPose = pose === 'namaste' ? 'namaste' : pose === 'rest' ? 'stand-mala' : 'stand-low';
    const vm: VibMood = mood === 'sad' || mood === 'fear' ? 'grave' : ['angry', 'smirk', 'shout', 'grit'].includes(mood) ? 'firm' : 'calm';
    fig = <VibhishanFigure pose={vp} mood={vm} mono={mono} head={head} talk={talkAmt} breath={breath} />;
  } else {
    fig = <V2Figure cfg={V2_CAST[t].cfg} pose={POSE[pose] ?? 'stand'} mood={MOOD[mood] ?? 'calm'} mono={mono} head={head} talk={talkAmt} breath={breath} />;
  }
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * dir} ${s})`}>{fig}</g>;
};
