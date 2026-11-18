// Teaser v2 (2026-11-18): same story and voice as v1, now with the Leela v2 cast (natural stance)
// and mood themes that follow the script: war -> talk -> grief.
import React from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Figure, pose, INK, GOLD} from './Figure';
import {CAST} from './Cast';
import {Defs, Cloud, Lanka, Fire, Flag, Spear, Wheel, Dust, Stage, Sub, W, H} from './Set';
import {ThemeBackdrop, ThemeId} from './Theme';
import timeline from '../../public/teaser-r-ravan-end/timeline.json';

const FPS = 30;
const OFF = 3.0;
const KEYS: Record<string, string> = {'01': 'Lanka', '02': 'Ravana', '03': 'no one', '04': 'wisdom', '05': 'his head', '06': 'silent', '07': 'learn', '08': 'very soon'};
const ease = Easing.inOut(Easing.cubic);
const iv = (t: number, a: number[], b: number[]) => interpolate(t, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});

const CAM: [number, number, number, number][] = [
  [0, 960, 560, 1], [3.0, 960, 560, 1], [11.0, 760, 690, 1.35], [12.4, 1400, 640, 1.42], [20.8, 1390, 650, 1.58],
  [21.6, 1150, 700, 1.45], [23.5, 1000, 720, 1.6], [24.6, 860, 785, 3.0], [31.2, 860, 790, 3.45], [32.4, 960, 560, 1], [40, 960, 560, 1],
];
const cam = (t: number) => [1, 2, 3].map((j) => iv(t, CAM.map((k) => k[0]), CAM.map((k) => k[j])));

// mood themes over time (cross-fade ~1 s)
const THEME_TL: [ThemeId, number, number][] = [['war', -1, 11.6], ['talk', 11.0, 21.4], ['grief', 20.8, 99]];
const themeO = (t: number, a: number, b: number) => iv(t, [a - 0.6, a + 0.6, b - 0.6, b + 0.6], [a < 0 ? 1 : 0, 1, 1, 0]);

export const LeelaTeaserV2: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const vt = t - OFF;
  const [fx, fy, z] = cam(t);
  const L = timeline.lines;
  const l4 = L[3];

  // Ravana lying
  const breath = 1 + Math.sin(t * 2.2) * 0.012 * iv(t, [24, 30], [1, 0.3]);
  const ravEye = t < 23.9 ? 0.4 : t < 29.5 ? iv(t, [23.9, 24.6], [0.4, 1]) : iv(t, [29.5, 31], [1, 0.3]);
  const ravTear = iv(t, [24.4, 27.5], [0, 1]);

  // Rama: turns head, points at Ravana while giving the order
  const ramaArm = iv(vt, [l4.start - 0.4, l4.start + 0.5, l4.end + 0.6, l4.end + 1.6], [0, 1, 1, 0.15]);
  const ramaTalk = vt > l4.start && vt < l4.end ? Math.abs(Math.sin(f * 0.9)) * 0.9 : 0;
  const rp = {...pose('stand'), shR: -16 - ramaArm * 72, elR: -26 + ramaArm * 18, handR: (ramaArm > 0.5 ? 'point' : 'relax') as 'point' | 'relax', head: -3 + ramaArm * 5};

  // Lakshmana: listens, turns at 20.9, walks 21.1 -> 23.3
  const walkP = iv(t, [21.1, 23.3], [0, 1]);
  const lakX = 1330 - walkP * 190;
  const walking = t > 21.1 && t < 23.3;
  const lp = walking ? pose('walk', f) : {...pose(t > 23.3 ? 'fold' : 'stand'), head: t > 23.3 ? iv(t, [23.3, 24], [0, 12]) : 0};
  const lakFace = t < 20.9 ? 1 : -1;

  const stageS = iv(t, [3.0, 7.5, 31.6, 32.6], [1, 1.9, 1.9, 1]);
  const open = iv(t, [1.5, 3.2, 32.7, 34.2], [0, 1, 1, 0]);
  const title = iv(t, [0, 0.3, 1.2, 1.6], [0, 1, 1, 0]);
  const brand = iv(t, [34.0, 34.6], [0, 1]);
  const fadeOut = iv(t, [35.0, 35.6], [1, 0]);
  const fireO = iv(t, [20, 23], [1, 0.25]);

  const cur = L.find((l) => vt >= l.start - 0.1 && vt < (l.next ?? l.end) + 0.2);
  const subO = cur ? iv(vt, [cur.start - 0.1, cur.start + 0.15, cur.next ?? cur.end, (cur.next ?? cur.end) + 0.2], [0, 1, 1, 0]) : 0;

  return (
    <AbsoluteFill style={{background: '#0a0503', opacity: fadeOut}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <Defs />
        <g transform={`translate(${W / 2} ${H / 2}) scale(${z}) translate(${-fx} ${-fy})`}>
          {/* mood backdrops, world space, ground line at y=860 */}
          {THEME_TL.map(([th, a, b]) => {
            const o = themeO(t, a, b);
            return o > 0.001 ? <g key={th} opacity={o} transform="translate(-600 -600)"><ThemeBackdrop theme={th} t={f} w={W + 1200} h={H + 1200} groundY={1460} id={`tz${th}`} /></g> : null;
          })}
          <Cloud x={380} y={250} s={0.9} t={f} />
          <Cloud x={1080} y={170} s={0.7} t={f} ph={2} />
          <Lanka t={f} x={720} y={690} s={0.85} />
          <Flag x={230} y={865} t={f} s={0.9} />
          <Flag x={1720} y={868} t={f} s={0.8} ph={2} />
          <Spear x={150} y={900} a={-22} />
          <Spear x={1640} y={890} a={14} s={0.9} />
          <Spear x={1830} y={900} a={-8} s={1.1} />
          <Wheel x={300} y={850} s={0.8} />
          <g opacity={fireO}>
            <Fire x={120} y={880} t={f} s={0.9} />
            <Fire x={1260} y={892} t={f} s={0.7} ph={1.3} />
            <Fire x={1860} y={885} t={f} s={0.9} ph={2.6} />
          </g>

          {/* Ravana lying, head to the right, face up */}
          <g filter="url(#lz-back)">
            <g transform={`translate(400 806) scale(0.82) rotate(90) scale(-1 ${breath})`}>
              <Figure c={{...CAST.ravana.c, headSpread: 30}} p={{...pose('stand'), pelvis: 0, torso: 0, head: 0, hipL: 4, knL: 2, hipR: -4, knR: 4, shL: -4, elL: 4, shR: -10, elR: 6}} t={f} mood="sad" strings={false} eyes={ravEye} tear={ravTear} />
            </g>
          </g>
          <g transform="translate(728 752) rotate(-62)">
            <line x1={0} y1={0} x2={0} y2={-150} stroke="#6a4420" strokeWidth={6} />
            <path d="M -14 -150 L 0 -128 L 14 -150 L 0 -170 Z" fill="#f4efe2" stroke={INK} strokeWidth={2.5} />
            <circle r={7} fill={GOLD} stroke={INK} strokeWidth={2} />
          </g>

          {/* Lakshmana */}
          <g filter="url(#lz-back)" transform={`translate(${lakX} 860) scale(${0.78 * lakFace} 0.78)`}>
            <Figure c={CAST.lakshmana.c} p={lp} t={f} mood={t > 23.3 ? 'sad' : 'calm'} />
          </g>
          {/* Rama, facing left */}
          <g filter="url(#lz-back)" transform="translate(1580 860) scale(-0.8 0.8)">
            <Figure c={CAST.rama.c} p={rp} t={f + 40} mood={t > 21 ? 'sad' : 'calm'} talk={ramaTalk} />
          </g>
          <Dust t={f} n={30} />
        </g>

        {/* light rays, close-up spotlight, vignette, paper grain */}
        <rect width={W} height={H} fill="url(#lz-spot)" opacity={iv(t, [23.8, 25, 30.8, 31.8], [0, 0.85, 0.85, 0])} />
        <rect width={W} height={H} fill="url(#lz-vig)" opacity={0.7} />
        <rect width={W} height={H} filter="url(#lz-paper)" opacity={0.55} />

        <g transform={`translate(${W / 2} ${H / 2}) scale(${stageS}) translate(${-W / 2} ${-H / 2})`}>
          <Stage open={open} t={f} brand={brand} />
        </g>
        {title > 0 && (
          <g opacity={title}>
            <text x={W / 2} y={500} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={92} fill="#f6d68a">रावण की आख़िरी सीख</text>
            <text x={W / 2} y={590} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={40} letterSpacing={8} fill="#f6d68a">RAVANA'S LAST LESSON</text>
          </g>
        )}
      </svg>
      {cur && <Sub text={cur.cap} key2={KEYS[cur.id]} o={subO} />}
      <Sequence from={Math.round(OFF * FPS)}><Audio src={staticFile('teaser-r-ravan-end/voice.wav')} /></Sequence>
      <Audio src={staticFile('teaser-r-ravan-end/bed.wav')} loop volume={(fr) => interpolate(fr, [0, 20, 1000, 1065], [0, 0.2, 0.2, 0], {extrapolateRight: 'clamp'})} />
    </AbsoluteFill>
  );
};
