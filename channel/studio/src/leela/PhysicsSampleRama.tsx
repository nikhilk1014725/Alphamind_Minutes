// Body-physics video sample (2026-11-18): film lines 06.10 to 06.12 of the Vibhishana film, real voice (voice.wav 247.10 to 254.80 s).
// Rama (right of the fire, faces LEFT) sits cross-legged (pose sitCross) on a deer-skin mat; Hanuman (left, faces RIGHT) kneels on one knee.
// The fire is between them. Theme `talk`, ShoreCamp at night. Poses come from PhysicsSampleRamaMath.ts (keyframes + audit in the same code).
// Figure.tsx gained only the additive pose `sitCross` + optional leg foreshortening `ls`; Cast.tsx and VibhishanaFilm.tsx are not touched.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Figure, INK} from './Figure';
import type {PoseData} from './Figure';
import {CAST} from './Cast';
import {Defs, Sub} from './Set';
import {ShoreCamp, CAMP_FIRE} from './Places';
import {CLIP_FRAMES, FPS, LINES, LS, evalHan, evalRama, hanHandL, hanHandR, hanMood, hanTalk, ramaHandR, ramaMood, ramaTalk} from './PhysicsSampleRamaMath';

export const PHYS_RAMA_FRAMES = CLIP_FRAMES;
const SRC_START = 247.1, SRC_END = 254.8; // seconds inside voice.wav
const iv = (t: number, a: number[], b: number[]) => interpolate(t, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// layout: floor line of the camp sand next to the fire (the fire pit is centred at CAMP_FIRE, 92 px half-width)
const FLOOR_Y = 962;
const RAMA = {x: 1400, s: 0.9}, HAN = {x: 880, s: 0.92};

const DeerMat: React.FC<{cx: number; cy: number}> = ({cx, cy}) => (
  <g>
    <ellipse cx={cx} cy={cy + 8} rx={228} ry={40} fill="#000" opacity={0.35} />
    <ellipse cx={cx} cy={cy} rx={218} ry={36} fill="#9c6a3a" stroke={INK} strokeWidth={4} />
    <ellipse cx={cx} cy={cy - 3} rx={204} ry={29} fill="#c28a50" />
    {Array.from({length: 22}, (_, i) => { const a = (i / 22) * Math.PI * 2 + 0.4; const r = 0.35 + ((i * 37) % 10) / 16; return <ellipse key={i} cx={cx + Math.cos(a) * 170 * r} cy={cy - 3 + Math.sin(a) * 19 * r} rx={9} ry={4.5} fill="#f2dcae" opacity={0.85} />; })}
    {/* kusha grass fringe */}
    {Array.from({length: 26}, (_, i) => { const a = Math.PI * (0.05 + (i / 25) * 0.9); const x = cx + Math.cos(a) * 214, y = cy + Math.sin(a) * 36; return <path key={i} d={`M ${x} ${y} l ${Math.cos(a) * 14} ${Math.sin(a) * 9 + 4}`} stroke="#7a9a3a" strokeWidth={3.2} strokeLinecap="round" />; })}
  </g>
);

export const PhysicsSampleRama: React.FC<{debug?: boolean}> = ({debug = false}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const fe = Math.min(f, CLIP_FRAMES - 1);
  const er = evalRama(fe), eh = evalHan(fe);
  const rama = CAST.rama, han = CAST.hanuman;
  const ramaChar = {...rama.c, itemL: 'none' as const};   // bow laid aside (it rests on the mat), hands free
  const hanChar = {...han.c, itemR: 'none' as const};     // mace laid down
  const pr: PoseData = {
    hipY: er.hipY, ox: er.ox, pelvis: er.pose.pelvis, torso: er.pose.torso, head: er.pose.head,
    hipL: er.pose.hipL, knL: er.pose.knL, footL: er.pose.footL, hipR: er.pose.hipR, knR: er.pose.knR, footR: er.pose.footR,
    shL: er.pose.shL, elL: er.pose.elL, shR: er.pose.shR, elR: er.pose.elR, wrL: er.pose.wrL, wrR: er.pose.wrR,
    handL: 'relax', handR: ramaHandR(t), ls: LS, cloth: 0.62,
  };
  const ph: PoseData = {
    hipY: eh.hipY, ox: eh.ox, pelvis: eh.pose.pelvis, torso: eh.pose.torso, head: eh.pose.head,
    hipL: eh.pose.hipL, knL: eh.pose.knL, footL: eh.pose.footL, hipR: eh.pose.hipR, knR: eh.pose.knR, footR: eh.pose.footR,
    shL: eh.pose.shL, elL: eh.pose.elL, shR: eh.pose.shR, elR: eh.pose.elR, wrL: eh.pose.wrL, wrR: eh.pose.wrR,
    handL: hanHandL(t), handR: hanHandR(t),
  };
  const rTalk = ramaTalk(t) ? 0.9 * Math.abs(Math.sin(f * 0.9)) : 0;
  const hTalk = hanTalk(t) ? 0.8 * Math.abs(Math.sin(f * 0.8)) : 0;
  const z = 1.25 + 0.07 * (t / (CLIP_FRAMES / FPS));
  const fx = 1100;
  const camX = 960 - fx * z, camY = 1080 - 1080 * z; // world bottom edge stays on the screen bottom edge
  const cur = LINES.find((l) => t >= l.start - 0.1 && t < l.next + 0.2);
  const subO = cur ? iv(t, [cur.start - 0.1, cur.start + 0.15, cur.next - 0.05, cur.next + 0.2], [0, 1, 1, 0]) : 0;
  const dFr = CLIP_FRAMES;
  if (debug) {
    // debug view: Rama alone, big, with the skeleton (hip, knee, ankle markers) and the floor line
    const s = er.skel;
    const dot = (q: [number, number], col: string) => <circle cx={q[0]} cy={q[1]} r={4} fill={col} />;
    return (
      <AbsoluteFill style={{background: '#d9c9a8'}}>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          <g transform="translate(1100 900) scale(-2.6 2.6)">
            <line x1={-250} x2={250} y1={0} y2={0} stroke="#000" strokeWidth={1} />
            <Figure c={ramaChar} p={pr} t={f} mood={ramaMood(t)} talk={rTalk} strings={false} />
            {dot(s.O, '#f0f')}{dot(s.KL, '#00f')}{dot(s.KR, '#0a0')}{dot(s.AL, '#00f')}{dot(s.AR, '#0a0')}{dot(s.WR, '#f00')}
          </g>
        </svg>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{background: '#050302'}}>
      <svg width={0} height={0} style={{position: 'absolute'}}><Defs /></svg>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <g transform={`translate(${camX} ${camY}) scale(${z})`}>
          <ShoreCamp theme="talk" t={f} hold={dFr} pan={0} id="psr" layer="back" />
          <DeerMat cx={RAMA.x - 70} cy={FLOOR_Y - 8} />
          {/* Hanuman: left of the fire, faces RIGHT (rig default), kneels on one knee */}
          <g transform={`translate(${HAN.x} ${FLOOR_Y}) scale(${HAN.s})`}>
            <Figure c={hanChar} p={ph} t={f} mood={hanMood()} talk={hTalk} strings={false} />
          </g>
          {/* Rama: right of the fire, faces LEFT (mirrored), sits cross-legged on the mat */}
          <g transform={`translate(${RAMA.x} ${FLOOR_Y}) scale(${-RAMA.s} ${RAMA.s})`}>
            <Figure c={ramaChar} p={pr} t={f} mood={ramaMood(t)} talk={rTalk} strings={false} />
          </g>
          <ShoreCamp theme="talk" t={f} hold={dFr} pan={0} id="psr" layer="front" />
        </g>
        <rect width={1920} height={1080} fill="url(#lz-vig)" opacity={0.7} />
        <rect width={1920} height={1080} filter="url(#lz-paper)" opacity={0.45} />
      </svg>
      {cur && subO > 0 && <Sub text={cur.cap} o={subO} bottom={74} size={46} />}
      <Audio src={staticFile('film-r-vibhishana-leela/voice.wav')} trimBefore={Math.round(SRC_START * FPS)} trimAfter={Math.round(SRC_END * FPS)} />
    </AbsoluteFill>
  );
};
