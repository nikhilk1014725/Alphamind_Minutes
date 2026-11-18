import React, {useId} from 'react';
import {Cap, Crown, Dots, Ring, Shp, MannPal, MannSt, V2, ell, ik, pd, poseJoints} from './Mannequin';

// Ravana, built on the Mannequin kit (soft/Mannequin.tsx: Cap, Shp, Ring, Dots, Crown, ik, poseJoints). Own design, opt-in.
// Front-facing body, main head in profile with kohl eyes and a moustache, nine small heads in an arc behind it (each in profile
// with its own crown), ten arms in two fans of five (trident, bow, sword, round shield, mace | spear, discus, axe, noose, conch).
// Units: feet at (0, 0), body centred on x = 0. Main head centre about (0, -515). Tallest crown about y -790 at s = 1.
// Nothing else imports this file except the Ravana test compositions (soft/RavanaTest.tsx). Mannequin.tsx only gained an `export` on `ik`.

export type RavMood = 'calm' | 'angry' | 'laugh' | 'sad' | 'stern' | 'smirk' | 'shout';
export type ObjKind = 'trident' | 'bow' | 'sword' | 'shield' | 'mace' | 'spear' | 'discus' | 'axe' | 'noose' | 'conch';

// Palettes. Plum = the dark variant (dhoti in plum). Sil = every colour the same (silhouette for dread scenes).
export const RAVANA_PAL: MannPal = {
  fur: '#b65a2c', furDk: '#8a3f1f', face: '#c9733d', faceDk: '#9c4d24', ink: '#1d141a',
  cloth: '#2d7a46', clothDk: '#1f5a33', gold: '#f2bd3c', goldDk: '#b8851f',
  red: '#c4262e', green: '#2d7a46', white: '#fbf1d6', rim: '#ffd7a0', glow: '#ff9a4a', leaf: '#3f8a4a', bark: '#6b4426',
};
export const RAVANA_PLUM: Partial<MannPal> = {cloth: '#6a1f52', clothDk: '#4a1438', green: '#6a1f52'};
const SIL_C = '#17111a';
export const RAVANA_SIL: MannPal = {
  fur: SIL_C, furDk: SIL_C, face: SIL_C, faceDk: SIL_C, ink: SIL_C, cloth: SIL_C, clothDk: SIL_C, gold: SIL_C, goldDk: SIL_C,
  red: SIL_C, green: SIL_C, white: SIL_C, rim: SIL_C, glow: SIL_C, leaf: SIL_C, bark: SIL_C,
};

const UA = 150, FA = 140;   // long arms for the fan (upper arm, forearm)
const lerp = (a: V2, b: V2, t: number): V2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const polar = (c: V2, r: number, deg: number): V2 => [c[0] + r * Math.cos((deg * Math.PI) / 180), c[1] + r * Math.sin((deg * Math.PI) / 180)];
const starPath = (c: V2, r1: number, r2: number, n: number): string =>
  pd(Array.from({length: 2 * n}, (_, i) => polar(c, i % 2 ? r2 : r1, (i * 180) / n - 90))) + ' Z';

// Tapered limb (quality bar tip 1): wide end at a, narrow end at b, round joints, and a darker shade strip on one side for volume.
const Limb: React.FC<{a: V2; b: V2; wa: number; wb: number; c: string; shade: string; st: MannSt}> = ({a, b, wa, wb, c, shade, st}) => {
  const L = Math.max(Math.hypot(b[0] - a[0], b[1] - a[1]), 1e-3);
  const nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L;
  const q = (p: V2, k: number): V2 => [p[0] + nx * k, p[1] + ny * k];
  const body = pd([q(a, wa / 2), q(b, wb / 2), q(b, -wb / 2), q(a, -wa / 2)]) + ' Z';
  const strip = pd([q(a, wa / 2), q(b, wb / 2), q(b, wb * 0.05), q(a, wa * 0.05)]) + ' Z';
  return (
    <g>
      {st.ol > 0 && <path d={body} fill={st.ink} stroke={st.ink} strokeWidth={2 * st.ol} strokeLinejoin="round" />}
      {st.ol > 0 && <circle cx={a[0]} cy={a[1]} r={wa / 2 + st.ol} fill={st.ink} />}
      {st.ol > 0 && <circle cx={b[0]} cy={b[1]} r={wb / 2 + st.ol} fill={st.ink} />}
      <path d={body} fill={c} />
      <path d={strip} fill={shade} />
      <circle cx={a[0]} cy={a[1]} r={wa / 2} fill={c} />
      <circle cx={b[0]} cy={b[1]} r={wb / 2} fill={c} />
    </g>
  );
};

// Head (profile, facing right). Origin = skull centre. Local units: skull radius about 46.
const HAIR = 'M -14 -46 Q -60 -44 -64 0 Q -68 52 -40 94 L -14 86 Q -22 40 -10 0 Q -6 -22 -14 -46 Z';
export const RavHead: React.FC<{mood: RavMood; tiers: number; pal: MannPal; st: MannSt}> = ({mood, tiers, pal, st}) => {
  const brow = mood === 'angry' ? 'M 12 -22 L 38 -12' : mood === 'sad' ? 'M 12 -12 L 38 -22' : mood === 'stern' ? 'M 12 -18 L 38 -18' : 'M 12 -20 Q 26 -27 40 -20';
  const lid = mood === 'angry' ? 'M 14 -8 Q 24 -14 36 -4' : mood === 'sad' ? 'M 14 -8 Q 24 -11 36 -10' : mood === 'stern' ? 'M 14 -7 L 36 -7' : 'M 14 -8 Q 24 -15 36 -8';
  const mouth = mood === 'laugh' ? 'M 36 26 Q 46 42 56 24 Q 46 30 36 26 Z'
    : mood === 'angry' ? 'M 36 31 Q 44 27 52 31' : mood === 'sad' ? 'M 36 33 Q 44 27 52 33'
    : mood === 'stern' ? 'M 37 30 L 52 30' : mood === 'smirk' ? 'M 38 28 Q 46 33 54 22' : 'M 38 29 Q 45 32 52 28';
  return (
    <g>
      <Shp d={HAIR} c={pal.ink} st={st} />
      <Shp d={ell(0, 0, 44, 48)} c={pal.fur} st={st} />
      <Shp d={pd([[36, -8], [56, 10], [36, 18]]) + ' Z'} c={pal.fur} st={st} />
      <Shp d={ell(-8, 4, 10, 13)} c={pal.furDk} st={st} />
      <Ring p={[-8, 22]} r={6} pal={pal} st={st} />
      {mood === 'laugh'
        ? <path d="M 15 -6 Q 24 -15 34 -6" stroke={pal.ink} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        : <g>
            <ellipse cx={24} cy={-6} rx={mood === 'shout' ? 10 : 8} ry={mood === 'shout' ? 6 : 4.5} fill={pal.white} />
            <circle cx={26} cy={-6} r={3.4} fill={pal.ink} />
            <path d={lid} stroke={pal.ink} strokeWidth={3} fill="none" strokeLinecap="round" />
          </g>}
      <path d="M 36 -8 L 44 -12" stroke={pal.ink} strokeWidth={2.4} strokeLinecap="round" />
      {mood === 'sad' && <path d="M 30 0 q -3 8 0 11 q 3 -3 0 -11 Z" fill="#9fd6ff" />}
      <path d={brow} stroke={pal.ink} strokeWidth={5.5} fill="none" strokeLinecap="round" />
      <Shp d={mood === 'smirk' ? 'M 30 14 Q 40 19 50 11 Q 44 19 37 19 Q 32 20 30 14 Z' : 'M 28 14 Q 40 24 52 12 Q 46 22 37 22 Q 31 23 28 14 Z'} c={pal.ink} st={{ol: 0, ink: pal.ink}} />
      {mood === 'shout'
        ? <ellipse cx={46} cy={30} rx={6} ry={5} fill={pal.ink} />
        : <path d={mouth} stroke={pal.ink} strokeWidth={3.2} fill={mood === 'laugh' ? pal.ink : 'none'} strokeLinecap="round" />}
      <Crown cx={-2} base={-40} tiers={tiers} flag pal={pal} st={st} />
    </g>
  );
};

// Objects. Each is drawn around its hand H (absolute local units). TURN = objects that flip when the weapons are lowered.
const TURN: ObjKind[] = ['trident', 'sword', 'mace', 'spear', 'axe'];
const Obj: React.FC<{kind: ObjKind; H: V2; pal: MannPal; st: MannSt}> = ({kind, H, pal, st}) => {
  const [hx, hy] = H;
  switch (kind) {
    case 'trident': {
      const T: V2 = [hx - 24, hy - 150];
      return (
        <g>
          <Cap pts={[[hx + 6, hy + 30], T]} w={10} c={pal.bark} st={st} />
          <Shp d={pd([[T[0] - 7, T[1] + 12], [T[0], T[1] - 46], [T[0] + 7, T[1] + 12]]) + ' Z'} c={pal.gold} st={st} />
          <Shp d={pd([[T[0] - 7, T[1] + 8], [T[0] - 26, T[1] - 22], [T[0] - 16, T[1] + 14]]) + ' Z'} c={pal.gold} st={st} />
          <Shp d={pd([[T[0] + 7, T[1] + 8], [T[0] + 26, T[1] - 22], [T[0] + 16, T[1] + 14]]) + ' Z'} c={pal.gold} st={st} />
          <Cap pts={[[T[0] - 16, T[1] + 12], [T[0] + 16, T[1] + 12]]} w={8} c={pal.goldDk} st={st} />
        </g>
      );
    }
    case 'bow': {
      const c: V2 = [hx + 90, hy];
      const arc: V2[] = Array.from({length: 17}, (_, i) => {
        const t = ((-70 + i * 10) * Math.PI) / 180;
        return [c[0] - 90 * Math.cos(t), c[1] + 90 * Math.sin(t)] as V2;
      });
      return (
        <g>
          <Cap pts={arc} w={10} c={pal.bark} st={st} />
          <Cap pts={[arc[0], arc[arc.length - 1]]} w={2.5} c={pal.white} st={{ol: 0, ink: pal.ink}} />
          <Dots pts={[arc[8]]} r={5} c={pal.gold} />
        </g>
      );
    }
    case 'sword': {
      const D: V2 = [-0.97, -0.24], N: V2 = [0.24, -0.97];
      const tip: V2 = [hx + D[0] * 120, hy + D[1] * 120];
      const b1: V2 = [hx + N[0] * 9, hy + N[1] * 9], b2: V2 = [hx - N[0] * 9, hy - N[1] * 9];
      return (
        <g>
          <Shp d={pd([b1, tip, b2]) + ' Z'} c={pal.white} st={st} />
          <Cap pts={[[hx + N[0] * 24, hy + N[1] * 24], [hx - N[0] * 24, hy - N[1] * 24]]} w={8} c={pal.gold} st={st} />
          <Shp d={ell(hx - D[0] * 14, hy - D[1] * 14, 9, 9)} c={pal.gold} st={st} />
        </g>
      );
    }
    case 'shield': {
      const C: V2 = [hx - 24, hy + 4];
      return (
        <g>
          <Shp d={ell(C[0], C[1], 54, 54)} c={pal.gold} st={st} />
          <Shp d={ell(C[0], C[1], 42, 42)} c={pal.green} st={st} />
          <Dots pts={Array.from({length: 14}, (_, i) => polar(C, 48, (i * 360) / 14))} r={3} c={pal.white} />
          <Shp d={ell(C[0], C[1], 12, 12)} c={pal.gold} st={st} />
          <circle cx={C[0]} cy={C[1]} r={4} fill={pal.red} />
        </g>
      );
    }
    case 'mace': {
      const B: V2 = [hx - 40, hy - 178];
      return (
        <g>
          <Cap pts={[[hx + 4, hy + 20], B]} w={11} c={pal.bark} st={st} />
          <Shp d={starPath(B, 28, 40, 9)} c={pal.goldDk} st={st} />
          <Shp d={ell(B[0], B[1], 26, 26)} c={pal.gold} st={st} />
          <Dots pts={[[B[0] - 10, B[1] - 6], [B[0] + 10, B[1] - 6], [B[0], B[1] + 9]]} r={3} c={pal.red} />
        </g>
      );
    }
    case 'spear': {
      const T: V2 = [hx + 46, hy - 170];
      return (
        <g>
          <Cap pts={[[hx - 6, hy + 30], T]} w={8} c={pal.bark} st={st} />
          <Cap pts={[lerp([hx - 6, hy + 30], T, 0.2), lerp([hx - 6, hy + 30], T, 0.3)]} w={14} c={pal.red} st={st} />
          <Shp d={pd([[T[0] - 12, T[1] + 4], [T[0] + 4, T[1] - 44], [T[0] + 14, T[1] + 4]]) + ' Z'} c={pal.gold} st={st} />
        </g>
      );
    }
    case 'discus': {
      const C: V2 = [hx + 34, hy];
      return (
        <g>
          <Shp d={starPath(C, 46, 60, 8)} c={pal.gold} st={st} />
          <Shp d={ell(C[0], C[1], 34, 34)} c={pal.goldDk} st={st} />
          <Shp d={ell(C[0], C[1], 20, 20)} c={pal.gold} st={st} />
          <circle cx={C[0]} cy={C[1]} r={6} fill={pal.red} />
        </g>
      );
    }
    case 'axe': {
      const T: V2 = [hx + 36, hy - 150];
      return (
        <g>
          <Cap pts={[[hx - 10, hy + 30], T]} w={10} c={pal.bark} st={st} />
          <Shp d={`M ${T[0]} ${T[1] - 44} Q ${T[0] + 58} ${T[1] - 30} ${T[0] + 36} ${T[1] + 18} Q ${T[0] + 26} ${T[1] - 8} ${T[0]} ${T[1] - 6} Z`} c={pal.gold} st={st} />
        </g>
      );
    }
    case 'noose': {
      const C: V2 = [hx - 44, hy - 60];
      const loop: V2[] = Array.from({length: 19}, (_, i) => {
        const a = (i * 2 * Math.PI) / 18;
        return [C[0] + 44 * Math.cos(a), C[1] + 58 * Math.sin(a)] as V2;
      });
      return (
        <g>
          <Cap pts={loop} w={6} c={pal.bark} st={{ol: 0, ink: pal.ink}} />
          <Cap pts={[H, [hx - 18, hy + 40]]} w={6} c={pal.bark} st={{ol: 0, ink: pal.ink}} />
          <Dots pts={loop.filter((_, i) => i % 3 === 0)} r={3} c={pal.gold} />
        </g>
      );
    }
    case 'conch':
    default: {
      return (
        <g>
          <Shp d={`M ${hx - 6} ${hy} Q ${hx + 40} ${hy - 56} ${hx + 86} ${hy - 10} Q ${hx + 94} ${hy + 14} ${hx + 74} ${hy + 18} Q ${hx + 46} ${hy + 18} ${hx - 6} ${hy} Z`} c={pal.white} st={st} />
          <Dots pts={[[hx + 22, hy - 16], [hx + 42, hy - 24], [hx + 60, hy - 14], [hx + 74, hy]]} r={2.6} c={pal.gold} />
          <Shp d={ell(hx + 84, hy - 6, 6, 5)} c={pal.red} st={{ol: 0, ink: pal.ink}} />
        </g>
      );
    }
  }
};

// Arms: shoulder S, resting hand H (the weapon is held here), mourning hand m (weapons lowered), back = drawn behind the torso.
type ArmDef = {S: V2; H: V2; m: V2; obj: ObjKind; back: boolean};
const ARMS: ArmDef[] = [
  {S: [-74, -440], H: [-250, -560], m: [-130, -300], obj: 'trident', back: true},
  {S: [-80, -428], H: [-300, -500], m: [-160, -292], obj: 'bow', back: true},
  {S: [-82, -414], H: [-280, -400], m: [-120, -262], obj: 'sword', back: false},
  {S: [-78, -398], H: [-250, -260], m: [-150, -238], obj: 'shield', back: false},
  {S: [-72, -386], H: [-200, -170], m: [-112, -214], obj: 'mace', back: false},
  {S: [74, -440], H: [250, -560], m: [130, -300], obj: 'spear', back: true},
  {S: [80, -428], H: [280, -500], m: [160, -292], obj: 'discus', back: true},
  {S: [82, -414], H: [270, -400], m: [120, -262], obj: 'axe', back: false},
  {S: [78, -398], H: [240, -290], m: [150, -238], obj: 'noose', back: false},
  {S: [72, -386], H: [200, -200], m: [112, -214], obj: 'conch', back: false},
];

const RavArm: React.FC<{arm: ArmDef; mourn: boolean; pal: MannPal; st: MannSt}> = ({arm, mourn, pal, st}) => {
  const H = mourn ? arm.m : arm.H;
  const E = ik(arm.S, H, UA, FA, 'out');
  const skin = arm.back ? pal.furDk : pal.fur;
  const turn = mourn && TURN.includes(arm.obj);
  return (
    <g>
      <Limb a={arm.S} b={E} wa={44} wb={34} c={skin} shade={arm.back ? '#5e2a14' : pal.furDk} st={st} />
      <Limb a={E} b={H} wa={34} wb={24} c={skin} shade={arm.back ? '#5e2a14' : pal.furDk} st={st} />
      <Ring p={arm.S} r={10} pal={pal} st={st} />
      <Ring p={E} r={9} pal={pal} st={st} />
      <Ring p={lerp(E, H, 0.8)} r={7} pal={pal} st={st} />
      <g transform={turn ? `rotate(180 ${H[0]} ${H[1]})` : undefined}>
        <Obj kind={arm.obj} H={H} pal={pal} st={st} />
      </g>
      {/* mitten hand with a thumb, over the grip */}
      <Shp d={ell(H[0], H[1], 14, 13)} c={skin} st={st} />
      <Shp d={ell(H[0] + 8, H[1] - 6, 6, 5)} c={skin} st={st} />
    </g>
  );
};

// Nine small heads on an arc above and behind the main head. Left half faces left, right half faces right; each tilts outward.
const ARC_C: V2 = [0, -520];
const ARC_R = 225;
const ARC_SKIN = ['#a04e26', '#b65a2c', '#c46a36', '#9a4a22', '#b65a2c', '#c46a36', '#a04e26', '#b65a2c', '#c46a36'];
const ARC_MOOD: RavMood[] = ['angry', 'calm', 'smirk', 'sad', 'stern', 'laugh', 'shout', 'calm', 'stern'];
const HS = 0.62;  // small head scale
const SMALL = Array.from({length: 9}, (_, k) => ({
  c: polar(ARC_C, ARC_R, -160 + k * 17.5),
  flip: k < 4,
  tilt: (k - 4) * 4,
  tiers: k % 3 === 1 ? 2 : 3,
  skin: ARC_SKIN[k],
  mood: ARC_MOOD[k],
}));

export type RavProps = {
  x?: number; y?: number; s?: number; flip?: boolean;
  mood?: RavMood;            // main head
  mourn?: boolean;           // head bowed, weapons lowered, arc drooped
  outline?: boolean; pal?: Partial<MannPal>;
  bust?: boolean;            // three-quarter bust (cut at the waist)
  bodyK?: number;            // body size vs the head (1 = old proportions; default 1.18)
};

export const Ravana: React.FC<RavProps> = ({x = 0, y = 0, s = 1, flip = false, mood = 'calm', mourn = false, outline = true, pal: palO, bust = false, bodyK = 1.18}) => {
  const pal: MannPal = {...RAVANA_PAL, ...palO};
  const st: MannSt = {ol: outline ? 5 : 0, ink: pal.ink};
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const {hipN, hipF, kN, kF, fN, fF} = poseJoints('stand', 0, 'front');
  const mainTilt = mourn ? 22 : 0;
  // Body size (tip: bigger body, same head). The body group scales about the feet; the head and the arc move up by the same
  // amount so the neck stays attached. Head and arc keep their own size.
  const dyH = -454 * (bodyK - 1);
  const cl = bust ? `url(#rc${uid})` : undefined;
  // beads on a necklace arc under the chin (degrees: 90 = straight down)
  const beads = (r: number, n: number, a0: number, a1: number): V2[] => Array.from({length: n}, (_, i) => polar([0, -440], r, a0 + ((a1 - a0) * i) / (n - 1)));

  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {bust && <defs><clipPath id={`rc${uid}`}><rect x={-420} y={-900} width={840} height={630} /></clipPath></defs>}
      <g clipPath={cl}>
        <g transform={`translate(0 ${dyH})`}>
        {/* nine small heads, behind everything */}
        <g transform={mourn ? 'rotate(8 0 -520)' : undefined}>
          {SMALL.map((h, k) => {
            const pl: MannPal = {...pal, fur: h.skin, furDk: pal.furDk};
            return (
              <g key={k} transform={`translate(${h.c[0]} ${h.c[1]}) rotate(${h.tilt}) scale(${h.flip ? -HS : HS} ${HS})`}>
                <RavHead mood={h.mood} tiers={h.tiers} pal={pl} st={st} />
              </g>
            );
          })}
        </g>
        </g>

        {/* body (scaled by bodyK about the feet) */}
        <g transform={`scale(${bodyK})`}>
        {/* back arms (behind the torso) */}
        {ARMS.filter((a) => a.back).map((a, i) => <RavArm key={`b${i}`} arm={a} mourn={mourn} pal={pal} st={st} />)}

        {/* legs */}
        <Limb a={hipF} b={kF} wa={50} wb={42} c={pal.furDk} shade="#5e2a14" st={st} />
        <Limb a={kF} b={fF} wa={40} wb={30} c={pal.furDk} shade="#5e2a14" st={st} />
        <Shp d={ell(fF[0] + 14, -13, 28, 13)} c={pal.furDk} st={st} />
        <Limb a={hipN} b={kN} wa={50} wb={42} c={pal.fur} shade={pal.furDk} st={st} />
        <Limb a={kN} b={fN} wa={40} wb={30} c={pal.fur} shade={pal.furDk} st={st} />
        <Shp d={ell(fN[0] + 14, -13, 28, 13)} c={pal.fur} st={st} />
        <Cap pts={[[fN[0] - 20, fN[1] - 26], [fN[0] + 20, fN[1] - 26]]} w={8} c={pal.gold} st={st} />
        <Cap pts={[[fF[0] - 20, fF[1] - 26], [fF[0] + 20, fF[1] - 26]]} w={8} c={pal.gold} st={st} />

        {/* torso: broad shoulders, heavy chest, sacred thread */}
        <Shp d="M -56 -300 Q -78 -360 -80 -418 Q -82 -446 -50 -454 L 50 -454 Q 82 -446 80 -418 Q 78 -360 56 -300 Q 0 -284 -56 -300 Z" c={pal.fur} st={st} />
        <path d="M -30 -400 Q -10 -384 -30 -360 M 30 -400 Q 10 -384 30 -360" stroke={pal.furDk} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d={pd([[-64, -440], [46, -302]])} stroke={pal.white} strokeWidth={3.5} strokeLinecap="round" strokeDasharray="0 9" fill="none" />

        {/* waist band and dhoti (green, gold hem, white dot rows, central tassel panel) */}
        <Shp d="M -64 -300 L 64 -300 L 76 -120 L -76 -120 Z" c={pal.cloth} st={st} />
        {/* dot rows in two sizes, alternating (tip 6) */}
        {[-270, -244, -218].map((dy, row) => (
          <g key={`dr${row}`}>
            <Dots pts={[-52, -38, -24, -10, 4, 18, 32, 46].filter((_, i) => i % 2 === 0).map((dx) => [dx + (row % 2) * 7, dy] as V2)} r={3.4} c={pal.white} />
            <Dots pts={[-52, -38, -24, -10, 4, 18, 32, 46].filter((_, i) => i % 2 === 1).map((dx) => [dx + (row % 2) * 7, dy] as V2)} r={2} c={pal.white} />
          </g>
        ))}
        {/* dhoti folds: curved darker lines from the waist down (tip 5) */}
        {[-44, -22, 22, 44].map((dx) => (
          <path key={`fold${dx}`} d={`M ${dx} -292 Q ${dx * 1.12} -210 ${dx * 1.04} -126`} stroke={pal.clothDk} strokeWidth={4} fill="none" strokeLinecap="round" />
        ))}
        <Shp d="M -15 -296 L 15 -296 L 15 -128 L -15 -128 Z" c={pal.red} st={st} />
        <Cap pts={[[-7, -290], [-7, -134]]} w={3} c={pal.gold} st={{ol: 0, ink: pal.ink}} />
        <Cap pts={[[7, -290], [7, -134]]} w={3} c={pal.gold} st={{ol: 0, ink: pal.ink}} />
        <Dots pts={[-10, -3, 3, 10].map((dx) => [dx, -116] as V2)} r={3} c={pal.gold} />
        <Cap pts={[[-74, -124], [74, -124]]} w={9} c={pal.gold} st={st} />
        {/* hem fringe (tip 5) */}
        {Array.from({length: 17}, (_, i) => -72 + i * 9).map((dx) => (
          <Cap key={`fr${dx}`} pts={[[dx, -120], [dx + (dx % 2 ? 1 : -1), -106]]} w={2.6} c={pal.gold} st={{ol: 0, ink: pal.ink}} />
        ))}
        <Shp d="M -62 -322 Q 0 -308 62 -322 L 62 -298 Q 0 -284 -62 -298 Z" c={pal.gold} st={st} />
        {[-44, -22, 0, 22, 44].map((dx, i) => (
          <g key={i}>
            <circle cx={dx} cy={-310} r={4.5} fill={pal.red} />
            <circle cx={dx} cy={-310} r={1.8} fill={pal.gold} />
          </g>
        ))}

        {/* neck, layered necklaces, pendant and rudraksha beads */}
        <Cap pts={[[0, -440], [0, -476]]} w={40} c={pal.fur} st={st} />
        <Cap pts={beads(50, 21, 18, 162)} w={10} c={pal.gold} st={st} />
        <Dots pts={beads(60, 11, 22, 158)} r={4.5} c={pal.green} />
        <Dots pts={beads(72, 13, 18, 162).filter((_, i) => i % 2 === 0)} r={4} c={pal.red} />
        <Dots pts={beads(80, 15, 22, 158)} r={2.8} c={pal.white} />
        <Dots pts={beads(60, 9, 36, 144).map((p) => [p[0], p[1] + 14] as V2)} r={3.4} c={pal.bark} />
        <Shp d={ell(0, -388, 11, 11)} c={pal.gold} st={st} />
        <circle cx={0} cy={-388} r={4} fill={pal.red} />

        {/* front arms (over the torso) */}
        {ARMS.filter((a) => !a.back).map((a, i) => <RavArm key={`f${i}`} arm={a} mourn={mourn} pal={pal} st={st} />)}

        </g>

        {/* main head: same size as before, moved up with the bigger body; tilts forward when mourning */}
        <g transform={`rotate(${mainTilt} 0 ${-440 * bodyK})`}>
          <g transform={`translate(0 ${-515 + dyH}) scale(1.15)`}>
            <RavHead mood={mood} tiers={4} pal={pal} st={st} />
          </g>
        </g>
      </g>
    </g>
  );
};
