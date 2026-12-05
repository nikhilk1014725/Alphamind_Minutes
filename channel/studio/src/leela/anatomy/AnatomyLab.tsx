// AnatomyLab (2026-11-21): stills for the anatomy tools. Leela look (warm back-glow, paper grain, floor band).
// Modes (Remotion props): proportions | compare | walk | poses | fail. Skeleton overlay: joints (dots), CoM (red), base of support (green line).
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Figure, pose as oldPose} from '../Figure';
import {CAST} from '../Cast';
import {MALE} from './male';
import {FEMALE} from './female';
import {OLD_MALE, OLD_FEMALE} from './common';
import {buildPose, SPECS} from './poses';
import {gaitCycle} from './gait';
import {fk} from './fk';
import type {BodyModel, Pose, Sex} from './types';

export type LabMode = 'proportions' | 'compare' | 'walk' | 'poses' | 'fail';
export type LabProps = {mode: LabMode; skel?: boolean};

const MODEL: Record<Sex, BodyModel> = {male: MALE, female: FEMALE};
const WALK_FRAMES = [0, 8, 18];   // contact (heel strike), passing (mid-stance), push-off (toe-off)

// Character for a sex: the existing presets only supply the costume; the body is the model's
const charFor = (sex: Sex, withGeo: boolean) => {
  const base = sex === 'male' ? CAST.rama.c : CAST.sita.c;
  return withGeo ? {...base, body: sex === 'male' ? 'male' as const : 'female' as const, geo: MODEL[sex].geo} : base;
};

const Floor: React.FC<{w: number}> = ({w}) => (
  <g>
    <ellipse cx={0} cy={6} rx={w * 0.5} ry={16} fill="#1a0c06" opacity={0.55} />
    <line x1={-w / 2} y1={0} x2={w / 2} y2={0} stroke="#2a1608" strokeWidth={3} opacity={0.8} />
  </g>
);

// Joints, CoM, base of support in rig coordinates (drawn inside the figure's transform group)
const Skeleton: React.FC<{p: Pose; geo: BodyModel['geo']; m: BodyModel; bos?: string[]}> = ({p, geo, m, bos}) => {
  const sk = fk(p, geo, 0, m.mass, m.com);
  const pt = (q: [number, number], c = '#7ee0ff', r = 5) => <circle cx={q[0]} cy={q[1]} r={r} fill={c} stroke="#0b0603" strokeWidth={1.5} />;
  const ln = (a: [number, number], b: [number, number]) => <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#7ee0ff" strokeWidth={2} opacity={0.8} />;
  let bosLine: React.ReactNode = null;
  if (bos && bos.length) {
    const xs = bos.flatMap((g) => (g === 'soles' ? [...sk.groups.soleL, ...sk.groups.soleR] : sk.groups[g] ?? []).map((q) => q[0]));
    const lo = Math.min(...xs), hi = Math.max(...xs);
    bosLine = <line x1={lo} y1={3} x2={hi} y2={3} stroke="#7dff9a" strokeWidth={6} strokeLinecap="round" opacity={0.9} />;
  }
  return (
    <g pointerEvents="none">
      {ln(sk.L.H, sk.L.K)}{ln(sk.L.K, sk.L.A)}{ln(sk.R.H, sk.R.K)}{ln(sk.R.K, sk.R.A)}
      {ln(sk.AL.S, sk.AL.E)}{ln(sk.AL.E, sk.AL.W)}{ln(sk.AR.S, sk.AR.E)}{ln(sk.AR.E, sk.AR.W)}
      {[sk.L.H, sk.R.H, sk.L.K, sk.R.K, sk.L.A, sk.R.A, sk.AL.S, sk.AR.S, sk.AL.E, sk.AR.E, sk.AL.W, sk.AR.W].map((q, i) => <React.Fragment key={i}>{pt(q)}</React.Fragment>)}
      {pt(sk.C, '#ffd27a', 6)}
      {bosLine}
      <circle cx={sk.com[0]} cy={sk.com[1]} r={9} fill="#ff4d3d" stroke="#fff" strokeWidth={2} />
    </g>
  );
};

// One figure standing on its floor line. (x, y) = where its feet touch the floor; s = scale
const Actor: React.FC<{x: number; y: number; s: number; c: any; p: Pose; mirror?: boolean; skel?: {geo: BodyModel['geo']; m: BodyModel; bos?: string[]}; prop?: 'chair' | 'cushion' | 'mat'; cushionH?: number; w?: number}> =
  ({x, y, s, c, p, mirror, skel, prop, cushionH, w = 420}) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Floor w={w / s} />
      {prop === 'chair' && (
        <g>
          <rect x={-70} y={-MODEL.male.seatH} width={140} height={14} rx={4} fill="#6b3a1e" stroke="#2a1608" strokeWidth={3} />
          <rect x={-62} y={-MODEL.male.seatH + 14} width={12} height={MODEL.male.seatH - 14} fill="#6b3a1e" stroke="#2a1608" strokeWidth={2} />
          <rect x={50} y={-MODEL.male.seatH + 14} width={12} height={MODEL.male.seatH - 14} fill="#6b3a1e" stroke="#2a1608" strokeWidth={2} />
        </g>
      )}
      {prop === 'cushion' && <ellipse cx={0} cy={-(cushionH ?? 0) + 14} rx={92} ry={16} fill="#c2372b" stroke="#2a1608" strokeWidth={3} />}
      <g transform={mirror ? 'scale(-1 1)' : undefined}>
        <Figure c={c} p={p} t={0} mood="calm" glow />
        {skel && <Skeleton p={p} geo={skel.geo} m={skel.m} bos={skel.bos} />}
      </g>
    </g>
  );

const Label: React.FC<{x: number; y: number; t: string; sub?: string}> = ({x, y, t, sub}) => (
  <g>
    <text x={x} y={y} fill="#ffe7b0" fontSize={26} fontFamily="Georgia, serif" textAnchor="middle">{t}</text>
    {sub && <text x={x} y={y + 26} fill="#e8c98a" fontSize={18} fontFamily="Georgia, serif" textAnchor="middle" opacity={0.9}>{sub}</text>}
  </g>
);

const Backdrop: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 35%, #5a2a12 0%, #2a1208 55%, #120702 100%)'}}>
    <svg width="100%" height="100%" style={{position: 'absolute', inset: 0}}>
      <defs>
        <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0.2  0 0 0 0 0.12  0 0 0 0 0.05  0 0 0 0.18 0" /></filter>
      </defs>
      <rect width="100%" height="100%" filter="url(#grain)" opacity={0.6} />
    </svg>
  </AbsoluteFill>
);

const Frame: React.FC<{children: React.ReactNode; title: string}> = ({children, title}) => (
  <AbsoluteFill>
    <Backdrop />
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>
      <text x={960} y={58} fill="#ffe7b0" fontSize={34} fontFamily="Georgia, serif" textAnchor="middle">{title}</text>
      {children}
    </svg>
  </AbsoluteFill>
);

export const AnatomyLab: React.FC<LabProps> = ({mode, skel}) => {
  if (mode === 'proportions') {
    const pm = buildPose('male', 'standIdle'), pf = buildPose('female', 'standIdle');
    return (
      <Frame title="Ideal proportions: male (left) and female (right), de Leva / anthropometry, 600 px stature">
        <Actor x={520} y={930} s={1.0} c={charFor('male', true)} p={pm} skel={skel ? {geo: MALE.geo, m: MALE} : undefined} />
        <Actor x={1400} y={930} s={1.0} c={charFor('female', true)} p={pf} skel={skel ? {geo: FEMALE.geo, m: FEMALE} : undefined} />
        <Label x={520} y={1000} t="male: shoulder:hip 1.36, hip joint 0.53 H, head 1/7.7 H" />
        <Label x={1400} y={1000} t="female: shoulder:hip 1.11, hip joint 0.52 H, head 1/8 H" />
      </Frame>
    );
  }
  if (mode === 'compare') {
    const cur = oldPose('stand', 0) as any;
    const pm = buildPose('male', 'standIdle'), pf = buildPose('female', 'standIdle');
    const cells = [
      {x: 330, t: 'Current rig (rama, old)', sub: `head ${(120 * 1.14 / 589 * 100).toFixed(0)} % of stature, legs 0.46 H, shoulder:hip 1.63`, c: charFor('male', false), p: cur, geo: OLD_MALE, m: MALE},
      {x: 960, t: 'New male model', sub: 'head 13 % H, legs 0.53 H, shoulder:hip 1.36', c: charFor('male', true), p: pm, geo: MALE.geo, m: MALE},
      {x: 1590, t: 'New female model', sub: 'head 12.5 % H, legs 0.52 H, shoulder:hip 1.11', c: charFor('female', true), p: pf, geo: FEMALE.geo, m: FEMALE},
    ];
    return (
      <Frame title="Current rig vs new proportions (same stance: standing, weight on the left leg)">
        {cells.map((k, i) => (
          <g key={i}>
            <Actor x={k.x} y={930} s={0.92} c={k.c} p={k.p} skel={skel ? {geo: k.geo, m: k.m} : undefined} />
            <Label x={k.x} y={1000} t={k.t} sub={k.sub} />
          </g>
        ))}
      </Frame>
    );
  }
  if (mode === 'walk') {
    const cols = WALK_FRAMES.map((_, i) => 400 + i * 560);
    const names = ['contact', 'passing', 'push-off'];
    const rows: Sex[] = ['male', 'female'];
    return (
      <Frame title="Walk: heel strike, mid-stance (passing), toe-off (push-off). Stance foot pinned to the floor">
        {rows.map((sex, r) => {
          const frames = gaitCycle(MODEL[sex], 'walk', 33);
          const y = r === 0 ? 440 : 880;   // floor line of this row
          // body progression (ox) removed for the still: each panel shows the pose, the foot lock is in the audit
          return WALK_FRAMES.map((f, i) => (
            <g key={`${sex}${i}`}>
              <Actor x={cols[i]} y={y} s={0.5} c={charFor(sex, true)} p={{...frames[f], ox: 0}} skel={skel ? {geo: MODEL[sex].geo, m: MODEL[sex], bos: ['soles']} : undefined} w={420} />
              <Label x={cols[i]} y={y + 62} t={`${sex === 'male' ? 'walkM' : 'walkF'} ${names[i]}`} sub={`frame ${f} of 33`} />
            </g>
          ));
        })}
      </Frame>
    );
  }
  if (mode === 'poses') {
    const names = ['standIdle', 'sitChair', 'dandasana', 'padmasana', 'vajrasanaCushion', 'malasana', 'tree', 'warrior2', 'balasana', 'bhujangasana', 'adhoMukha', 'lieBack', 'shavasana', 'lieFront', 'lieSideL', 'lieSideR', 'lieBack', 'lieFront'];
    const uniq = names.filter((n, i) => names.indexOf(n) === i).slice(0, 15);
    return (
      <Frame title="New poses: male (left) and female (right) in each cell">
        {uniq.map((n, i) => {
          const cx = 210 + (i % 5) * 384, cy = 150 + Math.floor(i / 5) * 290;
          const spec = SPECS[n];
          const chairLike = n === 'sitChair';
          return (
            <g key={n}>
              <Actor x={cx - 70} y={cy + 225} s={0.26} c={charFor('male', true)} p={buildPose('male', n)} w={260} prop={chairLike ? 'chair' : n === 'vajrasanaCushion' ? 'cushion' : undefined} cushionH={113} />
              <Actor x={cx + 70} y={cy + 225} s={0.26} c={charFor('female', true)} p={buildPose('female', n)} w={260} prop={chairLike ? 'chair' : n === 'vajrasanaCushion' ? 'cushion' : undefined} cushionH={113} />
              <Label x={cx} y={cy + 262} t={n} sub={spec?.note ? spec.note.slice(0, 48) : undefined} />
            </g>
          );
        })}
      </Frame>
    );
  }
  // fail: old poses that fail the audit (left column of each pair, current rig) and the proposal (right, new male model)
  const oldSit = oldPose('sit', 0) as any, oldKneel = oldPose('kneel', 0) as any;
  return (
    <Frame title="Audit fixes: old pose (current rig) vs new pose (new male model)">
      <Actor x={330} y={930} s={0.85} c={charFor('male', false)} p={oldSit} prop="chair" />
      <Label x={330} y={1000} t="old sit (rama)" sub="hips float 21 px above the 147 px seat; feet sink 6 px" />
      <Actor x={800} y={930} s={0.85} c={charFor('male', true)} p={buildPose('male', 'sitChair')} prop="chair" />
      <Label x={800} y={1000} t="sitChair (new, male)" sub="thighs level, shins vertical, feet flat, CoM over the seat" />
      <Actor x={1220} y={930} s={0.85} c={charFor('male', false)} p={oldKneel} />
      <Label x={1220} y={1000} t="old kneel (rama)" sub="ankles at 90 (limit 45), knees float 19 px" />
      <Actor x={1690} y={930} s={0.85} c={charFor('male', true)} p={buildPose('male', 'kneelFix')} />
      <Label x={1690} y={1000} t="kneelFix (proposal, male)" sub="ankles at 45, knees on the floor, CoM in the base" />
    </Frame>
  );
};
