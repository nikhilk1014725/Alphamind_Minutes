// Shared 9:16 Short engine for Lav-Kush Shorts (s1-s4), Leela standard (1080x1920, 30 fps).
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {GOLD, GOLD_D, INK} from '../Figure';
import type {Char, Mood} from '../Figure';
import {CAST} from '../Cast';
import {Actor, type Move, type PoseRef} from '../motion/Actor';
import {
  BanyanTree, Cloud, Defs, Dust, Fire, Flag, GoldTray, Ground,
  HangingDeepas, Hills, Orb, RouteMap, Spear, SunProp, Wheel,
} from '../Set';
import {Ashva, type AshvaCoat} from '../Creatures';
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
  id: keyof typeof CAST;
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
  itemR?: Char['itemR'];
};

export type ShortProp =
  | 'banyanL'
  | 'banyanR'
  | 'banyanC'
  | 'ashvaL'
  | 'ashvaR'
  | 'ashvaC'
  | 'ashvaWalk'
  | 'ashvaBrown'
  | 'ashvaPlateMacro'
  | 'goldTrayC'
  | 'goldTrayHand'
  | 'taadpatra'
  | 'daisR'
  | 'daisC'
  | 'fireC'
  | 'deepas'
  | 'flags'
  | 'spears'
  | 'wheel'
  | 'map'
  | 'knotMacro'
  | 'brokenBows'
  | 'armrestMacro'
  | 'shockC'
  | 'arrowVolley'
  | 'orbRama'
  | 'orbBabyRama'
  | 'orbSita'
  | 'orbBorders';

export type ShotSpec = {
  theme?: ThemeId;
  cam?: {z0: number; z1: number; px0?: number; px1?: number; py0?: number; py1?: number; fx?: number; fy?: number};
  actors: ActorSpec[];
  props?: ShortProp[];
  overlay?: string;
  spotlight?: boolean;
  shakeAt?: number;
  ashvaCoat?: AshvaCoat;
};

export type CoverSpec = {
  hi: string;
  fadeStart?: number;
  fadeEnd?: number;
};

const ShortThroneDais: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-190} y={-80} width={380} height={80} rx={8} fill="#7a242c" stroke={GOLD} strokeWidth={4} />
    <rect x={-145} y={-160} width={290} height={80} rx={8} fill="#962c34" stroke={GOLD} strokeWidth={4} />
    <rect x={-86} y={-236} width={172} height={76} rx={10} fill="#5e161d" stroke={GOLD} strokeWidth={4.5} />
    <path d="M -88 -236 L -88 -355 Q 0 -400 88 -355 L 88 -236" fill="#461016" stroke={GOLD} strokeWidth={5} />
  </g>
);

const TaadpatraScroll: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-62} y={-18} width={124} height={36} rx={8} fill="#ead49a" stroke={INK} strokeWidth={3.5} />
    <line x1={-40} y1={-5} x2={40} y2={-5} stroke="#7a4e20" strokeWidth={2.5} />
    <line x1={-34} y1={6} x2={34} y2={6} stroke="#7a4e20" strokeWidth={2.5} />
    <line x1={0} y1={-20} x2={0} y2={20} stroke="#c2372b" strokeWidth={4} />
  </g>
);

const ShortShockRings: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <g transform={`translate(${x} ${y})`}>
    {[0, 1, 2].map((i) => {
      const p = (t * 0.9 + i * 0.33) % 1;
      return <circle key={i} r={55 + p * 280} fill="none" stroke="#ffd875" strokeWidth={Math.max(1.5, 6 * (1 - p))} opacity={(1 - p) * 0.78} />;
    })}
  </g>
);

const ShortArrowStreak: React.FC<{x0: number; y0: number; x1: number; y1: number; p: number}> = ({x0, y0, x1, y1, p}) => {
  const cx = interpolate(p, [0, 1], [x0, x1]);
  const cy = interpolate(p, [0, 1], [y0, y1]);
  const ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${ang})`}>
      <line x1={-110} y1={0} x2={22} y2={0} stroke="#ffd875" strokeWidth={4.5} strokeLinecap="round" />
      <polygon points="22,0 6,-7 6,7" fill="#fff4cf" stroke={INK} strokeWidth={1.5} />
    </g>
  );
};

function highlightShortCap(cap: string): React.ReactNode {
  const names = ['Shri Ram', 'Ram', 'Rama', 'Sita', 'Lakshmana', 'Shatrughna', 'Valmiki', 'Lav', 'Kush'];
  const regex = new RegExp(`\\b(${names.join('|')})\\b`, 'gi');
  return cap.split(regex).map((part, i) =>
    names.some((n) => n.toLowerCase() === part.toLowerCase())
      ? <span key={i} style={{color: '#ffc95a', fontWeight: 600}}>{part}</span>
      : part,
  );
}

const ShortShotScene: React.FC<{line: ShortLine; spec: ShotSpec; first: boolean}> = ({line, spec, first}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const dur = Math.max(0.2, (line.next ?? line.end) - line.start);
  const p = clamp01(t / dur);
  const theme = (spec.theme ?? (line.theme as ThemeId) ?? 'forest') as ThemeId;
  const envOpacity = first ? 1 : clamp01(f / 12);

  const cam = spec.cam ?? {z0: 1, z1: 1.06};
  const zoom = interpolate(p, [0, 1], [cam.z0, cam.z1]);
  const px = interpolate(p, [0, 1], [cam.px0 ?? 0, cam.px1 ?? 0]);
  const py = interpolate(p, [0, 1], [cam.py0 ?? 0, cam.py1 ?? 0]);
  const fx = cam.fx ?? 540;
  const fy = cam.fy ?? 1160;

  let shakeX = 0;
  let shakeY = 0;
  if (spec.shakeAt !== undefined && t >= spec.shakeAt && t < spec.shakeAt + 0.35) {
    const k = Math.sin((t - spec.shakeAt) * 55) * 6 * (1 - (t - spec.shakeAt) / 0.35);
    shakeX = k;
    shakeY = k * 0.6;
  }

  const has = (prop: ShortProp) => spec.props?.includes(prop) ?? false;
  const coat: AshvaCoat = spec.ashvaCoat ?? 'white';

  return (
    <AbsoluteFill style={{opacity: envOpacity}}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <ThemeBackdrop theme={theme} t={f} w={1080} h={1920} id={`lks-${line.id}`} />
        <Cloud x={220} y={420} s={0.85} t={f} ph={0} />
        <Cloud x={840} y={460} s={0.78} t={f} ph={2} />
        {theme === 'war' && <SunProp x={840} y={520} r={75} t={f} />}
        <Hills y={1480} c={theme === 'war' ? '#2c1518' : '#384828'} seed={`lks-${line.id}`} amp={55} />

        <g transform={`translate(${fx + px + shakeX} ${fy + py + shakeY}) scale(${zoom}) translate(${-fx} ${-fy})`}>
          {has('deepas') && <HangingDeepas t={f} />}
          {has('banyanL') && <BanyanTree x={180} y={1480} s={0.95} t={f} />}
          {has('banyanR') && <BanyanTree x={900} y={1480} s={0.95} t={f} />}
          {has('banyanC') && <BanyanTree x={540} y={1480} s={1.0} t={f} />}
          {has('daisR') && <ShortThroneDais x={760} y={1480} s={1.0} />}
          {has('daisC') && <ShortThroneDais x={540} y={1480} s={1.06} />}

          <Ground y={1480} />

          {has('flags') && (
            <>
              <Flag x={140} y={1480} t={f} s={0.9} ph={0} />
              <Flag x={940} y={1480} t={f} s={0.9} ph={1.5} />
            </>
          )}
          {has('spears') && (
            <>
              <Spear x={720} y={1280} a={-16} s={1.0} />
              <Spear x={820} y={1270} a={-12} s={1.0} />
            </>
          )}
          {has('wheel') && <Wheel x={440} y={1380} s={1.05} />}
          {has('fireC') && <Fire x={540} y={1480} s={1.25} t={f} />}

          {has('ashvaL') && (
            <g transform="translate(340 1480) scale(0.76)">
              <Ashva t={f} gallop={0} coat={coat} goldPlate />
            </g>
          )}
          {has('ashvaR') && (
            <g transform="translate(740 1480) scale(-0.76 0.76)">
              <Ashva t={f} gallop={0} coat={coat} goldPlate />
            </g>
          )}
          {has('ashvaC') && (
            <g transform="translate(540 1480) scale(0.8)">
              <Ashva t={f} gallop={0} coat={coat} goldPlate />
            </g>
          )}
          {has('ashvaWalk') && (
            <g transform={`translate(${interpolate(p, [0, 1], [320, 620])} 1480) scale(0.76)`}>
              <Ashva t={f} gallop={0.7} coat={coat} goldPlate />
            </g>
          )}
          {has('ashvaBrown') && (
            <g transform="translate(740 1480) scale(-0.72 0.72)">
              <Ashva t={f} gallop={1} coat="brown" />
            </g>
          )}
          {has('ashvaPlateMacro') && (
            <g transform="translate(260 1980) scale(1.7)">
              <Ashva t={f} gallop={0} coat="white" goldPlate />
            </g>
          )}

          {has('goldTrayC') && <GoldTray x={540} y={1460} s={1.18} t={f} />}
          {has('goldTrayHand') && <GoldTray x={540} y={1280} s={1.15} t={f} />}

          {has('orbRama') && (
            <Orb x={540} y={760} r={230} open={clamp01(p * 2.5)} t={f} tint="memory" id={`sorb-${line.id}`}>
              <g transform="translate(0 185) scale(0.46)">
                <Actor c={CAST.ramaKing.c} f={f} pose="stand" mood="calm" />
              </g>
            </Orb>
          )}
          {has('orbBabyRama') && (
            <Orb x={740} y={740} r={210} open={clamp01(p * 2.5)} t={f} tint="memory" id={`sorb-${line.id}`}>
              <g transform="translate(0 165) scale(0.45)">
                <Actor c={CAST.babyRama.c} f={f} pose="stand" mood="smile" />
              </g>
            </Orb>
          )}
          {has('orbSita') && (
            <Orb x={360} y={760} r={220} open={clamp01(p * 2.5)} t={f} tint="memory" id={`sorb-${line.id}`}>
              <g transform="translate(0 185) scale(0.46)">
                <Actor c={CAST.sita.c} f={f} pose="stand" mood="calm" />
              </g>
            </Orb>
          )}
          {has('orbBorders') && (
            <Orb x={540} y={760} r={240} open={clamp01(p * 2.5)} t={f} tint="vision" id={`sorb-${line.id}`}>
              <g transform="translate(-65 160) scale(0.38)">
                <Actor c={CAST.king1.c} f={f} pose="kneelUp" mood="calm" />
              </g>
              <g transform="translate(65 160) scale(-0.38 0.38)">
                <Actor c={{...CAST.king2.c, itemR: 'sword'}} f={f} pose="hold" mood="angry" />
              </g>
            </Orb>
          )}

          {spec.actors.map((a, idx) => {
            const ax = a.x1 !== undefined ? interpolate(p, [0, 1], [a.x, a.x1]) : a.x;
            const ay = a.y1 !== undefined ? interpolate(p, [0, 1], [a.y ?? 1480, a.y1]) : (a.y ?? 1480);
            const sc = a.s ?? 1;
            const dir = a.dir ?? 1;
            const base = CAST[a.id];
            const charData = a.itemR ? {...base.c, itemR: a.itemR} : base.c;
            return (
              <g
                key={`${a.id}-${idx}`}
                filter="url(#lz-back)"
                transform={`translate(${ax} ${ay}) scale(${dir * sc} ${sc})`}
              >
                <g style={a.dim !== undefined ? {filter: `brightness(${a.dim}) saturate(0.8)`} : undefined}>
                  <Actor
                    c={charData}
                    f={f}
                    pose={a.pose}
                    moves={a.moves}
                    mood={a.mood ?? base.mood}
                    talk={a.talk ?? 0}
                    eyes={a.eyes}
                    tear={a.tear ?? 0}
                  />
                </g>
              </g>
            );
          })}

          {has('taadpatra') && <TaadpatraScroll x={320} y={1160} s={1.05} />}
          {has('map') && <RouteMap x={540} y={960} w={920} h={520} progress={interpolate(p, [0, 1], [0.15, 1])} t={f} />}
          {has('knotMacro') && (
            <g transform="translate(540 1060) scale(1.25)">
              <rect x={-140} y={-220} width={280} height={440} rx={20} fill="#52321b" stroke={INK} strokeWidth={5} />
              <path d="M -200 0 Q 0 -24 200 0" fill="none" stroke="#c89a56" strokeWidth={24} strokeLinecap="round" />
              <ellipse cx={0} cy={0} rx={48} ry={36} fill="#d8ab64" stroke={INK} strokeWidth={4} />
            </g>
          )}
          {has('brokenBows') && (
            <g transform="translate(540 1455)">
              <line x1={-120} y1={-12} x2={-20} y2={8} stroke="#8a5220" strokeWidth={8} strokeLinecap="round" />
              <line x1={25} y1={10} x2={135} y2={-16} stroke="#8a5220" strokeWidth={8} strokeLinecap="round" />
            </g>
          )}
          {has('armrestMacro') && (
            <g transform="translate(540 1120) scale(1.4)">
              <rect x={-170} y={-28} width={340} height={56} rx={14} fill="#8a5220" stroke={GOLD} strokeWidth={5} />
            </g>
          )}
          {has('shockC') && <ShortShockRings x={540} y={1080} t={f} />}
          {has('arrowVolley') && (
            <>
              <ShortArrowStreak x0={300} y0={1140} x1={860} y1={1060} p={p} />
              <ShortArrowStreak x0={280} y0={1200} x1={880} y1={1130} p={clamp01((p - 0.15) * 1.18)} />
            </>
          )}
        </g>

        <Dust t={f} n={38} />
        {spec.spotlight && <rect width={1080} height={1920} fill="url(#lz-vig)" opacity={0.52} />}
      </svg>
    </AbsoluteFill>
  );
};

export const LavKushShortPlayer: React.FC<{
  lines: ShortLine[];
  shots: Record<string, ShotSpec>;
  gloss: Record<string, string>;
  cover: CoverSpec;
  voiceFile: string;
  platform?: Platform;
}> = ({lines, shots, gloss, cover, voiceFile, platform = 'yt'}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const last = lines[lines.length - 1];
  const storyEnd = last.next ?? last.end;
  const storyEndFrame = FR(storyEnd);

  let cur: ShortLine | undefined;
  if (t < (lines[0]?.start ?? 0)) {
    cur = lines[0];
  } else {
    for (const l of lines) {
      if (t >= l.start && t < (l.next ?? l.end)) { cur = l; break; }
    }
  }
  const shlokaOn = shlokaVisible(lines, t, storyEnd);
  const spec = cur ? shots[cur.id] : undefined;
  const overlayTxt = spec?.overlay ?? '';

  const fadeS = cover.fadeStart ?? 3.6;
  const fadeE = cover.fadeEnd ?? 4.2;
  const coverOp = t < fadeE ? (t <= fadeS ? 1 : 1 - clamp01((t - fadeS) / Math.max(0.1, fadeE - fadeS))) : 0;

  return (
    <AbsoluteFill style={{background: '#08060e'}}>
      <svg width={0} height={0} style={{position: 'absolute'}}>
        <Defs />
      </svg>

      {lines.map((l, i) => {
        const startSec = i === 0 ? 0 : (lines[i - 1].next ?? lines[i - 1].end);
        const endSec = l.next ?? l.end;
        const from = FR(startSec);
        const to = i === lines.length - 1 ? storyEndFrame : Math.min(storyEndFrame, FR(endSec) + 12);
        return (
          <Sequence key={l.id} from={from} durationInFrames={Math.max(1, to - from)}>
            <ShortShotScene line={l} spec={shots[l.id] ?? {actors: []}} first={i === 0} />
          </Sequence>
        );
      })}

      {t <= storyEnd && (
        <AbsoluteFill style={{pointerEvents: 'none'}}>
          <ShlokaCard lines={lines} t={t} gloss={gloss} format="short" top={210} endCap={storyEnd} />

          {coverOp > 0 && (
            <div style={{
              position: 'absolute', left: 60, right: 60, top: 225, textAlign: 'center', opacity: coverOp,
            }}>
              <div style={{
                display: 'inline-block', padding: '16px 38px', borderRadius: 16,
                background: 'rgba(110, 16, 18, 0.92)', border: `3px solid ${GOLD}`,
                fontFamily: "'Shobhika', 'Devanagari MT', serif", fontSize: 56, fontWeight: 700,
                color: '#ffd875', boxShadow: '0 8px 28px rgba(0,0,0,0.7)',
              }}>
                {cover.hi}
              </div>
            </div>
          )}

          {overlayTxt && !shlokaOn && coverOp === 0 && (
            <div style={{
              position: 'absolute', left: 60, right: 60, top: 230, textAlign: 'center',
            }}>
              <span style={{
                display: 'inline-block', padding: '8px 24px', borderRadius: 999,
                background: 'rgba(20, 10, 8, 0.78)', border: `2px solid ${GOLD_D}`,
                fontFamily: "'Shobhika', 'Devanagari MT', serif", fontSize: 38, color: '#f6d68a',
              }}>
                {overlayTxt}
              </span>
            </div>
          )}

          {cur && !cur.chant && (
            <div style={{
              position: 'absolute', left: 60, right: 60, bottom: 290, textAlign: 'center',
              fontFamily: 'Baskerville, Georgia, serif', fontSize: 42, lineHeight: 1.38,
              color: '#fbf1dc', textShadow: '0 2px 10px rgba(0,0,0,0.95), 0 0 3px #000',
            }}>
              {highlightShortCap(cur.cap)}
            </div>
          )}
        </AbsoluteFill>
      )}

      <Sequence from={storyEndFrame} durationInFrames={FR(SHORT_OUTRO_SEC)}>
        <LeelaShortOutro platform={platform} />
      </Sequence>

      <Img
        src={staticFile('brand-logo.png')}
        style={{
          position: 'absolute', top: 24, right: 24, width: 72, height: 72,
          opacity: 0.85, pointerEvents: 'none', zIndex: 999,
        }}
      />

      <Audio src={staticFile(voiceFile)} />
    </AbsoluteFill>
  );
};
