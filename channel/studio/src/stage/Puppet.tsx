import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {useAudioData, visualizeAudio} from '@remotion/media-utils';
import {C, FLAT} from './theme';

// Jointed leather-puppet rig. Origin = centre of the feet, up is negative y. Own designs: king, queen, sage.
export type Kind = 'king' | 'queen' | 'sage' | 'warrior';
export type Mood = 'neutral' | 'angry' | 'sad' | 'wonder' | 'smile' | 'smirk' | 'fear' | 'calm' | 'joy' | 'grit' | 'worry' | 'shout';
export type Look = {vanar?: boolean; crest?: boolean; blind?: boolean; mood?: Mood; look?: number; tear?: boolean; sweat?: boolean; brow?: number; stache?: boolean; kundal?: boolean; hair?: 'bun' | 'long'; crown?: boolean};
export type Pose = {
  armL: [number, number]; // [shoulder, elbow] degrees, 0 = hanging down, positive = swing outward
  armR: [number, number];
  head: number;           // head tilt degrees
  lean: number;           // upper body lean degrees
  mouth: number;          // 0 closed .. 1 wide open
  blink: number;          // 0 open .. 1 shut
  sway: number;           // skirt/dhoti sway degrees
  turn: number;           // face turn on screen, -1 (looks left) .. 1 (looks right); features slide and squash a little
  bob: number;            // breathing lift in px
};

export const REST: Pose = {armL: [8, 6], armR: [8, 6], head: 0, lean: 0, mouth: 0, blink: 0, sway: 0, turn: 0, bob: 0};

// Idle life: breathing, weight shift, small arm drift, head wander, glances, blinks. frame in frames, seed per character.
export const idle = (frame: number, seed: number, base: Partial<Pose> = {}): Pose => {
  const t = frame / 30 + seed * 1.7;
  const breathe = Math.sin(t * 2.1);
  const blinkCycle = (frame + seed * 37) % 96;
  const blink = blinkCycle < 5 ? Math.sin((blinkCycle / 5) * Math.PI) : (blinkCycle > 40 && blinkCycle < 44 && seed % 2 ? Math.sin(((blinkCycle - 40) / 4) * Math.PI) : 0);
  const b = {...REST, ...base};
  const glance = Math.sin(t * 0.55 + seed) * 0.28 + Math.sin(t * 1.7) * 0.08;
  return {
    armL: [b.armL[0] + breathe * 2 + Math.sin(t * 0.9 + 1) * 3.5, b.armL[1] + Math.sin(t * 1.3) * 4.5],
    armR: [b.armR[0] - breathe * 2 + Math.sin(t * 0.8 + 2) * 3.5, b.armR[1] + Math.sin(t * 1.1 + 1) * 4.5],
    head: b.head + Math.sin(t * 0.8) * 2.2 + Math.sin(t * 2.3) * 0.7,
    lean: b.lean + breathe * 0.6 + Math.sin(t * 0.6) * 1.4,
    mouth: b.mouth,
    blink: Math.max(b.blink, blink),
    sway: b.sway + Math.sin(t * 1.2) * 1.8,
    turn: b.turn !== 0 ? b.turn + glance * 0.2 : glance,
    bob: breathe * 2.4,
  };
};

// Mouth movement from a talk window: syllable-like pulses (not real lip-sync, no audio needed).
export const talk = (frame: number, from: number, to: number): number => {
  if (frame < from || frame > to) return 0;
  const t = frame / 30;
  return Math.max(0, 0.15 + 0.85 * Math.abs(Math.sin(t * 9.5) * Math.sin(t * 3.7 + 1)));
};

// Mouth opening from the real voice: loudness of the audio at this frame (0 closed .. 1 wide). Use while this puppet is speaking.
export const useMouth = (src: string, speaking: boolean): number => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const audio = useAudioData(src);
  if (!audio || !speaking) return 0;
  const bins = visualizeAudio({fps, frame: f, audioData: audio, numberOfSamples: 16});
  const lvl = bins.slice(0, 8).reduce((a, b) => a + b, 0) / 8;
  return Math.min(1, lvl * 14);
};

// Named arm poses: [shoulder, elbow] for left and right (0 = hanging down, positive = swing outward).
export const POSES = {
  rest: {armL: [8, 6], armR: [8, 6]},
  namaste: {armL: [38, 118], armR: [38, 118]},
  point: {armL: [8, 6], armR: [84, 4]},
  plead: {armL: [52, 70], armR: [52, 70]},
  guard: {armL: [30, 95], armR: [20, 40]},
  heart: {armL: [10, 130], armR: [10, 10]},
  cheer: {armL: [150, 10], armR: [150, 10]},
  open: {armL: [62, 30], armR: [62, 30]},
  folded: {armL: [30, 125], armR: [30, 125]},
  stiff: {armL: [18, 4], armR: [18, 4]},
  up: {armL: [8, 6], armR: [150, 8]},
  draw: {armL: [88, 4], armR: [62, 150]},
  slap: {armL: [25, 115], armR: [25, 115]},
  fists: {armL: [22, 118], armR: [22, 118]},
  hug: {armL: [52, 70], armR: [64, 60]},
} as const;

const INK = '#2a140c';
const STK = FLAT ? 'none' : INK;   // outline colour of filled shapes
const OUT = {stroke: STK, strokeWidth: FLAT ? 0 : 3, strokeLinejoin: 'round' as const};
const THIN = {stroke: STK, strokeWidth: FLAT ? 0 : 2, strokeLinejoin: 'round' as const};

const Arm: React.FC<{x: number; side: 1 | -1; a: [number, number]; skin: string; band: string; staff?: boolean; bow?: boolean; mace?: boolean}> = ({x, side, a, skin, band, staff, bow, mace}) => (
  <g transform={`translate(${x} -428) rotate(${a[0] * side})`}>
    {/* upper arm, tapered */}
    <path d="M-13 -2 C-15 30 -12 62 -9 92 L9 92 C12 62 14 30 13 -2 Z" fill={skin} {...OUT} />
    <path d="M-13 -2 C-15 30 -12 62 -9 92 L9 92 C12 62 14 30 13 -2 Z" fill="url(#limbShade)" />
    <path d="M-14 38 L14 38 L13 50 L-13 50 Z" fill={band} {...THIN} />
    <circle cx={0} cy={44} r={3.5} fill={C.velvetLit} />
    <g transform={`translate(0 90) rotate(${-a[1] * side})`}>
      <path d="M-10 -3 C-10 28 -9 58 -7 84 L7 84 C9 58 11 28 10 -3 Z" fill={skin} {...OUT} />
      <path d="M-10 -3 C-10 28 -9 58 -7 84 L7 84 C9 58 11 28 10 -3 Z" fill="url(#limbShade)" />
      <rect x={-9} y={66} width={18} height={9} rx={4} fill={band} {...THIN} />
      {/* hand with thumb */}
      <path d="M-7 84 C-12 98 -12 112 -6 121 C0 125 8 123 11 113 C14 102 9 92 7 84 Z" fill={skin} {...OUT} />
      <path d="M7 90 C16 96 16 106 10 110" fill="none" {...THIN} />
      <path d="M-4 100 L-3 116 M2 100 L3 118" stroke={STK} strokeWidth={1.5} opacity={0.5} />
      {bow && <g transform="translate(0 96)"><path d="M0 -118 C-62 -40 -62 40 0 118" fill="none" stroke={C.goldDeep} strokeWidth={9} strokeLinecap="round" /><path d="M0 -118 C-62 -40 -62 40 0 118" fill="none" stroke={INK} strokeWidth={1.5} /><line x1={0} y1={-118} x2={0} y2={118} stroke={C.cream} strokeWidth={1.5} /></g>}
      {mace && <g transform="translate(0 96)"><line x1={0} y1={-20} x2={0} y2={150} stroke={C.goldDeep} strokeWidth={10} strokeLinecap="round" /><circle cx={0} cy={-52} r={34} fill={C.gold} {...OUT} /><circle cx={0} cy={-52} r={16} fill={C.goldDeep} {...THIN} /></g>}
      {staff && <g><line x1={0} y1={-120} x2={0} y2={150} stroke={C.goldDeep} strokeWidth={9} strokeLinecap="round" /><line x1={0} y1={-120} x2={0} y2={150} stroke={INK} strokeWidth={1.5} /><circle cx={0} cy={-124} r={11} fill={C.gold} {...OUT} strokeWidth={2.5} /></g>}
    </g>
    {/* shoulder cap hides the joint */}
    <circle cx={0} cy={0} r={15} fill={skin} {...OUT} />
    <circle cx={0} cy={0} r={15} fill="url(#limbShade)" />
  </g>
);

const BROW: Partial<Record<Mood, {a: number; lift: number}>> = {
  neutral: {a: 0, lift: 0}, angry: {a: 15, lift: 2}, sad: {a: -15, lift: -1}, wonder: {a: 0, lift: -7}, smile: {a: -3, lift: -1}, smirk: {a: 6, lift: -1}, fear: {a: -12, lift: -6},
};
const Brow: React.FC<{kind: Kind; s: number; mood: Mood; w: number}> = ({kind, s, mood, w}) => {
  const d = kind === 'queen' ? 'M-12 -12 Q-1 -19 12 -13' : kind === 'sage' ? 'M-13 -11 Q-1 -20 12 -12' : 'M-12 -10 Q-1 -19 12 -11';
  const base = kind === 'queen' ? 2.2 : kind === 'sage' ? 5 : 4.2;
  const m = BROW[mood] ?? {a: 0, lift: 0};
  return <path d={d} stroke={kind === 'sage' ? '#d8d2c2' : INK} strokeWidth={base * w} strokeLinecap="round" fill="none" transform={`translate(${s * 13} ${-4 + m.lift}) rotate(${-s * m.a})`} />;
};

const Head: React.FC<{kind: Kind; skin: string; accent: string; mouth: number; blink: number; ex: Look}> = ({kind, skin, accent, mouth, blink, ex}) => {
  const mood = ex.mood ?? 'neutral';
  const lk = (ex.look ?? 0) * 3;
  const eyeS = mood === 'wonder' || mood === 'fear' ? 1.18 : mood === 'sad' ? 0.92 : 1;
  const stache = ex.stache ?? (kind === 'king' || kind === 'warrior');
  const hair = ex.hair ?? 'long';
  return (
  <g>
    {kind === 'queen' && <path d="M-34 -10 C-54 40 -50 130 -28 196 L28 196 C50 130 54 40 34 -10 Z" fill="#1a0e0c" transform="translate(0 -40)" />}
    {kind === 'queen' && [-24, -10, 6, 20].map((x) => <path key={x} d={`M${x} 40 C${x - 6} 80 ${x - 4} 120 ${x - 8} 150`} stroke="#4a2a24" strokeWidth={2} fill="none" opacity={0.7} />)}
    {/* neck */}
    <path d="M-12 26 C-11 40 -12 50 -14 58 L14 58 C12 50 11 40 12 26 Z" fill={skin} {...OUT} />
    <path d="M-12 26 C-11 40 -12 50 -14 58 L14 58 C12 50 11 40 12 26 Z" fill="url(#limbShade)" />
    <path d="M-10 40 Q0 50 10 40" fill="#000" opacity={0.18} />
    {/* ears */}
    {[-1, 1].map((s) => (
      <g key={s}>
        <ellipse cx={s * 32} cy={-2} rx={7} ry={12} fill={skin} {...THIN} />
        <path d={`M${s * 31} -8 Q${s * 35} -2 ${s * 31} 6`} fill="none" stroke={INK} strokeWidth={1.5} opacity={0.6} />
      </g>
    ))}
    {/* face */}
    <path d="M-29 -14 C-32 20 -24 42 -10 51 Q0 56 10 51 C24 42 32 20 29 -14 C29 -42 -29 -42 -29 -14 Z" fill={skin} {...OUT} />
    <path d="M-29 -14 C-32 20 -24 42 -10 51 Q0 56 10 51 C24 42 32 20 29 -14 C29 -42 -29 -42 -29 -14 Z" fill="url(#faceShade)" />
    {[-1, 1].map((s) => <ellipse key={s} cx={s * 17} cy={18} rx={9} ry={6} fill={C.rose} opacity={0.16} />)}
    {ex.vanar && <g><ellipse cx={0} cy={28} rx={18} ry={14} fill="#e6b886" stroke={STK} strokeWidth={2.5} />{[-1, 1].map((s) => <path key={s} d={`M${s * 30} -6 L${s * 52} -34 L${s * 36} 10 Z`} fill={skin ?? '#c8864a'} stroke={STK} strokeWidth={2.5} />)}<path d="M-8 18 Q0 22 8 18" stroke={INK} strokeWidth={2} fill="none" /></g>}
    {/* eyes */}
    {[-1, 1].map((s) => (
      <g key={s} transform={`translate(${s * 13} -4) scale(${eyeS} ${(1 - blink * 0.92) * eyeS})`}>
        {FLAT ? <><circle cx={s * 1.2 + lk} cy={0.5} r={4.2} fill={INK} /><circle cx={s * 1.2 + lk - 1.3} cy={-0.8} r={1.2} fill="#fff" opacity={0.9} /></> : <>
        <path d="M-10 1 Q0 -9 10 1 Q0 8 -10 1 Z" fill="#f6e7c8" stroke={INK} strokeWidth={2} />
        <circle cx={s * 1.2 + lk} cy={0.5} r={4.6} fill="#4a2a14" />
        <circle cx={s * 1.2 + lk} cy={0.5} r={2.4} fill={INK} />
        <circle cx={s * 1.2 + lk - 1.4} cy={-1.2} r={1.1} fill="#fff" opacity={0.9} />
        <path d="M-11 0 Q0 -10 11 0" stroke={INK} strokeWidth={2.8} fill="none" transform={`translate(0 ${blink * 3})`} /></>}
      </g>
    ))}
    {ex.blind && <rect x={-27} y={-14} width={54} height={15} rx={5} fill="#f0dcae" stroke={STK} strokeWidth={2.5} />}
    {[-1, 1].map((s) => <Brow key={s} kind={kind} s={s} mood={mood} w={ex.brow ?? 1} />)}
    {ex.tear && <path d="M-13 6 Q-16 16 -13 20 Q-10 16 -13 6 Z" fill="#cfe8ff" stroke={STK} strokeWidth={1.2} opacity={0.9} />}
    {ex.sweat && <path d="M27 -30 Q23 -22 27 -18 Q31 -22 27 -30 Z" fill="#cfe8ff" stroke={STK} strokeWidth={1.2} opacity={0.9} />}
    {/* nose */}
    <path d="M-1 2 Q-4 16 -7 21 Q0 26 7 21" fill="none" stroke={INK} strokeWidth={2} opacity={0.85} />
    <path d="M2 4 Q6 14 6 20" fill="none" stroke="#000" strokeWidth={4} opacity={0.08} />
    {/* mouth */}
    {mouth < 0.08 ? (
      mood === 'smile' ? <path d="M-11 31 Q0 44 11 31 Q0 36 -11 31 Z" fill="#8f3a32" stroke={STK} strokeWidth={2} />
      : mood === 'angry' || mood === 'sad' ? <path d="M-9 38 Q0 30 9 38" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      : mood === 'smirk' ? <path d="M-9 35 Q2 38 11 29" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      : mood === 'wonder' || mood === 'fear' ? <ellipse cx={0} cy={36} rx={5} ry={mood === 'fear' ? 4 : 6} fill="#4a0f10" stroke={STK} strokeWidth={2} />
      : (
        <g>
          <path d="M-9 33 Q0 29 9 33 Q0 36 -9 33 Z" fill="#8f3a32" stroke={STK} strokeWidth={1.8} />
          <path d="M-8 33 Q0 41 8 33 Q0 36 -8 33 Z" fill="#b8584c" stroke={STK} strokeWidth={1.8} />
        </g>
      )
    ) : (
      <g>
        <ellipse cx={0} cy={35} rx={8 + mouth * 2} ry={2 + mouth * 7} fill="#4a0f10" stroke={STK} strokeWidth={2} />
        <path d={`M${-7 - mouth} ${34 - mouth * 2} Q0 ${30 - mouth} ${7 + mouth} ${34 - mouth * 2}`} fill="none" stroke="#8f3a32" strokeWidth={3} />
      </g>
    )}
    {stache && <path d="M-14 28 Q-7 22 0 26 Q7 22 14 28 Q7 25 0 29 Q-7 25 -14 28 Z" fill={INK} />}
    {kind === 'warrior' && <path d="M-10 46 Q0 51 10 46" stroke={INK} strokeWidth={5} opacity={0.18} fill="none" />}
    {/* forehead mark */}
    {kind === 'sage' ? <g stroke="#f4ead6" strokeWidth={2.5} strokeLinecap="round"><path d="M-9 -26 L9 -26" /><path d="M-9 -22 L9 -22" /><path d="M-8 -18 L8 -18" /></g> : <circle cx={0} cy={-22} r={kind === 'queen' ? 3 : 3.4} fill={C.velvetLit} />}
    {kind === 'king' && [-1, 1].map((s) => <g key={s}><circle cx={s * 33} cy={14} r={6} fill={C.gold} {...THIN} /><circle cx={s * 33} cy={14} r={2.4} fill={C.flameCore} /></g>)}
    {kind === 'queen' && [-1, 1].map((s) => <g key={s}><path d={`M${s * 33} 8 L${s * 33} 20`} stroke={C.gold} strokeWidth={2} /><circle cx={s * 33} cy={24} r={5} fill={C.gold} {...THIN} /></g>)}
    {kind === 'warrior' && [-1, 1].map((s) => ex.kundal
      ? <g key={s}><circle cx={s * 34} cy={12} r={13} fill={C.gold} {...OUT} /><circle cx={s * 34} cy={12} r={7} fill={C.goldDeep} {...THIN} /><circle cx={s * 34} cy={12} r={3} fill={C.flameCore} /><path d={`M${s * 34 - 5} 24 Q${s * 34} 40 ${s * 34 + 5} 24 Z`} fill={C.gold} {...THIN} /></g>
      : <g key={s}><circle cx={s * 33} cy={14} r={8} fill={C.gold} {...THIN} /><circle cx={s * 33} cy={14} r={3} fill={C.flameCore} /></g>)}
    {kind === 'sage' && (
      <g>
        <path d="M-26 18 C-32 62 -14 96 0 102 C14 96 32 62 26 18 C20 34 12 38 0 36 C-12 38 -20 34 -26 18 Z" fill="#efe6d2" {...OUT} />
        {[-14, -5, 5, 14].map((x) => <path key={x} d={`M${x} 40 Q${x * 0.8} 70 ${x * 0.4} 96`} fill="none" stroke="#a89f8a" strokeWidth={1.6} opacity={0.8} />)}
      </g>
    )}
    {/* headgear and hair */}
    {kind === 'king' && ex.crest && <g transform="translate(0 -38)">{[-40, -24, 24, 40].map((x) => <path key={x} d={`M${x - 7} -14 L${x * 1.25} -92 L${x + 7} -14 Z`} fill={C.gold} stroke={STK} strokeWidth={2.5} />)}</g>}
    {kind === 'king' && (
      <g transform="translate(0 -38)">
        <path d="M-33 6 C-35 -20 -28 -26 -22 -22 L-12 -62 L0 -88 L12 -62 L22 -22 C28 -26 35 -20 33 6 C22 -6 -22 -6 -33 6 Z" fill={C.gold} {...OUT} />
        <path d="M-33 6 C-35 -20 -28 -26 -22 -22 L-12 -62 L0 -88 L12 -62 L22 -22 C28 -26 35 -20 33 6 C22 -6 -22 -6 -33 6 Z" fill="url(#clothShade)" />
        <path d="M-22 -22 L-12 -62 L0 -88 L12 -62 L22 -22" fill="none" stroke={C.goldDeep} strokeWidth={2} />
        <path d="M-27 -2 Q0 -14 27 -2" fill="none" stroke={C.goldDeep} strokeWidth={3} />
        <circle cx={0} cy={-50} r={7} fill={accent} {...THIN} />
        <circle cx={0} cy={-4} r={5} fill={C.velvetLit} {...THIN} />
        {[-22, -12, 12, 22].map((x) => <circle key={x} cx={x} cy={-6 + Math.abs(x) * 0.1} r={2.5} fill={C.goldPale} />)}
      </g>
    )}
    {kind === 'queen' && (
      <g transform="translate(0 -38)">
        <path d="M-32 6 C-31 -26 31 -26 32 6 C20 -8 -20 -8 -32 6 Z" fill="#1a0e0c" />
        <path d="M0 -6 L0 -28" stroke="#c9b8a8" strokeWidth={1.5} opacity={0.5} />
        <circle cx={0} cy={-32} r={19} fill="#1a0e0c" />
        {[-10, -3, 4, 11].map((x) => <path key={x} d={`M${x} -48 Q${x + 3} -32 ${x - 1} -18`} stroke="#4a2a24" strokeWidth={1.6} fill="none" />)}
        <path d="M-9 -44 q9 -12 18 0 q-9 8 -18 0 Z" fill={accent} {...THIN} />
        <path d="M0 4 L0 20" stroke={C.gold} strokeWidth={2.5} /><circle cx={0} cy={24} r={5} fill={C.gold} {...THIN} />
      </g>
    )}
    {kind === 'warrior' && (
      <g transform="translate(0 -38)">
        <path d="M-31 6 C-35 -34 35 -34 31 6 C22 -10 -22 -10 -31 6 Z" fill="#1a0e0c" />
        <circle cx={0} cy={-38} r={17} fill="#1a0e0c" />
        <path d="M-24 -6 Q-10 -26 4 -22 M-20 -14 Q-6 -30 10 -24" stroke="#4a2a24" strokeWidth={1.6} fill="none" />
        <path d="M-31 2 C-10 8 10 8 31 2" stroke={accent} strokeWidth={7} fill="none" />
        {hair === 'long' && <path d="M17 -34 C42 -30 50 -6 44 22 C40 34 36 40 32 44" fill="none" stroke="#1a0e0c" strokeWidth={9} strokeLinecap="round" />}
        {ex.crown && <g><path d="M-28 -2 L-24 -26 L-12 -12 L0 -32 L12 -12 L24 -26 L28 -2 Z" fill={C.gold} {...OUT} /><circle cx={0} cy={-12} r={4.5} fill={C.velvetLit} {...THIN} /></g>}
      </g>
    )}
    {kind === 'sage' && (
      <g transform="translate(0 -38)">
        <path d="M-30 6 C-31 -24 31 -24 30 6 C20 -8 -20 -8 -30 6 Z" fill="#d9d2c0" {...OUT} />
        <path d="M-19 -22 C-30 -66 30 -66 19 -22 C8 -34 -8 -34 -19 -22 Z" fill="#d9d2c0" {...OUT} />
        <path d="M-14 -46 q14 -12 28 0 M-16 -35 q16 -11 32 0 M-8 -56 q8 -6 16 0" fill="none" stroke="#8d846f" strokeWidth={2} />
      </g>
    )}
  </g>
  );
};

export type PuppetProps = {kind: Kind; x: number; y: number; scale?: number; flip?: boolean; pose: Pose; cloth?: string; cloth2?: string; accent?: string; glow?: boolean; width?: number; kavach?: boolean; bowPos?: 'hand' | 'shoulder' | 'none'; mace?: boolean; staff?: boolean; skin?: string; tail?: boolean} & Look;

export const Puppet: React.FC<PuppetProps> = ({kind, x, y, scale = 1, flip, pose, cloth, cloth2, accent, glow = true, width = 1, kavach, bowPos = 'hand', mace, staff = true, skin, tail, ...ex}) => {
  const k = {
    king: {skin: C.skin, cloth: cloth ?? C.saffron, cloth2: cloth2 ?? C.velvetLit, accent: accent ?? C.teal},
    queen: {skin: C.skinPale, cloth: cloth ?? C.teal, cloth2: cloth2 ?? C.rose, accent: accent ?? C.rose},
    warrior: {skin: C.skin, cloth: cloth ?? C.tealDeep, cloth2: cloth2 ?? C.gold, accent: accent ?? C.velvetLit},
    sage: {skin: C.skinDeep, cloth: cloth ?? '#d8c8a0', cloth2: cloth2 ?? C.saffron, accent: accent ?? C.saffron},
  }[kind];
  if (skin) k.skin = skin;
  const half = kind === 'queen' ? 50 : kind === 'sage' ? 52 : 58;
  const hem = kind === 'queen' ? -20 : -50; // queen's saree reaches the feet, men's dhoti ends above the ankle
  const skirt = `M${-half} -300 C${-half - 10} -270 ${-half - 12} -240 ${-half - 14} -200 C${-half - 18} -130 ${-half - 14} -80 ${-half - 12} ${hem} Q0 ${hem + 8} ${half + 12} ${hem} C${half + 14} -80 ${half + 18} -130 ${half + 14} -200 C${half + 12} -240 ${half + 10} -270 ${half} -300 Z`;
  const torso = `M${-half + 6} -300 C${-half} -350 ${-half - 14} -396 ${-half - 16} -424 C-40 -448 40 -448 ${half + 16} -424 C${half + 14} -396 ${half} -350 ${half - 6} -300 Z`;
  const bare = kind !== 'queen';
  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -scale : scale) * width} ${scale})`}>
      {glow && <ellipse cx={0} cy={-260} rx={230} ry={330} fill="url(#backGlow)" />}
      <ellipse cx={0} cy={0} rx={110} ry={14} fill="#000" opacity={0.4} />
      {tail && <g fill="none" strokeLinecap="round"><path d="M18 -300 C130 -270 170 -380 120 -470 C108 -500 140 -512 160 -486" stroke={STK} strokeWidth={24} /><path d="M18 -300 C130 -270 170 -380 120 -470 C108 -500 140 -512 160 -486" stroke={k.skin} strokeWidth={17} /></g>}
      {/* legs and feet (men: shins show under the dhoti) */}
      {bare && [-1, 1].map((s) => (
        <g key={s}>
          <path d={`M${s * 30 - 12} ${hem - 4} C${s * 30 - 11} -30 ${s * 30 - 9} -16 ${s * 30 - 10} -8 L${s * 30 + 10} -8 C${s * 30 + 9} -16 ${s * 30 + 11} -30 ${s * 30 + 12} ${hem - 4} Z`} fill={k.skin} {...OUT} />
          <path d={`M${s * 30 - 12} ${hem - 4} C${s * 30 - 11} -30 ${s * 30 - 9} -16 ${s * 30 - 10} -8 L${s * 30 + 10} -8 C${s * 30 + 9} -16 ${s * 30 + 11} -30 ${s * 30 + 12} ${hem - 4} Z`} fill="url(#limbShade)" />
          <rect x={s * 30 - 12} y={-24} width={24} height={5} rx={2} fill={C.gold} {...THIN} />
        </g>
      ))}
      <ellipse cx={-30} cy={-4} rx={22} ry={8} fill={k.skin} {...OUT} /><ellipse cx={30} cy={-4} rx={22} ry={8} fill={k.skin} {...OUT} />
      <path d="M-40 -5 L-22 -5 M20 -5 L38 -5" stroke={STK} strokeWidth={1.5} opacity={0.5} />
      {/* lower cloth */}
      <g transform={`skewX(${pose.sway})`}>
        <path d={skirt} fill={k.cloth} {...OUT} />
        <path d={skirt} fill="url(#clothShade)" />
        {/* soft fold lines */}
        {[-34, -14, 8, 30].map((x, i) => (
          <g key={x}>
            <path d={`M${x * 0.6} -292 C${x} -220 ${x * 1.25} -130 ${x * 1.35} ${hem + 6}`} stroke="#000" strokeOpacity={0.2} strokeWidth={3} fill="none" strokeLinecap="round" />
            <path d={`M${x * 0.6 + 6} -292 C${x + 6} -220 ${x * 1.25 + 6} -130 ${x * 1.35 + 6} ${hem + 6}`} stroke="#fff" strokeOpacity={0.1} strokeWidth={4 - (i % 2)} fill="none" strokeLinecap="round" />
          </g>
        ))}
        {bare && <path d={`M-12 -292 C-26 -230 -34 -150 -40 ${hem + 4} L40 ${hem + 4} C34 -150 26 -230 12 -292 Z`} fill={k.cloth2} opacity={0.34} />}
        {/* hem band with a small dotted motif, the only pattern on the cloth */}
        <path d={`M${-half - 12} ${hem - 22} Q0 ${hem - 14} ${half + 12} ${hem - 22} L${half + 12} ${hem} Q0 ${hem + 8} ${-half - 12} ${hem} Z`} fill={k.cloth2} {...THIN} />
        {Array.from({length: 9}).map((_, i) => <circle key={i} cx={-half - 4 + i * ((half * 2 + 8) / 8)} cy={hem - 8 + (i === 4 ? 4 : Math.abs(i - 4) * -0.6)} r={2.3} fill={C.goldPale} opacity={0.85} />)}
      </g>
      {kind === 'warrior' && bowPos === 'shoulder' && <g transform="translate(0 -300)"><path d="M72 -190 C150 -80 150 40 72 150" fill="none" stroke={C.goldDeep} strokeWidth={10} strokeLinecap="round" /><path d="M72 -190 C150 -80 150 40 72 150" fill="none" stroke={INK} strokeWidth={1.5} /><line x1={72} y1={-190} x2={72} y2={150} stroke={C.cream} strokeWidth={1.5} /></g>}
      {/* upper body */}
      <g transform={`translate(0 ${-pose.bob}) rotate(${pose.lean} 0 -262)`}>
        {/* hips: a cloth piece that stays joined to the torso when it leans */}
        <path d={`M${-half - 14} -240 C${-half - 18} -270 ${-half - 10} -300 ${-half + 4} -318 L${half - 4} -318 C${half + 10} -300 ${half + 18} -270 ${half + 14} -240 Z`} fill={k.cloth} {...OUT} />
        <path d={`M${-half - 14} -240 C${-half - 18} -270 ${-half - 10} -300 ${-half + 4} -318 L${half - 4} -318 C${half + 10} -300 ${half + 18} -270 ${half + 14} -240 Z`} fill="url(#clothShade)" />
        <Arm x={-62} side={1} a={pose.armL} skin={k.skin} band={C.gold} staff={false} />
        {/* torso */}
        <path d={torso} fill={kind === 'queen' ? k.cloth : k.skin} {...OUT} />
        <path d={torso} fill="url(#clothShade)" opacity={kind === 'queen' ? 1 : 0.8} />
        {bare && kind !== 'sage' && <g fill="none" stroke={INK} strokeWidth={2.2} opacity={0.35} strokeLinecap="round"><path d="M-38 -396 Q-20 -372 -2 -388" /><path d="M38 -396 Q20 -372 2 -388" /><path d="M0 -386 L0 -322" /><path d="M-16 -352 Q0 -346 16 -352" /><path d="M-14 -332 Q0 -326 14 -332" /></g>}
        {kind === 'sage' && <g fill="none" stroke={INK} strokeWidth={2} opacity={0.3} strokeLinecap="round"><path d="M-30 -388 Q-12 -380 -4 -392" /><path d="M30 -388 Q12 -380 4 -392" /><path d="M-26 -362 Q-8 -356 -2 -366" /><path d="M26 -362 Q8 -356 2 -366" /></g>}
        {bare && <circle cx={0} cy={-312} r={2.6} fill={INK} opacity={0.45} />}
        {kind === 'king' && (
          <g>
            <path d={`M${-half - 6} -426 C-20 -400 20 -352 ${half + 4} -300 L${half - 16} -300 C10 -350 -30 -392 ${-half + 12} -434 Z`} fill={k.cloth2} {...OUT} />
            <path d={`M${-half - 6} -426 C-20 -400 20 -352 ${half + 4} -300 L${half - 16} -300 C10 -350 -30 -392 ${-half + 12} -434 Z`} fill="url(#clothShade)" />
            <path d={`M${half - 14} -300 L${half - 18} -262 M${half - 6} -300 L${half - 8} -258 M${half + 2} -300 L${half + 2} -262`} stroke={C.gold} strokeWidth={3} strokeLinecap="round" />
          </g>
        )}
        {kind === 'warrior' && (
          <g>
            <path d={`M${-half + 8} -432 C-10 -392 20 -350 ${half - 8} -306`} stroke="#f0e2c0" strokeWidth={4} fill="none" strokeLinecap="round" />
            <path d="M-36 -392 Q0 -366 36 -392" fill="none" stroke={C.gold} strokeWidth={5} /><circle cx={0} cy={-372} r={11} fill={C.velvetLit} {...THIN} /><circle cx={0} cy={-372} r={4} fill={C.goldPale} />
            <path d="M-34 -400 Q-24 -372 -14 -366 M34 -400 Q24 -372 14 -366" fill="none" stroke={C.goldDeep} strokeWidth={2.5} />
          </g>
        )}
        {kind === 'sage' && (
          <g>
            <path d={`M${-half + 8} -432 C-6 -394 16 -350 ${half - 10} -306`} stroke="#f2e8d0" strokeWidth={4} fill="none" strokeLinecap="round" />
            {Array.from({length: 11}).map((_, i) => { const t = i / 10; return <circle key={i} cx={-30 + t * 60} cy={-420 + Math.sin(t * Math.PI) * 52} r={4.2} fill="#5a3320" stroke={STK} strokeWidth={1.2} />; })}
          </g>
        )}
        {kind === 'queen' && (
          <g>
            <path d={`M${-half + 4} -430 L${half - 4} -430 L${half - 6} -352 Q0 -344 ${-half + 6} -352 Z`} fill={k.cloth2} {...OUT} />
            <path d={`M${-half + 4} -430 L${half - 4} -430 L${half - 6} -352 Q0 -344 ${-half + 6} -352 Z`} fill="url(#clothShade)" />
            <path d={`M${half + 10} -300 C${half + 14} -350 ${half + 8} -400 ${half} -428 C10 -436 -20 -400 ${-half - 4} -300 Q0 -290 ${half + 10} -300 Z`} fill={k.cloth2} {...OUT} strokeWidth={3} opacity={0.96} />
            <path d={`M${half + 10} -300 C${half + 14} -350 ${half + 8} -400 ${half} -428 C10 -436 -20 -400 ${-half - 4} -300 Q0 -290 ${half + 10} -300 Z`} fill="url(#clothShade)" />
            <path d={`M${half - 6} -420 C${half - 4} -380 ${half - 10} -340 ${half - 14} -304 M${half - 20} -418 C${half - 16} -380 ${half - 22} -340 ${half - 26} -304`} stroke="#000" strokeOpacity={0.2} strokeWidth={2.5} fill="none" />
            <path d="M-34 -420 Q0 -380 34 -420" fill="none" stroke={C.gold} strokeWidth={4} /><circle cx={0} cy={-392} r={5} fill={C.gold} {...THIN} />
          </g>
        )}
        <path d="M-32 -438 Q0 -420 32 -438" fill="none" stroke={C.gold} strokeWidth={5} />
        {kavach && (
          <g>
            <path d={`M${-half + 2} -430 C-30 -418 30 -418 ${half - 2} -430 L${half - 12} -330 Q0 -306 ${-half + 12} -330 Z`} fill={C.gold} {...OUT} />
            <path d={`M${-half + 2} -430 C-30 -418 30 -418 ${half - 2} -430 L${half - 12} -330 Q0 -306 ${-half + 12} -330 Z`} fill="url(#clothShade)" />
            <circle cx={0} cy={-376} r={21} fill={C.goldPale} {...THIN} />
            {Array.from({length: 12}).map((_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 22} y1={-376 + Math.sin(a) * 22} x2={Math.cos(a) * 31} y2={-376 + Math.sin(a) * 31} stroke={C.goldDeep} strokeWidth={3} strokeLinecap="round" />; })}
            <circle cx={0} cy={-376} r={11} fill={C.saffron} {...THIN} />
            {[-1, 1].map((sd) => <g key={sd}><circle cx={sd * 62} cy={-428} r={24} fill={C.gold} {...OUT} /><circle cx={sd * 62} cy={-428} r={12} fill={C.goldDeep} {...THIN} /></g>)}
          </g>
        )}
        {/* waist sash */}
        <path d={`M${-half + 4} -318 Q0 -308 ${half - 4} -318 L${half - 6} -298 Q0 -288 ${-half + 6} -298 Z`} fill={C.gold} {...OUT} />
        <path d={`M${-half + 4} -318 Q0 -308 ${half - 4} -318 L${half - 6} -298 Q0 -288 ${-half + 6} -298 Z`} fill="url(#clothShade)" />
        <circle cx={0} cy={-304} r={6} fill={C.velvetLit} {...THIN} />
        <Arm x={62} side={-1} a={pose.armR} skin={k.skin} band={C.gold} staff={kind === 'sage' && staff} bow={kind === 'warrior' && bowPos === 'hand'} mace={mace} />
        <g transform={`translate(0 -496) rotate(${pose.head} 0 30)`}>
          <g transform={`translate(${pose.turn * (flip ? -1 : 1) * 7} 0) skewX(${-pose.turn * (flip ? -1 : 1) * 4})`}>
          <Head kind={kind} skin={k.skin} accent={k.accent} mouth={pose.mouth} blink={pose.blink} ex={{...ex, look: (ex.look ?? 0) + pose.turn * 1.3 * (flip ? -1 : 1)}} />
          </g>
        </g>
      </g>
    </g>
  );
};
