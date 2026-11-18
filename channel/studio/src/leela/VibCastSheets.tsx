// Review sheets for the Vibhishana film additions (2026-11-18): new poses, the 8-person Lanka crowd, single creature portraits.
import React, {useLayoutEffect, useRef, useState, useEffect} from 'react';
import {AbsoluteFill, useCurrentFrame, delayRender, continueRender} from 'remotion';
import {Figure, PoseName, Mood} from './Figure';
import {CAST, crowdCitizen} from './Cast';
import {Defs} from './Set';
import {Dove, Jackal, ElephantLanka} from './Creatures';

const GROUND = '#2a170b';
const bg = 'radial-gradient(ellipse at 50% 42%, #b07a44 0%, #6a4426 50%, #24140a 100%)';

type Cell = {id: string; pose: PoseName; mood?: Mood; label: string; sc: number; cx?: number; eyes?: number; partner?: {id: string; dx: number; pose: PoseName}};
const CELLS: Cell[] = [
  {id: 'vibhishana', pose: 'pranam', mood: 'sad', label: 'pranam (full prostration)', sc: 0.5, cx: 250},
  {id: 'vibhishana', pose: 'kneel', mood: 'calm', label: 'kneel (both knees)', sc: 0.62},
  {id: 'vibhishana', pose: 'kneel1', mood: 'calm', label: 'kneel1 (one knee)', sc: 0.62},
  {id: 'ravana', pose: 'lie', mood: 'sad', label: 'lie (ten heads fan)', sc: 0.5, cx: 250, eyes: 0.15},
  {id: 'rama', pose: 'touch', mood: 'calm', label: 'touch (hand on shoulder)', sc: 0.5, cx: 190, partner: {id: 'vibhishana', dx: 250, pose: 'fold'}},
  {id: 'vibhishana', pose: 'coverMouth', mood: 'sad', label: 'coverMouth (grief)', sc: 0.62},
  {id: 'pandit1', pose: 'sitFloor', mood: 'calm', label: 'sitFloor (hands folded)', sc: 0.62},
  {id: 'pandit1', pose: 'sitFloorHold', mood: 'calm', label: 'sitFloorHold (ladle)', sc: 0.62},
];

export const LeelaVibPoses: React.FC<{only?: number; sil?: boolean}> = ({only, sil}) => {
  const f = useCurrentFrame();
  const cells = only === undefined ? CELLS : [CELLS[only]];
  const cols = only === undefined ? 4 : 1, cw = 1920 / cols, ch = only === undefined ? 540 : 1080;
  const k = only === undefined ? 1 : 1.7;
  return (
    <AbsoluteFill style={{background: sil ? '#fff' : bg}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <Defs />
        <filter id="lz-sil"><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" /></filter>
        {cells.map((c, i) => {
          const x0 = (i % cols) * cw, y0 = Math.floor(i / cols) * ch, gy = y0 + ch - 74;
          const e = CAST[c.id], cx = only === undefined ? x0 + (c.cx ?? cw / 2) : x0 + cw / 2;
          const sc = c.sc * k;
          return (
            <g key={i}>
              {!sil && <rect x={x0} y={gy} width={cw} height={ch - (gy - y0)} fill={GROUND} />}
              {!sil && <line x1={x0} x2={x0 + cw} y1={gy} y2={gy} stroke="#b88a4a" strokeWidth={3} />}
              {c.partner && (() => {
                const pe = CAST[c.partner.id];
                return <g filter={sil ? 'url(#lz-sil)' : 'url(#lz-back)'} transform={`translate(${cx + c.partner.dx * sc} ${gy}) scale(${-sc} ${sc})`}><Figure c={pe.c} p={c.partner.pose} t={f} mood={pe.mood} strings={false} /></g>;
              })()}
              <g filter={sil ? 'url(#lz-sil)' : 'url(#lz-back)'} transform={`translate(${cx} ${gy}) scale(${sc})`}><Figure c={e.c} p={c.pose} t={f} mood={c.mood} eyes={c.eyes ?? 1} strings={false} /></g>
              {!sil && <text x={x0 + cw / 2} y={y0 + ch - 24} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={only === undefined ? 30 : 44} fill="#f6d68a">{c.label}</text>}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

// The 8 Lanka citizens at three sizes: 180 px (review), 60 px (crowd size) and as black silhouettes at 60 px.
export const LeelaVibCrowd: React.FC = () => {
  const f = useCurrentFrame();
  const ids = Array.from({length: 8}, (_, i) => crowdCitizen(i));
  const slot = 1920 / 8;
  return (
    <AbsoluteFill style={{background: bg}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <Defs />
        <filter id="lz-sil"><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" /></filter>
        <rect x={0} y={700} width={1920} height={380} fill={GROUND} />
        {ids.map((e, i) => <g key={i} filter="url(#lz-back)" transform={`translate(${slot * (i + 0.5)} 560) scale(0.3)`}><Figure c={e.c} p={e.p} t={f + i * 7} mood={e.mood} strings={false} /></g>)}
        {ids.map((e, i) => <g key={'s' + i} filter="url(#lz-back)" transform={`translate(${slot * (i + 0.5)} 820) scale(0.1)`}><Figure c={e.c} p={e.p} t={f + i * 7} mood={e.mood} strings={false} /></g>)}
        <rect x={0} y={860} width={1920} height={220} fill="#fff" />
        {ids.map((e, i) => <g key={'k' + i} filter="url(#lz-sil)" transform={`translate(${slot * (i + 0.5)} 1010) scale(0.1)`}><Figure c={e.c} p={e.p} t={f + i * 7} mood={e.mood} strings={false} /></g>)}
        <text x={20} y={40} fontFamily="Baskerville, Georgia, serif" fontSize={30} fill="#f6d68a">lankaCitizen crowd: 8 variants at 180 px, 60 px and silhouette</text>
      </svg>
    </AbsoluteFill>
  );
};

// One creature, big (portrait), bbox-fitted like the creature sheets.
const WHICH: Record<string, [React.ComponentType<any>, any]> = {
  doveFlap: [Dove, {mode: 'flap'}], doveBow: [Dove, {mode: 'bow'}], dovePerch: [Dove, {mode: 'perch'}], doveCaged: [Dove, {caged: true}],
  jackal: [Jackal, {}], elephantLanka: [ElephantLanka, {turn: 0}], elephantLankaTurn: [ElephantLanka, {turn: 1}],
};
export const LeelaVibCreature: React.FC<{name?: string; sil?: boolean; small?: boolean}> = ({name = 'doveFlap', sil, small}) => {
  const f = useCurrentFrame();
  const [C, props] = WHICH[name] ?? WHICH.doveFlap;
  const ref = useRef<SVGGElement>(null);
  const [bb, setBb] = useState<{x: number; y: number; w: number; h: number} | null>(null);
  const [handle] = useState(() => delayRender('creature bbox'));
  useLayoutEffect(() => { if (ref.current) { const b = ref.current.getBBox(); setBb({x: b.x, y: b.y, w: b.width, h: b.height}); } }, []);
  useEffect(() => { if (bb) continueRender(handle); }, [bb, handle]);
  const maxW = small ? 250 : 1500, maxH = small ? 250 : 900;
  const sc = bb ? Math.min(maxW / bb.w, maxH / bb.h) : 1;
  const cx = small ? 960 : 960, gy = small ? 600 : 960;
  return (
    <AbsoluteFill style={{background: sil ? '#fff' : bg}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <Defs />
        <filter id="lz-sil"><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" /></filter>
        {!sil && <rect x={0} y={gy} width={1920} height={1080 - gy} fill={GROUND} />}
        <g transform={`translate(${bb ? cx - (bb.x + bb.w / 2) * sc : cx} ${bb ? gy - (bb.y + bb.h) * sc : gy}) scale(${sc})`} filter={sil ? 'url(#lz-sil)' : 'url(#lz-back)'} opacity={bb ? 1 : 0}>
          <g ref={ref}><C t={f} {...props} /></g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
