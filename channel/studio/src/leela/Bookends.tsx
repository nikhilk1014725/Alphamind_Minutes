// Leela intro (4 s), outro (10 s) and Shorts outro (3 s) — same in every video (owner, 2026-11-18).
// Order in a film: hook (5-10 s) -> INTRO -> "last time" line -> story -> "next time" line -> OUTRO.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame} from 'remotion';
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

// ---------------------------------------------------------------- OUTRO: 10 s = 300 frames
// Left gold frame = where the YouTube end-screen "next video" element goes; emblem on the right = subscribe element.
export const LeelaOutro: React.FC<{theme?: ThemeId; nextEn?: string; nextHi?: string; audio?: boolean}> = ({theme = 'talk', nextEn = 'Next story', nextHi = 'अगली कथा', audio = true}) => {
  const f = useCurrentFrame();
  const t = f / 30;
  const close = iv(t, [0, 1.6], [0, 1]);
  const o = iv(t, [1.4, 2.2, 9.3, 10], [0, 1, 1, 0]);
  const frameIn = iv(t, [1.8, 2.6], [40, 0]);
  return (
    <AbsoluteFill style={{background: '#0a0503'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <Defs />
        <ThemeBackdrop theme={theme} t={f} id="outro" />
        <Stage open={1 - close} t={f} />
        <g opacity={o}>
          {/* next-video slot (16:9) */}
          <g transform={`translate(240 ${300 + frameIn})`}>
            <rect x={-14} y={-14} width={808} height={482} rx={18} fill="#2a1408" stroke={GOLD} strokeWidth={6} />
            <rect x={0} y={0} width={780} height={454} rx={10} fill="#140a04" opacity={0.6} />
            {[[-14, -14], [794, -14], [-14, 468], [794, 468]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14} fill={GOLD} stroke={INK} strokeWidth={3} />)}
            <text x={390} y={-40} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={48} fill="#f6d68a">{nextHi}</text>
            <text x={390} y={520} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={36} letterSpacing={3} fill="#f0d9a0">{nextEn}</text>
          </g>
          {/* subscribe slot */}
          <g transform="translate(1420 520)"><Emblem t={f} s={0.95} /></g>
          <text x={1420} y={820} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={40} letterSpacing={6} fill="#f6d68a">SUBSCRIBE</text>
          <text x={1420} y={872} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={36} fill="#f0d9a0">हर कथा के लिए जुड़िए</text>
          <Diya x={1420 - 300} y={960} t={f} s={0.8} />
          <Diya x={1420 + 300} y={960} t={f} s={0.8} ph={2} />
        </g>
        <Dust t={f} n={40} />
      </svg>
      {audio && <Audio src={staticFile('leela/outro_bed.wav')} />}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- SHORTS OUTRO: 3 s = 90 frames, 1080x1920
export const LeelaShortOutro: React.FC<{audio?: boolean}> = ({audio = true}) => {
  const f = useCurrentFrame();
  const t = f / 30;
  const close = iv(t, [0, 0.8], [0, 1]);
  const o = iv(t, [0.6, 1.1], [0, 1]);
  const SW = 1080, SH = 1920;
  const cw = SW / 2 + 20;
  return (
    <AbsoluteFill style={{background: '#0a0503'}}>
      <svg viewBox={`0 0 ${SW} ${SH}`} width={SW} height={SH}>
        <Defs />
        <ThemeBackdrop theme="talk" t={f} w={SW} h={SH} id="sho" />
        <g transform={`translate(${-(1 - close) * cw} 0)`}><rect x={-20} y={0} width={cw} height={SH} fill="url(#lz-curtain)" /></g>
        <g transform={`translate(${(1 - close) * cw} 0)`}><rect x={SW / 2} y={0} width={cw} height={SH} fill="url(#lz-curtain)" /></g>
        <g opacity={o}>
          <g transform={`translate(${SW / 2} 760)`}><Emblem t={f} s={1.15} /></g>
          <text x={SW / 2} y={1130} textAnchor="middle" fontFamily="Shobhika, 'Devanagari MT', serif" fontSize={74} fill="#f6d68a">पूरी कथा चैनल पर</text>
          <text x={SW / 2} y={1210} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={46} letterSpacing={4} fill="#f0d9a0">FULL STORY ON THE CHANNEL</text>
          <text x={SW / 2} y={1300} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={40} letterSpacing={8} fill="#f6d68a">ALPHAMIND MINUTES</text>
        </g>
      </svg>
      {audio && <Audio src={staticFile('leela/short_sting.wav')} />}
    </AbsoluteFill>
  );
};
