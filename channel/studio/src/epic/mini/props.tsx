// Epic Miniature kit, part 3: props. Hut (parnashala), tulsi, diya, water pot, mat, boulder,
// tent, makara throne, chhatra, hanging lamp, Lanka fort, fire and faceless silhouettes.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {darken, lighten, mix, rnd} from '../style';
import {Dome, Chhatri, Flag, Glow, archPath} from './sky';
import {C, usePal} from './theme';

// ---- little things -------------------------------------------------------------------------------
export const Diya: React.FC<{x: number; y: number; s?: number; lit?: number}> = ({x, y, s = 1, lit = 1}) => {
  const f = useCurrentFrame();
  const fl = 1 + Math.sin(f * 0.6) * 0.1 + Math.sin(f * 1.1) * 0.05;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {lit > 0 && <Glow x={0} y={-34} r={80} color="#FFC46B" o={0.55 * lit} />}
      <path d="M-6,0 L-10,-26 L10,-26 L6,0 Z" fill="#8F2F1A" />
      <path d="M-26,-26 Q0,-8 26,-26 Q0,-40 -26,-26 Z" fill={C.terracotta} stroke="#8F2F1A" strokeWidth={2} />
      {lit > 0 && <path d={`M0,${-60 * fl} C8,-46 12,-40 8,-32 C4,-28 -4,-28 -8,-32 C-12,-40 -8,-46 0,${-60 * fl} Z`} fill="#FFC46B" stroke="#E8742B" strokeWidth={2} />}
    </g>
  );
};

export const Pot: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-30,0 C-46,-24 -42,-58 -22,-70 L22,-70 C42,-58 46,-24 30,0 Z" fill={C.terracotta} stroke="#8F2F1A" strokeWidth={2.4} />
    <path d="M-22,-70 Q0,-62 22,-70 L20,-82 Q0,-76 -20,-82 Z" fill="#A9421F" stroke="#8F2F1A" strokeWidth={2} />
    <path d="M8,-60 C20,-44 22,-24 14,-6" stroke="#E08A5E" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
    <path d="M-34,-42 Q0,-34 34,-42" stroke="#F3D9A0" strokeWidth={3} fill="none" strokeDasharray="2 7" strokeLinecap="round" />
  </g>
);

export const Tulsi: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 30) * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-34,0 L-28,-46 L28,-46 L34,0 Z" fill="#E8C99A" stroke="#B88A52" strokeWidth={2} />
      <path d="M-40,-46 L40,-46 L40,-58 L-40,-58 Z" fill="#F2E1B6" stroke="#B88A52" strokeWidth={2} />
      <path d="M0,-58 L0,-130" stroke="#4E7A4A" strokeWidth={5} strokeLinecap="round" />
      {[[-26, -100], [24, -110], [-20, -132], [20, -138], [0, -154]].map(([lx, ly], i) => (
        <path key={i} d="M-14,0 C-8,-14 8,-14 14,0 C8,6 -8,6 -14,0 Z" transform={`translate(${lx + sw * (i % 2 ? 1 : -1)} ${ly}) rotate(${(i - 2) * 22})`} fill={i % 2 ? '#7F9558' : '#4E7A4A'} />
      ))}
      <circle cx={0} cy={-52} r={3} fill="#C8372D" />
    </g>
  );
};

export const Mat: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 360}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={0} rx={w / 2} ry={w * 0.1} fill="#8E5C26" opacity={0.28} transform="translate(0 8)" />
    <path d={`M${-w / 2},0 Q${-w / 2},${-w * 0.1} 0,${-w * 0.1} Q${w / 2},${-w * 0.1} ${w / 2},0 Q${w / 2},${w * 0.1} 0,${w * 0.1} Q${-w / 2},${w * 0.1} ${-w / 2},0 Z`} fill="#C9954F" stroke="#8E5C26" strokeWidth={2.4} />
    {[[-110, -6], [-40, 12], [30, -10], [100, 8], [-70, 20], [60, 22], [0, -22]].map(([sx, sy], i) => <ellipse key={i} cx={sx} cy={sy} rx={13} ry={7} fill="#F2D9A0" opacity={0.85} />)}
  </g>
);

export const Boulder: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const p = usePal();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={150} ry={20} fill="#3A1D10" opacity={0.2} />
      <path d="M-150,0 C-160,-60 -110,-110 -40,-120 C30,-130 120,-110 150,-50 C160,-20 156,-6 150,0 Z" fill={mix(p.sil2, p.people, 0.2)} />
      <path d="M20,-124 C90,-120 150,-80 150,-30 L150,0 L40,0 Z" fill={darken(p.sil3, 0.2)} opacity={0.5} />
    </g>
  );
};

// ---- the hut (parnashala) -------------------------------------------------------------------------
export const Hut: React.FC<{x: number; y: number; s?: number; lit?: number; bowRack?: boolean}> = ({x, y, s = 1, lit = 1, bowRack = true}) => {
  const p = usePal();
  const f = useCurrentFrame();
  const flick = 0.85 + Math.sin(f * 0.5) * 0.08 + Math.sin(f * 0.83) * 0.05;
  const courses = Array.from({length: 5}, (_, i) => {
    const top = -520 + i * 56;
    const bot = top + 68;
    const hwB = 70 + (i + 1) * 36;
    const hwT = i === 0 ? 10 : 70 + i * 36 - 8;
    const n = Math.max(4, Math.round((hwB * 2) / 46));
    let d = `M${-hwT},${top} L${hwT},${top} L${hwB},${bot - 14}`;
    for (let k = 0; k < n; k++) {
      const x0 = hwB - (k * (hwB * 2)) / n;
      const x1 = hwB - ((k + 1) * (hwB * 2)) / n;
      d += ` Q${(x0 + x1) / 2},${bot + 10} ${x1},${bot - 14}`;
    }
    d += ' Z';
    return {d, i, bot};
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={290} ry={22} fill="#3A1D10" opacity={0.18} />
      {/* plinth */}
      <rect x={-224} y={-60} width={448} height={60} fill="#E8C99A" />
      <rect x={-224} y={-60} width={448} height={10} fill="#F6E3B8" />
      <rect x={-224} y={-14} width={448} height={14} fill="#C9A06A" />
      {Array.from({length: 22}, (_, i) => <circle key={i} cx={-208 + i * 20} cy={-32} r={3} fill="#FFF3D2" />)}
      {/* walls */}
      <rect x={-170} y={-260} width={340} height={200} fill="#E8C99A" />
      {Array.from({length: 12}, (_, i) => <path key={i} d={`M${-170 + i * 28},-260 L${-170 + i * 28 + 28},-60`} stroke="#C58E4A" strokeWidth={2.4} opacity={0.35} />)}
      {Array.from({length: 12}, (_, i) => <path key={`b${i}`} d={`M${-170 + i * 28 + 28},-260 L${-170 + i * 28},-60`} stroke="#C58E4A" strokeWidth={2.4} opacity={0.35} />)}
      <rect x={-182} y={-270} width={16} height={214} rx={6} fill="#C58E4A" />
      <rect x={166} y={-270} width={16} height={214} rx={6} fill="#C58E4A" />
      {/* doorway */}
      <path d={archPath(-62, -250, 124, 190)} fill="#6A3F2A" />
      {lit > 0 && <path d={archPath(-62, -250, 124, 190)} fill="#FFC46B" opacity={0.28 * lit * flick} />}
      <path d={archPath(-62, -250, 124, 190)} fill="none" stroke="#B88A52" strokeWidth={6} />
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M${-54 + i * 13.5},-232 L${-54 + i * 13.5},${-200 + (i % 2) * 6}`} stroke="#C9A06A" strokeWidth={4} strokeLinecap="round" />)}
      <path d="M-62,-196 L62,-196" stroke="#B4432A" strokeWidth={8} strokeLinecap="round" />
      {/* roof */}
      {courses.map((c) => (
        <g key={c.i}>
          <path d={c.d} fill={darken('#D9A85C', 0.3)} transform="translate(0 4)" />
          <path d={c.d} fill={c.i % 2 ? '#D9A85C' : '#E0B067'} />
          <path d={`M${-60 - c.i * 30},${c.bot - 20} L${60 + c.i * 30},${c.bot - 20}`} stroke="#8E5C26" strokeWidth={2.4} opacity={0.5} />
        </g>
      ))}
      <path d="M-12,-520 C-20,-548 -6,-570 0,-584 C6,-570 20,-548 12,-520 Z" fill="#7F9558" />
      {/* toran of mango leaves and marigolds */}
      {Array.from({length: 9}, (_, i) => {
        const tx = -52 + i * 13;
        return (
          <g key={i}>
            <path d={`M${tx},-262 L${tx},-238`} stroke="#4E7A4A" strokeWidth={2} />
            <path d={`M${tx - 6},-238 Q${tx},-216 ${tx + 6},-238 Z`} fill={i % 2 ? '#4E7A4A' : '#7F9558'} />
            {i % 2 === 0 && <circle cx={tx} cy={-264} r={4} fill="#F4A21E" />}
          </g>
        );
      })}
      {/* diya on a stand and a water pot */}
      <path d="M198,0 L204,-70 L220,-70 L226,0 Z" fill="#C58E4A" />
      <Diya x={212} y={-74} s={0.9} lit={lit} />
      <Pot x={-206} y={-60} s={0.8} />
      {bowRack && (
        <g>
          <path d="M-140,-210 L-140,-130" stroke="#7A4A2A" strokeWidth={6} strokeLinecap="round" />
          <path d="M-150,-190 L-130,-190 M-150,-150 L-130,-150" stroke="#7A4A2A" strokeWidth={5} strokeLinecap="round" />
        </g>
      )}
      <Tulsi x={-300} y={0} s={0.9} />
    </g>
  );
};

// ---- tent, fire, spear, lamp ----------------------------------------------------------------------
export const Tent: React.FC<{x: number; y: number; s?: number; color?: string; seed?: number}> = ({x, y, s = 1, color = C.terracotta, seed = 0}) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 6 + seed) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={130} ry={14} fill="#3A1D10" opacity={0.2} />
      <path d="M-120,0 L0,-250 L120,0 Z" fill={color} />
      <path d="M0,-250 L120,0 L30,0 Z" fill={darken(color, 0.22)} opacity={0.7} />
      <path d="M-26,0 L0,-120 L26,0 Z" fill={darken(color, 0.55)} />
      <path d="M-100,-30 L100,-30 M-70,-90 L70,-90" stroke={lighten(color, 0.3)} strokeWidth={4} opacity={0.5} strokeDasharray="10 12" />
      <path d="M0,-250 L0,-318" stroke={C.goldS} strokeWidth={4} />
      <path d={`M0,-316 Q26,${-312 + w} 56,${-306 + w} L40,${-296 + w * 0.5} L56,${-284 + w * 0.5} Q26,${-288 - w} 0,-292 Z`} fill="#7A2C52" />
    </g>
  );
};

export const Fire: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Glow x={0} y={-30} r={120} color="#FFC46B" o={0.5 + Math.sin(f * 0.4) * 0.08} />
      <path d="M-34,0 L34,-8 M-34,-8 L34,0" stroke="#4A2A18" strokeWidth={9} strokeLinecap="round" />
      <path d={`M0,${-70 - Math.sin(f * 0.7) * 6} C16,-48 28,-36 22,-14 C16,-2 -16,-2 -22,-14 C-28,-36 -14,-48 0,${-70 - Math.sin(f * 0.7) * 6} Z`} fill="#E8742B" />
      <path d="M0,-44 C8,-34 14,-26 10,-12 C6,-4 -6,-4 -10,-12 C-14,-26 -8,-34 0,-44 Z" fill="#F7D77E" />
    </g>
  );
};

export const HangLamp: React.FC<{x: number; y0: number; y1: number; seed?: number}> = ({x, y0, y1, seed = 0}) => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 36 + seed) * 2;
  const fl = 0.8 + Math.sin(f * 0.5 + seed) * 0.1;
  return (
    <g>
      <path d={`M${x},${y0} L${x},${y0 + 30}`} stroke={C.goldS} strokeWidth={3} />
      <g transform={`rotate(${sw} ${x} ${y0 + 30})`}>
        <path d={`M${x},${y0 + 30} L${x},${y1 - 80}`} stroke={C.goldS} strokeWidth={3} strokeDasharray="6 4" />
        <Glow x={x} y={y1 - 30} r={120} color="#FFD27A" o={0.6 * fl} />
        <path d={`M${x - 26},${y1 - 80} L${x + 26},${y1 - 80} L${x + 34},${y1 - 40} Q${x},${y1 - 14} ${x - 34},${y1 - 40} Z`} fill={C.gold} stroke={C.goldS} strokeWidth={2.4} />
        <path d={`M${x - 14},${y1 - 54} Q${x},${y1 - 88} ${x + 14},${y1 - 54} Q${x},${y1 - 40} ${x - 14},${y1 - 54} Z`} fill="#FFF3CE" opacity={0.9} />
        <circle cx={x} cy={y1 - 10} r={6} fill={C.gold} />
      </g>
    </g>
  );
};

// ---- Lanka: a golden fort with domes, flags, ramparts and a gate -----------------------------------
export const LankaFort: React.FC<{x: number; y: number; s?: number; glow?: number; night?: boolean}> = ({x, y, s = 1, glow = 1, night = false}) => {
  const wall = night ? '#C98A32' : '#E2A63A';
  const wallS = night ? '#8E5C20' : '#B7802A';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {glow > 0 && <Glow x={0} y={-90} r={190} color={night ? '#FFD27A' : '#FFE9A8'} o={0.55 * glow} />}
      <Dome x={-70} y={-120} w={90} h={90} color={wall} shade={wallS} flag={false} />
      <Dome x={70} y={-130} w={96} h={100} color={wall} shade={wallS} flag />
      <Dome x={0} y={-150} w={120} h={130} color="#F7D77E" shade={wall} flag seed={2} />
      <Chhatri x={-124} y={-70} w={50} color={wall} shade={wallS} />
      <Chhatri x={124} y={-70} w={50} color={wall} shade={wallS} />
      <rect x={-140} y={-70} width={280} height={70} fill={wall} />
      <rect x={-140} y={-70} width={280} height={8} fill="#F7D77E" />
      {Array.from({length: 11}, (_, i) => <rect key={i} x={-136 + i * 26} y={-84} width={14} height={16} fill={wall} />)}
      <path d={archPath(-26, -64, 52, 64)} fill="#6A3F2A" />
      {[-96, 96].map((ax, i) => <path key={i} d={archPath(ax - 14, -54, 28, 38)} fill={wallS} />)}
    </g>
  );
};

// ---- makara throne and chhatra --------------------------------------------------------------------
export const Chhatra: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0,-70 L0,-20" stroke={C.goldS} strokeWidth={5} />
    <circle cx={0} cy={-74} r={8} fill={C.gold} />
    <path d="M-170,0 Q-150,-70 0,-70 Q150,-70 170,0 Z" fill={C.gold} stroke={C.goldS} strokeWidth={3} />
    <path d="M-120,0 Q-100,-50 -60,-62 M120,0 Q100,-50 60,-62 M-60,0 Q-40,-50 0,-66 M60,0 Q40,-50 0,-66" stroke={C.goldS} strokeWidth={2.4} fill="none" />
    {Array.from({length: 13}, (_, i) => <circle key={i} cx={-168 + i * 28} cy={6} r={5.6} fill="#F7D77E" stroke={C.goldS} strokeWidth={1.2} />)}
    <path d="M-170,0 L170,0" stroke={C.garnet} strokeWidth={5} />
  </g>
);

export const Throne: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* dais */}
    {[0, 1, 2].map((i) => <rect key={i} x={-260 + i * 24} y={-i * 26} width={520 - i * 48} height={26} fill={i % 2 ? '#8A506B' : '#6A3B55'} stroke="#2A1020" strokeWidth={2} />)}
    {/* arched back */}
    <path d={archPath(-130, -540, 260, 480)} fill="#E2A63A" stroke={C.goldS} strokeWidth={4} />
    <path d={archPath(-104, -510, 208, 450)} fill="#8C2D19" />
    <path d={archPath(-92, -496, 184, 436)} fill="none" stroke="#F7D77E" strokeWidth={3} strokeDasharray="3 9" strokeLinecap="round" />
    {/* makara heads at the arch ends */}
    {[-1, 1].map((sx) => (
      <g key={sx} transform={`translate(${sx * 132} -300) scale(${sx} 1)`}>
        <path d="M0,0 C20,-40 70,-50 76,-90 C60,-80 36,-84 20,-110 C10,-80 -6,-50 0,0 Z" fill={C.gold} stroke={C.goldS} strokeWidth={2.4} />
        <circle cx={44} cy={-80} r={5} fill="#8C2D19" />
        <path d="M20,-110 C30,-130 50,-132 56,-120" fill="none" stroke={C.goldS} strokeWidth={3} strokeLinecap="round" />
      </g>
    ))}
    {/* seat cushion */}
    <path d="M-150,-60 Q0,-92 150,-60 L150,-26 Q0,-8 -150,-26 Z" fill="#B5394A" stroke="#6E1F12" strokeWidth={2.4} />
    <path d="M-150,-40 Q0,-22 150,-40" fill="none" stroke={C.gold} strokeWidth={5} />
  </g>
);

// ---- faceless silhouettes (armies, bands) --------------------------------------------------------
export type SoldierKind = 'stand' | 'march' | 'crouch' | 'fallen' | 'sit';
export const Soldier: React.FC<{x: number; y: number; h: number; kind?: SoldierKind; ph?: number; rise?: number; flip?: boolean; fill?: string; rim?: string; spear?: boolean; pennant?: boolean; o?: number; fall?: number; helm?: boolean}> = ({
  x, y, h, kind = 'stand', ph = 0, rise = 1, flip = false, fill, rim, spear = true, pennant = false, o = 1, fall = 0, helm = false,
}) => {
  const p = usePal();
  const col = fill ?? p.people;
  const rc = rim ?? p.peopleRim;
  const crouch = kind === 'crouch' ? 1 - rise : 0;
  const sw = kind === 'march' ? Math.sin(ph) * 9 : 0;
  const sy = 1 - crouch * 0.38;
  const rot = fall * 84;
  const sink = fall * 30;
  return (
    <g transform={`translate(${x} ${y + sink}) rotate(${rot}) scale(${(flip ? -1 : 1) * h / 100} ${(h / 100) * sy})`} opacity={o}>
      {kind !== 'sit' && (
        <>
          <path d={`M-6,-38 L${-9 + sw},0`} stroke={col} strokeWidth={9} strokeLinecap="round" />
          <path d={`M6,-38 L${9 - sw},0`} stroke={col} strokeWidth={9} strokeLinecap="round" />
        </>
      )}
      {kind === 'sit' && <ellipse cx={0} cy={-14} rx={34} ry={16} fill={col} />}
      <path d={kind === 'sit' ? 'M-20,-26 L-16,-68 Q0,-76 16,-68 L20,-26 Z' : 'M-16,-38 L-13,-74 Q0,-80 13,-74 L16,-38 Z'} fill={col} />
      <path d={kind === 'sit' ? 'M12,-66 L16,-68 L20,-26' : 'M9,-72 L13,-74 L16,-38'} stroke={rc} strokeWidth={2} fill="none" strokeLinecap="round" />
      <circle cx={0} cy={kind === 'sit' ? -82 : -88} r={11} fill={col} />
      {helm && <path d="M-11,-92 L0,-122 L11,-92 Z" fill={col} />}
      {spear && !fall && <path d="M20,-6 L22,-122" stroke={col} strokeWidth={3.2} strokeLinecap="round" />}
      {spear && !fall && <path d="M22,-122 l-4,10 l8,0 z" fill={col} />}
      {pennant && !fall && <path d="M22,-118 l22,6 l-22,8 z" fill="#7A2C52" />}
      <path d={kind === 'sit' ? 'M-18,-62 L20,-50' : 'M-14,-70 L20,-58'} stroke={col} strokeWidth={7} strokeLinecap="round" />
    </g>
  );
};

// ---- video 30 (Sita, Agni Pariksha): the pyre, the flame walls, speech arcs, witness tokens ----------
// The fire is flames and a pit only. No figure of Agni or any god is drawn anywhere.
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

// A flame tongue from base (bx, by) to tip (tx, ty), half-width wd measured across the tongue.
const tongue = (bx: number, by: number, tx: number, ty: number, wd: number) => {
  const dx = tx - bx;
  const dy = ty - by;
  const L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L;
  const ny = dx / L;
  const mx = (bx + tx) / 2;
  const my = (by + ty) / 2;
  return `M${(bx + nx * wd).toFixed(1)},${(by + ny * wd).toFixed(1)} Q${(mx + nx * wd * 1.3).toFixed(1)},${(my + ny * wd * 1.3).toFixed(1)} ${tx.toFixed(1)},${ty.toFixed(1)} Q${(mx - nx * wd * 0.7).toFixed(1)},${(my - ny * wd * 0.7).toFixed(1)} ${(bx - nx * wd).toFixed(1)},${(by - ny * wd).toFixed(1)} Z`;
};

// The pyre: a log pile on a stone pit. Origin = centre of the pit on the ground.
// build 0..1 stacks the logs (10 logs, bottom first). lit 0..1 lights the flame. size 0..1 is the flame
// height (700 px at 1). light 0..1 is the warm pool on the ground. energy 0..1 is the flicker (tied to the voice).
export const Pyre: React.FC<{x: number; y: number; build?: number; lit?: number; size?: number; light?: number; energy?: number; embers?: boolean}> = ({
  x, y, build = 1, lit = 0, size = 1, light = 0, energy = 0.3, embers = true,
}) => {
  const f = useCurrentFrame();
  const L = clamp01(lit);
  const S = Math.max(0, size);
  const logRows: number[][] = [[-105, -35, 35, 105], [-70, 0, 70], [-35, 35], [0]];
  const logs = logRows.flatMap((xs, row) => xs.map((lx) => ({lx, row})));
  const n = logs.length;
  const stones = Array.from({length: 8}, (_, i) => {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    return {sx: Math.cos(a) * 170, sy: Math.sin(a) * 30, k: i};
  });
  const stone = (s: {sx: number; sy: number; k: number}) => (
    <ellipse key={`s${s.k}`} cx={s.sx} cy={s.sy} rx={30} ry={15} fill="#C9A06A" stroke="#8E5C26" strokeWidth={2} />
  );
  const sway = Math.sin(f * 0.09) * 14 * energy + Math.sin(f * 0.23) * 6;
  const flick = 1 + Math.sin(f * 0.6) * 0.04 + energy * 0.06 * Math.sin(f * 1.7);
  const Hh = 700 * S * L * flick;
  const Wd = 110 * (0.4 + 0.6 * S) * (0.5 + 0.5 * L);
  return (
    <g transform={`translate(${x} ${y})`}>
      {light > 0 && <ellipse cx={0} cy={22} rx={340} ry={70} fill="#FFC46B" opacity={0.25 * light} />}
      {stones.filter((s) => s.sy < 0).map(stone)}
      <ellipse cx={0} cy={0} rx={150} ry={24} fill="#2A0F08" />
      {logs.map((lg, k) => {
        const t = clamp01(build * n - k);
        if (t <= 0) return null;
        const w = 66;
        const hgt = 26;
        return (
          <g key={k} transform={`translate(${lg.lx} ${-lg.row * 28}) scale(1 ${t})`} opacity={Math.min(1, t * 1.5)}>
            <rect x={-w / 2} y={-hgt} width={w} height={hgt} rx={12} fill="#7A4A2A" stroke="#4A2A18" strokeWidth={2} />
            <ellipse cx={-w / 2 + 3} cy={-hgt / 2} rx={5} ry={hgt / 2 - 4} fill="#C9955A" />
            <rect x={-w / 2 + 12} y={-hgt + 8} width={w - 24} height={3} fill="#5A3320" opacity={0.6} />
          </g>
        );
      })}
      {(light > 0 || L > 0) && <Glow x={0} y={-90} r={260} color="#FFC46B" o={0.5 * Math.max(light, L)} />}
      {L > 0 && S > 0 && (
        <g transform="translate(0 -112)">
          <path d={tongue(-60, 0, -60 + sway * 1.1, -Hh * 0.72, Wd * 0.7)} fill="#E8742B" stroke="#8C2D19" strokeWidth={2.5} />
          <path d={tongue(60, 0, 60 - sway * 0.8, -Hh * 0.74, Wd * 0.7)} fill="#E8742B" stroke="#8C2D19" strokeWidth={2.5} />
          <path d={tongue(0, 0, sway, -Hh, Wd)} fill="#E8742B" stroke="#8C2D19" strokeWidth={2.5} />
          <path d={tongue(0, 0, sway * 0.8, -Hh * 0.76, Wd * 0.62)} fill="#F7D77E" />
          <path d={tongue(0, 0, sway * 0.5, -Hh * 0.44, Wd * 0.3)} fill="#FFF3CE" />
        </g>
      )}
      {embers && L > 0 && Array.from({length: 12}, (_, i) => {
        if (i / 12 > 0.35 + 0.65 * Math.min(1, S)) return null;
        const rise = (f * (1.1 + rnd(i, 1) * 0.8) + i * 73) % 260;
        const ex = (rnd(i, 2) - 0.5) * 170 + Math.sin(f * 0.05 + i) * 10;
        return <circle key={`e${i}`} cx={ex} cy={-130 - rise * (0.6 + 0.6 * Math.min(1, S))} r={2.2 + rnd(i, 3) * 1.8} fill="#FFC46B" opacity={(1 - rise / 260) * L} />;
      })}
      {stones.filter((s) => s.sy >= 0).map(stone)}
    </g>
  );
};

// A low flame wall (line 6): a row of flame tongues standing on a base line. Keep the tips low: they stay at
// chest height at most, so no flame is above her shoulders and nothing rings her head. `tip` is the tallest
// tongue in px above the base line. The tongues flicker; `energy` sets how much.
export const FlameWall: React.FC<{x0: number; x1: number; baseY: number; tip: number; n?: number; wd?: number; energy?: number}> = ({
  x0, x1, baseY, tip, n = 5, wd = 22, energy = 0.6,
}) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({length: n}, (_, i) => {
        const u = n === 1 ? 0.5 : i / (n - 1);
        const bx = x0 + (x1 - x0) * u;
        const sway = (u - 0.5) * 30 + Math.sin(f * 0.19 + i * 1.7) * 9 * energy;
        const h = tip * (0.8 + 0.2 * (0.5 + 0.5 * Math.sin(f * 0.13 + i * 2.3)));
        return (
          <g key={i}>
            <path d={tongue(bx, baseY, bx + sway, baseY - h, wd)} fill="#E8742B" stroke="#8C2D19" strokeWidth={2.5} />
            <path d={tongue(bx, baseY, bx + sway * 0.6, baseY - h * 0.6, wd * 0.6)} fill="#F7D77E" />
          </g>
        );
      })}
    </g>
  );
};

// Gold dotted speech arcs from the flame to a person (line 7). p[i] 0 to 1 is how far arc i has travelled.
// lift: how high the arcs bulge above the straight line (default 130). Video 30 uses a low lift so they stay under the heads.
export const SpeechArcs: React.FC<{from: [number, number]; to: [number, number]; p: number[]; lift?: number}> = ({from, to, p, lift = 130}) => (
  <g>
    {p.map((pr, a) => {
      const cx = (from[0] + to[0]) / 2;
      const cy = (from[1] + to[1]) / 2 - lift + (a - 1) * 60;
      return Array.from({length: 14}, (_, k) => {
        const t = k / 13;
        if (t > pr) return null;
        const x = (1 - t) * (1 - t) * from[0] + 2 * t * (1 - t) * cx + t * t * to[0];
        const y = (1 - t) * (1 - t) * from[1] + 2 * t * (1 - t) * cy + t * t * to[1];
        return <circle key={`${a}-${k}`} cx={x} cy={y} r={pr - t < 0.08 ? 7 : 4.5} fill={C.gold} stroke={C.goldS} strokeWidth={1.2} />;
      });
    })}
  </g>
);

// Witness and world tokens: plain fills, no glow. flame, sun and wind (line 4); sun, hill and wave (line 8).
export const Token: React.FC<{kind: 'flame' | 'sun' | 'wind' | 'hill' | 'wave'; x: number; y: number; s?: number; o?: number}> = ({kind, x, y, s = 1, o = 1}) => {
  let body: React.ReactNode;
  if (kind === 'flame') {
    body = (
      <>
        <path d="M0,-60 C22,-34 34,-18 26,4 C20,22 -20,22 -26,4 C-34,-18 -22,-34 0,-60 Z" fill="#E8742B" stroke="#8C2D19" strokeWidth={3} />
        <path d="M0,-30 C10,-18 15,-10 11,2 C8,12 -8,12 -11,2 C-15,-10 -10,-18 0,-30 Z" fill="#F7D77E" />
      </>
    );
  } else if (kind === 'sun') {
    body = (
      <>
        <circle cx={0} cy={0} r={44} fill="#FFF3CE" stroke={C.gold} strokeWidth={5} />
        <circle cx={0} cy={0} r={22} fill={C.gold} />
      </>
    );
  } else if (kind === 'wind') {
    body = (
      <>
        <path d="M-60,-10 C-20,-42 30,-32 40,0 C48,22 10,30 0,12" fill="none" stroke={C.teal} strokeWidth={9} strokeLinecap="round" />
        <path d="M-40,18 C-10,2 30,8 44,26" fill="none" stroke={C.teal} strokeWidth={7} strokeLinecap="round" />
      </>
    );
  } else if (kind === 'hill') {
    body = (
      <>
        <path d="M-84,36 Q-40,-40 0,-8 Q42,-50 88,36 Z" fill="#7F9558" stroke="#4E7A4A" strokeWidth={3} />
        <path d="M30,-6 L30,-54" stroke="#7A4A2A" strokeWidth={6} strokeLinecap="round" />
        <circle cx={30} cy={-66} r={22} fill="#4E7A4A" />
      </>
    );
  } else {
    body = (
      <>
        <path d="M-74,0 q18,-16 36,0 q18,16 36,0 q18,-16 36,0" fill="none" stroke="#3F7BA6" strokeWidth={9} strokeLinecap="round" />
        <path d="M-74,26 q18,-16 36,0 q18,16 36,0 q18,-16 36,0" fill="none" stroke="#5A93BC" strokeWidth={7} strokeLinecap="round" />
      </>
    );
  }
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>{body}</g>;
};

// ---- video 31 (Sita, Dharti Devi): new pieces -----------------------------------------------------------

// Petals falling from the top (ambient mover). amount 0 to 1: how many of the n petals are in the air.
// speed scales the fall; x0..x1 is the band they fall in.
export const Petals: React.FC<{n?: number; amount?: number; seed?: number; x0?: number; x1?: number; speed?: number}> = ({
  n = 26, amount = 1, seed = 0, x0 = 0, x1 = 1080, speed = 1,
}) => {
  const f = useCurrentFrame();
  const span = 2100;
  return (
    <g>
      {Array.from({length: n}, (_, i) => {
        if (i / n >= amount) return null;
        const y = ((rnd(i, seed + 1) * span + f * (2.2 + rnd(i, seed + 2) * 1.6) * speed) % span) - 120;
        const x = x0 + rnd(i, seed + 3) * (x1 - x0) + Math.sin(f / 22 + i * 1.7) * 26;
        const rot = f * 2.4 + i * 47;
        return (
          <ellipse key={i} cx={x} cy={y} rx={10} ry={5.5} transform={`rotate(${rot} ${x} ${y})`}
            fill={i % 3 === 0 ? '#FFF6E6' : '#F6B9C6'} stroke="#D98AA0" strokeWidth={1.2} opacity={0.95} />
        );
      })}
    </g>
  );
};

// Jasmine flower (white star, gold centre). Draws around (0, 0).
export const JasmineFlower: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2, 3, 4, 5].map((k) => (
      <ellipse key={k} cx={0} cy={-13} rx={7} ry={13} transform={`rotate(${k * 60})`} fill="#FFF6E6" stroke="#D9C8A0" strokeWidth={1} />
    ))}
    <circle cx={0} cy={0} r={4.5} fill={C.gold} stroke={C.goldS} strokeWidth={1} />
  </g>
);

// Naga throne (video 31, lines 6 to 7): a gold lotus-back seat held up by three hooded nagas (own design, not the
// makara Throne). Feet on the floor at (x, y). rise 0 to 1: the throne comes up from below the floor; the caller clips
// it at the floor line so it looks as if it grows out of the seam.
export const NagaThrone: React.FC<{x: number; y: number; s?: number; rise?: number}> = ({x, y, s = 1, rise = 1}) => {
  const dy = (1 - rise) * 430;
  const naga = (nx: number) => (
    <g key={nx}>
      <path d={`M${nx - 16},0 C${nx - 42},-40 ${nx - 48},-90 ${nx - 30},-112 Q${nx},-124 ${nx + 30},-112 C${nx + 48},-90 ${nx + 42},-40 ${nx + 16},0 Z`}
        fill="#1F6F78" stroke="#123F46" strokeWidth={3} strokeLinejoin="round" />
      <path d={`M${nx},-8 L${nx},-100`} stroke="#2A9D8F" strokeWidth={4} strokeDasharray="6 10" fill="none" opacity={0.6} />
      <circle cx={nx - 9} cy={-86} r={4} fill={C.gold} />
      <circle cx={nx + 9} cy={-86} r={4} fill={C.gold} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y + dy}) scale(${s})`}>
      {/* lotus back */}
      <path d="M-150,-170 C-176,-290 -120,-360 0,-404 C120,-360 176,-290 150,-170 Z" fill={C.gold} stroke={C.goldS} strokeWidth={4} />
      <path d="M-118,-176 C-136,-280 -92,-340 0,-376 C92,-340 136,-280 118,-176 Z" fill={C.goldL} stroke={C.goldS} strokeWidth={2.4} />
      <path d="M0,-374 L0,-180 M-60,-330 Q-70,-260 -40,-180 M60,-330 Q70,-260 40,-180" stroke={C.goldS} strokeWidth={2.4} fill="none" />
      <circle cx={0} cy={-402} r={9} fill={C.gold} stroke={C.goldS} strokeWidth={1.6} />
      {/* three nagas under the seat */}
      {[-110, 0, 110].map((nx) => naga(nx))}
      {/* cushion and seat */}
      <path d="M-150,-170 Q0,-196 150,-170 L150,-150 Q0,-176 -150,-150 Z" fill="#B5394A" stroke="#6E1F12" strokeWidth={2.4} />
      <rect x={-150} y={-152} width={300} height={40} rx={10} fill={C.gold} stroke={C.goldS} strokeWidth={4} />
      <path d="M-130,-132 L130,-132" stroke={C.goldL} strokeWidth={4} />
    </g>
  );
};

// A faceless sage (video 31, Sabha): matted cone of hair, robe, joined hands. Feet at (x, y), h is its height.
export const SageSil: React.FC<{x: number; y: number; h: number; fill: string; rim: string}> = ({x, y, h, fill, rim}) => (
  <g transform={`translate(${x} ${y}) scale(${h / 600})`}>
    <path d="M-80,0 L-46,-300 Q0,-318 46,-300 L80,0 Z" fill={fill} stroke={rim} strokeWidth={3} strokeLinejoin="round" />
    <path d="M-34,-330 L-44,-430 L0,-470 L44,-430 L34,-330 Z" fill={fill} stroke={rim} strokeWidth={3} strokeLinejoin="round" />
    <ellipse cx={0} cy={-340} rx={34} ry={40} fill={fill} stroke={rim} strokeWidth={3} />
    <ellipse cx={0} cy={-268} rx={20} ry={13} fill={fill} stroke={rim} strokeWidth={3} />
  </g>
);

// Open book (video 31, line 8). turn 0 to 1 lifts the right page.
export const OpenBook: React.FC<{x: number; y: number; s?: number; turn?: number}> = ({x, y, s = 1, turn = 0}) => {
  const lift = turn * 46;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-176,6 L176,6" stroke={C.madder} strokeWidth={10} strokeLinecap="round" />
      <path d="M-170,0 Q-90,-22 0,0 L0,-120 Q-90,-142 -170,-120 Z" fill="#FFF6E0" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M0,0 Q90,${-22 - lift} 170,0 L170,-120 Q90,${-142 - lift} 0,-120 Z`} fill="#FFF6E0" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
      {[-130, -100, -70].map((yy, i) => <path key={i} d={`M-140,${yy} Q-100,${yy - 8} -40,${yy}`} stroke={C.goldS} strokeWidth={3} fill="none" opacity={0.6} />)}
    </g>
  );
};

// A blank speech bubble (video 31, line 2: the words people say, with no words written). Draws around (0, 0).
export const BlankBubble: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={0} rx={70} ry={48} fill="#FFF6E0" stroke={C.ink} strokeWidth={4} />
    <path d="M-26,40 L-40,70 L-6,46 Z" fill="#FFF6E0" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

// ---- video 32 (Ekalavya): the clay Drona, a dog, arrows, a leaf-cup, a macro hand, a bow on the grass ----

// The clay Drona on its mound. Seated figure, base (mound) at (0, 0), about 300 units tall. `grow` 0 to 1 rises it
// from the base (the clay being shaped); garland and diya are optional. Ochre clay, closed calm eyes, no halo.
export const ClayDrona: React.FC<{x: number; y: number; s?: number; grow?: number; garland?: boolean; lit?: number}> = ({
  x, y, s = 1, grow = 1, garland = true, lit = 0,
}) => {
  const k = 0.12 + 0.88 * clamp01(grow);
  const OCH = '#C98B4E';
  const OCHS = '#A56A36';
  const OL = '#5A3620';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-190,0 Q-170,-44 0,-48 Q170,-44 190,0 Z" fill="#B98A4E" stroke="#7A5530" strokeWidth={3} />
      <path d="M-120,-6 Q-100,-24 -70,-22" fill="none" stroke="#8C6A3E" strokeWidth={3} strokeLinecap="round" />
      <path d="M70,-6 Q96,-22 124,-10" fill="none" stroke="#8C6A3E" strokeWidth={3} strokeLinecap="round" />
      <g transform={`translate(0 0) scale(1 ${k})`}>
        <ellipse cx={0} cy={-44} rx={112} ry={36} fill={OCH} stroke={OL} strokeWidth={3} />
        <path d="M-64,-50 Q-74,-160 -54,-190 Q0,-206 54,-190 Q74,-160 64,-50 Q0,-30 -64,-50 Z" fill={OCH} stroke={OL} strokeWidth={3} strokeLinejoin="round" />
        <path d="M-40,-150 Q0,-130 40,-150" fill="none" stroke={OCHS} strokeWidth={5} strokeLinecap="round" />
        <path d="M-52,-168 Q-94,-130 -74,-62" fill="none" stroke={OCH} strokeWidth={26} strokeLinecap="round" />
        <path d="M52,-168 Q94,-130 74,-62" fill="none" stroke={OCH} strokeWidth={26} strokeLinecap="round" />
        <ellipse cx={-64} cy={-56} rx={15} ry={11} fill={OCHS} stroke={OL} strokeWidth={2} />
        <ellipse cx={64} cy={-56} rx={15} ry={11} fill={OCHS} stroke={OL} strokeWidth={2} />
        <circle cx={0} cy={-226} r={46} fill={OCH} stroke={OL} strokeWidth={3} />
        <circle cx={0} cy={-272} r={18} fill={OCH} stroke={OL} strokeWidth={3} />
        <path d="M-24,-236 Q-18,-228 -12,-236" fill="none" stroke={OL} strokeWidth={3} strokeLinecap="round" />
        <path d="M12,-236 Q18,-228 24,-236" fill="none" stroke={OL} strokeWidth={3} strokeLinecap="round" />
        <path d="M-10,-200 Q0,-194 10,-200" fill="none" stroke={OL} strokeWidth={2.4} strokeLinecap="round" />
        <path d="M-30,-258 L30,-258" stroke={OCHS} strokeWidth={3} />
        {garland && (
          <g>
            <path d="M-54,-196 Q0,-128 54,-196" fill="none" stroke="#E8D9B0" strokeWidth={2.4} />
            {Array.from({length: 9}, (_, i) => {
              const t = i / 8;
              const gx = (1 - t) * (1 - t) * -54 + t * t * 54;
              const gy = (1 - t) * (1 - t) * -196 + 2 * t * (1 - t) * -128 + t * t * -196;
              return <circle key={i} cx={gx} cy={gy} r={6} fill={i % 3 === 1 ? '#F3A6B8' : '#FFF6E0'} stroke="#8A6A3E" strokeWidth={1} />;
            })}
          </g>
        )}
      </g>
      {/* wild flowers at the foot of the mound */}
      {garland && [-150, -120, 128, 150].map((fx, i) => (
        <g key={i} transform={`translate(${fx} ${-8 - (i % 2) * 6})`}>
          <path d="M0,0 L0,-20" stroke="#3E5A2A" strokeWidth={2.4} />
          <circle cx={0} cy={-26} r={5} fill={i % 2 ? '#FFF6E0' : '#F3A6B8'} stroke="#8A6A3E" strokeWidth={1} />
        </g>
      ))}
      {lit > 0 && <Diya x={0} y={-6} s={0.9} lit={lit} />}
    </g>
  );
};

// A dog barking, facing right. Ground at (0, 0), about 250 units wide. `bark` 0 to 1 opens the jaw;
// `wag` drives the tail. The mouth point (where arrows go in) is DOG_MOUTH.
export const DOG_MOUTH = {x: 176, y: -126};
export const Dog: React.FC<{x: number; y: number; s?: number; bark?: number; wag?: number}> = ({x, y, s = 1, bark = 0, wag = 0}) => {
  const f = useCurrentFrame();
  const tail = Math.sin(f * 0.5) * 14 * wag;
  const jaw = 22 * clamp01(bark);
  const D = '#B07A44';
  const Dk = '#7A4E2A';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M-96,-128 Q-132,-176 ${-120 + tail},-196`} fill="none" stroke={D} strokeWidth={18} strokeLinecap="round" />
      <path d="M-70,-70 L-60,0 L-40,0 L-46,-70 Z" fill={Dk} stroke="#3A2214" strokeWidth={2.5} />
      <path d="M-14,-70 L-6,0 L14,0 L8,-70 Z" fill={Dk} stroke="#3A2214" strokeWidth={2.5} />
      <path d="M40,-70 L48,0 L68,0 L60,-70 Z" fill={Dk} stroke="#3A2214" strokeWidth={2.5} />
      <path d="M92,-70 L100,0 L118,0 L110,-70 Z" fill={Dk} stroke="#3A2214" strokeWidth={2.5} />
      <ellipse cx={-6} cy={-104} rx={104} ry={50} fill={D} stroke="#3A2214" strokeWidth={3} />
      <path d="M-40,-140 Q40,-160 90,-132" fill="none" stroke={Dk} strokeWidth={6} strokeLinecap="round" opacity={0.45} />
      {/* head */}
      <circle cx={100} cy={-150} r={54} fill={D} stroke="#3A2214" strokeWidth={3} />
      <path d="M86,-196 Q70,-160 88,-130 Q104,-160 100,-196 Z" fill={Dk} stroke="#3A2214" strokeWidth={2.5} strokeLinejoin="round" />
      <ellipse cx={150} cy={-134} rx={40} ry={26} fill={D} stroke="#3A2214" strokeWidth={3} />
      {bark > 0.02 && (
        <ellipse cx={158} cy={-108 + jaw * 0.2} rx={34} ry={6 + jaw * 0.5} fill="#7A2A2A" stroke="#3A2214" strokeWidth={2} />
      )}
      <path d="M186,-140 Q192,-130 186,-122" fill="none" stroke="#3A2214" strokeWidth={3} strokeLinecap="round" />
      <ellipse cx={186} cy={-134} rx={7} ry={6} fill="#1A0F08" />
      <circle cx={116} cy={-164} r={7} fill="#FFF6E0" stroke="#3A2214" strokeWidth={1.5} />
      <circle cx={118} cy={-164} r={3.4} fill="#1A0F08" />
    </g>
  );
};

// Arrows, one shaft each, tips pointing right, fletching at the left end. Drawn around (x, y) = the tip of the
// middle arrow. `n` arrows stacked `gap` apart; `p` 0 to 1 slides each one in from the left in turn.
export const ArrowRow: React.FC<{x: number; y: number; n?: number; gap?: number; p?: number; len?: number}> = ({
  x, y, n = 7, gap = 9, p = 1, len = 190,
}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const q = clamp01((p * (n + 1) - i) / 2);
      const e = q * q * (3 - 2 * q);
      const yy = y + (i - (n - 1) / 2) * gap;
      const xx = x - len + (1 - e) * -380;
      return (
        <g key={i} transform={`translate(${xx} ${yy})`} opacity={q > 0 ? 1 : 0}>
          <path d={`M0,0 L${len - 16},0`} stroke="#E9DCC0" strokeWidth={5} strokeLinecap="round" />
          <path d={`M${len - 18},-7 L${len},0 L${len - 18},7 Z`} fill="#FFF4D8" stroke="#8C2D19" strokeWidth={1.4} />
          <path d="M0,0 L-18,-12 L-12,0 L-18,12 Z" fill={i === 3 ? '#C8372D' : '#FFF4D8'} stroke="#8C2D19" strokeWidth={1.2} />
        </g>
      );
    })}
  </g>
);

// A folded leaf-cup held between two palms, with a cream cloth draped over the hands. Drawn around (0, 0).
// Green and cream only: no red, no wound colours.
export const LeafCup: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-58,-2 Q-30,24 0,24 Q30,24 58,-2" fill="none" stroke="#FFF3D2" strokeWidth={14} strokeLinecap="round" />
    <path d="M-58,-2 Q-30,24 0,24 Q30,24 58,-2" fill="none" stroke="#E8D9B0" strokeWidth={2} />
    <path d="M-30,-12 Q-34,12 0,20 Q34,12 30,-12 Q0,-4 -30,-12 Z" fill="#7FA356" stroke="#3E5A2A" strokeWidth={2.4} strokeLinejoin="round" />
    <path d="M-24,-8 Q0,4 24,-8 Q12,-16 0,-14 Q-12,-16 -24,-8 Z" fill="#A4C872" stroke="#3E5A2A" strokeWidth={1.6} />
    <path d="M0,-14 L0,18" stroke="#3E5A2A" strokeWidth={1.8} />
  </g>
);

// A bow laid on the grass (not held). Drawn around (0, 0), about 300 units long.
export const BowLaid: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-150,0 Q0,-34 150,0" fill="none" stroke="#4A2A18" strokeWidth={13} strokeLinecap="round" />
    <path d="M-150,0 Q0,-34 150,0" fill="none" stroke="#7A4A2A" strokeWidth={8} strokeLinecap="round" />
    <path d="M-150,0 L150,0" stroke="#FFF4D8" strokeWidth={2} opacity={0.7} />
    <circle cx={-150} cy={0} r={7} fill={C.gold} stroke={C.goldS} strokeWidth={1.2} />
    <circle cx={150} cy={0} r={7} fill={C.gold} stroke={C.goldS} strokeWidth={1.2} />
  </g>
);

// A target on a stand: concentric rings and `hits` shafts stuck in it. Drawn around (0, 0), about 200 units tall.
export const Target: React.FC<{x: number; y: number; s?: number; hits?: number}> = ({x, y, s = 1, hits = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-6,0 L-14,-120 M6,0 L14,-120" stroke="#5A3320" strokeWidth={6} strokeLinecap="round" />
    <circle cx={0} cy={-150} r={70} fill="#FFF4D8" stroke="#8C2D19" strokeWidth={4} />
    <circle cx={0} cy={-150} r={48} fill="#C8372D" />
    <circle cx={0} cy={-150} r={26} fill="#FFF4D8" />
    <circle cx={0} cy={-150} r={10} fill="#C8372D" />
    {Array.from({length: hits}, (_, i) => (
      <path key={i} d={`M${-22 + i * 14},${-150 + i * 4} L${-74 + i * 14},${-150 + i * 4 - 26}`} stroke="#E9DCC0" strokeWidth={4} strokeLinecap="round" />
    ))}
  </g>
);

// An open right hand, palm up, thumb straight out, drawn large (a macro). Drawn around (0, 0), about 260 units tall.
export const BigHand: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const SK = '#B98456';
  const SKS = '#6E4327';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[[-54, -150, 110], [-22, -168, 124], [10, -164, 118], [40, -140, 98]].map(([fx, fy, fh], i) => (
        <rect key={i} x={fx} y={fy} width={28} height={fh} rx={14} fill={SK} stroke={SKS} strokeWidth={4} />
      ))}
      {/* thumb first, so the palm covers its root: one hand, no detached piece */}
      <g transform="translate(20 -4) rotate(-22)">
        <rect x={0} y={-17} width={104} height={34} rx={17} fill={SK} stroke={SKS} strokeWidth={4} />
      </g>
      <path d="M-74,-30 Q-80,-96 -40,-110 L56,-110 Q88,-96 74,-30 Q60,48 0,56 Q-60,48 -74,-30 Z" fill={SK} stroke={SKS} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-30,-40 Q0,-30 30,-40" fill="none" stroke={SKS} strokeWidth={3} strokeLinecap="round" opacity={0.5} />
    </g>
  );
};

// ---- video 33 (Sabha Parva, the dice game): stakes, dice, the three-lamp tray, the gold heap, a plain seat ------

// A stake token (casket, bow, crown or lotus). `slide` 0 to 1 moves it `travel` units to the right and fades it
// out at the edge of the board. Used both ways: off the board (slide 0 to 1) and back home (1 to 0).
export type StakeKind = 'casket' | 'bow' | 'crown' | 'lotus';
export const StakeToken: React.FC<{kind: StakeKind; x: number; y: number; s?: number; slide?: number; travel?: number; o?: number}> = ({
  kind, x, y, s = 1, slide = 0, travel = 320, o = 1,
}) => {
  const op = o * (1 - Math.max(0, slide - 0.6) / 0.4);
  return (
    <g transform={`translate(${x + travel * slide} ${y}) scale(${s})`} opacity={op}>
      {kind === 'casket' && (
        <>
          <rect x={-46} y={-26} width={92} height={52} rx={6} fill="#8E5A2E" stroke="#5A3618" strokeWidth={4} />
          <rect x={-46} y={-26} width={92} height={18} rx={5} fill="#B47A3E" stroke="#5A3618" strokeWidth={3} />
          <rect x={-8} y={-8} width={16} height={16} fill={C.gold} stroke={C.goldS} strokeWidth={2} />
        </>
      )}
      {kind === 'bow' && (
        <>
          <path d="M-6,-50 Q-44,0 -6,50" fill="none" stroke="#5A3618" strokeWidth={8} strokeLinecap="round" />
          <path d="M-6,-50 Q-44,0 -6,50" fill="none" stroke={C.gold} strokeWidth={2.4} strokeLinecap="round" />
          <line x1={-6} y1={-50} x2={-6} y2={50} stroke="#FFF4D8" strokeWidth={2} />
        </>
      )}
      {kind === 'crown' && (
        <path d="M-44,30 L-44,-10 L-22,8 L0,-30 L22,8 L44,-10 L44,30 Z" fill={C.gold} stroke={C.goldS} strokeWidth={4} strokeLinejoin="round" />
      )}
      {kind === 'lotus' && (
        <>
          {[-22, 0, 22].map((px, i) => (
            <path key={i} d={`M${px},26 Q${px * 1.6},-10 ${px * 0.6},-34 Q${px},-10 ${px},26 Z`} fill={i === 1 ? '#F4B6C2' : '#F8D0D8'} stroke="#A84C62" strokeWidth={2.4} />
          ))}
        </>
      )}
    </g>
  );
};

// A die lying flat or turned (face 1 to 6). Ivory cube, dark red pips.
const PIPS: Record<number, [number, number][]> = {
  1: [[0, 0]],
  2: [[-14, -14], [14, 14]],
  3: [[-14, -14], [0, 0], [14, 14]],
  4: [[-14, -14], [14, -14], [-14, 14], [14, 14]],
  5: [[-14, -14], [14, -14], [0, 0], [-14, 14], [14, 14]],
  6: [[-14, -14], [14, -14], [-14, 0], [14, 0], [-14, 14], [14, 14]],
};
export const DiceCube: React.FC<{x: number; y: number; s?: number; face?: number; rot?: number}> = ({x, y, s = 1, face = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-36} y={-36} width={72} height={72} rx={12} fill="#FFF6E0" stroke={C.ink} strokeWidth={4} />
    {(PIPS[face] ?? PIPS[1]).map(([px, py], i) => <circle key={i} cx={px} cy={py} r={5.6} fill="#8E2A22" />)}
  </g>
);

// Gold coins in a heap, base at (0, 0), about 150 units wide. `dust` 0 to 1: the coins fade and grey dust rises.
export const GoldHeap: React.FC<{x: number; y: number; s?: number; dust?: number}> = ({x, y, s = 1, dust = 0}) => {
  const coins: [number, number][] = [[-70, -4], [-40, -18], [-8, -26], [26, -20], [60, -6], [-54, -40], [-18, -52], [18, -48], [48, -36], [0, -72], [-30, -74], [30, -70]];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={96} ry={22} fill={C.goldS} />
      {coins.map(([cx, cy], i) => (
        <ellipse key={i} cx={cx} cy={cy} rx={20} ry={9} fill={C.gold} stroke={C.goldS} strokeWidth={2} opacity={1 - dust * (0.5 + 0.5 * ((i * 37) % 10) / 10)} />
      ))}
      {dust > 0 && Array.from({length: 26}, (_, i) => {
        const px = ((i * 73) % 170) - 85;
        const py = -(((i * 41) % 60) + 6) * dust - 8 * (1 - dust);
        return <circle key={`d${i}`} cx={px * (0.9 + 0.3 * dust)} cy={py} r={3.2} fill="#8C8579" opacity={dust * 0.9} />;
      })}
    </g>
  );
};

// The three-lamp brass tray at a place on the floor. `lit` 0 or 1 per lamp (fractional allowed: the lamp fades in).
export const LampTray: React.FC<{x: number; y: number; s?: number; lit?: [number, number, number]}> = ({x, y, s = 1, lit = [0, 0, 0]}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={8} rx={170} ry={22} fill="#7A4A1E" stroke="#4A2A10" strokeWidth={4} />
    <ellipse cx={0} cy={0} rx={160} ry={18} fill={C.gold} stroke={C.goldS} strokeWidth={3} />
    {[-110, 0, 110].map((px, i) => <Diya key={i} x={px} y={-6} s={0.9} lit={lit[i]} />)}
  </g>
);

// A plain gold seat with a back, no throne ornament (Hastinapur). Base at (0, 0). The sitter is drawn after it.
export const PlainSeat: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-130,0 L-130,-380 Q-130,-420 -90,-420 L90,-420 Q130,-420 130,-380 L130,0 Z" fill="#B8862E" stroke={C.goldS} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-96} y={-370} width={192} height={320} rx={18} fill="#D9A94A" />
    <rect x={-160} y={-44} width={320} height={50} rx={10} fill="#B8862E" stroke={C.goldS} strokeWidth={4} />
    <rect x={-150} y={6} width={22} height={60} fill="#8A5E22" />
    <rect x={128} y={6} width={22} height={60} fill="#8A5E22" />
  </g>
);

// A gold question mark (the unanswered question of Draupadi, line 4). Centre at (0, 0), about 120 units tall.
export const QMark: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => {
  const d = 'M-44,-70 Q-44,-150 0,-150 Q50,-150 50,-94 Q50,-52 0,-26 L0,6';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <path d={d} fill="none" stroke={C.goldS} strokeWidth={30} strokeLinecap="round" />
      <path d={d} fill="none" stroke={C.gold} strokeWidth={20} strokeLinecap="round" />
      <circle cx={0} cy={56} r={14} fill={C.gold} stroke={C.goldS} strokeWidth={3} />
    </g>
  );
};

// A chariot wheel, eight spokes, gold hub (the four brothers' chariots, line 9).
export const ChariotWheel: React.FC<{x: number; y: number; r?: number; rot?: number}> = ({x, y, r = 110, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <circle cx={0} cy={0} r={r} fill="none" stroke="#6E4327" strokeWidth={16} />
    <circle cx={0} cy={0} r={r - 14} fill="none" stroke={C.gold} strokeWidth={4} />
    {Array.from({length: 8}, (_, i) => {
      const a = (i * Math.PI) / 4;
      return <line key={i} x1={0} y1={0} x2={Math.cos(a) * (r - 14)} y2={Math.sin(a) * (r - 14)} stroke="#6E4327" strokeWidth={7} />;
    })}
    <circle cx={0} cy={0} r={14} fill={C.gold} stroke={C.goldS} strokeWidth={3} />
  </g>
);

// A pale dream cloud (Vidur's "sapne ki jeet"). Centre at (0, 0), about 340 units wide.
export const DreamCloud: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M-150,40 Q-190,20 -160,-6 Q-170,-60 -110,-62 Q-80,-110 -30,-80 Q10,-120 60,-80 Q120,-90 120,-30 Q190,-20 160,30 Q150,60 100,50 L-100,50 Q-140,60 -150,40 Z"
      fill="#FFF6E0" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

// A bow standing upright beside a figure (the four brothers' bows). Centre at (0, 0), `h` tall.
export const BowArc: React.FC<{x: number; y: number; h?: number; flip?: boolean}> = ({x, y, h = 200, flip = false}) => {
  const d = `M0,${-h / 2} Q${-h * 0.22},0 0,${h / 2}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <path d={d} fill="none" stroke="#5A3618" strokeWidth={9} strokeLinecap="round" />
      <path d={d} fill="none" stroke={C.gold} strokeWidth={2.6} strokeLinecap="round" />
      <line x1={0} y1={-h / 2} x2={0} y2={h / 2} stroke="#FFF4D8" strokeWidth={1.6} />
    </g>
  );
};

export {rnd, Flag};
