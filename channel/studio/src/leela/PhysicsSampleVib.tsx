// Body-physics video sample (2026-11-18): film lines 05.01 to 05.03 of the Vibhishana film, real voice (voice.wav 179.10 to 189.70 s).
// Vibhishana (left, faces right) takes up his mace; Ravana (right, seated on his throne) faces left. Theme war, Lanka sabha.
// Poses come from PhysicsSampleVibMath.ts (keyframes K0 to K4 plus IK in-betweens); every frame is audited there for joint limits,
// ground contact and centre of mass over the base of support. Figure.tsx, Cast.tsx and VibhishanaFilm.tsx are not touched.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Figure} from './Figure';
import type {PoseData} from './Figure';
import {CAST} from './Cast';
import {Defs, Sub} from './Set';
import {LankaSabha} from './Places';
import {CLIP_FRAMES, FPS, evalFrame, handLAt, handRAt, moodAt, talkAt, tearAt} from './PhysicsSampleVibMath';

export const PHYS_SAMPLE_FRAMES = CLIP_FRAMES;
const SRC_START = 179.1, SRC_END = 189.7; // seconds inside voice.wav

// film lines, local seconds (line time minus 179.10)
const LINES = [
  {id: '05.01', cap: 'Vibhishana took up his mace.', start: 0.339, end: 2.054, next: 2.59},
  {id: '05.02', cap: 'Even so, there was no anger in his voice.', start: 2.59, end: 5.037, next: 5.61},
  {id: '05.03', cap: '“Brother, you are like a father to me.”', start: 5.61, end: 9.972, next: 10.517},
];
const iv = (t: number, a: number[], b: number[]) => interpolate(t, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// scene layout (film slots for the sabha: Vibhishana on the floor line y 800, scale 0.84; Ravana on the dais, throne centre 960, y 716, scale 0.92)
const FLOOR_Y = 800, VIB_S = 0.84, VIB_REAR_X = 420; // world x of the rear foot ball when the anchor is 0
const RAV = {x: 960, y: 716, s: 0.92};

export const PhysicsSampleVib: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const e = evalFrame(Math.min(f, CLIP_FRAMES - 1));
  const vib = CAST.vibhishana, rav = CAST.ravana;
  const vibChar = {...vib.c, itemR: 'gada' as const};
  const pose: PoseData = {
    hipY: e.hipY, ox: e.ox, pelvis: e.pose.pelvis, torso: e.pose.torso, head: e.pose.head,
    hipL: e.pose.hipL, knL: e.pose.knL, footL: e.pose.footL, hipR: e.pose.hipR, knR: e.pose.knR, footR: e.pose.footR,
    shL: e.pose.shL, elL: e.pose.elL, shR: e.pose.shR, elR: e.pose.elR, wrL: e.pose.wrL, wrR: e.pose.wrR,
    handL: handLAt(t), handR: handRAt(t),
  };
  const talk = talkAt(t) ? 0.9 * Math.abs(Math.sin(f * 0.9)) : 0;
  // slow push-in like the film's medium holds (z 1.1 to 1.2), camera clamped to the canvas
  const z = 1.1 + 0.1 * (t / (CLIP_FRAMES / FPS));
  const fx = Math.max(960 / z, Math.min(1920 - 960 / z, 820)), fy = Math.max(540 / z, Math.min(1080 - 540 / z, 520));
  const camX = 960 - fx * z, camY = 540 - fy * z;
  const cur = LINES.find((l) => t >= l.start - 0.1 && t < l.next + 0.2);
  const subO = cur ? iv(t, [cur.start - 0.1, cur.start + 0.15, cur.next - 0.05, cur.next + 0.2], [0, 1, 1, 0]) : 0;
  const dFr = CLIP_FRAMES;
  return (
    <AbsoluteFill style={{background: '#050302'}}>
      <svg width={0} height={0} style={{position: 'absolute'}}><Defs /></svg>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <g transform={`translate(${camX} ${camY}) scale(${z})`}>
          <LankaSabha theme="war" t={f} hold={dFr} id="psv" layer="back" />
          {/* Ravana: seated on the throne, faces LEFT (mirrored), toward Vibhishana */}
          <g transform={`translate(${RAV.x} ${RAV.y}) scale(${-RAV.s} ${RAV.s})`}>
            <Figure c={rav.c} p="sitThrone" t={f} mood="angry" strings={false} />
          </g>
          {/* Vibhishana: on the left, faces RIGHT (rig default) */}
          <g transform={`translate(${VIB_REAR_X} ${FLOOR_Y}) scale(${VIB_S})`}>
            <Figure c={vibChar} p={pose} t={f} mood={moodAt(t)} talk={talk} tear={tearAt(t)} strings={false} />
          </g>
          <LankaSabha theme="war" t={f} hold={dFr} id="psv" layer="front" />
        </g>
        <rect width={1920} height={1080} fill="url(#lz-vig)" opacity={0.7} />
        <rect width={1920} height={1080} filter="url(#lz-paper)" opacity={0.45} />
      </svg>
      {cur && subO > 0 && <Sub text={cur.cap} o={subO} bottom={74} size={46} />}
      <Audio src={staticFile('film-r-vibhishana-leela/voice.wav')} trimBefore={Math.round(SRC_START * FPS)} trimAfter={Math.round(SRC_END * FPS)} />
    </AbsoluteFill>
  );
};
