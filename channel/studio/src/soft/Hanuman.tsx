import React from 'react';
import {Mannequin, MannPal, MannPose, MannSt, MANN_PAL, Mood, HeadView, Cap, Shp, Dots, ell, pd, poseJoints} from './Mannequin';

// Hanuman, built on the Mannequin kit (soft/Mannequin.tsx). Own design: monkey head in profile with a spiked mane and a 5-step temple crown,
// ochre body, beaded necklace, sacred thread, waist band with tassels, orange-red dhoti with flower dots, gold armlets, ringed tail.
// Opt-in: only shots that import it draw it. Old rig (SoftPuppet `hanu`) and Vanara.tsx are untouched.
// Units as Mannequin: feet at (0, 0), facing right, head top near y -680 at s = 1 (about 690 units tall).

export type HanWeapon = 'mace' | 'spear' | 'none';
export type HanProps = {
  x?: number; y?: number; s?: number; flip?: boolean; f?: number;
  pose?: MannPose; view?: 'side' | 'front'; headView?: HeadView; mood?: Mood;
  outline?: boolean; pal?: Partial<MannPal>; crown?: number; flag?: boolean;
  weapon?: HanWeapon; glow?: boolean; ornaments?: boolean; tail?: boolean; armlets?: number;
};

// Ochre and vermilion palette (default). Crowd soldiers override colours (see `pal`).
export const HANUMAN_PAL: MannPal = MANN_PAL;

// The mace: a wooden shaft and a lattice ball (gold, with a dot pattern) and a spike on top.
const Mace: React.FC<{g: [number, number]; v: [number, number]; pal: MannPal; st: MannSt}> = ({g, v, pal, st}) => {
  const B: [number, number] = [g[0] - v[0], g[1] - v[1]], T: [number, number] = [g[0] + v[0], g[1] + v[1]];
  const grid: [number, number][] = [];
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) grid.push([T[0] + i * 16, T[1] + j * 16]);
  return (
    <g>
      <Cap pts={[B, T]} w={13} c={pal.bark} st={st} />
      <Shp d={pd([[T[0] - 9, T[1] - 34], [T[0], T[1] - 66], [T[0] + 9, T[1] - 34]]) + ' Z'} c={pal.gold} st={st} />
      <Shp d={ell(T[0], T[1], 40, 40)} c={pal.gold} st={st} />
      <Dots pts={grid.filter((_, i) => i !== 4)} r={3.2} c={pal.white} />
      <circle cx={T[0]} cy={T[1]} r={5} fill={pal.red} />
      <Shp d={ell(g[0], g[1], 9, 9)} c={pal.gold} st={st} />
    </g>
  );
};

// Sanjeevani peak held over the head: green hill, white peaks and gold flame dots.
const Peak: React.FC<{c: [number, number]; pal: MannPal; st: MannSt}> = ({c, pal, st}) => {
  const [cx, cy] = c;
  return (
    <g>
      <Shp d={pd([[cx - 74, cy + 34], [cx - 30, cy - 14], [cx - 12, cy + 2], [cx + 6, cy - 52], [cx + 30, cy - 12], [cx + 74, cy + 34]]) + ' Z'} c={pal.leaf} st={st} />
      <Shp d={pd([[cx + 6, cy - 52], [cx + 16, cy - 20], [cx - 2, cy - 26]]) + ' Z'} c={pal.white} st={st} />
      <Dots pts={[[cx - 40, cy + 14], [cx - 14, cy + 20], [cx + 12, cy + 18], [cx + 40, cy + 14], [cx - 6, cy - 6]]} r={3} c={pal.gold} />
      <Dots pts={[[cx - 6, cy - 44], [cx + 10, cy - 30]]} r={3} c={pal.gold} />
    </g>
  );
};

// Spear: a shaft from the hand up and forward, a leaf-shaped gold tip.
const Spear: React.FC<{g: [number, number]; pal: MannPal; st: MannSt}> = ({g, pal, st}) => {
  const T: [number, number] = [g[0] + 70, g[1] - 300];
  return (
    <g>
      <Cap pts={[g, T]} w={8} c={pal.bark} st={st} />
      <Shp d={pd([[T[0] - 12, T[1] + 4], [T[0] + 4, T[1] - 40], [T[0] + 14, T[1] + 4]]) + ' Z'} c={pal.gold} st={st} />
    </g>
  );
};

export const Hanuman: React.FC<HanProps> = ({
  x = 0, y = 0, s = 1, flip = false, f = 0, pose = 'stand', view = 'side', headView = 'profile', mood = 'calm',
  outline = true, pal: palO, crown = 5, flag = true, weapon, glow = false, ornaments = true, tail = true, armlets = 2,
}) => {
  const pal: MannPal = {...HANUMAN_PAL, ...palO};
  const st: MannSt = {ol: outline ? 5 : 0, ink: pal.ink};
  const J = poseJoints(pose, f, view);
  const w = weapon ?? (pose === 'mountain' ? 'none' : J.mace ? 'mace' : 'none');
  const peakC: [number, number] = [(J.hN[0] + J.hF[0]) / 2 + 30, (J.hN[1] + J.hF[1]) / 2 - 70];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Mannequin
        pose={pose} view={view} f={f} headView={headView} mood={mood} outline={outline} pal={pal}
        crown={crown} flag={flag} glow={glow} ornaments={ornaments} tail={tail} armlets={armlets}
        head="monkey"
      >
        {w === 'mace' && J.mace && <Mace g={J.hN} v={J.mace} pal={pal} st={st} />}
        {w === 'spear' && <Spear g={J.hN} pal={pal} st={st} />}
        {pose === 'mountain' && <Peak c={peakC} pal={pal} st={st} />}
      </Mannequin>
    </g>
  );
};
