// Teaser v3 (2026-11-18) — the standard structure: NO intro. Frame 0 already shows the characters and the title
// (Instagram uses the first frame as the thumbnail). Hook -> story -> "next time" line -> voiced outro.
// format 'film' = 1920x1080, 'short' = 1080x1920 (vertical camera, Shorts outro).
import React from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Figure, pose, INK, GOLD} from './Figure';
import {CAST} from './Cast';
import {Defs, Cloud, Lanka, Fire, Flag, Spear, Wheel, Dust, Sub} from './Set';
import {ThemeBackdrop, ThemeId} from './Theme';
import {LeelaOutro, LeelaShortOutro, OUTRO_FILM_SEC, SHORT_OUTRO_SEC, type Platform} from './Bookends';
import timeline from '../../public/teaser-r-ravan-end/timeline.json';

const FPS = 30;
const OFF = 0.5;          // voice starts at 0.5 s
const SHIFT = 2.5;        // story clock T = t + SHIFT keeps the v2 key times
const KEYS: Record<string, string> = {'01': 'Lanka', '02': 'Ravana', '03': 'no one', '04': 'wisdom', '05': 'his head', '06': 'silent', '07': 'learn', '08': 'very soon'};
const ease = Easing.inOut(Easing.cubic);
const iv = (t: number, a: number[], b: number[]) => interpolate(t, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
const L = timeline.lines;
export const STORY_END = OFF + L[L.length - 1].end + 0.7;   // seconds
export const teaserFrames = (format: 'film' | 'short') => Math.round((STORY_END + (format === 'film' ? OUTRO_FILM_SEC : SHORT_OUTRO_SEC)) * FPS);

type K = [number, number, number, number];
const CAM_FILM: K[] = [[0, 1180, 640, 1.15], [3.0, 1100, 650, 1.1], [11.0, 760, 690, 1.35], [12.4, 1400, 640, 1.42], [20.8, 1390, 650, 1.58],
  [21.6, 1150, 700, 1.45], [23.5, 1000, 720, 1.6], [24.6, 860, 785, 3.0], [31.2, 860, 790, 3.45], [32.4, 1100, 650, 1.1], [60, 1100, 650, 1.1]];
const CAM_SHORT: K[] = [[0, 1350, 600, 1.55], [3.0, 1320, 610, 1.55], [11.0, 700, 720, 1.6], [12.4, 1455, 620, 1.7], [20.8, 1455, 630, 1.8],
  [21.6, 1200, 680, 1.6], [23.5, 1080, 700, 1.7], [24.6, 880, 780, 2.8], [31.2, 880, 790, 3.1], [32.4, 1290, 600, 1.55], [60, 1290, 600, 1.55]];
const cam = (T: number, k: K[]) => [1, 2, 3].map((j) => iv(T, k.map((x) => x[0]), k.map((x) => x[j])));
const THEME_TL: [ThemeId, number, number][] = [['war', -1, 11.6], ['talk', 11.0, 21.4], ['grief', 20.8, 99]];
const themeO = (T: number, a: number, b: number) => iv(T, [a - 0.6, a + 0.6, b - 0.6, b + 0.6], [a < 0 ? 1 : 0, 1, 1, 0]);

export const LeelaTeaserV3: React.FC<{format?: 'film' | 'short'; platform?: Platform}> = ({format = 'film', platform = 'yt'}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const T = t + SHIFT;           // story clock (same key times as v2)
  const vt = t - OFF;            // voice clock
  const short = format === 'short';
  const VW = short ? 1080 : 1920, VH = short ? 1920 : 1080;
  const [fx, fy, z] = cam(T, short ? CAM_SHORT : CAM_FILM);
  const l4 = L[3];

  const breath = 1 + Math.sin(T * 2.2) * 0.012 * iv(T, [24, 30], [1, 0.3]);
  const ravEye = T < 23.9 ? 0.4 : T < 29.5 ? iv(T, [23.9, 24.6], [0.4, 1]) : iv(T, [29.5, 31], [1, 0.3]);
  const ravTear = iv(T, [24.4, 27.5], [0, 1]);
  const ramaArm = iv(vt, [l4.start - 0.4, l4.start + 0.5, l4.end + 0.6, l4.end + 1.6], [0, 1, 1, 0.15]);
  const ramaTalk = vt > l4.start && vt < l4.end ? Math.abs(Math.sin(f * 0.9)) * 0.9 : 0;
  const rp = {...pose('stand'), shR: -16 - ramaArm * 72, elR: -26 + ramaArm * 18, handR: (ramaArm > 0.5 ? 'point' : 'relax') as 'point' | 'relax', head: -3 + ramaArm * 5};
  const walkP = iv(T, [21.1, 23.3], [0, 1]);
  const lakX = 1330 - walkP * 190;
  const walking = T > 21.1 && T < 23.3;
  const lp = walking ? pose('walk', f) : {...pose(T > 23.3 ? 'fold' : 'stand'), head: T > 23.3 ? iv(T, [23.3, 24], [0, 12]) : 0};
  const lakFace = T < 20.9 ? 1 : -1;
  const fireO = iv(T, [20, 23], [1, 0.25]);
  const titleO = iv(t, [0, 1.8, 2.4], [1, 1, 0]);

  const cur = L.find((l) => vt >= l.start - 0.1 && vt < (l.next ?? l.end) + 0.2);
  const subO = cur ? iv(vt, [cur.start - 0.1, cur.start + 0.15, cur.next ?? cur.end, (cur.next ?? cur.end) + 0.2], [0, 1, 1, 0]) : 0;
  const inOutro = t >= STORY_END;

  return (
    <AbsoluteFill style={{background: '#0a0503'}}>
      <svg viewBox={`0 0 ${VW} ${VH}`} width={VW} height={VH}>
        <Defs />
        <g transform={`translate(${VW / 2} ${VH / 2}) scale(${z}) translate(${-fx} ${-fy})`}>
          {THEME_TL.map(([th, a, b]) => {
            const o = themeO(T, a, b);
            return o > 0.001 ? <g key={th} opacity={o} transform="translate(-800 -900)"><ThemeBackdrop theme={th} t={f} w={3520} h={2900} groundY={1760} id={`t3${th}`} /></g> : null;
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
          <g filter="url(#lz-back)" transform={`translate(${lakX} 860) scale(${0.78 * lakFace} 0.78)`}>
            <Figure c={CAST.lakshmana.c} p={lp} t={f} mood={T > 23.3 ? 'sad' : 'calm'} />
          </g>
          <g filter="url(#lz-back)" transform="translate(1580 860) scale(-0.8 0.8)">
            <Figure c={CAST.rama.c} p={rp} t={f + 40} mood={T > 21 ? 'sad' : 'calm'} talk={ramaTalk} />
          </g>
          <Dust t={f} n={30} />
        </g>
        <rect width={VW} height={VH} fill="url(#lz-spot)" opacity={iv(T, [23.8, 25, 30.8, 31.8], [0, 0.85, 0.85, 0])} />
        <rect width={VW} height={VH} fill="url(#lz-vig)" opacity={0.7} />
        <rect width={VW} height={VH} filter="url(#lz-paper)" opacity={0.55} />
        {/* frame-0 title (doubles as the Instagram thumbnail) */}
        {titleO > 0 && (
          <g opacity={titleO} transform={short ? 'translate(540 250)' : 'translate(960 150)'}>
            <rect x={short ? -470 : -560} y={-110} width={short ? 940 : 1120} height={short ? 250 : 200} rx={34} fill="#1a0806" opacity={0.72} stroke={GOLD} strokeWidth={3} />
            <text x={0} y={short ? 10 : 0} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={short ? 84 : 92} fill="#f6d68a" stroke="#3a0a06" strokeWidth={2}>रावण की आख़िरी सीख</text>
            <text x={0} y={short ? 96 : 70} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={short ? 38 : 40} letterSpacing={6} fill="#f0d9a0">RAVANA'S LAST LESSON</text>
          </g>
        )}
      </svg>
      {cur && !inOutro && <Sub text={cur.cap} key2={KEYS[cur.id]} o={subO} bottom={short ? 430 : 74} size={short ? 54 : 46} pad={short ? 60 : 0} />}
      <Sequence from={Math.round(OFF * FPS)}><Audio src={staticFile('teaser-r-ravan-end/voice.wav')} /></Sequence>
      <Audio src={staticFile('teaser-r-ravan-end/bed.wav')} loop volume={(fr) => interpolate(fr, [0, 15, STORY_END * FPS - 30, STORY_END * FPS + 20], [0.12, 0.2, 0.2, 0], {extrapolateRight: 'clamp'})} />
      <Sequence from={Math.round(STORY_END * FPS)}>
        {short ? <LeelaShortOutro platform={platform} /> : <LeelaOutro platform={platform} bg={false} nextEn="Coming next: Ravana's Last Lesson, full film" nextHi="रावण की आख़िरी सीख" />}
      </Sequence>
    </AbsoluteFill>
  );
};
