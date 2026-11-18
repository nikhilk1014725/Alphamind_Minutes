import React, {useId} from 'react';

// Vanara: a monkey (langur build: broad flat face, brow ridge, round ears, long arms, short legs, long curled tail), soft style.
// Opt-in: only shots that import it draw it. Own drawing, not the SoftPuppet rig (`hanu` is untouched, old shots keep their look).
// Local units: feet on the ground at (0, 0), facing right, head top near y -360. `flip` mirrors it. `s` = size.
// Poses: 'stand', 'run' (4-key loop: f % 4), 'leap', 'hold' (raised tree trunk), 'throw' (boulder), 'sit'.
// Variants: 'leader' (Hanuman-like: gold armlets, jewelled headband, dotted tail), 'soldier' (red waist cloth, spear with `spear`), 'crowd' (dark silhouette with warm rim, no face).
export type VanaraPose = 'stand' | 'run' | 'leap' | 'hold' | 'throw' | 'sit';
export type VanaraVariant = 'leader' | 'soldier' | 'crowd';
export type VanaraMood = 'calm' | 'angry' | 'wonder' | 'sad';
export type VanaraProps = {x?: number; y?: number; s?: number; pose?: VanaraPose; variant?: VanaraVariant; flip?: boolean; f?: number; spear?: boolean; glow?: boolean; mood?: VanaraMood; cloth?: string};

type V2 = [number, number];
type Pal = {fur: string; furDk: string; face: string; faceDk: string; ink: string; cloth: string; gold: string; bark: string; rim: string | null};
const PAL: Record<VanaraVariant, Pal> = {
  leader: {fur: '#b8743a', furDk: '#84491f', face: '#f2cc9c', faceDk: '#dcae74', ink: '#2a1a18', cloth: '#c8402a', gold: '#f4c440', bark: '#6b4426', rim: null},
  soldier: {fur: '#7a5238', furDk: '#4e3222', face: '#dcae80', faceDk: '#bd8c5e', ink: '#241812', cloth: '#b8302a', gold: '#e6b43a', bark: '#6b4426', rim: null},
  crowd: {fur: '#3e2a22', furDk: '#24160f', face: '#3e2a22', faceDk: '#24160f', ink: '#120a08', cloth: '#3e2a22', gold: '#ffb866', bark: '#1a100e', rim: '#ffb066'},
};

type J = {rot: number; hip: V2; sh: V2; head: V2; eN: V2; hN: V2; eF: V2; hF: V2; kN: V2; fN: V2; kF: V2; fF: V2};

// Joint points for each pose (body frame, before the leap tilt). `f` only matters for the run loop.
const joints = (pose: VanaraPose, f: number): J => {
  const ph = (f % 4) * (Math.PI / 2), s = Math.sin(ph), c = Math.cos(ph);
  switch (pose) {
    case 'run':
      return {rot: 8, hip: [0, -132], sh: [6, -252], head: [34, -312],
        eN: [14 + 30 * s, -196], hN: [6 + 66 * s, -126], eF: [-8 - 30 * s, -196], hF: [6 - 66 * s, -126],
        kN: [30 + 14 * s, -64], fN: [16 + 48 * s, -8 - 14 * Math.max(0, -c)], kF: [-8 - 14 * s, -64], fF: [-16 - 48 * s, -8 - 14 * Math.max(0, c)]};
    case 'leap':
      return {rot: 40, hip: [0, -132], sh: [6, -252], head: [34, -312],
        eN: [50, -186], hN: [112, -196], eF: [40, -180], hF: [98, -206],
        kN: [-12, -62], fN: [-30, -12], kF: [-26, -74], fF: [-48, -34]};
    case 'hold':
      return {rot: 0, hip: [0, -132], sh: [6, -252], head: [34, -312],
        eN: [16, -304], hN: [40, -368], eF: [-44, -300], hF: [-30, -366],
        kN: [34, -66], fN: [48, -8], kF: [-22, -64], fF: [-40, -8]};
    case 'throw':
      return {rot: 0, hip: [0, -132], sh: [6, -252], head: [34, -312],
        eN: [50, -224], hN: [108, -232], eF: [-24, -204], hF: [-56, -170],
        kN: [46, -64], fN: [72, -8], kF: [-18, -64], fF: [-44, -8]};
    case 'sit':
      return {rot: 0, hip: [0, -44], sh: [8, -172], head: [30, -226],
        eN: [36, -118], hN: [62, -66], eF: [14, -116], hF: [34, -68],
        kN: [76, -42], fN: [62, -8], kF: [44, -44], fF: [40, -8]};
    default:
      return {rot: 0, hip: [0, -132], sh: [6, -252], head: [34, -312],
        eN: [22, -172], hN: [44, -98], eF: [-52, -178], hF: [-74, -106],
        kN: [30, -64], fN: [36, -8], kF: [-14, -62], fF: [-22, -8]};
  }
};

const path = (pts: V2[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
const off = (p: V2, dx: number, dy: number): V2 => [p[0] + dx, p[1] + dy];
const mid = (a: V2, b: V2): V2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

// A bent limb: dark body colour, and a narrower lit strip on the upper-left (one flat shadow side).
const Limb: React.FC<{pts: V2[]; w: number; dark: string; lit: string}> = ({pts, w, dark, lit}) => (
  <g>
    <path d={path(pts)} stroke={dark} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={path(pts.map((p) => off(p, -w * 0.14, -w * 0.12)))} stroke={lit} strokeWidth={w * 0.45} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

const Foot: React.FC<{p: V2; c: string}> = ({p, c}) => <ellipse cx={p[0] + 6} cy={p[1] - 2} rx={22} ry={10} fill={c} />;
const Hand: React.FC<{p: V2; c: string; dk: string; r?: number}> = ({p, c, dk, r = 13}) => (
  <g>
    <circle cx={p[0]} cy={p[1]} r={r} fill={c} />
    <circle cx={p[0] + r * 0.25} cy={p[1] + r * 0.45} r={r * 0.4} fill={dk} />
  </g>
);

const Figure: React.FC<{j: J; pose: VanaraPose; variant: VanaraVariant; spear: boolean; mood: VanaraMood; pal?: Pal; cloth?: string}> = ({j, pose, variant, spear, mood, pal, cloth}) => {
  const P = pal ?? PAL[variant], crowd = variant === 'crowd', leader = variant === 'leader', cl = cloth ?? P.cloth;
  const {hip, sh, head: h, eN, hN, eF, hF, kN, fN, kF, fF} = j;
  const tail = `M${hip[0] - 30} ${hip[1] + 8} C${hip[0] - 120} ${hip[1] + 30} ${hip[0] - 158} ${hip[1] - 70} ${hip[0] - 120} ${hip[1] - 118} C${hip[0] - 92} ${hip[1] - 150} ${hip[0] - 128} ${hip[1] - 176} ${hip[0] - 150} ${hip[1] - 150}`;
  const browD = mood === 'angry' ? `M${h[0] - 8} ${h[1] - 24} L${h[0] + 38} ${h[1] - 14}`
    : mood === 'sad' ? `M${h[0] - 8} ${h[1] - 16} L${h[0] + 38} ${h[1] - 26}`
    : mood === 'wonder' ? `M${h[0] - 8} ${h[1] - 24} Q${h[0] + 14} ${h[1] - 36} ${h[0] + 38} ${h[1] - 24}`
    : `M${h[0] - 8} ${h[1] - 18} Q${h[0] + 14} ${h[1] - 26} ${h[0] + 38} ${h[1] - 20}`;
  const eyeR = mood === 'wonder' ? 9 : 6.5;
  return (
    <g>
      {/* tail: behind everything; leader gets a dotted gold line along it */}
      <path d={tail} stroke={P.furDk} strokeWidth={16} fill="none" strokeLinecap="round" />
      <path d={tail} stroke={P.fur} strokeWidth={6} fill="none" strokeLinecap="round" transform="translate(-3 -3)" />
      {leader && <path d={tail} stroke={P.gold} strokeWidth={4} fill="none" strokeLinecap="round" strokeDasharray="0 13" />}
      {/* far leg and arm (darker) */}
      <Limb pts={[hip, kF, fF]} w={28} dark={P.furDk} lit={P.furDk} />
      <Foot p={fF} c={P.furDk} />
      <Limb pts={[sh, eF, hF]} w={24} dark={P.furDk} lit={P.furDk} />
      <Hand p={hF} c={P.furDk} dk={P.furDk} r={12} />
      {/* torso: capsule, dark base + lit strip */}
      <path d={path([hip, sh])} stroke={P.furDk} strokeWidth={104} strokeLinecap="round" fill="none" />
      <path d={path([off(hip, -8, -6), off(sh, -8, -6)])} stroke={P.fur} strokeWidth={76} strokeLinecap="round" fill="none" />
      {!crowd && (
        <g>
          {/* short dhoti: flared lower cloth, shaded on the right, gold V apron, gold hem with dots, gold waist band */}
          <path d={`M${hip[0] - 42} ${hip[1] - 14} L${hip[0] + 42} ${hip[1] - 14} L${hip[0] + 52} ${hip[1] + 46} L${hip[0] - 58} ${hip[1] + 54} Z`} fill={cl} />
          <path d={`M${hip[0] + 14} ${hip[1] - 14} L${hip[0] + 42} ${hip[1] - 14} L${hip[0] + 52} ${hip[1] + 46} L${hip[0] + 24} ${hip[1] + 50} Z`} fill="#000" opacity={0.22} />
          <path d={`M${hip[0] - 14} ${hip[1] - 14} L${hip[0] + 14} ${hip[1] - 14} Q${hip[0] + 10} ${hip[1] + 30} ${hip[0] + 2} ${hip[1] + 54} Q${hip[0] - 6} ${hip[1] + 30} ${hip[0] - 14} ${hip[1] - 14} Z`} fill={P.gold} opacity={0.9} />
          <path d={`M${hip[0] - 58} ${hip[1] + 54} L${hip[0] + 52} ${hip[1] + 46}`} stroke={P.gold} strokeWidth={7} strokeLinecap="round" />
          <path d={`M${hip[0] - 52} ${hip[1] + 36} L${hip[0] + 48} ${hip[1] + 30}`} stroke={P.gold} strokeWidth={3} strokeDasharray="0 9" strokeLinecap="round" />
          <rect x={hip[0] - 48} y={hip[1] - 24} width={96} height={14} rx={6} fill={P.gold} />
        </g>
      )}
      {/* head: wide and flat, round ear at the back, face only on leader and soldier */}
      <circle cx={h[0] - 40} cy={h[1] - 4} r={15} fill={P.fur} />
      {!crowd && <circle cx={h[0] - 40} cy={h[1] - 4} r={8} fill={P.faceDk} />}
      <ellipse cx={h[0]} cy={h[1]} rx={54} ry={46} fill={P.furDk} />
      <ellipse cx={h[0] - 5} cy={h[1] - 4} rx={48} ry={41} fill={P.fur} />
      {!crowd && (
        <g>
          <ellipse cx={h[0] + 30} cy={h[1] + 14} rx={28} ry={20} fill={P.face} />
          <path d={browD} stroke={P.ink} strokeWidth={9} fill="none" strokeLinecap="round" />
          <circle cx={h[0] + 8} cy={h[1] - 6} r={eyeR} fill={P.ink} />
          <circle cx={h[0] + 30} cy={h[1] - 8} r={eyeR} fill={P.ink} />
          <circle cx={h[0] + 10} cy={h[1] - 8} r={2} fill="#fff4de" />
          <circle cx={h[0] + 32} cy={h[1] - 10} r={2} fill="#fff4de" />
          <ellipse cx={h[0] + 50} cy={h[1] + 8} rx={6} ry={4} fill={P.ink} />
          <path d={`M${h[0] + 36} ${h[1] + 26} Q${h[0] + 46} ${h[1] + 30} ${h[0] + 56} ${h[1] + 22}`} stroke={P.ink} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        </g>
      )}
      {leader && (
        <g>
          <path d={`M${h[0] - 46} ${h[1] - 10} Q${h[0]} ${h[1] - 64} ${h[0] + 46} ${h[1] - 16}`} stroke={P.gold} strokeWidth={8} fill="none" strokeLinecap="round" />
          <circle cx={h[0] + 36} cy={h[1] - 30} r={7} fill={P.cloth} stroke={P.gold} strokeWidth={3} />
        </g>
      )}
      {/* near leg and arm */}
      <Limb pts={[hip, kN, fN]} w={30} dark={P.furDk} lit={P.fur} />
      <Foot p={fN} c={P.fur} />
      <Limb pts={[sh, eN, hN]} w={26} dark={P.furDk} lit={P.fur} />
      {leader && <><circle cx={mid(sh, eN)[0]} cy={mid(sh, eN)[1]} r={11} stroke={P.gold} strokeWidth={5} fill="none" /><circle cx={mid(eN, hN)[0]} cy={mid(eN, hN)[1]} r={9} stroke={P.gold} strokeWidth={4} fill="none" /></>}
      {pose !== 'throw' && <Hand p={hN} c={P.fur} dk={P.furDk} />}
      {/* things held */}
      {pose === 'hold' && (
        <g transform={`translate(10 -388) rotate(-6)`}>
          <rect x={-150} y={-19} width={300} height={38} rx={19} fill={P.bark} />
          <rect x={-130} y={-12} width={240} height={8} rx={4} fill="#8a5a34" />
          <ellipse cx={-156} cy={-8} rx={30} ry={18} fill="#3f7a4a" />
          <ellipse cx={156} cy={6} rx={32} ry={20} fill="#5e9a58" />
        </g>
      )}
      {pose === 'throw' && (
        <g>
          <circle cx={hN[0]} cy={hN[1]} r={36} fill="#7d7669" />
          <circle cx={hN[0] - 8} cy={hN[1] - 8} r={28} fill="#a8a090" />
          <circle cx={hN[0] - 14} cy={hN[1] - 14} r={6} fill="#c8c2b4" />
        </g>
      )}
      {spear && pose !== 'throw' && (
        <g>
          <path d={`M${hN[0]} ${hN[1]} L${hN[0] + 96} ${hN[1] - 236}`} stroke={P.bark} strokeWidth={8} strokeLinecap="round" />
          <path d={`M${hN[0] + 120} ${hN[1] - 295} L${hN[0] + 95} ${hN[1] - 204} L${hN[0] + 75} ${hN[1] - 212} Z`} fill={P.gold} />
        </g>
      )}
    </g>
  );
};

export const Vanara: React.FC<VanaraProps> = ({x = 0, y = 0, s = 1, pose = 'stand', variant = 'leader', flip = false, f = 0, spear = false, glow = false, mood = 'calm', cloth}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const j = joints(pose, f);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {glow && (
        <g>
          <defs><radialGradient id={`vg${uid}`}><stop offset="0" stopColor="#ffd98a" stopOpacity={0.7} /><stop offset="1" stopColor="#ff9a3a" stopOpacity={0} /></radialGradient></defs>
          <circle cx={20} cy={-190} r={330} fill={`url(#vg${uid})`} />
        </g>
      )}
      <ellipse cx={0} cy={4} rx={120} ry={14} fill="#000" opacity={0.3} />
      <g transform={`rotate(${j.rot} 0 -132)`}>
        {/* warm rim light: the same figure in rim colour, 4 units up-left, under the real one */}
        {PAL[variant].rim && (
          <g transform="translate(-4 -4)" opacity={0.6}>
            <Figure j={j} pose={pose} variant="crowd" spear={false} mood={mood} pal={{fur: PAL[variant].rim!, furDk: PAL[variant].rim!, face: PAL[variant].rim!, faceDk: PAL[variant].rim!, ink: PAL[variant].rim!, cloth: PAL[variant].rim!, gold: PAL[variant].rim!, bark: PAL[variant].rim!, rim: null}} />
          </g>
        )}
        <Figure j={j} pose={pose} variant={variant} spear={spear} mood={mood} cloth={cloth} />
      </g>
    </g>
  );
};
