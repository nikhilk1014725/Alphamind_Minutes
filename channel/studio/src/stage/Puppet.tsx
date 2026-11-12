import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {useAudioData, visualizeAudio} from '@remotion/media-utils';
import {C} from './theme';

// Jointed leather-puppet rig. Origin = centre of the feet, up is negative y. Own designs: king, queen, sage.
export type Kind = 'king' | 'queen' | 'sage' | 'warrior';
export type Pose = {
  armL: [number, number]; // [shoulder, elbow] degrees, 0 = hanging down, positive = swing outward
  armR: [number, number];
  head: number;           // head tilt degrees
  lean: number;           // upper body lean degrees
  mouth: number;          // 0 closed .. 1 wide open
  blink: number;          // 0 open .. 1 shut
  sway: number;           // skirt/dhoti sway degrees
};

export const REST: Pose = {armL: [8, 6], armR: [8, 6], head: 0, lean: 0, mouth: 0, blink: 0, sway: 0};

// Idle life: breathing, small arm drift, blinks. frame in frames, seed per character.
export const idle = (frame: number, seed: number, base: Partial<Pose> = {}): Pose => {
  const t = frame / 30 + seed * 1.7;
  const breathe = Math.sin(t * 1.9) * 1.2;
  const blinkCycle = (frame + seed * 37) % 110;
  const blink = blinkCycle < 5 ? Math.sin((blinkCycle / 5) * Math.PI) : 0;
  const b = {...REST, ...base};
  return {
    armL: [b.armL[0] + breathe * 1.5, b.armL[1] + Math.sin(t * 1.3) * 2],
    armR: [b.armR[0] - breathe * 1.5, b.armR[1] + Math.sin(t * 1.1 + 1) * 2],
    head: b.head + Math.sin(t * 0.8) * 1.2,
    lean: b.lean + breathe * 0.4,
    mouth: b.mouth,
    blink: Math.max(b.blink, blink),
    sway: b.sway + Math.sin(t * 1.2) * 1.2,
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
} as const;

const OUT = {stroke: C.ink, strokeWidth: 4, strokeLinejoin: 'round' as const};

const Arm: React.FC<{x: number; side: 1 | -1; a: [number, number]; skin: string; band: string; staff?: boolean; bow?: boolean}> = ({x, side, a, skin, band, staff, bow}) => (
  <g transform={`translate(${x} -428) rotate(${a[0] * side})`}>
    <rect x={-10} y={-4} width={20} height={96} rx={10} fill={skin} {...OUT} />
    <rect x={-10} y={-4} width={20} height={96} rx={10} fill="url(#perf)" />
    <g transform={`translate(0 90) rotate(${-a[1] * side})`}>
      <rect x={-9} y={-4} width={18} height={86} rx={9} fill={skin} {...OUT} />
      <rect x={-9} y={56} width={18} height={9} fill={band} {...OUT} strokeWidth={2.5} />
      <ellipse cx={0} cy={92} rx={12} ry={16} fill={skin} {...OUT} />
      {bow && <g><path d="M0 -118 C-60 -40 -60 40 0 118" fill="none" stroke={C.goldDeep} strokeWidth={9} strokeLinecap="round" /><path d="M0 -118 C-60 -40 -60 40 0 118" fill="none" stroke={C.ink} strokeWidth={2} /><line x1={0} y1={-118} x2={0} y2={118} stroke={C.cream} strokeWidth={2} /></g>}
      {staff && <g><line x1={0} y1={-120} x2={0} y2={150} stroke={C.goldDeep} strokeWidth={9} strokeLinecap="round" /><line x1={0} y1={-120} x2={0} y2={150} stroke={C.ink} strokeWidth={2} /><circle cx={0} cy={-124} r={11} fill={C.gold} {...OUT} strokeWidth={3} /></g>}
    </g>
  </g>
);

const Head: React.FC<{kind: Kind; skin: string; accent: string; mouth: number; blink: number}> = ({kind, skin, accent, mouth, blink}) => (
  <g>
    {/* back hair / crown base */}
    {kind === 'queen' && <path d="M-34 -10 C-52 40 -48 130 -26 190 L26 190 C48 130 52 40 34 -10 Z" fill={C.ink} transform="translate(0 -40)" />}
    <rect x={-9} y={28} width={18} height={26} fill={skin} {...OUT} />
    <ellipse cx={-33} cy={-2} rx={7} ry={12} fill={skin} {...OUT} strokeWidth={3} />
    <ellipse cx={33} cy={-2} rx={7} ry={12} fill={skin} {...OUT} strokeWidth={3} />
    <path d="M-30 -14 C-32 28 -16 48 0 52 C16 48 32 28 30 -14 C30 -42 -30 -42 -30 -14 Z" fill={skin} {...OUT} />
    {/* eyes */}
    {[-1, 1].map((s) => (
      <g key={s} transform={`translate(${s * 13} -4) scale(1 ${1 - blink * 0.92})`}>
        <path d="M-10 0 Q0 -9 10 0 Q0 7 -10 0 Z" fill="#f6e7c8" stroke={C.ink} strokeWidth={2.5} />
        <circle cx={s * 1} cy={0} r={3.6} fill={C.ink} />
        <path d={`M-12 -9 Q0 -${kind === 'sage' ? 13 : 16} 12 -9`} stroke={C.ink} strokeWidth={3} fill="none" transform={`translate(0 ${blink * 3})`} />
      </g>
    ))}
    <path d="M-2 8 Q-6 20 0 22 Q6 20 3 8" fill="none" stroke={C.ink} strokeWidth={2.5} />
    {/* mouth */}
    {mouth < 0.08 ? <path d="M-9 33 Q0 38 9 33" stroke={C.ink} strokeWidth={3} fill="none" /> : <ellipse cx={0} cy={34} rx={8 + mouth * 2} ry={2 + mouth * 7} fill="#4a0f10" stroke={C.ink} strokeWidth={2.5} />}
    <circle cx={0} cy={-22} r={3.2} fill={C.velvetLit} />
    {kind === 'king' && <path d="M-13 28 Q0 22 13 28" stroke={C.ink} strokeWidth={4} fill="none" />}
    {kind === 'warrior' && <g><path d="M-11 27 Q0 22 11 27" stroke={C.ink} strokeWidth={3} fill="none" /><circle cx={-33} cy={14} r={9} fill={C.gold} stroke={C.ink} strokeWidth={3} /><circle cx={33} cy={14} r={9} fill={C.gold} stroke={C.ink} strokeWidth={3} /><circle cx={-33} cy={14} r={3.5} fill={C.flameCore} /><circle cx={33} cy={14} r={3.5} fill={C.flameCore} /></g>}
    {kind === 'sage' && <path d="M-26 20 C-30 70 -12 96 0 100 C12 96 30 70 26 20 C16 40 -16 40 -26 20 Z" fill="#efe4cc" {...OUT} />}
    {/* headgear */}
    {kind === 'king' && (
      <g transform="translate(0 -38)">
        <path d="M-34 4 L-30 -22 L-18 -8 L-8 -34 L0 -14 L8 -34 L18 -8 L30 -22 L34 4 Z" fill={C.gold} {...OUT} />
        <path d="M-22 -22 L-12 -62 L0 -86 L12 -62 L22 -22 Z" fill={C.gold} {...OUT} />
        <path d="M-22 -22 L-12 -62 L0 -86 L12 -62 L22 -22 Z" fill="url(#perf)" />
        <circle cx={0} cy={-52} r={7} fill={accent} {...OUT} strokeWidth={2.5} />
        <circle cx={0} cy={-2} r={5} fill={C.velvetLit} {...OUT} strokeWidth={2.5} />
      </g>
    )}
    {kind === 'queen' && (
      <g transform="translate(0 -38)">
        <path d="M-32 6 C-30 -26 30 -26 32 6 C20 -6 -20 -6 -32 6 Z" fill={C.ink} />
        <circle cx={0} cy={-30} r={20} fill={C.ink} />
        <path d="M-6 -42 q6 -12 12 0 q-6 8 -12 0 Z" fill={accent} {...OUT} strokeWidth={2.5} />
        <path d="M0 4 L0 22" stroke={C.gold} strokeWidth={3} /><circle cx={0} cy={26} r={5} fill={C.gold} {...OUT} strokeWidth={2.5} />
      </g>
    )}
    {kind === 'warrior' && (
      <g transform="translate(0 -38)">
        <path d="M-31 6 C-34 -34 34 -34 31 6 C22 -10 -22 -10 -31 6 Z" fill={C.ink} />
        <circle cx={0} cy={-38} r={17} fill={C.ink} stroke={C.ink} strokeWidth={3} />
        <path d="M-31 2 L31 2" stroke={accent} strokeWidth={7} />
      </g>
    )}
    {kind === 'sage' && (
      <g transform="translate(0 -38)">
        <path d="M-30 4 C-30 -26 30 -26 30 4 C20 -8 -20 -8 -30 4 Z" fill="#cfc7b4" {...OUT} />
        <path d="M-18 -24 C-26 -62 26 -62 18 -24 C8 -34 -8 -34 -18 -24 Z" fill="#cfc7b4" {...OUT} />
        <path d="M-12 -44 q12 -10 24 0 M-14 -34 q14 -10 28 0" fill="none" stroke={C.ink} strokeWidth={2.5} />
      </g>
    )}
  </g>
);

export type PuppetProps = {kind: Kind; x: number; y: number; scale?: number; flip?: boolean; pose: Pose; cloth?: string; cloth2?: string; accent?: string; glow?: boolean};

export const Puppet: React.FC<PuppetProps> = ({kind, x, y, scale = 1, flip, pose, cloth, cloth2, accent, glow = true}) => {
  const k = {
    king: {skin: C.skin, cloth: cloth ?? C.saffron, cloth2: cloth2 ?? C.velvetLit, accent: accent ?? C.teal},
    queen: {skin: C.skinPale, cloth: cloth ?? C.teal, cloth2: cloth2 ?? C.rose, accent: accent ?? C.rose},
    warrior: {skin: C.skin, cloth: cloth ?? C.tealDeep, cloth2: cloth2 ?? C.gold, accent: accent ?? C.velvetLit},
    sage: {skin: C.skinDeep, cloth: cloth ?? '#d8c8a0', cloth2: cloth2 ?? C.saffron, accent: accent ?? C.saffron},
  }[kind];
  const half = kind === 'queen' ? 52 : 60;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      {glow && <ellipse cx={0} cy={-260} rx={230} ry={330} fill="url(#backGlow)" />}
      <ellipse cx={0} cy={0} rx={120} ry={16} fill="#000" opacity={0.45} />
      {/* lower body */}
      <g transform={`skewX(${pose.sway})`}>
        <path d={`M${-half} -300 L${half} -300 C${half + 18} -180 ${half + 22} -90 ${half + 14} -26 L${-half - 14} -26 C${-half - 22} -90 ${-half - 18} -180 ${-half} -300 Z`} fill={k.cloth} {...OUT} />
        <path d={`M${-half} -300 L${half} -300 C${half + 18} -180 ${half + 22} -90 ${half + 14} -26 L${-half - 14} -26 C${-half - 22} -90 ${-half - 18} -180 ${-half} -300 Z`} fill="url(#weave)" />
        <path d={`M${-half - 14} -26 L${half + 14} -26 L${half + 12} -8 L${-half - 12} -8 Z`} fill={k.cloth2} {...OUT} />
        <path d="M-8 -300 C-14 -200 -10 -100 -12 -30" stroke={C.ink} strokeWidth={2.5} fill="none" opacity={0.6} />
        <ellipse cx={-34} cy={-4} rx={26} ry={9} fill={k.skin} {...OUT} /><ellipse cx={34} cy={-4} rx={26} ry={9} fill={k.skin} {...OUT} />
      </g>
      {/* upper body */}
      <g transform={`rotate(${pose.lean} 0 -300)`}>
        <Arm x={flip ? 62 : -62} side={1} a={pose.armL} skin={k.skin} band={C.gold} staff={kind === 'sage' && false} />
        {/* torso */}
        <path d={`M${-half - 6} -300 L${-half - 8} -420 C-40 -442 40 -442 ${half + 8} -420 L${half + 6} -300 Z`} fill={kind === 'queen' ? k.cloth : k.skin} {...OUT} />
        <path d={`M${-half - 6} -300 L${-half - 8} -420 C-40 -442 40 -442 ${half + 8} -420 L${half + 6} -300 Z`} fill="url(#perf)" />
        {kind === 'king' && <path d={`M${-half - 4} -418 L${half - 10} -300 L${half + 6} -300 L${-half + 14} -430 Z`} fill={k.cloth2} {...OUT} strokeWidth={3} />}
        {kind === 'warrior' && <g><path d={`M${-half - 6} -300 L${-half - 8} -420 C-40 -442 40 -442 ${half + 8} -420 L${half + 6} -300 Z`} fill={C.gold} {...OUT} /><path d={`M${-half - 6} -300 L${-half - 8} -420 C-40 -442 40 -442 ${half + 8} -420 L${half + 6} -300 Z`} fill="url(#weave)" /><circle cx={0} cy={-372} r={17} fill={C.velvetLit} stroke={C.ink} strokeWidth={3} /></g>}
        {kind === 'sage' && <path d={`M${-half + 6} -428 L${half - 6} -304`} stroke="#efe4cc" strokeWidth={7} strokeLinecap="round" />}
        {kind === 'queen' && <path d={`M${half + 6} -300 L${half + 8} -420 C20 -430 -30 -400 ${-half - 4} -300 Z`} fill={k.cloth2} {...OUT} strokeWidth={3} opacity={0.95} />}
        <path d="M-34 -436 Q0 -392 34 -436" fill="none" stroke={C.gold} strokeWidth={7} /><path d="M-26 -436 Q0 -408 26 -436" fill="none" stroke={C.goldPale} strokeWidth={4} />
        <rect x={-half - 6} y={-318} width={half * 2 + 12} height={16} fill={C.gold} {...OUT} strokeWidth={3} />
        <Arm x={flip ? -62 : 62} side={-1} a={pose.armR} skin={k.skin} band={C.gold} staff={kind === 'sage'} bow={kind === 'warrior'} />
        <g transform={`translate(0 -496) rotate(${pose.head} 0 30)`}>
          <Head kind={kind} skin={k.skin} accent={k.accent} mouth={pose.mouth} blink={pose.blink} />
        </g>
      </g>
    </g>
  );
};
