// Shared 9:16 Short engine for Sita Agni Pariksha Shorts (s1-s4), Leela standard (1080x1920, 30 fps).
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_D, INK} from '../Figure';
import type {Mood} from '../Figure';
import {CAST, crowdCitizen} from '../Cast';
import {Actor, type Move, type PoseRef} from '../motion/Actor';
import {Cloud, Defs, Dust, Fire, Flag, HangingDeepas, HangingStars, Lanka, Orb, Stage, Sub, Wheel} from '../Set';
import {ThemeBackdrop, ThemeId} from '../Theme';
import {LeelaShortOutro, SHORT_OUTRO_SEC, type Platform} from '../Bookends';
import {ShlokaCard, shlokaVisible} from '../ShlokaCard';

export const FPS = 30;
export const FR = (s: number) => Math.round(s * FPS);
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

export type ShortLine = {
  id: string;
  say: string;
  cap: string;
  chant: boolean;
  start: number;
  end: number;
  next?: number;
  theme: string;
  pic?: string;
  motif?: string;
  sfx?: string;
};

export type ActorSpec = {
  id: string;
  x: number;
  x1?: number;
  y?: number;
  y1?: number;
  s?: number;
  dir?: 1 | -1;
  pose?: PoseRef;
  moves?: Move[];
  mood?: Mood;
  dim?: number;
  talk?: number;
  eyes?: number;
  tear?: number;
  glow?: boolean;
};

export type ShortProp =
  | 'lanka'
  | 'flags'
  | 'clouds'
  | 'pyreLogs'
  | 'pyreLogsEmbers'
  | 'fireCenter'
  | 'fireRight'
  | 'fireFlank'
  | 'fireSplit'
  | 'fireEmbers'
  | 'torch'
  | 'shockRed'
  | 'shockGold'
  | 'mandala'
  | 'orbAshoka'
  | 'orbCrowd'
  | 'curtainsClose';

export type ShotSpec = {
  theme?: ThemeId;
  cam?: {z0: number; z1: number; px0?: number; px1?: number; py0?: number; py1?: number; fx?: number; fy?: number};
  actors: ActorSpec[];
  props?: ShortProp[];
  overlay?: string;
  flashAt?: number; // local sec for ignition flash
  shakeAt?: number; // local sec for micro-shake
};

export type CoverSpec = {
  hi: string;
  sub?: string;
  fadeStart?: number;
  fadeEnd?: number;
  top?: number;
};

function resolveChar(id: string) {
  if (id === 'crowd0') return crowdCitizen(0).c;
  if (id === 'crowd1') return crowdCitizen(1).c;
  const entry = (CAST as Record<string, {c: typeof CAST.sita.c}>)[id];
  return entry ? entry.c : CAST.sita.c;
}

const PyreLogs: React.FC<{x: number; y: number; s?: number; embers?: boolean; t: number}> = ({
  x, y, s = 1, embers = false, t,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={12} rx={125} ry={20} fill="#140b07" opacity={0.65} />
    {[-80, -40, 0, 40, 80].map((lx, i) => (
      <rect
        key={i}
        x={lx - 24}
        y={-18 - (i % 2) * 10}
        width={48}
        height={22}
        rx={6}
        fill={i % 2 ? '#5a341c' : '#422412'}
        stroke={INK}
        strokeWidth={3}
      />
    ))}
    <rect x={-92} y={-28} width={184} height={18} rx={6} fill="#6e3e20" stroke={INK} strokeWidth={3} />
    <rect x={-66} y={-42} width={132} height={16} rx={5} fill="#7d4a26" stroke={INK} strokeWidth={3} />
    {embers && (
      <g opacity={0.7 + 0.25 * Math.sin(t * 4)}>
        <ellipse cx={0} cy={-38} rx={90} ry={16} fill="#ff9e2c" opacity={0.5} />
        {[-50, -18, 16, 48].map((ex, i) => (
          <circle key={i} cx={ex} cy={-44 - ((t * 18 + i * 9) % 24)} r={3.5} fill="#ffd970" />
        ))}
      </g>
    )}
  </g>
);

const TorchProp: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => {
  const fl = 0.85 + 0.15 * Math.sin(t * 12);
  return (
    <g transform={`translate(${x} ${y}) rotate(22)`}>
      <rect x={-5} y={0} width={10} height={85} rx={4} fill="#5a341c" stroke={INK} strokeWidth={2.5} />
      <circle cx={0} cy={-12} r={22 * fl} fill="#ff9e2c" opacity={0.45} />
      <path d={`M -12 -2 Q 0 ${-46 * fl} 12 -2 Z`} fill="#ffcf5a" stroke="#e8562a" strokeWidth={2} />
    </g>
  );
};

const Shockwave: React.FC<{x: number; y: number; lt: number; col: string}> = ({x, y, lt, col}) => (
  <g transform={`translate(${x} ${y})`}>
    {[0, 1].map((i) => {
      const p = clamp01((lt - i * 0.22) / 1.4);
      if (p <= 0 || p >= 1) return null;
      return (
        <circle
          key={i}
          r={80 + p * 320}
          fill="none"
          stroke={col}
          strokeWidth={8 * (1 - p)}
          opacity={0.75 * (1 - p)}
        />
      );
    })}
  </g>
);

export const SitaAgniShortPlayer: React.FC<{
  sid: string;
  lines: ShortLine[];
  shots: Record<string, ShotSpec>;
  cover: CoverSpec;
  platform?: Platform;
}> = ({sid, lines, shots, cover, platform = 'yt'}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const last = lines[lines.length - 1];
  const storyEnd = last.next ?? last.end;
  const storyEndFrame = FR(storyEnd);
  const totalFrames = storyEndFrame + Math.round(SHORT_OUTRO_SEC * FPS);

  let cur = lines[0];
  for (const l of lines) {
    const lend = l.next ?? l.end;
    if (t >= l.start && t < lend) {
      cur = l;
      break;
    }
    if (t >= lend) cur = l;
  }

  const shot = shots[cur.id] ?? {actors: []};
  const lineEnd = cur.next ?? cur.end;
  const dur = Math.max(0.2, lineEnd - cur.start);
  const lt = Math.max(0, t - cur.start);
  const prog = clamp01(lt / dur);
  const shotFrame = Math.max(0, f - FR(cur.start));
  const shotTotal = Math.max(2, FR(dur));
  const theme: ThemeId = shot.theme ?? ((cur.theme as ThemeId) || 'night');

  // Camera transform
  const cam = shot.cam ?? {z0: 1.0, z1: 1.05};
  const zoom = interpolate(prog, [0, 1], [cam.z0, cam.z1]);
  const fx = cam.fx ?? 540;
  const fy = cam.fy ?? 960;
  const px = interpolate(prog, [0, 1], [cam.px0 ?? 0, cam.px1 ?? 0]);
  const py = interpolate(prog, [0, 1], [cam.py0 ?? 0, cam.py1 ?? 0]);
  const shakeX =
    shot.shakeAt !== undefined && Math.abs(lt - shot.shakeAt) < 0.45
      ? Math.sin(f * 2.4) * 10 * (1 - Math.abs(lt - shot.shakeAt) / 0.45)
      : 0;
  const flashO =
    shot.flashAt !== undefined && lt >= shot.flashAt && lt < shot.flashAt + 0.55
      ? interpolate(lt, [shot.flashAt, shot.flashAt + 0.12, shot.flashAt + 0.55], [0, 0.85, 0])
      : 0;

  const props = shot.props ?? [];
  const fadeStart = cover.fadeStart ?? 2.0;
  const fadeEnd = cover.fadeEnd ?? 2.6;
  const coverO = t < fadeEnd ? interpolate(t, [fadeStart, fadeEnd], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;

  const shlokaOn = shlokaVisible(lines, t, storyEnd);

  return (
    <AbsoluteFill style={{background: '#08060e'}}>
      {f < storyEndFrame && (
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <Defs />
          <g transform={`translate(${fx - fx * zoom + px + shakeX} ${fy - fy * zoom + py}) scale(${zoom})`}>
            <ThemeBackdrop theme={theme} t={f} w={1080} h={1920} groundY={1480} id={`sh-${sid}`} />

            {props.includes('lanka') && (
              <g opacity={0.78}>
                <Lanka t={f} x={120} y={760} s={0.46} />
              </g>
            )}
            {props.includes('flags') && (
              <>
                <Flag x={90} y={1480} t={f} s={0.95} ph={0} />
                <Flag x={990} y={1480} t={f} s={0.95} ph={2} />
              </>
            )}
            {props.includes('clouds') && (
              <>
                <Cloud x={180} y={560} s={0.85} t={f} ph={0} />
                <Cloud x={900} y={620} s={0.8} t={f} ph={2} />
              </>
            )}
            {props.includes('mandala') && (
              <g opacity={0.4}>
                <Wheel x={540} y={620} s={1.2} />
              </g>
            )}
            {props.includes('shockRed') && <Shockwave x={540} y={960} lt={lt} col="#e8562a" />}
            {props.includes('shockGold') && <Shockwave x={540} y={1180} lt={lt} col={GOLD} />}

            {/* Props behind or flanking */}
            {props.includes('pyreLogs') && <PyreLogs x={540} y={1480} s={0.95} t={t} />}
            {props.includes('pyreLogsEmbers') && <PyreLogs x={540} y={1480} s={0.95} embers t={t} />}
            {props.includes('fireCenter') && <Fire x={540} y={1480} s={1.35} t={f} />}
            {props.includes('fireRight') && <Fire x={770} y={1480} s={1.35} t={f} />}
            {props.includes('fireEmbers') && <Fire x={540} y={1500} s={0.72} t={f} />}
            {props.includes('fireFlank') && (
              <>
                <Fire x={340} y={1490} s={0.95} t={f} ph={0} />
                <Fire x={740} y={1490} s={0.95} t={f} ph={3} />
              </>
            )}
            {props.includes('fireSplit') && (
              <>
                <Fire x={210} y={1480} s={1.1} t={f} ph={0} />
                <Fire x={870} y={1480} s={1.1} t={f} ph={4} />
              </>
            )}

            {/* Memory Orbs */}
            {props.includes('orbAshoka') && (
              <Orb x={760} y={640} r={205} open={interpolate(lt, [0, 0.4], [0, 1], {extrapolateRight: 'clamp'})} t={f} tint="memory" id={`${sid}-ash`}>
                <g transform="translate(-70 155) scale(0.42)">
                  <Actor c={CAST.sita.c} f={shotFrame} pose="sitCross" mood="sad" />
                </g>
                <g transform="translate(75 155) scale(-0.42 0.42)">
                  <Actor c={CAST.hanuman.c} f={shotFrame} pose="fold" mood="calm" />
                </g>
              </Orb>
            )}
            {props.includes('orbCrowd') && (
              <Orb x={330} y={720} r={200} open={interpolate(lt, [0, 0.4, 2.2, 2.7], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} t={f} tint="vision" id={`${sid}-crd`}>
                <g transform="translate(-68 150) scale(0.42)">
                  <Actor c={resolveChar('crowd0')} f={shotFrame} pose="point" mood="angry" />
                </g>
                <g transform="translate(68 150) scale(-0.42 0.42)">
                  <Actor c={resolveChar('crowd1')} f={shotFrame} pose="hold" talk={1} mood="sad" />
                </g>
              </Orb>
            )}

            {/* Cast rendered strictly with <Actor> */}
            {shot.actors.map((a, idx) => {
              const ax = a.x1 !== undefined ? interpolate(prog, [0, 1], [a.x, a.x1]) : a.x;
              const ay = a.y1 !== undefined ? interpolate(prog, [0, 1], [a.y ?? 1480, a.y1]) : (a.y ?? 1480);
              const sc = a.s ?? 1.0;
              const dir = a.dir ?? (ax <= 540 ? 1 : -1);
              const char = resolveChar(a.id);
              return (
                <g
                  key={`${cur.id}-${a.id}-${idx}`}
                  transform={`translate(${ax} ${ay}) scale(${dir * sc} ${sc})`}
                  style={a.dim !== undefined ? {filter: `brightness(${a.dim})`} : undefined}
                >
                  <Actor
                    c={char}
                    f={shotFrame}
                    pose={a.moves ? undefined : (a.pose ?? 'stand')}
                    moves={a.moves}
                    total={shotTotal}
                    mood={a.mood ?? 'calm'}
                    talk={a.talk ?? 0}
                    eyes={f === 0 ? 1 : a.eyes}
                    tear={a.tear}
                    glow={a.glow}
                    tOffset={idx * 17}
                  />
                </g>
              );
            })}

            {props.includes('torch') && <TorchProp x={395} y={1210} t={t} />}
            <Dust t={f} n={24} />

            {props.includes('curtainsClose') && (
              <g transform="scale(0.5625 1.7778)">
                <Stage open={interpolate(prog, [0, 1], [1, 0.25])} t={f} />
              </g>
            )}
          </g>

          <HangingDeepas t={f} />
          {(theme === 'night' || theme === 'grief') && <HangingStars t={f} opacity={0.75} />}
          <rect width={1080} height={1920} fill="url(#lz-vig)" opacity={0.55} />
          {flashO > 0 && <rect width={1080} height={1920} fill="#ffdf7a" opacity={flashO} />}
        </svg>
      )}

      {/* Frame 0 Cover Title Plate */}
      {coverO > 0 && f < storyEndFrame && (
        <div
          style={{
            position: 'absolute',
            left: 56,
            right: 56,
            top: cover.top ?? 210,
            textAlign: 'center',
            opacity: coverO,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              display: 'inline-block',
              background: 'rgba(14, 10, 26, 0.82)',
              border: `3px solid ${GOLD}`,
              borderRadius: 18,
              padding: '16px 34px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.75)',
            }}
          >
            <div
              style={{
                fontFamily: "'Shobhika', 'Devanagari MT', serif",
                fontSize: 64,
                fontWeight: 700,
                color: '#ffe27a',
                textShadow: '0 4px 16px #000',
                lineHeight: 1.15,
              }}
            >
              {cover.hi}
            </div>
            {cover.sub && (
              <div
                style={{
                  fontFamily: 'Baskerville, Georgia, serif',
                  fontSize: 26,
                  letterSpacing: 3,
                  color: '#fbf1dc',
                  marginTop: 6,
                  textShadow: '0 2px 8px #000',
                }}
              >
                {cover.sub}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Optional Shot Overlay Chip (never on Frame 0 if cover is visible) */}
      {shot.overlay && coverO <= 0.05 && !shlokaOn && f < storyEndFrame && (
        <div
          style={{
            position: 'absolute',
            left: 80,
            right: 80,
            top: 170,
            textAlign: 'center',
            pointerEvents: 'none',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              background: 'rgba(16, 10, 24, 0.78)',
              border: `2px solid ${GOLD_D}`,
              borderRadius: 12,
              padding: '8px 24px',
              fontFamily: 'Baskerville, Georgia, serif',
              fontSize: 30,
              letterSpacing: 3,
              color: '#ffe27a',
              textShadow: '0 2px 8px #000',
            }}
          >
            {shot.overlay}
          </span>
        </div>
      )}

      {/* Shloka card (shared ShlokaCard: owner rule 2026-11-30, PRINCIPLES 76) */}
      <ShlokaCard lines={lines} t={t} format="short" endCap={storyEnd} />

      {/* Regular English Subtitle (>= 260 px from bottom) */}
      {f < storyEndFrame && !cur.chant && (
        <Sub text={cur.cap} o={1} bottom={280} size={36} pad={64} />
      )}

      {/* Short Outro */}
      <Sequence from={storyEndFrame} durationInFrames={Math.max(1, totalFrames - storyEndFrame)}>
        <LeelaShortOutro platform={platform} />
      </Sequence>

      {/* Persistent Brand Logo (mandatory, including outro) */}
      <Img
        src={staticFile('brand-logo.png')}
        style={{
          position: 'absolute',
          top: 24,
          right: 24,
          width: 72,
          height: 72,
          opacity: 0.85,
          pointerEvents: 'none',
          zIndex: 999,
        }}
      />

      <Audio src={staticFile(`${sid}/voice.wav`)} />
    </AbsoluteFill>
  );
};
