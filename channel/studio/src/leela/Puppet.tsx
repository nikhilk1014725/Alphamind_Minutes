// "Leela" puppet-theatre cast (2026-11-18). Baseline look: Indian leather/paper puppet theatre
// (jointed limbs with brass pins, strings from above, warm back-light, dotted ornament).
// Every shape is drawn here from scratch. Figure origin = between the feet; facing right; ~600 units tall.
import React from 'react';

export const INK = '#3a1d0e';
export const GOLD = '#f2c14e';
export const GOLD_D = '#b9832a';

export type Pose = {
  head?: number; torso?: number;
  shL?: number; elL?: number; shR?: number; elR?: number;
  hipL?: number; knL?: number; hipR?: number; knR?: number;
  eye?: number; // 1 open, 0 closed
  tear?: number; // 0..1
  mouth?: number; // 0 closed .. 1 open (speaking)
};

export type Look = {
  skin: string; skinD: string;
  dhoti: string; dhotiD: string; trim: string;
  sash: string; crown: 'rama' | 'laksh' | 'ravana';
  hair: string; moustache?: boolean; bow?: boolean; heads?: number;
};

export const RAMA: Look = {skin: '#3f8fbf', skinD: '#2a6690', dhoti: '#f0b93a', dhotiD: '#c98b1f', trim: '#c2372b', sash: '#d0452f', crown: 'rama', hair: '#1d1410', bow: true};
export const LAKSH: Look = {skin: '#eab67c', skinD: '#c48a52', dhoti: '#e0762a', dhotiD: '#b0541a', trim: '#2f8a5a', sash: '#2f8a5a', crown: 'laksh', hair: '#1d1410', bow: true};
export const RAVANA: Look = {skin: '#b8452f', skinD: '#86301f', dhoti: '#3f7f4f', dhotiD: '#2b5c38', trim: '#f2c14e', sash: '#6a2a5a', crown: 'ravana', hair: '#140d0a', moustache: true, heads: 10};

const SW = 4; // outline width

export const Pin: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 6}) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={GOLD} stroke={INK} strokeWidth={2} />
    <circle cx={x} cy={y} r={r * 0.35} fill={GOLD_D} />
  </g>
);

export const Dots: React.FC<{pts: [number, number][]; r?: number; c?: string}> = ({pts, r = 3, c = GOLD}) => (
  <g>{pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={r} fill={c} />)}</g>
);

// A limb segment from (0,0) pointing down by length L, rounded, with an ornament band.
const Seg: React.FC<{L: number; w0: number; w1: number; fill: string; band?: number; bandC?: string}> = ({L, w0, w1, fill, band, bandC = GOLD}) => (
  <g>
    <path d={`M ${-w0 / 2} 0 Q ${-w0 / 2 - 3} ${L / 2} ${-w1 / 2} ${L} Q 0 ${L + w1 * 0.55} ${w1 / 2} ${L} Q ${w0 / 2 + 3} ${L / 2} ${w0 / 2} 0 Q 0 ${-w0 * 0.55} ${-w0 / 2} 0 Z`}
      fill={fill} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    {band !== undefined && <rect x={-(w0 + (w1 - w0) * band) / 2 - 1} y={L * band - 5} width={w0 + (w1 - w0) * band + 2} height={10} rx={4} fill={bandC} stroke={INK} strokeWidth={2} />}
  </g>
);

const Hand: React.FC<{fill: string}> = ({fill}) => (
  <g>
    <path d="M -11 0 Q -16 18 -8 30 Q 0 36 8 30 Q 15 20 11 0 Z" fill={fill} stroke={INK} strokeWidth={SW} />
    <path d="M 9 8 Q 20 12 16 22" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    <rect x={-12} y={-6} width={24} height={8} rx={3} fill={GOLD} stroke={INK} strokeWidth={2} />
  </g>
);

const Foot: React.FC<{fill: string}> = ({fill}) => (
  <g>
    <path d="M -12 -4 Q -14 14 -6 18 L 30 18 Q 36 14 28 8 Q 14 2 10 -4 Z" fill={fill} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M -12 2 L 12 2" stroke={GOLD} strokeWidth={5} />
    <Dots pts={[[-6, 2], [2, 2], [10, 2]]} r={2.2} c={INK} />
  </g>
);

const Arm: React.FC<{x: number; y: number; sh: number; el: number; look: Look; front: boolean; holdBow?: boolean}> = ({x, y, sh, el, look, front, holdBow}) => (
  <g transform={`translate(${x} ${y}) rotate(${sh})`}>
    <Seg L={92} w0={30} w1={24} fill={front ? look.skin : look.skinD} band={0.22} />
    <g transform={`translate(0 92) rotate(${el})`}>
      <Seg L={86} w0={24} w1={19} fill={front ? look.skin : look.skinD} band={0.88} />
      <g transform="translate(0 92)"><Hand fill={front ? look.skin : look.skinD} /></g>
      {holdBow && (
        <g transform="translate(2 104) rotate(-8)">
          <path d="M 0 -150 Q 46 0 0 150" fill="none" stroke="#7a4a1c" strokeWidth={9} strokeLinecap="round" />
          <path d="M 0 -150 Q 46 0 0 150" fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="4 10" strokeLinecap="round" />
          <line x1={0} y1={-150} x2={0} y2={150} stroke="#f5e6c8" strokeWidth={2} />
        </g>
      )}
      <Pin x={0} y={92} r={5} />
    </g>
    <Pin x={0} y={92} />
    <Pin x={0} y={0} r={7} />
  </g>
);

const Leg: React.FC<{x: number; y: number; hip: number; kn: number; look: Look; front: boolean}> = ({x, y, hip, kn, look, front}) => (
  <g transform={`translate(${x} ${y}) rotate(${hip})`}>
    <Seg L={118} w0={42} w1={30} fill={front ? look.dhoti : look.dhotiD} />
    <g transform={`translate(0 118) rotate(${kn})`}>
      <Seg L={120} w0={28} w1={20} fill={front ? look.skin : look.skinD} band={0.9} />
      <g transform="translate(0 124)"><Foot fill={front ? look.skin : look.skinD} /></g>
      <Pin x={0} y={0} r={6} />
    </g>
  </g>
);

// ---------- Faces (profile, facing right). Head centre at (0,0), ~ 62 units radius ----------
const Eye: React.FC<{open: number; tear: number; big?: number}> = ({open, tear, big = 1}) => {
  const h = 11 * big * Math.max(0.06, open);
  return (
    <g transform="translate(20 -6)">
      <path d={`M -16 0 Q 0 ${-h * 1.6} 22 -2 Q 6 ${h * 1.1} -16 0 Z`} fill="#fff7e8" stroke={INK} strokeWidth={3} />
      {open > 0.25 && <circle cx={4} cy={-1} r={7.5 * big * Math.min(1, open * 1.4)} fill="#1a0f0a" />}
      {open > 0.25 && <circle cx={6.5} cy={-4} r={2.4} fill="#fff" />}
      {/* kajal flick */}
      <path d="M 21 -2 L 31 -8" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      {/* brow */}
      <path d="M -14 -20 Q 6 -32 28 -20" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      {tear > 0 && <path d={`M 2 ${8 + tear * 30} q -5 9 0 13 q 5 -4 0 -13 Z`} fill="#bfe8ff" stroke="#6aa9cf" strokeWidth={1.5} opacity={Math.min(1, tear * 3)} />}
    </g>
  );
};

const Face: React.FC<{look: Look; pose: Pose; scale?: number; crownless?: boolean}> = ({look, pose, scale = 1}) => {
  const mo = pose.mouth ?? 0;
  return (
    <g transform={`scale(${scale})`}>
      {/* hair back */}
      <path d="M -40 -30 Q -70 20 -46 70 Q -30 40 -20 20 Z" fill={look.hair} stroke={INK} strokeWidth={3} />
      {/* head: profile with nose, lips, chin */}
      <path d={`M -44 -20 Q -46 -60 0 -62 Q 40 -60 46 -22 L 47 -6 L 62 14 Q 64 18 56 20 L 52 22 Q 56 26 52 30 L 46 ${32 + mo * 4} Q 52 36 48 42 Q 36 58 10 58 Q -30 56 -42 22 Z`}
        fill={look.skin} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {mo > 0.1 && <path d={`M 44 ${30} Q 50 ${31 + mo * 5} 44 ${33 + mo * 6}`} fill="#5a1a14" stroke={INK} strokeWidth={2} />}
      {/* cheek blush */}
      <circle cx={18} cy={22} r={11} fill="#ff8a7a" opacity={0.35} />
      {/* ear + kundal */}
      <path d="M -8 -8 Q -20 0 -8 16" fill={look.skinD} stroke={INK} strokeWidth={3} />
      <circle cx={-10} cy={30} r={9} fill={GOLD} stroke={INK} strokeWidth={2.5} />
      <circle cx={-10} cy={30} r={3} fill="#d0452f" />
      {look.moustache && <path d="M 30 26 Q 44 24 54 28 Q 40 36 28 30 Z" fill={look.hair} stroke={INK} strokeWidth={2} />}
      {/* tilak */}
      <path d="M 36 -40 L 40 -18" stroke="#d0452f" strokeWidth={4} strokeLinecap="round" />
      <Eye open={pose.eye ?? 1} tear={pose.tear ?? 0} />
      <Crown kind={look.crown} />
    </g>
  );
};

const Crown: React.FC<{kind: Look['crown']}> = ({kind}) => {
  if (kind === 'laksh') {
    return (
      <g>
        <path d="M -40 -46 Q 0 -70 42 -42 L 30 -60 Q 6 -120 -8 -150 Q -20 -110 -34 -62 Z" fill={GOLD} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M -30 -66 Q 2 -80 34 -62" fill="none" stroke="#d0452f" strokeWidth={5} />
        <Dots pts={[[-22, -88], [-10, -100], [2, -112], [-8, -126]]} r={3.2} c="#d0452f" />
        <path d="M -44 -42 Q 0 -66 46 -40" fill="none" stroke={INK} strokeWidth={3} />
      </g>
    );
  }
  const tall = kind === 'ravana' ? 1.15 : 1;
  return (
    <g transform={`scale(1 ${tall})`}>
      <path d="M -46 -40 L -40 -80 L -26 -96 L -20 -132 L -8 -150 L 0 -186 L 10 -150 L 22 -132 L 28 -96 L 42 -80 L 48 -40 Q 0 -60 -46 -40 Z"
        fill={GOLD} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {[-80, -110, -140].map((y, i) => <path key={i} d={`M ${-36 + i * 10} ${y} Q 4 ${y - 10} ${38 - i * 10} ${y}`} fill="none" stroke={GOLD_D} strokeWidth={4} />)}
      <circle cx={2} cy={-66} r={9} fill={kind === 'ravana' ? '#3fb37a' : '#d0452f'} stroke={INK} strokeWidth={2.5} />
      <Dots pts={[[-30, -56], [-16, -60], [18, -60], [32, -56]]} r={3} c="#d0452f" />
      <path d="M 0 -186 Q 14 -200 4 -212" fill="none" stroke={GOLD} strokeWidth={4} />
      {kind === 'rama' && <path d="M 30 -120 q 26 -16 30 6 q -14 -2 -26 8 Z" fill="#c2372b" stroke={INK} strokeWidth={2.5} />}
    </g>
  );
};

// Ten heads: centre head in front, four on each side behind, fanned.
const Heads: React.FC<{look: Look; pose: Pose; t: number; sp?: number}> = ({look, pose, t, sp = 40}) => {
  const side = [1, 2, 3, 4, 5];
  return (
    <g>
      {side.map((k) => (
        <g key={'l' + k} transform={`translate(${-k * sp} ${k * 5 + Math.sin(t * 0.08 + k) * 2}) rotate(${-k * 4}) scale(${1 - k * (sp < 40 ? 0.09 : 0.06)})`}>
          <Face look={{...look, skin: look.skinD}} pose={{...pose, tear: 0}} />
        </g>
      ))}
      {side.slice(0, 4).map((k) => (
        <g key={'r' + k} transform={`translate(${k * sp} ${k * 5 + Math.sin(t * 0.08 + k * 2) * 2}) rotate(${k * 4}) scale(${1 - k * (sp < 40 ? 0.09 : 0.06)})`}>
          <Face look={{...look, skin: look.skinD}} pose={{...pose, tear: 0}} />
        </g>
      ))}
      <Face look={look} pose={pose} />
    </g>
  );
};

// ---------- Full figure ----------
export const Puppet: React.FC<{look: Look; pose?: Pose; t?: number; strings?: boolean; quiver?: boolean; headSpread?: number}> = ({look, pose = {}, t = 0, strings = true, quiver, headSpread}) => {
  const p = {head: 0, torso: 0, shL: 12, elL: -10, shR: -14, elR: 12, hipL: 4, knL: 0, hipR: -4, knR: 0, ...pose};
  return (
    <g>
      {/* back leg + back arm */}
      <Leg x={-18} y={-262} hip={p.hipL} kn={p.knL} look={look} front={false} />
      <g transform={`rotate(${p.torso} 0 -262)`}>
        <Arm x={-50} y={-418} sh={p.shL} el={p.elL} look={look} front={false} holdBow={look.bow && !quiver} />
      </g>
      <Leg x={18} y={-262} hip={p.hipR} kn={p.knR} look={look} front />
      {/* dhoti body */}
      <g transform={`rotate(${p.torso} 0 -262)`}>
        <path d="M -52 -308 Q -64 -250 -50 -190 L 50 -190 Q 64 -250 52 -308 Z" fill={look.dhoti} stroke={INK} strokeWidth={SW} />
        {[-30, -8, 14, 34].map((x) => <path key={x} d={`M ${x} -300 Q ${x + 4} -240 ${x} -194`} fill="none" stroke={look.dhotiD} strokeWidth={4} />)}
        <path d="M -54 -200 L 54 -200" stroke={look.trim} strokeWidth={9} />
        <Dots pts={[-40, -24, -8, 8, 24, 40].map((x) => [x, -200] as [number, number])} r={2.4} />
        <path d="M 10 -300 Q 24 -240 6 -150 L 22 -150 Q 40 -240 26 -300 Z" fill={look.trim} stroke={INK} strokeWidth={3} />
        {/* torso */}
        <path d="M -40 -306 Q -50 -360 -62 -414 Q -40 -440 0 -442 Q 40 -440 62 -414 Q 50 -360 40 -306 Z" fill={look.skin} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        {/* belt */}
        <rect x={-50} y={-318} width={100} height={18} rx={6} fill={GOLD} stroke={INK} strokeWidth={3} />
        <circle cx={0} cy={-309} r={7} fill="#d0452f" stroke={INK} strokeWidth={2} />
        {/* sash / sacred thread */}
        <path d="M -48 -420 Q 0 -360 44 -312" fill="none" stroke={look.sash} strokeWidth={10} strokeLinecap="round" />
        <path d="M -48 -420 Q 0 -360 44 -312" fill="none" stroke={GOLD} strokeWidth={2} strokeDasharray="3 8" />
        {/* necklace */}
        <path d="M -34 -432 Q 0 -388 34 -432" fill="none" stroke={GOLD} strokeWidth={7} />
        <Dots pts={[[-24, -414], [-12, -404], [0, -400], [12, -404], [24, -414]]} r={4} c="#d0452f" />
        {quiver && <g transform="translate(-48 -440) rotate(-20)"><rect x={-10} y={0} width={22} height={100} rx={6} fill="#7a4a1c" stroke={INK} strokeWidth={3} />{[0, 8, 16].map((x) => <path key={x} d={`M ${-4 + x} 0 L ${-4 + x} -26 l -5 8 m 5 -8 l 5 8`} stroke={INK} strokeWidth={2.5} fill="none" />)}</g>}
        {/* neck + head */}
        <rect x={-14} y={-462} width={28} height={30} fill={look.skin} stroke={INK} strokeWidth={SW} />
        <g transform={`translate(4 -512) rotate(${p.head}) scale(1.14)`}>
          {look.heads ? <Heads look={look} pose={p} t={t} sp={headSpread} /> : <Face look={look} pose={p} />}
        </g>
        <Pin x={0} y={-448} r={5} />
        {/* front arm */}
        <Arm x={48} y={-418} sh={p.shR} el={p.elR} look={look} front />
      </g>
      <Pin x={18} y={-262} r={7} />
      {strings && (
        <g stroke="#f6e3b8" strokeWidth={1.3} opacity={0.45}>
          <line x1={4} y1={-700} x2={4} y2={-1600} />
          <line x1={48} y1={-418} x2={60} y2={-1600} />
          <line x1={-50} y1={-418} x2={-60} y2={-1600} />
        </g>
      )}
    </g>
  );
};
