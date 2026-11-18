// 30-35 s style sample: "Ravana's last lesson" in the Leela puppet-theatre look (2026-11-18).
import React from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Puppet, RAMA, LAKSH, RAVANA, INK, GOLD} from './Puppet';
import {Defs, Cloud, SunProp, Lanka, Hills, Fire, Flag, Spear, Wheel, Ground, Dust, Stage, Sub, W, H} from './Set';
import timeline from '../../public/teaser-r-ravan-end/timeline.json';

const FPS = 30;
const OFF = 3.0; // voice starts after the curtain opens
const KEYS: Record<string, string> = {'01': 'Lanka', '02': 'Ravana', '03': 'no one', '04': 'wisdom', '05': 'his head', '06': 'silent', '07': 'learn', '08': 'very soon'};

const ease = Easing.inOut(Easing.cubic);
const iv = (t: number, a: number[], b: number[]) => interpolate(t, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});

// camera keyframes: time, focus x, focus y, zoom
const CAM: [number, number, number, number][] = [
  [0, 960, 560, 1], [3.0, 960, 560, 1], [11.0, 760, 690, 1.35], [12.4, 1400, 650, 1.45], [20.8, 1390, 660, 1.62],
  [21.6, 1150, 700, 1.45], [23.5, 1000, 720, 1.6], [24.6, 860, 785, 3.0], [31.2, 860, 790, 3.45], [32.4, 960, 560, 1], [40, 960, 560, 1],
];
const cam = (t: number) => {
  const ts = CAM.map((k) => k[0]);
  return [1, 2, 3].map((j) => iv(t, ts, CAM.map((k) => k[j])));
};

export const LeelaTeaser: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const vt = t - OFF; // voice time
  const [fx, fy, z] = cam(t);

  // ----- Ravana (lying) -----
  const breath = 1 + Math.sin(t * 2.2) * 0.012 * iv(t, [24, 30], [1, 0.3]);
  const ravEye = t < 23.9 ? 0.35 : t < 29.5 ? iv(t, [23.9, 24.6], [0.35, 1]) : iv(t, [29.5, 31], [1, 0.25]);
  const ravTear = iv(t, [24.4, 27.5], [0, 1]);

  // ----- Rama -----
  const speak = (a: number, b: number) => (vt > a && vt < b ? Math.abs(Math.sin(f * 0.9)) * 0.9 : 0);
  const l4 = timeline.lines[3];
  const ramaArm = iv(vt, [l4.start - 0.4, l4.start + 0.5, l4.end + 0.6, l4.end + 1.6], [0, 1, 1, 0.2]);
  const ramaHead = iv(vt, [l4.start - 0.8, l4.start], [0, 8]);

  // ----- Lakshmana: turns at 20.9, walks 21.1 -> 23.3 to Ravana's head -----
  const walkP = iv(t, [21.1, 23.3], [0, 1]);
  const lakX = 1330 - walkP * 190;
  const walking = t > 21.1 && t < 23.3;
  const step = walking ? Math.sin(t * 9) : 0;
  const lakFace = t < 20.9 ? 1 : -1;
  const lakBob = walking ? Math.abs(Math.sin(t * 9)) * -6 : 0;
  const lakHead = t > 23.3 ? iv(t, [23.3, 24], [0, 14]) : 0;

  // stage: zooms away as the camera enters, returns at the end
  const stageS = iv(t, [3.0, 7.5, 31.6, 32.6], [1, 1.9, 1.9, 1]);
  const open = iv(t, [1.5, 3.2, 32.7, 34.2], [0, 1, 1, 0]);
  const title = iv(t, [0, 0.3, 1.2, 1.6], [0, 1, 1, 0]);
  const brand = iv(t, [34.0, 34.6], [0, 1]);
  const fadeOut = iv(t, [35.0, 35.6], [1, 0]);

  const cur = timeline.lines.find((l) => vt >= l.start - 0.1 && vt < (l.next ?? l.end) + 0.2);
  const subO = cur ? iv(vt, [cur.start - 0.1, cur.start + 0.15, (cur.next ?? cur.end), (cur.next ?? cur.end) + 0.2], [0, 1, 1, 0]) : 0;

  return (
    <AbsoluteFill style={{background: '#140a04', opacity: fadeOut}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <Defs />
        <g transform={`translate(${W / 2} ${H / 2}) scale(${z}) translate(${-fx} ${-fy})`}>
          {/* backdrop */}
          <rect x={-600} y={-600} width={W + 1200} height={H + 1200} fill="url(#lz-sky)" />
          <SunProp x={1480} y={270} t={f} r={62} dim={iv(t, [24, 30], [0, 0.8])} />
          <Cloud x={380} y={250} s={0.9} t={f} />
          <Cloud x={1080} y={170} s={0.7} t={f} ph={2} />
          <Cloud x={1760} y={330} s={0.8} t={f} ph={4} />
          <Hills y={720} c="#4a2e19" seed="far" amp={60} />
          <Lanka t={f} x={720} y={690} s={0.85} />
          <Hills y={800} c="#3a2313" seed="near" amp={40} line="#6e4a26" />
          <Flag x={230} y={865} t={f} s={0.9} />
          <Flag x={1720} y={868} t={f} s={0.8} ph={2} />
          <Spear x={150} y={900} a={-22} />
          <Spear x={1640} y={890} a={14} s={0.9} />
          <Spear x={1830} y={900} a={-8} s={1.1} />
          <Wheel x={300} y={850} s={0.8} />
          <Fire x={120} y={880} t={f} s={0.9} />
          <Fire x={1260} y={892} t={f} s={0.7} ph={1.3} />
          <Fire x={1860} y={885} t={f} s={0.9} ph={2.6} />
          <Ground y={860} />

          {/* Ravana lying, head to the right, face up */}
          <g filter="url(#lz-back)">
            <g transform={`translate(400 800) scale(0.85) rotate(90) scale(-1 ${breath})`}>
              <Puppet look={RAVANA} t={f} strings={false} headSpread={30} pose={{shR: -8, elR: 6, shL: -6, elL: 4, hipL: 6, hipR: -6, eye: ravEye, tear: ravTear}} />
            </g>
          </g>
          {/* arrow in his chest */}
          <g transform="translate(728 752) rotate(-62)">
            <line x1={0} y1={0} x2={0} y2={-150} stroke="#6a4420" strokeWidth={6} />
            <path d="M -14 -150 L 0 -128 L 14 -150 L 0 -170 Z" fill="#f4efe2" stroke={INK} strokeWidth={2.5} />
            <circle r={7} fill={GOLD} stroke={INK} strokeWidth={2} />
          </g>
          {/* strings for the lying puppet */}
          <g stroke="#f6e3b8" strokeWidth={1.2} opacity={0.35}>
            <line x1={835} y1={760} x2={835} y2={-400} /><line x1={640} y1={760} x2={640} y2={-400} />
          </g>

          {/* Lakshmana */}
          <g filter="url(#lz-back)" transform={`translate(${lakX} ${860 + lakBob}) scale(${0.8 * lakFace} 0.8)`}>
            <Puppet look={LAKSH} t={f} quiver pose={{hipL: 4 + step * 18, hipR: -4 - step * 18, knL: step > 0 ? 0 : -step * 20, knR: step < 0 ? 0 : step * 20, shL: 12 - step * 14, shR: -14 + step * 14, head: lakHead}} />
          </g>
          {/* Rama, facing left */}
          <g filter="url(#lz-back)" transform="translate(1580 860) scale(-0.84 0.84)">
            <Puppet look={RAMA} t={f} pose={{shR: -14 - ramaArm * 64, elR: 12 - ramaArm * 30, head: ramaHead - Math.sin(t * 1.3) * 1.5, mouth: speak(l4.start, l4.end)}} />
          </g>
          <Dust t={f} n={40} />
        </g>

        {/* stage light rays from above */}
        <g style={{mixBlendMode: 'screen'}} opacity={0.22 + 0.05 * Math.sin(t * 0.7)}>
          {[[520, 70], [960, 90], [1420, 60]].map(([x, w], i) => (
            <path key={i} d={`M ${x - w} -20 L ${x + w} -20 L ${x + w * 4 + 120} ${H} L ${x - w * 4 - 120} ${H} Z`} fill="url(#lz-ray)" />
          ))}
        </g>
        {/* close-up: darken everything except the face */}
        <rect width={W} height={H} fill="url(#lz-spot)" opacity={iv(t, [23.8, 25, 30.8, 31.8], [0, 0.85, 0.85, 0])} />
        {/* screen-space light: warm pool + vignette + paper grain */}
        <rect width={W} height={H} fill="url(#lz-vig)" />
        <rect width={W} height={H} filter="url(#lz-paper)" opacity={0.6} />
        <Dust t={f + 400} n={30} />

        {/* the stage around everything */}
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
