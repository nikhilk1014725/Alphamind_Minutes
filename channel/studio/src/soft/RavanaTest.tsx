import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Ravana, RavHead, RavMood, RAVANA_PAL, RAVANA_PLUM, RAVANA_SIL} from './Ravana';
import {MannSt} from './Mannequin';

// Stills only (no render). The frame picks the page. Use:
// npx remotion still RavanaTest ../characters/drafts/ravana/<name>.png --frame=N [--props='{"outline":false}']
// 0 full standing (outline) · 1 full standing (no outline) · 2 three-quarter bust · 3 main head angry · 4 laughing · 5 sad
// 6 silhouette with glow (dread) · 7 mourning (head bowed, weapons lowered) · 8 giant next to a human · 9 hero (mountain, glow)
// RavanaSheet (2400x1400) = all variants, labelled. --props='{"outline":false}' for the no-outline sheet.
// RavanaSmall (400x300) = the figure about 250 px tall.

const SKY = (
  <defs>
    <linearGradient id="rvSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#1d1630" />
      <stop offset="0.6" stopColor="#4a2c3a" />
      <stop offset="1" stopColor="#2a1a24" />
    </linearGradient>
    <radialGradient id="rvGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#ffb35a" stopOpacity={0.5} />
      <stop offset="1" stopColor="#ffb35a" stopOpacity={0} />
    </radialGradient>
  </defs>
);

// Dark mountain range with a soft glow behind the figure. Own shapes.
const Mountains: React.FC<{glow?: boolean; w?: number; h?: number}> = ({glow = false, w = 1920, h = 1080}) => (
  <svg width={w} height={h} viewBox="0 0 1920 1080" preserveAspectRatio="none" style={{position: 'absolute', left: 0, top: 0}}>
    {SKY}
    <rect width={1920} height={1080} fill="url(#rvSky)" />
    {glow && <ellipse cx={960} cy={520} rx={620} ry={560} fill="url(#rvGlow)" />}
    <path d="M0 700 L220 470 L380 600 L600 380 L820 620 L1000 500 L1200 640 L1420 400 L1640 610 L1920 460 L1920 1080 L0 1080 Z" fill="#2c2038" />
    <path d="M0 800 L300 640 L520 760 L760 600 L1000 760 L1300 610 L1560 780 L1920 640 L1920 1080 L0 1080 Z" fill="#3a2a40" />
    <rect y={1000} width={1920} height={80} fill="#2a1c22" />
  </svg>
);

const Frame: React.FC<{children: React.ReactNode; glow?: boolean}> = ({children, glow}) => (
  <AbsoluteFill style={{background: '#2a1a24'}}>
    <Mountains glow={glow} />
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      {children}
    </svg>
  </AbsoluteFill>
);

// Main head close-up (for the mood pages and the sheet). Scale 2.4 on a 1920 frame.
const HeadClose: React.FC<{mood: RavMood; outline: boolean; cx: number; cy: number; sc: number}> = ({mood, outline, cx, cy, sc}) => {
  const st: MannSt = {ol: outline ? 5 : 0, ink: RAVANA_PAL.ink};
  return (
    <g transform={`translate(${cx} ${cy}) scale(${sc})`}>
      <RavHead mood={mood} tiers={5} pal={RAVANA_PAL} st={st} />
    </g>
  );
};

// A plain human figure for scale (dark, simple shapes; 760 units tall, like Ravana's units).
const Person: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-640} r={70} fill="#120d14" />
    <rect x={-96} y={-560} width={192} height={300} rx={60} fill="#120d14" />
    <path d="M -58 -280 L -70 -10 L -28 -10 L 0 -240 L 28 -10 L 70 -10 L 58 -280 Z" fill="#120d14" />
  </g>
);

export const RavanaTest: React.FC<{outline?: boolean}> = ({outline = true}) => {
  const page = useCurrentFrame();
  const pal = RAVANA_PAL;
  if (page === 0) return <Frame><Ravana x={960} y={1000} s={0.85} outline={outline} /></Frame>;
  if (page === 1) return <Frame><Ravana x={960} y={1000} s={0.85} outline={false} /></Frame>;
  if (page === 2) return <Frame><Ravana x={960} y={1000} s={1.1} bust outline={outline} /></Frame>;
  if (page === 3) return <Frame><HeadClose mood="angry" outline={outline} cx={960} cy={470} sc={2.4} /></Frame>;
  if (page === 4) return <Frame><HeadClose mood="laugh" outline={outline} cx={960} cy={470} sc={2.4} /></Frame>;
  if (page === 5) return <Frame><HeadClose mood="sad" outline={outline} cx={960} cy={470} sc={2.4} /></Frame>;
  if (page === 6) return <Frame glow><Ravana x={960} y={1000} s={0.85} pal={RAVANA_SIL} outline={false} /></Frame>;
  if (page === 7) return <Frame><Ravana x={960} y={1000} s={0.85} mourn mood="sad" outline={outline} /></Frame>;
  if (page === 8) {
    return (
      <Frame>
        <Ravana x={760} y={1040} s={0.95} outline={outline} />
        <Person x={1560} y={1040} s={0.32} />
      </Frame>
    );
  }
  if (page === 9) return <Frame glow><Ravana x={960} y={1000} s={0.95} outline={outline} /></Frame>;
  return <Frame><Ravana x={960} y={1000} s={0.85} pal={RAVANA_PLUM} outline={outline} /></Frame>;
};

// Labelled sheet: 4 x 2 cells of 600 x 680. Cell (col, row) origin = (col * 600, row * 680 + 60).
const Cell: React.FC<{col: number; row: number; label: string; children: React.ReactNode}> = ({col, row, label, children}) => {
  const ox = col * 600, oy = row * 680 + 60;
  return (
    <g>
      <rect x={ox + 10} y={oy + 10} width={580} height={600} rx={18} fill="#34222e" opacity={0.85} />
      <g transform={`translate(${ox} ${oy})`}>{children}</g>
      <text x={ox + 300} y={oy + 652} fontSize={30} fill="#ffd98a" textAnchor="middle" fontFamily="sans-serif" fontWeight={700}>{label}</text>
    </g>
  );
};

export const RavanaSheet: React.FC<{outline?: boolean}> = ({outline = true}) => (
  <AbsoluteFill style={{background: '#2a1a24'}}>
    <svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{position: 'absolute', left: 0, top: 0}}>
      {SKY}
      <rect width={2400} height={1400} fill="url(#rvSky)" />
      <text x={40} y={52} fontSize={38} fill="#ffd98a" fontFamily="sans-serif" fontWeight={700}>{`Ravana sheet (${outline ? 'with outline' : 'no outline'})`}</text>
      <Cell col={0} row={0} label="1 full figure, ten heads, ten arms">
        <Ravana x={300} y={560} s={0.54} outline={outline} />
      </Cell>
      <Cell col={1} row={0} label="2 three-quarter bust">
        <Ravana x={300} y={600} s={0.7} bust outline={outline} />
      </Cell>
      <Cell col={2} row={0} label="3 main head: angry">
        <HeadClose mood="angry" outline={outline} cx={300} cy={300} sc={1.9} />
      </Cell>
      <Cell col={3} row={0} label="4 main head: laughing">
        <HeadClose mood="laugh" outline={outline} cx={300} cy={300} sc={1.9} />
      </Cell>
      <Cell col={0} row={1} label="5 main head: sad">
        <HeadClose mood="sad" outline={outline} cx={300} cy={300} sc={1.9} />
      </Cell>
      <Cell col={1} row={1} label="6 silhouette (dread)">
        <Ravana x={300} y={560} s={0.54} pal={RAVANA_SIL} outline={false} />
      </Cell>
      <Cell col={2} row={1} label="7 mourning: head bowed, weapons lowered">
        <Ravana x={300} y={560} s={0.54} mourn mood="sad" outline={outline} />
      </Cell>
      <Cell col={3} row={1} label="8 giant scale, next to a human">
        <Ravana x={190} y={560} s={0.54} outline={outline} />
        <Person x={480} y={560} s={0.2} />
      </Cell>
    </svg>
  </AbsoluteFill>
);

// About 250 px tall (figure height about 790 units x 0.31).
export const RavanaSmall: React.FC = () => (
  <AbsoluteFill style={{background: '#2a1a24'}}>
    <svg width={400} height={300} viewBox="0 0 400 300" style={{position: 'absolute', left: 0, top: 0}}>
      {SKY}
      <rect width={400} height={300} fill="url(#rvSky)" />
      <Ravana x={200} y={286} s={0.29} />
    </svg>
  </AbsoluteFill>
);
