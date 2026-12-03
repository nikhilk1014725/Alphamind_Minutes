// Leela intro (4 s), outro (10 s) and Shorts outro (3 s) — same in every video (owner, 2026-11-18).
// Order in a film: hook (5-10 s) -> INTRO -> "last time" line -> story -> "next time" line -> OUTRO.
import React from 'react';
import {AbsoluteFill, Audio, Easing, Sequence, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {Figure} from './Figure';
import {CAST} from './Cast';
import {INK, GOLD, GOLD_D} from './Figure';
import {Defs, Stage, Dust, W, H} from './Set';
import {ThemeBackdrop, ThemeId} from './Theme';

const ease = Easing.inOut(Easing.cubic);
const iv = (t: number, a: number[], b: number[]) => interpolate(t, a, b, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});

// Channel emblem: the "AM" ring of the brand logo, redrawn as a gold lotus mandala.
export const Emblem: React.FC<{t: number; s?: number; spin?: number}> = ({t, s = 1, spin = 0}) => (
  <g transform={`scale(${s})`}>
    <circle r={230} fill="url(#lz-glow)" />
    <g transform={`rotate(${t * 0.25 + spin})`}>
      {Array.from({length: 16}, (_, i) => (
        <path key={i} transform={`rotate(${i * 22.5})`} d="M 0 -118 Q -26 -150 0 -184 Q 26 -150 0 -118 Z" fill={i % 2 ? '#e9a23b' : GOLD} stroke={INK} strokeWidth={3} />
      ))}
    </g>
    <g transform={`rotate(${-t * 0.4})`}>
      {Array.from({length: 32}, (_, i) => <circle key={i} cx={0} cy={-128} r={3.4} transform={`rotate(${i * 11.25})`} fill="#c2372b" />)}
    </g>
    <circle r={116} fill="#3a1d10" stroke={INK} strokeWidth={4} />
    <circle r={104} fill="none" stroke={GOLD} strokeWidth={12} strokeDasharray={`${Math.PI * 2 * 104 * 0.78} 9999`} transform="rotate(-80)" strokeLinecap="round" />
    <circle cx={104 * Math.cos((-80 * Math.PI) / 180)} cy={104 * Math.sin((-80 * Math.PI) / 180)} r={11} fill={GOLD} stroke={INK} strokeWidth={2} />
    <circle r={88} fill="none" stroke={GOLD_D} strokeWidth={2} strokeDasharray="2 7" />
    <text x={0} y={30} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontWeight={700} fontSize={92} fill="#f6d68a" stroke={INK} strokeWidth={1.5}>AM</text>
  </g>
);

const Diya: React.FC<{x: number; y: number; t: number; s?: number; ph?: number}> = ({x, y, t, s = 1, ph = 0}) => {
  const fl = 0.85 + 0.15 * Math.sin(t / 3 + ph);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cy={-24} r={60} fill="url(#lz-glow)" opacity={0.8 * fl} />
      <path d="M -34 0 Q 0 30 34 0 Q 20 -6 0 -6 Q -20 -6 -34 0 Z" fill="#b5652a" stroke={INK} strokeWidth={3} />
      <path d={`M 0 -6 Q -12 -22 0 ${-46 * fl} Q 12 -22 0 -6 Z`} fill="#ffcf5a" stroke="#e8562a" strokeWidth={2} />
    </g>
  );
};

const Brand: React.FC<{t: number; o: number; y?: number; s?: number}> = ({t, o, y = 450, s = 1}) => (
  <g opacity={o}>
    <g transform={`translate(${W / 2} ${y}) scale(${s})`}><Emblem t={t} /></g>
    <rect x={W / 2 - 520 * s} y={y + 236 * s} width={1040 * s} height={170 * s} rx={30 * s} fill="#2a0a08" opacity={0.78} stroke={GOLD_D} strokeWidth={2} />
    <text x={W / 2} y={y + 300 * s} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={64 * s} letterSpacing={10} fill="#f6d68a" stroke="#4a080c" strokeWidth={1}>ALPHAMIND MINUTES</text>
    <text x={W / 2} y={y + 370 * s} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={44 * s} fill="#f0d9a0">कथाएँ जो याद रह जाएँ</text>
  </g>
);

// ---------------------------------------------------------------- INTRO: 4 s = 120 frames
export const LeelaIntro: React.FC<{theme?: ThemeId; audio?: boolean}> = ({theme = 'talk', audio = true}) => {
  const f = useCurrentFrame();
  const t = f / 30;
  const brandO = iv(t, [0.1, 0.6, 2.4, 2.8], [0, 1, 1, 0]);
  const brandS = iv(t, [0.1, 2.8], [0.86, 1.0]);
  const open = iv(t, [2.5, 3.9], [0, 1]);
  const lights = iv(t, [0, 0.5], [0.3, 1]);
  return (
    <AbsoluteFill style={{background: '#0a0503'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <Defs />
        <ThemeBackdrop theme={theme} t={f} id="intro" />
        <g opacity={lights}><Stage open={open} t={f} /></g>
        <Brand t={f} o={brandO} y={430} s={brandS} />
        <g opacity={brandO}>
          <Diya x={W / 2 - 520} y={900} t={f} s={1.1} />
          <Diya x={W / 2 + 520} y={900} t={f} s={1.1} ph={2} />
        </g>
        <Dust t={f} n={40} />
      </svg>
      {audio && <Audio src={staticFile('leela/intro_sting.wav')} />}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- action icons (puppet medallions)
// Two outros (owner 2026-11-29, PRINCIPLES 73): 'yt' = YouTube (Subscribe), 'fb' = Facebook/Instagram (Follow, no bell).
// Default is always 'yt', so every film and Short that does not pass `platform` renders exactly as before.
export type Platform = 'yt' | 'fb';
type Act = 'like' | 'share' | 'subscribe' | 'follow' | 'comment';
const ACT: Record<Act, {hi: string; en: string; c: string}> = {
  like: {hi: 'लाइक', en: 'LIKE', c: '#c2372b'},
  share: {hi: 'शेयर', en: 'SHARE', c: '#2f8a5a'},
  subscribe: {hi: 'सब्सक्राइब', en: 'SUBSCRIBE', c: '#b8302a'},
  follow: {hi: 'फ़ॉलो', en: 'FOLLOW', c: '#6a3fa0'},
  comment: {hi: 'कमेंट', en: 'COMMENT', c: '#3a6aa8'},
};
const Glyph: React.FC<{k: Act}> = ({k}) => {
  if (k === 'like') return <path d="M -30 8 L -30 40 L -14 40 L -14 8 Z M -10 8 L 4 -26 Q 10 -38 18 -30 Q 22 -24 18 -10 L 32 -10 Q 42 -8 40 4 L 34 34 Q 32 40 24 40 L -10 40 Z" fill="#fff6e0" stroke={INK} strokeWidth={3} strokeLinejoin="round" />;
  if (k === 'share') return <g fill="#fff6e0" stroke={INK} strokeWidth={3}><circle cx={-24} cy={0} r={11} /><circle cx={22} cy={-24} r={11} /><circle cx={22} cy={24} r={11} /><path d="M -14 -5 L 12 -19 M -14 5 L 12 19" fill="none" strokeWidth={6} /></g>;
  if (k === 'follow') return (
    <g strokeLinecap="round">
      <g fill="#fff6e0" stroke={INK} strokeWidth={3}><circle cx={-8} cy={-18} r={13} /><path d="M -36 36 Q -36 6 -8 6 Q 20 6 20 36 Z" /></g>
      <path d="M 28 -26 L 28 2 M 14 -12 L 42 -12" fill="none" stroke={INK} strokeWidth={11} />
      <path d="M 28 -26 L 28 2 M 14 -12 L 42 -12" fill="none" stroke="#fff6e0" strokeWidth={5} />
    </g>
  );
  if (k === 'subscribe') return <g fill="#fff6e0" stroke={INK} strokeWidth={3}><path d="M -26 22 Q -22 14 -22 -2 Q -22 -30 0 -32 Q 22 -30 22 -2 Q 22 14 26 22 Z" /><circle cx={0} cy={30} r={7} /><circle cx={0} cy={-36} r={4} /></g>;
  return <path d="M -34 -24 Q -34 -34 -24 -34 L 24 -34 Q 34 -34 34 -24 L 34 12 Q 34 22 24 22 L -6 22 L -22 38 L -18 22 L -24 22 Q -34 22 -34 12 Z" fill="#fff6e0" stroke={INK} strokeWidth={3} strokeLinejoin="round" />;
};
const ActIcon: React.FC<{k: Act; f: number; at: number; s?: number}> = ({k, f, at, s = 1}) => {
  const p = spring({frame: f - at * 30, fps: 30, config: {damping: 9, stiffness: 140}});
  const on = f >= at * 30;
  const lit = on ? 1 : 0.35;
  return (
    <g transform={`scale(${s})`}>
      {on && <circle r={110} fill="url(#lz-glow)" opacity={0.9 * Math.min(1, p)} />}
      <g transform={`scale(${0.8 + 0.25 * p})`} opacity={0.45 + 0.55 * lit}>
        {Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30 + f * 0.3})`} d="M 0 -66 Q -12 -80 0 -94 Q 12 -80 0 -66 Z" fill={GOLD} stroke={INK} strokeWidth={2.5} />)}
        <circle r={66} fill={on ? ACT[k].c : '#5a3a2a'} stroke={INK} strokeWidth={4} />
        <circle r={56} fill="none" stroke={GOLD} strokeWidth={3} strokeDasharray="2 7" />
        <Glyph k={k} />
      </g>
      <text y={136} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={40} fill={on ? '#f6d68a' : '#9a7a5a'}>{ACT[k].hi}</text>
    </g>
  );
};

// ---------------------------------------------------------------- OUTRO (film): 15 s = 450 frames, Knox voice
// Times of the key words inside public/leela-outro/voice.wav (yt: lines 01-02) and public/leela-outro-fb/voice.wav (fb: lines 01+04).
// An icon lights 0.35 s after its cue. fb voice: "फ़ॉलो" 10.15-10.65 s, "कमेंट" 11.40-11.78 s; like/share are the same shared line 01.
export const OUTRO_FILM_SEC = 15;
const CUE_FILM: Record<Platform, Partial<Record<Act, number>>> = {
  yt: {like: 2.6, share: 6.4, subscribe: 10.0, comment: 11.6},
  fb: {like: 2.6, share: 6.4, follow: 10.8, comment: 12.5},
};
export const LeelaOutro: React.FC<{theme?: ThemeId; nextEn?: string; nextHi?: string; audio?: boolean; bg?: boolean; platform?: Platform}> = ({theme = 'talk', nextEn = 'Next story', nextHi = 'अगली कथा', audio = true, bg = true, platform = 'yt'}) => {
  const f = useCurrentFrame();
  const t = f / 30;
  const fb = platform === 'fb';
  const cue = CUE_FILM[platform];
  const close = iv(t, [0, 1.2], [0, 1]);
  const o = iv(t, [0.9, 1.6, 14.3, 15], [0, 1, 1, 0]);
  const frameIn = iv(t, [1.2, 2.0], [40, 0]);
  const hiSize = Math.max(40, Math.min(76, Math.floor(600 / Math.max(1, nextHi.length) / 0.62)));
  return (
    <AbsoluteFill style={{background: bg ? '#0a0503' : 'transparent'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <Defs />
        {bg && <ThemeBackdrop theme={theme} t={f} id="outro" />}
        <Stage open={1 - close} t={f} />
        <g opacity={o}>
          {/* yt: next-video slot (16:9), the YouTube end-screen video element goes here.
              fb: Facebook has no end screen, so the same gold frame is a text card: "अगली कथा: <title>", nothing clickable. */}
          <g transform={`translate(200 ${290 + frameIn})`}>
            <rect x={-14} y={-14} width={728} height={437} rx={18} fill="#2a1408" stroke={GOLD} strokeWidth={6} />
            <rect x={0} y={0} width={700} height={409} rx={10} fill={fb ? '#3a1a0c' : '#140a04'} opacity={fb ? 0.9 : 0.6} />
            {[[-14, -14], [714, -14], [-14, 423], [714, 423]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14} fill={GOLD} stroke={INK} strokeWidth={3} />)}
            {fb ? (
              <g>
                <text x={350} y={120} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={54} fill="#f6d68a">अगली कथा:</text>
                <path d="M 190 160 L 510 160" stroke={GOLD_D} strokeWidth={3} strokeDasharray="2 9" strokeLinecap="round" />
                <text x={350} y={268} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={hiSize} fill="#fff1c8" stroke="#4a080c" strokeWidth={1}>{nextHi}</text>
                <text x={350} y={350} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={32} letterSpacing={3} fill="#f0d9a0">{nextEn}</text>
              </g>
            ) : (
              <g>
                <text x={350} y={-36} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={46} fill="#f6d68a">{`अगली कथा: ${nextHi}`}</text>
                <text x={350} y={468} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={32} letterSpacing={3} fill="#f0d9a0">{nextEn}</text>
              </g>
            )}
          </g>
          {/* yt: the YouTube subscribe element goes on the emblem. fb: same emblem, plain brand mark. */}
          <g transform="translate(1420 380)"><Emblem t={f} s={0.8} /></g>
          <text x={1420 + 0} y={620} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={36} letterSpacing={6} fill="#f6d68a">ALPHAMIND MINUTES</text>
          {/* action row (fb: Follow medallion instead of Subscribe; no bell anywhere) */}
          {((fb ? ['like', 'share', 'follow', 'comment'] : ['like', 'share', 'subscribe', 'comment']) as Act[]).map((k, i) => (
            <g key={k} transform={`translate(${1130 + i * 195} 780)`}><ActIcon k={k} f={f} at={(cue[k] ?? 99) + 0.35} s={0.78} /></g>
          ))}
          {/* little Hanuman blessing the viewers */}
          <g filter="url(#lz-back)" transform="translate(230 1000) scale(0.42)"><Figure c={CAST.hanuman.c} p="bless" t={f} mood="smile" strings={false} /></g>
        </g>
        <Dust t={f} n={40} />
      </svg>
      {audio && <Audio src={staticFile('leela/outro_bed.wav')} volume={0.45} />}
      {audio && !fb && <Audio src={staticFile('leela-outro/voice.wav')} endAt={Math.round(14.2 * 30)} />}
      {audio && fb && <Audio src={staticFile('leela-outro-fb/voice.wav')} endAt={Math.round(OUTRO_FILM_SEC * 30)} />}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- SHORTS OUTRO: 4.5 s = 135 frames, 1080x1920, Knox line 03
export const SHORT_OUTRO_SEC = 4.5;
// fb (Facebook + Instagram) voice is public/leela-outro-fb/line_01.wav (line 05): "लाइक, शेयर और फ़ॉलो कीजिए, पूरी कथा पेज पर है" (words: like 0.0-0.24, share 0.38-0.61, follow 0.82-1.04 s).
const CUE_SHORT: Record<Platform, Partial<Record<Act, number>>> = {
  yt: {like: 0.5, share: 1.0, subscribe: 1.6},
  fb: {like: 0.3, share: 0.7, follow: 1.1},
};
export const LeelaShortOutro: React.FC<{audio?: boolean; platform?: Platform}> = ({audio = true, platform = 'yt'}) => {
  const fb = platform === 'fb';
  const f = useCurrentFrame();
  const t = f / 30;
  const close = iv(t, [0, 0.6], [0, 1]);
  const o = iv(t, [0.4, 0.9], [0, 1]);
  const SW = 1080, SH = 1920;
  const cw = SW / 2 + 20;
  const cue = CUE_SHORT[platform];
  return (
    <AbsoluteFill style={{background: 'transparent'}}>
      <svg viewBox={`0 0 ${SW} ${SH}`} width={SW} height={SH}>
        <Defs />
        <g transform={`translate(${-(1 - close) * cw} 0)`}><rect x={-20} y={0} width={cw} height={SH} fill="url(#lz-curtain)" /></g>
        <g transform={`translate(${(1 - close) * cw} 0)`}><rect x={SW / 2} y={0} width={cw} height={SH} fill="url(#lz-curtain)" /></g>
        <g opacity={o}>
          <g transform={`translate(${SW / 2} 620)`}><Emblem t={f} s={1.0} /></g>
          {((fb ? ['like', 'share', 'follow'] : ['like', 'share', 'subscribe']) as Act[]).map((k, i) => (
            <g key={k} transform={`translate(${SW / 2 + (i - 1) * 300} 1050)`}><ActIcon k={k} f={f} at={cue[k] ?? 99} s={0.95} /></g>
          ))}
          <text x={SW / 2} y={1330} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={74} fill="#f6d68a">{fb ? 'पूरी कथा पेज पर' : 'पूरी कथा चैनल पर'}</text>
          <text x={SW / 2} y={1410} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={42} letterSpacing={4} fill="#f0d9a0">{fb ? 'FULL STORY ON THE PAGE' : 'FULL STORY ON THE CHANNEL'}</text>
        </g>
      </svg>
      {audio && <Sequence from={0}><Audio src={staticFile(fb ? 'leela-outro-fb/line_01.wav' : 'leela-outro/line_02.wav')} /></Sequence>}
      {audio && <Audio src={staticFile('leela/short_sting.wav')} volume={0.5} />}
    </AbsoluteFill>
  );
};
