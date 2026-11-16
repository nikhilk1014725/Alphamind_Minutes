import React from 'react';
import {OrnSpec, OrnPreset, resolveOrn, OrnBack, OrnTail, OrnLower, OrnTorso, OrnUpperArm, OrnForeArm, OrnMace, OrnBow, OrnHead} from './Ornate';

// Soft-style puppet rig (final look, owner 2026-11-13). Round shapes, no outlines, one flat shadow side, closed-eye faces by default.
// Origin = centre of the feet, up is negative. Arms and head are jointed; the hips piece keeps the body joined when it leans.
export const SP = {
  hair: '#1a1624', ink: '#2a1a24', gold: '#f2c23a', goldDk: '#d9a020', red: '#d8323a', redDk: '#a82028', white: '#fff',
  saffron: '#f08a1e', saffronDk: '#d4700e', yellow: '#f6c81c', yellowDk: '#e2ac10', blue: '#3a72e8', blueDk: '#2c5cc8',
};
export type Mood = 'calm' | 'smile' | 'joy' | 'smirk' | 'angry' | 'shout' | 'sad' | 'fear' | 'wonder' | 'grit' | 'worry';
export type Pose = {armL: [number, number]; armR: [number, number]; lean: number; head: number; turn: number};
export const POSE = {
  rest: {armL: [6, 8], armR: [6, 8]},
  namaste: {armL: [30, 128], armR: [30, 128]},
  point: {armL: [6, 8], armR: [84, 6]},
  plead: {armL: [50, 70], armR: [50, 70]},
  guard: {armL: [34, 100], armR: [22, 46]},
  fists: {armL: [20, 118], armR: [20, 118]},
  up: {armL: [8, 8], armR: [150, 10]},
  cheer: {armL: [150, 10], armR: [150, 10]},
  open: {armL: [62, 28], armR: [62, 28]},
  hug: {armL: [52, 72], armR: [60, 66]},
  draw: {armL: [90, 6], armR: [60, 152]},
  heart: {armL: [8, 8], armR: [26, 130]},
} as const;
export type PoseName = keyof typeof POSE;

export type Kind = 'laks' | 'ram' | 'sita' | 'indra' | 'indy' | 'hanu' | 'vib' | 'ravan' | 'brahma' | 'jamb';
type Spec = {
  skin: string; skinDk: string; cloth: string; clothDk: string; hem: string; sash: string; woman?: boolean;
  hair?: 'bun' | 'none'; crown?: boolean; crest?: boolean; kavach?: boolean; kundal?: boolean; vanar?: boolean; tail?: boolean; beard?: boolean; chestCloth?: string;
  weapon?: 'bow' | 'mace' | 'staff' | 'none'; brow?: number; scale?: number;
};
export const CAST: Record<Kind, Spec> = {
  laks: {skin: '#d9a066', skinDk: '#bf8550', cloth: SP.saffron, clothDk: SP.saffronDk, hem: SP.gold, sash: SP.redDk, hair: 'bun', chestCloth: SP.saffron, weapon: 'bow'},
  ram: {skin: SP.blue, skinDk: SP.blueDk, cloth: SP.yellow, clothDk: SP.yellowDk, hem: SP.gold, sash: '#c0272d', hair: 'bun', crown: true, weapon: 'bow'},
  sita: {skin: '#e8b080', skinDk: '#cf9468', cloth: SP.red, clothDk: SP.redDk, hem: SP.gold, sash: SP.gold, woman: true, hair: 'bun', scale: 0.9},
  indra: {skin: '#8a5a3a', skinDk: '#6e4428', cloth: '#2a2240', clothDk: '#1c1630', hem: SP.gold, sash: '#c0272d', hair: 'bun', kavach: true, kundal: true, weapon: 'bow', brow: 1.6},
  indy: {skin: '#8a5a3a', skinDk: '#6e4428', cloth: '#2a2240', clothDk: '#1c1630', hem: SP.gold, sash: '#c0272d', hair: 'bun', kundal: true, brow: 1.5},
  hanu: {skin: '#c8864a', skinDk: '#a86a34', cloth: '#d8402a', clothDk: '#b02a1a', hem: SP.gold, sash: SP.gold, vanar: true, tail: true, weapon: 'mace', brow: 1.3, scale: 1.05},
  vib: {skin: '#d9a066', skinDk: '#bf8550', cloth: '#f2f0ea', clothDk: '#d8d4c8', hem: SP.gold, sash: '#c9c4b8', hair: 'bun', beard: true, crown: true, scale: 0.95},
  ravan: {skin: '#7a4a32', skinDk: '#5e3622', cloth: '#6a2a4a', clothDk: '#4e1a36', hem: SP.gold, sash: SP.gold, crown: true, crest: true, brow: 1.6, scale: 1.05},
  brahma: {skin: '#e0a870', skinDk: '#c98a50', cloth: '#fbf2d0', clothDk: '#e8dcb0', hem: SP.gold, sash: SP.gold, beard: true, crown: true, scale: 0.95},
  jamb: {skin: '#7a6a5a', skinDk: '#5e5044', cloth: '#9a9aa0', clothDk: '#7a7a82', hem: SP.gold, sash: '#c9c4b8', vanar: true, beard: true, weapon: 'staff', scale: 0.9},
};

const Arm: React.FC<{x: number; side: 1 | -1; a: readonly [number, number]; skin: string; skinDk: string; band: string; chest?: boolean; o?: OrnPreset | null}> = ({x, side, a, skin, skinDk, band, o}) => (
  <g transform={`translate(${x} -540) rotate(${a[0] * side})`}>
    <path d="M-27 0 C-32 56 -27 106 -22 138 L22 138 C27 106 32 56 27 0 Z" fill={skin} />
    <path d="M7 0 C13 56 13 106 22 138 L22 138 C27 106 32 56 27 0 Z" fill={skinDk} opacity={0.45} />
    <circle cx={0} cy={4} r={31} fill={skin} /><path d="M10 -26 C26 -20 34 -4 30 14 C20 16 12 8 10 -26 Z" fill={skinDk} opacity={0.3} />
    <rect x={-29} y={52} width={58} height={15} rx={7.5} fill={band} />
    {o && <OrnUpperArm o={o} />}
    <g transform={`translate(0 134) rotate(${-a[1] * side})`}>
      <path d="M-23 0 C-25 50 -21 96 -17 120 L17 120 C21 96 25 50 23 0 Z" fill={skin} />
      <path d="M5 0 C11 50 11 96 17 120 L17 120 C21 96 25 50 23 0 Z" fill={skinDk} opacity={0.45} />
      <circle cx={0} cy={2} r={22} fill={skin} />
      <ellipse cx={0} cy={128} rx={24} ry={28} fill={skin} />
      <ellipse cx={-17} cy={116} rx={8} ry={14} fill={skin} transform="rotate(24 -17 116)" />
      <path d="M-6 132 q0 14 6 20 M6 132 q0 14 -2 20" fill="none" stroke={skinDk} strokeWidth={3} strokeLinecap="round" opacity={0.6} />
      <rect x={-23} y={90} width={46} height={12} rx={6} fill={band} />
      {o && <OrnForeArm o={o} />}
    </g>
  </g>
);

// Face: eyes (lids, irises, blink), brows and mouth per mood. fx = feature shift toward the facing side, hy = head centre.
const Face: React.FC<{mood: Mood; fx: number; hy: number; skin: string; skinDk: string; brow: number; vanar?: boolean; woman?: boolean; blink: boolean; look: number; talk: number; tear?: boolean; sweat?: boolean; f: number}> =
({mood, fx, hy, skin, skinDk, brow, vanar, woman, blink, look, talk, tear, sweat, f}) => {
  const happy = mood === 'smile' || mood === 'joy';
  const ex = [fx - 22, fx + 30];
  const wide = mood === 'fear' || mood === 'wonder', ry = wide ? 19 : mood === 'angry' || mood === 'grit' || mood === 'shout' ? 11 : mood === 'sad' || mood === 'worry' ? 12 : 14, rx = wide ? 17 : 16;
  const pup = wide ? 5 : 8.5;
  const lidSlant = mood === 'angry' || mood === 'grit' || mood === 'shout' ? 1 : mood === 'sad' || mood === 'worry' ? -1 : 0;
  const bs = 5.5 * brow, bc = vanar ? '#5a3a20' : SP.hair;
  const browPath = (i: number) => {
    const bx = ex[i], dir = i === 0 ? 1 : -1;
    if (mood === 'angry' || mood === 'grit' || mood === 'shout') return `M${bx - 22 * dir} ${hy - 36 + (i === 0 ? 8 : 0) - 0} L${bx + 20 * dir} ${hy - 22}`.replace(/.*/, i === 0 ? `M${bx - 22} ${hy - 40} L${bx + 20} ${hy - 22}` : `M${bx - 20} ${hy - 22} L${bx + 22} ${hy - 40}`);
    if (mood === 'sad' || mood === 'worry') return i === 0 ? `M${bx - 22} ${hy - 22} L${bx + 20} ${hy - 40}` : `M${bx - 20} ${hy - 40} L${bx + 22} ${hy - 22}`;
    if (wide) return `M${bx - 20} ${hy - 36} q20 -16 40 0`;
    if (mood === 'smirk') return i === 0 ? `M${bx - 20} ${hy - 26} q20 -8 40 -2` : `M${bx - 20} ${hy - 38} q20 -14 40 -2`;
    return `M${bx - 20} ${hy - 28} q20 -10 40 0`;
  };
  return (
    <g>
      {/* cheeks */}
      <ellipse cx={ex[0] - 6} cy={hy + 26} rx={14} ry={8} fill="#f08a8a" opacity={happy ? 0.45 : 0.2} /><ellipse cx={ex[1] + 8} cy={hy + 26} rx={14} ry={8} fill="#f08a8a" opacity={happy ? 0.45 : 0.2} />
      {/* eyes */}
      {[0, 1].map((i) => happy || blink ? (
        <path key={i} d={happy ? `M${ex[i] - 17} ${hy + 4} q17 -22 34 0` : `M${ex[i] - 16} ${hy - 2} q16 12 32 0`} fill="none" stroke={SP.ink} strokeWidth={6} strokeLinecap="round" />
      ) : (
        <g key={i}>
          <ellipse cx={ex[i]} cy={hy - 2} rx={rx} ry={ry} fill="#fff" />
          <circle cx={ex[i] + look * 5} cy={hy - 1 + (lidSlant === -1 ? 2 : 0)} r={pup} fill="#3a2418" />
          <circle cx={ex[i] + look * 5} cy={hy - 1 + (lidSlant === -1 ? 2 : 0)} r={pup * 0.55} fill="#120a10" />
          <circle cx={ex[i] + look * 5 - 3} cy={hy - 5} r={2.6} fill="#fff" />
          {lidSlant === 1 && <path d={i === 0 ? `M${ex[i] - rx - 3} ${hy - ry - 4} L${ex[i] + rx + 3} ${hy - 2} L${ex[i] + rx + 3} ${hy - ry - 6} Z` : `M${ex[i] + rx + 3} ${hy - ry - 4} L${ex[i] - rx - 3} ${hy - 2} L${ex[i] - rx - 3} ${hy - ry - 6} Z`} fill={skin} />}
          {lidSlant === -1 && <path d={i === 0 ? `M${ex[i] - rx - 3} ${hy - 2} L${ex[i] + rx + 3} ${hy - ry - 5} L${ex[i] - rx - 3} ${hy - ry - 5} Z` : `M${ex[i] + rx + 3} ${hy - 2} L${ex[i] - rx - 3} ${hy - ry - 5} L${ex[i] + rx + 3} ${hy - ry - 5} Z`} fill={skin} />}
          {lidSlant === 0 && !wide && <path d={`M${ex[i] - rx} ${hy - 3} q${rx} -${ry + 3} ${rx * 2} 0 L${ex[i] + rx} ${hy - ry - 6} L${ex[i] - rx} ${hy - ry - 6} Z`} fill={skin} opacity={0.0} />}
          <path d={`M${ex[i] - rx - 1} ${hy - 4} q${rx + 1} -${ry + 6} ${rx * 2 + 2} 0`} fill="none" stroke={SP.ink} strokeWidth={4.5} strokeLinecap="round" />
        </g>
      ))}
      {/* brows */}
      {[0, 1].map((i) => <path key={i} d={browPath(i)} fill="none" stroke={bc} strokeWidth={bs} strokeLinecap="round" />)}
      {/* nose */}
      <path d={`M${fx + 24} ${hy + 6} q8 18 -6 24`} fill="none" stroke={skinDk} strokeWidth={5} strokeLinecap="round" />
      {/* mouth */}
      {(talk > 0.1 || mood === 'shout') ? (
        <g><ellipse cx={fx + 4} cy={hy + 50} rx={mood === 'shout' ? 22 : 14} ry={mood === 'shout' ? 18 : 5 + talk * 10} fill="#7a1c24" />{mood === 'shout' && <><path d={`M${fx - 14} ${hy + 40} q18 8 36 0 l-2 8 q-16 6 -32 0 Z`} fill="#fff" /><ellipse cx={fx + 4} cy={hy + 60} rx={12} ry={7} fill="#f08a8a" /></>}</g>
      ) : mood === 'joy' ? <g><path d={`M${fx - 22} ${hy + 40} q26 6 52 0 q-4 28 -26 28 q-22 0 -26 -28 Z`} fill="#7a1c24" /><path d={`M${fx - 20} ${hy + 41} q24 6 48 0 l-2 8 q-22 5 -44 0 Z`} fill="#fff" /></g>
      : mood === 'smile' ? <path d={`M${fx - 20} ${hy + 40} q22 24 44 0`} fill="none" stroke="#9a3a30" strokeWidth={6} strokeLinecap="round" />
      : mood === 'smirk' ? <path d={`M${fx - 14} ${hy + 50} q14 6 30 -8`} fill="none" stroke="#9a3a30" strokeWidth={6} strokeLinecap="round" />
      : mood === 'angry' ? <path d={`M${fx - 16} ${hy + 54} q18 -14 36 0`} fill="none" stroke="#7a2a28" strokeWidth={6} strokeLinecap="round" />
      : mood === 'grit' ? <g><rect x={fx - 20} y={hy + 42} width={42} height={14} rx={6} fill="#fff" /><path d={`M${fx - 20} ${hy + 49} h42 M${fx - 7} ${hy + 42} v14 M${fx + 7} ${hy + 42} v14`} stroke="#9a8a8a" strokeWidth={2} /></g>
      : mood === 'sad' || mood === 'worry' ? <path d={`M${fx - 14} ${hy + 54} q15 -12 30 0`} fill="none" stroke="#8a3a30" strokeWidth={6} strokeLinecap="round" />
      : mood === 'fear' ? <g><path d={`M${fx - 16} ${hy + 46} q4 -6 8 0 q4 -6 8 0 q4 -6 8 0 q4 -6 8 0 l-2 14 q-14 8 -28 0 Z`} fill="#7a1c24" /></g>
      : mood === 'wonder' ? <ellipse cx={fx + 4} cy={hy + 50} rx={9} ry={12} fill="#7a1c24" />
      : <path d={`M${fx - 12} ${hy + 46} q14 10 28 0`} fill="none" stroke={woman ? '#c8504a' : '#9a3a30'} strokeWidth={5.5} strokeLinecap="round" />}
      {tear && <path d={`M${ex[0] - 8} ${hy + 14} q-9 20 0 28 q9 -8 0 -28 Z`} fill="#bfe4ff" />}
      {sweat && <path d={`M${ex[1] + 26} ${hy - 38} q-9 16 0 24 q9 -8 0 -24 Z`} fill="#bfe4ff" />}
    </g>
  );
};

export const SoftPuppet: React.FC<{kind: Kind; x: number; y: number; s?: number; dir?: 1 | -1; pose?: PoseName | Partial<Pose>; poseTo?: PoseName; k?: number;
  lean?: number; head?: number; turn?: number; mood?: Mood; open?: boolean; talk?: number; f?: number; rot?: number; sil?: boolean; seed?: number; tear?: boolean; sweat?: boolean; look?: number; gaze?: boolean; cloth?: string; skin?: string; orn?: OrnSpec}> =
({orn, cloth: clothO, skin: skinO, kind, x, y, s = 1, dir = 1, pose = 'rest', poseTo, k = 0, lean = 0, head = 0, turn = 0, mood = 'calm', open = false, talk = 0, f = 0, rot = 0, sil, seed = 1, tear, sweat, look = 0, gaze}) => {
  const c0 = CAST[kind];
  const c = {...c0, ...(clothO ? {cloth: clothO, clothDk: clothO} : {}), ...(skinO ? {skin: skinO, skinDk: skinO} : {})};
  const base = typeof pose === 'string' ? POSE[pose] : {...POSE.rest, ...pose};
  const to = poseTo ? POSE[poseTo] : base;
  const mix = (a: readonly [number, number], b: readonly [number, number]): [number, number] => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const t = f / 30 + seed * 1.7;
  const br = Math.sin(t * 2.1);
  const aL = mix(base.armL, to.armL), aR = mix(base.armR, to.armR);
  const L: [number, number] = [aL[0] + br * 1.8 + Math.sin(t * 0.9) * 2, aL[1] + Math.sin(t * 1.3) * 3];
  const R: [number, number] = [aR[0] - br * 1.8 + Math.sin(t * 0.8 + 1) * 2, aR[1] + Math.sin(t * 1.1) * 3];
  const bob = br * 3, sway = Math.sin(t * 0.8) * 1.1;
  const sc = s * (c.scale ?? 1);
  const hy = c.woman ? -628 : -650;
  const fx = gaze ? 0 : dir * 12 + turn * 14;
  const sk = sil ? '#241420' : c.skin, skD = sil ? '#241420' : c.skinDk;
  const cl = sil ? '#241420' : c.cloth, clD = sil ? '#241420' : c.clothDk;
  const blink = (f + seed * 37) % 110 < 4;
  const moodX: Mood = mood;
  const o = !sil && orn ? resolveOrn(orn, kind) : null;   // ornate skin: null = off, old shots draw exactly as before
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc * dir} ${sc})`}>
      <ellipse cx={0} cy={6} rx={150} ry={22} fill="#1f6a34" opacity={sil ? 0.2 : 0.28} />
      {o && <OrnBack o={o} hy={hy} lean={lean} head={head} bob={bob} />}
      {c.tail && <path d="M30 -300 C150 -280 200 -400 150 -520 C140 -548 168 -556 186 -532" fill="none" stroke={sk} strokeWidth={22} strokeLinecap="round" />}
      {o && c.tail && <OrnTail o={o} />}
      <g transform={`rotate(${sway} 0 0)`}>
        {/* lower cloth */}
        {c.woman ? (
          <g>
            <path d="M-72 -330 C-100 -200 -150 -90 -156 -8 L156 -8 C150 -90 100 -200 72 -330 Z" fill={cl} />
            <path d="M40 -330 C60 -200 110 -90 156 -8 L90 -8 C70 -100 40 -200 20 -330 Z" fill={clD} opacity={0.55} />
            {!sil && Array.from({length: 22}).map((_, i) => <circle key={i} cx={-110 + (i % 6) * 44 + (Math.floor(i / 6) % 2) * 20} cy={-60 - Math.floor(i / 6) * 70} r={4.5} fill={c.hem} />)}
            <rect x={-157} y={-26} width={314} height={22} rx={8} fill={sil ? '#241420' : c.hem} opacity={0.9} />
            {o && <OrnLower o={o} woman skinDk={skD} />}
          </g>
        ) : (
          <g>
            <path d="M-80 -330 C-110 -230 -118 -120 -92 -46 L-8 -46 L0 -150 L8 -46 L92 -46 C118 -120 110 -230 80 -330 Z" fill={cl} />
            <path d="M30 -330 C70 -250 80 -140 92 -46 L40 -46 C30 -140 20 -240 10 -330 Z" fill={clD} opacity={0.7} />
            <rect x={-96} y={-70} width={192} height={18} rx={9} fill={sil ? '#241420' : c.hem} opacity={0.85} />
            {!sil && <g fill="none" stroke={clD} strokeWidth={5} strokeLinecap="round" opacity={0.7}><path d="M-50 -320 C-62 -240 -64 -150 -56 -56" /><path d="M-8 -320 C-14 -240 -10 -150 -6 -70" /><path d="M40 -320 C52 -240 58 -150 70 -56" /></g>}
            <ellipse cx={-48} cy={-20} rx={40} ry={18} fill={sk} /><ellipse cx={50} cy={-20} rx={40} ry={18} fill={sk} />{!sil && [-68, -52, -36, 34, 50, 66].map((tx) => <circle key={tx} cx={tx} cy={-10} r={4} fill={skD} opacity={0.55} />)}<rect x={-82} y={-30} width={68} height={7} rx={3.5} fill={SP.gold} opacity={0.8} /><rect x={16} y={-30} width={68} height={7} rx={3.5} fill={SP.gold} opacity={0.8} />
            {o && <OrnLower o={o} skinDk={skD} />}
          </g>
        )}
        {/* upper body (leans about the waist; the hip piece keeps it joined) */}
        <g transform={`translate(0 ${-bob}) rotate(${lean} 0 -300)`}>
          <path d="M-84 -300 C-96 -330 -80 -352 -70 -356 L70 -356 C80 -352 96 -330 84 -300 Z" fill={cl} />
          <path d={c.woman ? 'M-56 -330 C-62 -420 -74 -490 -70 -520 C-40 -548 40 -548 70 -520 C74 -490 62 -420 56 -330 Z' : 'M-62 -330 C-72 -420 -92 -500 -86 -540 C-50 -574 50 -574 86 -540 C92 -500 72 -420 62 -330 Z'} fill={sk} />
          <path d={c.woman ? 'M20 -330 L30 -540 C50 -536 62 -526 70 -520 L62 -330 Z' : 'M26 -330 L40 -570 C64 -566 78 -556 86 -540 L70 -330 Z'} fill={skD} opacity={0.5} />
          {c.chestCloth && !sil && <><path d="M-84 -535 L-30 -560 L96 -330 L40 -330 Z" fill={c.chestCloth} /><path d="M-84 -535 L-70 -548 L-14 -552 L-40 -540 Z" fill="#f4b04a" /></>}
          {c.woman && !sil && <><path d="M-70 -520 C-30 -540 40 -540 70 -520 L70 -420 C20 -440 -30 -440 -70 -420 Z" fill={cl} /><path d="M-66 -522 L40 -330 L100 -330 L8 -540 Z" fill={clD} /></>}
          {kind === 'ram' && !sil && <path d="M-60 -540 C-30 -420 30 -420 60 -540" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" />}
          {c.kavach && !sil && <g><path d="M-76 -548 C-40 -572 40 -572 76 -548 L64 -380 C20 -360 -20 -360 -64 -380 Z" fill={SP.gold} /><circle cx={0} cy={-470} r={30} fill="#fff4c0" /><circle cx={0} cy={-470} r={16} fill={SP.saffron} />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <line key={i} x1={Math.cos(i * 0.785) * 34} y1={-470 + Math.sin(i * 0.785) * 34} x2={Math.cos(i * 0.785) * 46} y2={-470 + Math.sin(i * 0.785) * 46} stroke={SP.goldDk} strokeWidth={5} strokeLinecap="round" />)}</g>}
          {!sil && !c.woman && <path d="M-52 -540 C-36 -470 36 -470 52 -540" fill="none" stroke={SP.gold} strokeWidth={6} strokeLinecap="round" strokeDasharray="2 10" />}
          {!sil && !c.woman && <g fill="none" stroke={skD} strokeWidth={4} strokeLinecap="round" opacity={0.55}><path d="M-4 -520 q-30 -6 -44 24 M4 -520 q30 -6 44 24" /><path d="M0 -470 V-380" /><path d="M-22 -430 q22 8 44 0 M-20 -396 q20 8 40 0" /></g>}
          {!sil && <path d="M-34 -496 q34 22 68 0" fill="none" stroke={skD} strokeWidth={4} strokeLinecap="round" opacity={0.5} />}
          {!c.woman && <g><rect x={-86} y={-346} width={172} height={34} rx={15} fill={sil ? '#241420' : c.sash} /><circle cx={0} cy={-329} r={16} fill={sil ? '#241420' : SP.gold} /></g>}
          {c.woman && <rect x={-64} y={-345} width={128} height={20} rx={8} fill={sil ? '#241420' : c.sash} />}
          {o && <OrnTorso o={o} woman={c.woman} kavach={c.kavach} chest={!!c.chestCloth} skinDk={skD} />}
          <Arm x={-84} side={1} a={L} skin={sk} skinDk={skD} band={sil ? '#241420' : SP.gold} o={o} />
          {/* weapon rides on the right arm */}
          <g transform={`translate(84 -540) rotate(${R[0] * -1})`}>
            <g transform={`translate(0 134) rotate(${R[1]})`}>
              {c.weapon === 'bow' && <g transform={`translate(0 126) rotate(${R[0] - R[1]})`}><path d="M0 -190 C-86 -80 -86 80 0 190" fill="none" stroke={sil ? '#241420' : '#c9a070'} strokeWidth={10} strokeLinecap="round" /><line x1={0} y1={-190} x2={0} y2={190} stroke="#f2e2c0" strokeWidth={3} opacity={0.8} />{o && <OrnBow o={o} />}</g>}
              {c.weapon === 'mace' && <g transform={`translate(0 126) rotate(${R[0] - R[1] + 8})`}><rect x={-7} y={-40} width={14} height={190} rx={7} fill={SP.goldDk} /><circle cx={0} cy={-64} r={44} fill={SP.gold} /><circle cx={-12} cy={-76} r={12} fill="#fff" opacity={0.3} />{o && <OrnMace o={o} />}</g>}
              {c.weapon === 'staff' && <g transform={`translate(0 126) rotate(${R[0] - R[1]})`}><rect x={-6} y={-150} width={12} height={330} rx={6} fill="#b8895a" /><circle cx={0} cy={-156} r={14} fill={SP.gold} /></g>}
            </g>
          </g>
          <Arm x={84} side={-1} a={R} skin={sk} skinDk={skD} band={sil ? '#241420' : SP.gold} o={o} />
          {/* neck + head */}
          <g transform={`translate(0 ${-bob * 0.3}) rotate(${head} 0 ${hy + 70})`}>
            <rect x={-20} y={hy + 40} width={40} height={c.woman ? 84 : 66} rx={14} fill={skD} />
            {c.hair !== 'none' && !c.vanar && <g><path d={`M-52 ${hy - 40} C-98 ${hy + 20} -96 ${hy + 120} -74 ${hy + 168} C-60 ${hy + 150} -50 ${hy + 100} -40 ${hy + 60} Z`} fill={sil ? '#241420' : SP.hair} />{!sil && <path d={`M-84 ${hy + 20} C-90 ${hy + 80} -80 ${hy + 130} -72 ${hy + 156}`} fill="none" stroke="#3a3250" strokeWidth={5} strokeLinecap="round" opacity={0.7} />}</g>}
            <path d={`M-58 ${hy - 6} C-62 ${hy - 76} 62 ${hy - 76} 58 ${hy - 6} C58 ${hy + 40} 30 ${hy + 76} 0 ${hy + 76} C-30 ${hy + 76} -58 ${hy + 40} -58 ${hy - 6} Z`} fill={sk} />
            <path d={`M30 ${hy - 56} C62 ${hy - 40} 62 ${hy + 20} 40 ${hy + 56} C30 ${hy + 70} 18 ${hy + 74} 8 ${hy + 76} C34 ${hy + 40} 40 ${hy - 10} 30 ${hy - 56} Z`} fill={skD} opacity={0.32} />
            {c.vanar && !sil && <><ellipse cx={fx * 0.6} cy={hy + 34} rx={34} ry={28} fill="#f0c898" />{[-1, 1].map((q) => <path key={q} d={`M${q * 54} ${hy - 4} L${q * 86} ${hy - 50} L${q * 66} ${hy + 20} Z`} fill={sk} />)}</>}
            {!c.vanar && <ellipse cx={-56} cy={hy + 6} rx={11} ry={17} fill={sk} />}
            {c.kundal && !sil ? <circle cx={-60} cy={hy + 34} r={16} fill={SP.gold} /> : !sil && !c.vanar && <circle cx={-58} cy={hy + 30} r={7} fill={SP.gold} />}
            {!sil && <Face mood={moodX} fx={fx} hy={hy} skin={sk} skinDk={skD} brow={c.brow ?? 1} vanar={c.vanar} woman={c.woman} blink={blink} look={look} talk={talk} tear={tear} sweat={sweat} f={f} />}
            {!sil && <circle cx={fx + 6} cy={hy - 44} r={6} fill={SP.red} />}
            {!sil && c.beard && <path d={`M${-44} ${hy + 40} C-40 ${hy + 130} 40 ${hy + 130} 44 ${hy + 40} C24 ${hy + 70} -24 ${hy + 70} -44 ${hy + 40} Z`} fill={kind === 'vib' || kind === 'brahma' || kind === 'jamb' ? '#e8e4dc' : SP.hair} />}
            {/* hair top / crown / bun */}
            {c.crown ? (
              <g><path d={`M-62 ${hy - 20} C-60 ${hy - 90} 60 ${hy - 90} 62 ${hy - 20} C30 ${hy - 50} -30 ${hy - 50} -62 ${hy - 20} Z`} fill={sil ? '#241420' : SP.hair} />
                <path d={`M-52 ${hy - 50} L-32 ${hy - 148} L0 ${hy - 208} L32 ${hy - 148} L52 ${hy - 50} Z`} fill={sil ? '#241420' : SP.gold} />
                {c.crest && !sil && [-46, -24, 24, 46].map((q) => <path key={q} d={`M${q - 10} ${hy - 76} L${q * 1.3} ${hy - 160} L${q + 10} ${hy - 76} Z`} fill={SP.gold} />)}
                {!sil && <circle cx={0} cy={hy - 100} r={10} fill={SP.red} />}</g>
            ) : c.vanar ? (
              <g><path d={`M-62 ${hy - 16} C-60 ${hy - 90} 60 ${hy - 90} 62 ${hy - 16} C30 ${hy - 46} -30 ${hy - 46} -62 ${hy - 16} Z`} fill={sil ? '#241420' : sk === '#7a6a5a' ? '#bfb8b0' : '#6a3a1a'} /></g>
            ) : (
              <g><path d={`M-62 ${hy - 14} C-60 ${hy - 86} 62 ${hy - 86} 62 ${hy - 14} C30 ${hy - 44} -30 ${hy - 44} -62 ${hy - 14} Z`} fill={sil ? '#241420' : SP.hair} />
                <circle cx={c.woman ? -10 : 0} cy={hy - 100} r={38} fill={sil ? '#241420' : SP.hair} />
                {!sil && <><path d={`M-62 ${hy - 40} L-10 ${hy - 56} L40 ${hy - 40}`} fill="none" stroke={SP.gold} strokeWidth={6} strokeLinecap="round" />{[-40, -18, 6, 28].map((q) => <circle key={q} cx={q} cy={hy - 50} r={5} fill="#fff" />)}</>}</g>
            )}
            {o && <OrnHead o={o} hy={hy} crown={c.crown} crest={c.crest} vanar={c.vanar} plainBun={!c.crown && !c.vanar} woman={c.woman} kundal={c.kundal} skin={sk} />}
          </g>
        </g>
      </g>
    </g>
  );
};
