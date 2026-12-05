// Ravana's Curses Shorts (s1-s4), Leela standard, 9:16 vertical (1080x1920, 30 fps).
import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Figure, GOLD, RED, INK} from '../Figure';
import type {Char, Mood, PoseName} from '../Figure';
import {CAST} from '../Cast';
import {Defs, Dust, HangingDeepas, HangingStars} from '../Set';
import {LankaSabha, Ranbhoomi, Nikumbhila, DoveTree, Yajnashala} from '../Places';
import {ThemeBackdrop, ThemeId} from '../Theme';
import {LeelaShortOutro, SHORT_OUTRO_SEC, type Platform} from '../Bookends';
import {ShlokaCard} from '../ShlokaCard';
import {grounded} from '../motion/Actor';
import {sitCross, kneelHan} from '../films/VibhishanaPoses';
import tl1 from '../../../public/film-r-ravana-curses-s1/timeline.json';
import tl2 from '../../../public/film-r-ravana-curses-s2/timeline.json';
import tl3 from '../../../public/film-r-ravana-curses-s3/timeline.json';
import tl4 from '../../../public/film-r-ravana-curses-s4/timeline.json';

const FPS = 30;
const FR = (s: number) => Math.round(s * FPS);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

export type ShortId =
  | 'film-r-ravana-curses-s1'
  | 'film-r-ravana-curses-s2'
  | 'film-r-ravana-curses-s3'
  | 'film-r-ravana-curses-s4';

type Line = {
  id: string;
  say: string;
  cap: string;
  chant: boolean;
  start: number;
  end: number;
  next?: number;
  theme: string;
};

const TIMELINES: Record<ShortId, {lines: Line[]}> = {
  'film-r-ravana-curses-s1': tl1 as unknown as {lines: Line[]},
  'film-r-ravana-curses-s2': tl2 as unknown as {lines: Line[]},
  'film-r-ravana-curses-s3': tl3 as unknown as {lines: Line[]},
  'film-r-ravana-curses-s4': tl4 as unknown as {lines: Line[]},
};

export function shortFrames(sid: ShortId): number {
  const lines = TIMELINES[sid].lines;
  const end = lines[lines.length - 1].next ?? lines[lines.length - 1].end;
  return FR(end) + Math.round(SHORT_OUTRO_SEC * FPS);
}

const COVER_TITLES: Record<ShortId, {hi: string; sub: string}> = {
  'film-r-ravana-curses-s1': {hi: 'वानर का श्राप', sub: "NANDI'S CURSE"},
  'film-r-ravana-curses-s2': {hi: 'अग्नि प्रतिज्ञा', sub: "VEDAVATI'S VOW"},
  'film-r-ravana-curses-s3': {hi: 'राम का नाम', sub: "ANARANYA'S CURSE"},
  'film-r-ravana-curses-s4': {hi: 'सूखे तिनके का डर', sub: "NALAKUBARA'S CURSE"},
};

type ActorSpec = {
  c: Char;
  pose: PoseName;
  mood: Mood;
  x: number;
  y: number;
  s: number;
  flip?: boolean;
  dim?: boolean;
};

function castFor(sid: ShortId, lineId: string): ActorSpec[] {
  if (sid === 'film-r-ravana-curses-s1') {
    if (lineId === '01.01') return [{c: CAST.nandi.c, pose: 'stand', mood: 'angry', x: 340, y: 1290, s: 0.92, dim: true}, {c: CAST.ravana.c, pose: 'angry', mood: 'angry', x: 740, y: 1270, s: 0.92, flip: true}];
    if (lineId === '01.03' || lineId === '02.01' || lineId === '02.02') return [{c: CAST.ravana.c, pose: 'proud', mood: 'angry', x: 540, y: 1270, s: 0.98}];
    if (lineId === '01.04' || lineId === '01.05' || lineId === '02.03' || lineId === '02.04') return [{c: CAST.nandi.c, pose: 'point', mood: 'angry', x: 540, y: 1280, s: 0.98}];
    if (lineId === '02.05' || lineId === '03.01') return [{c: CAST.hanuman.c, pose: 'angry', mood: 'angry', x: 540, y: 1280, s: 0.98}];
    if (lineId === '02.09' || lineId === '02.10') return [{c: CAST.shiva.c, pose: 'sitFloor', mood: 'calm', x: 380, y: 1220, s: 0.88}, {c: CAST.ravana.c, pose: 'kneel', mood: 'sad', x: 700, y: 1300, s: 0.90, flip: true}];
    return [{c: CAST.nandi.c, pose: 'point', mood: 'angry', x: 340, y: 1290, s: 0.90}, {c: CAST.ravana.c, pose: 'angry', mood: 'angry', x: 740, y: 1270, s: 0.90, flip: true}];
  }
  if (sid === 'film-r-ravana-curses-s2') {
    if (lineId === '01.03' || lineId === '01.04') return [{c: CAST.vedavati.c, pose: 'sitFloor', mood: 'calm', x: 540, y: 1280, s: 0.96}];
    if (lineId === '02.01') return [{c: CAST.vedavati.c, pose: 'sitFloor', mood: 'calm', x: 360, y: 1290, s: 0.88}, {c: CAST.ravana.c, pose: 'proud', mood: 'angry', x: 730, y: 1270, s: 0.90, flip: true, dim: true}];
    if (lineId === '02.04' || lineId === '02.05' || lineId === '02.07' || lineId === '02.08' || lineId === '02.10') return [{c: CAST.vedavati.c, pose: 'point', mood: 'angry', x: 540, y: 1280, s: 0.96}];
    if (lineId === '02.09' || lineId === '03.01') return [{c: CAST.sita.c, pose: 'stand', mood: 'calm', x: 380, y: 1290, s: 0.90}, {c: CAST.ravana.c, pose: 'angry', mood: 'angry', x: 730, y: 1270, s: 0.90, flip: true, dim: true}];
    return [{c: CAST.vedavati.c, pose: 'stand', mood: 'angry', x: 360, y: 1290, s: 0.90}, {c: CAST.ravana.c, pose: 'point', mood: 'angry', x: 730, y: 1270, s: 0.90, flip: true}];
  }
  if (sid === 'film-r-ravana-curses-s3') {
    if (lineId === '02.03' || lineId === '02.04' || lineId === '02.05' || lineId === '02.06') return [{c: CAST.anaranya.c, pose: 'lie', mood: 'angry', x: 540, y: 1320, s: 0.90}];
    if (lineId === '02.07' || lineId === '03.01') return [{c: CAST.rama.c, pose: 'bow', mood: 'calm', x: 380, y: 1280, s: 0.94}, {c: CAST.ravana.c, pose: 'lie', mood: 'sad', x: 720, y: 1320, s: 0.88, flip: true}];
    if (lineId === '02.08' || lineId === '02.09' || lineId === '02.10') return [{c: CAST.ravana.c, pose: 'proud', mood: 'angry', x: 540, y: 1270, s: 0.95}];
    return [{c: CAST.anaranya.c, pose: 'bow', mood: 'angry', x: 350, y: 1290, s: 0.90}, {c: CAST.ravana.c, pose: 'proud', mood: 'angry', x: 730, y: 1270, s: 0.90, flip: true}];
  }
  // s4
  if (lineId === '01.04' || lineId === '02.01') return [{c: CAST.rambha.c, pose: 'stand', mood: 'calm', x: 540, y: 1290, s: 0.94}];
  if (lineId === '02.02') return [{c: CAST.rambha.c, pose: 'fold', mood: 'sad', x: 360, y: 1290, s: 0.90}, {c: CAST.ravana.c, pose: 'proud', mood: 'angry', x: 730, y: 1270, s: 0.90, flip: true, dim: true}];
  if (lineId === '02.03' || lineId === '02.04') return [{c: CAST.rambha.c, pose: 'fold', mood: 'sad', x: 360, y: 1290, s: 0.90}, {c: CAST.ravana.c, pose: 'point', mood: 'angry', x: 730, y: 1270, s: 0.90, flip: true}];
  if (lineId === '02.05' || lineId === '02.06' || lineId === '02.07' || lineId === '02.08') return [{c: CAST.rambha.c, pose: 'kneel', mood: 'sad', x: 360, y: 1310, s: 0.88}, {c: CAST.nalakubara.c, pose: 'point', mood: 'angry', x: 720, y: 1280, s: 0.92, flip: true}];
  if (lineId === '02.09' || lineId === '02.10') return [{c: CAST.ravana.c, pose: 'think', mood: 'sad', x: 540, y: 1280, s: 0.96}];
  return [{c: CAST.sita.c, pose: 'sitFloor', mood: 'calm', x: 360, y: 1290, s: 0.88}, {c: CAST.ravana.c, pose: 'angry', mood: 'angry', x: 730, y: 1270, s: 0.90, flip: true}];
}

const StageBg: React.FC<{sid: ShortId; theme: ThemeId; f: number}> = ({sid, theme, f}) => (
  <g>
    <g transform="translate(-800 -500)">
      <ThemeBackdrop theme={theme} t={f} w={3520} h={2900} groundY={1760} id={`sh-${sid}`} />
    </g>
    <g transform="translate(-420 260) scale(1.0)">
      {sid === 'film-r-ravana-curses-s1' && <Nikumbhila theme={theme} t={f} id={`p-${sid}`} />}
      {sid === 'film-r-ravana-curses-s2' && <Yajnashala theme={theme} t={f} id={`p-${sid}`} />}
      {sid === 'film-r-ravana-curses-s3' && <Ranbhoomi theme={theme} t={f} id={`p-${sid}`} />}
      {sid === 'film-r-ravana-curses-s4' && <DoveTree theme={theme} t={f} id={`p-${sid}`} />}
    </g>
  </g>
);

export const RavanaCursesShort: React.FC<{sid: ShortId; platform?: Platform}> = ({sid, platform = 'yt'}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const lines = TIMELINES[sid].lines;
  const storyEnd = lines[lines.length - 1].next ?? lines[lines.length - 1].end;
  const totalFrames = shortFrames(sid);

  let cur = lines[0];
  for (const l of lines) {
    if (t >= l.start && t < (l.next ?? l.end)) {
      cur = l;
      break;
    }
  }
  const theme = (cur.theme as ThemeId) || 'night';
  const actors = castFor(sid, cur.id);
  const cover = COVER_TITLES[sid];
  const showCover = t < 2.2;
  const zoom = 1 + 0.05 * clamp01((t - cur.start) / Math.max(0.2, cur.end - cur.start));

  return (
    <AbsoluteFill style={{background: '#08060e'}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <Defs />
        <defs>
          <filter id="sh-sil" x="-20%" y="-20%" width="140%" height="140%">
            <feComponentTransfer>
              <feFuncR type="linear" slope="0.32" intercept="0.01" />
              <feFuncG type="linear" slope="0.30" intercept="0.01" />
              <feFuncB type="linear" slope="0.42" intercept="0.03" />
            </feComponentTransfer>
          </filter>
        </defs>

        {t < storyEnd && (
          <g transform={`translate(${540 - 540 * zoom} ${960 - 960 * zoom}) scale(${zoom})`}>
            <StageBg sid={sid} theme={theme} f={f} />

            {/* Straw motif for s4 */}
            {sid === 'film-r-ravana-curses-s4' && (cur.id === '01.01' || cur.id === '01.03' || cur.id === '03.01') && (
              <g transform="translate(540 1320)">
                <ellipse cx={0} cy={0} rx={70} ry={22} fill="#f6d68a" opacity={0.35} />
                <path d="M -48 10 Q -8 -14 52 -7 Q 12 12 -48 10 Z" fill="#d8a848" stroke={INK} strokeWidth={3} />
              </g>
            )}

            {actors.map((a, i) => {
              let p: any = a.pose;
              if (a.pose === 'sitFloor') p = sitCross('rest');
              else if (a.pose === 'kneel') p = kneelHan('fold');
              else if (a.pose === 'lie') p = grounded('lie', a.c);
              return (
                <g key={`${cur.id}-${i}`} filter={a.dim ? 'url(#sh-sil)' : undefined}>
                  <g transform={`translate(${a.x} ${a.y}) scale(${a.flip ? -a.s : a.s} ${a.s})`}>
                    <Figure c={a.c} p={p} t={f} mood={a.mood} strings={false} />
                  </g>
                </g>
              );
            })}
            <Dust t={f} n={20} />
          </g>
        )}

        <HangingDeepas t={f} />
        {(theme === 'night' || theme === 'grief') && <HangingStars t={f} opacity={0.75} />}
        <rect width={1080} height={1920} fill="url(#lz-vig)" opacity={0.6} />
      </svg>

      {/* Frame 0 Cover Title Plate */}
      {showCover && t < storyEnd && (
        <div style={{
          position: 'absolute', left: 60, right: 60, top: 150, textAlign: 'center',
          opacity: interpolate(t, [1.8, 2.2], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}>
          <div style={{fontFamily: "'Shobhika', 'Devanagari MT', serif", fontSize: 68, fontWeight: 700, color: '#ffe27a', textShadow: '0 4px 18px #000'}}>
            {cover.hi}
          </div>
          <div style={{fontFamily: 'Baskerville, Georgia, serif', fontSize: 28, letterSpacing: 4, color: '#fbf1dc', marginTop: 6, textShadow: '0 2px 10px #000'}}>
            {cover.sub}
          </div>
        </div>
      )}

      {/* Shloka Card or English Caption (>= 260px from bottom) */}
      <ShlokaCard lines={lines} t={t} format="short" endCap={storyEnd} />

      {t < storyEnd && !cur.chant && (
        <div style={{
          position: 'absolute', left: 72, right: 72, bottom: 290, textAlign: 'center',
          fontFamily: 'Baskerville, Georgia, serif', fontSize: 34, lineHeight: 1.38,
          color: '#fbf1dc', textShadow: '0 3px 12px #000, 0 0 4px #000',
        }}>
          {cur.cap}
        </div>
      )}

      {/* Short Outro */}
      <Sequence from={FR(storyEnd)} durationInFrames={Math.max(1, totalFrames - FR(storyEnd))}>
        <LeelaShortOutro platform={platform} />
      </Sequence>

      <Img
        src={staticFile('brand-logo.png')}
        style={{position: 'absolute', top: 24, right: 24, width: 72, height: 72, opacity: 0.85, pointerEvents: 'none', zIndex: 999}}
      />

      <Audio src={staticFile(`${sid}/voice.wav`)} />
    </AbsoluteFill>
  );
};
