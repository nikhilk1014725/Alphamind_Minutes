import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Hanuman, HANUMAN_PAL} from './Hanuman';
import {MannHead, MannPal, MannPose, HeadKind, HeadView, Mood} from './Mannequin';
import {TempleArches, DiyaRow, RangoliBorder} from './Decor';

// Stills only (no render). The frame picks the page. Use:
// npx remotion still HanumanTest ../characters/drafts/hanuman/<name>.png --frame=N [--props='{"outline":false}']
// 0 stand with mace (profile) · 1 stand (front) · 2 namaste · 3 leap · 4 point · 5 sit · 6 Sanjeevani peak
// 7 hero (banana plants, glow) · 8 small proof (about 250 px tall) · 9 crowd of 12 soldiers at about 60 px
// 10 heads: monkey moods, front, three-quarter, human, bird, deer · 11 walk · 12 hold mace on shoulder · 13 bow
// HanumanSheet (2400x1400) = all poses and faces, labelled. Use --props='{"outline":false}' for the no-outline sheet.

const Stage: React.FC<{children: React.ReactNode; top?: string; bottom?: string}> = ({children, top = '#2b1b33', bottom = '#3a2216'}) => (
  <AbsoluteFill style={{background: '#2a1a24'}}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <linearGradient id="htDusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="0.55" stopColor="#7a3a2a" />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#htDusk)" />
      <TempleArches alpha={0.6} />
      <DiyaRow alpha={0.8} />
      <RangoliBorder alpha={0.5} />
      <rect x={0} y={1000} width={1920} height={80} fill="#3a2216" />
      {children}
    </svg>
  </AbsoluteFill>
);

// Banana plant: a leaf with a midrib and white dots (generic motif, our own shape).
const BananaLeaf: React.FC<{x: number; y: number; rot: number; s: number}> = ({x, y, rot, s}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0 0 C60 -120 220 -170 360 -40 C230 -70 110 -40 0 0 Z" fill="#3f7a3c" />
    <path d="M0 0 C110 -60 220 -70 360 -40" stroke="#2b5a2a" strokeWidth={6} fill="none" />
    {[60, 120, 180, 240, 300].map((dx) => <circle key={dx} cx={dx} cy={-40 - dx * 0.08} r={3} fill="#fbf3dc" opacity={0.7} />)}
  </g>
);

const Hero: React.FC = () => (
  <AbsoluteFill style={{background: '#2a1a24'}}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <linearGradient id="hhSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e7b060" />
          <stop offset="0.5" stopColor="#b8703a" />
          <stop offset="1" stopColor="#4a2a18" />
        </linearGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#hhSky)" />
      <circle cx={960} cy={380} r={260} fill="#ffe7a0" opacity={0.35} />
      <BananaLeaf x={-40} y={780} rot={-20} s={1.1} />
      <BananaLeaf x={-40} y={760} rot={-55} s={0.95} />
      <BananaLeaf x={1960} y={780} rot={200} s={1.1} />
      <BananaLeaf x={1960} y={760} rot={235} s={0.95} />
      <rect x={0} y={960} width={1920} height={120} fill="#3a2216" />
      <ellipse cx={1500} cy={1000} rx={320} ry={38} fill="#3f7a6a" />
      <path d="M1420 990 L1440 968 L1460 990 Z M1520 992 L1545 960 L1560 992 Z" fill="#f2c23a" />
      <DiyaRow alpha={0.6} />
    </svg>
    <AbsoluteFill>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <Hanuman x={960} y={1000} s={1.25} pose="stand" glow mood="calm" />
      </svg>
    </AbsoluteFill>
  </AbsoluteFill>
);

const SOLDIER_PALS: Partial<MannPal>[] = [
  {fur: '#7a5238', furDk: '#4e3222', face: '#dcae80', faceDk: '#bd8c5e', cloth: '#b8302a', clothDk: '#8a2020'},
  {fur: '#9a6a3c', furDk: '#6a4424', face: '#e8c090', faceDk: '#c69a6a', cloth: '#c9702a', clothDk: '#9a4e18'},
  {fur: '#5e3c26', furDk: '#3a2416', face: '#c8966a', faceDk: '#a87a52', cloth: '#3f6a8a', clothDk: '#2a4a64'},
  {fur: '#b07a46', furDk: '#7c522a', face: '#f0d0a0', faceDk: '#d4a870', cloth: '#d9522a', clothDk: '#a8361c'},
];

// 12 soldiers: colours, crowns (0 to 5 tiers) and props (mace, spear, none) change. Each reads as a monkey at 60 px.
const CROWD: {pose: MannPose; f: number; crown: number; weapon: 'mace' | 'spear' | 'none'; p: number; flip: boolean}[] = [
  {pose: 'stand', f: 0, crown: 5, weapon: 'mace', p: 0, flip: false},
  {pose: 'walk', f: 1, crown: 3, weapon: 'spear', p: 1, flip: false},
  {pose: 'stand', f: 2, crown: 0, weapon: 'spear', p: 2, flip: false},
  {pose: 'point', f: 0, crown: 4, weapon: 'none', p: 3, flip: false},
  {pose: 'hold', f: 0, crown: 0, weapon: 'none', p: 0, flip: false},
  {pose: 'walk', f: 3, crown: 3, weapon: 'none', p: 1, flip: false},
  {pose: 'stand', f: 0, crown: 5, weapon: 'spear', p: 3, flip: false},
  {pose: 'sit', f: 0, crown: 4, weapon: 'none', p: 2, flip: false},
  {pose: 'bow', f: 0, crown: 0, weapon: 'none', p: 0, flip: false},
  {pose: 'walk', f: 2, crown: 5, weapon: 'mace', p: 1, flip: false},
  {pose: 'stand', f: 0, crown: 3, weapon: 'none', p: 2, flip: false},
  {pose: 'leap', f: 0, crown: 0, weapon: 'none', p: 3, flip: false},
];

const MOODS: Mood[] = ['calm', 'wonder', 'angry', 'shout', 'sad', 'joy'];

const Heads: React.FC<{outline: boolean}> = ({outline}) => {
  const st = {ol: outline ? 5 : 0, ink: HANUMAN_PAL.ink};
  const cells: {head: HeadKind; view: HeadView; mood: Mood; label: string}[] = [
    ...MOODS.map((m) => ({head: 'monkey' as const, view: 'profile' as const, mood: m, label: `monkey profile ${m}`})),
    {head: 'monkey', view: 'front', mood: 'calm', label: 'monkey front'},
    {head: 'monkey', view: 'three', mood: 'calm', label: 'monkey three-quarter'},
    {head: 'human', view: 'profile', mood: 'calm', label: 'human profile'},
    {head: 'bird', view: 'profile', mood: 'calm', label: 'bird profile'},
    {head: 'deer', view: 'profile', mood: 'calm', label: 'deer profile'},
  ];
  return (
    <g>
      {cells.map((c, i) => {
        const col = i % 5, row = Math.floor(i / 5);
        const cx = 260 + col * 380, cy = 330 + row * 380;
        return (
          <g key={i}>
            <MannHead head={c.head} view={c.view} mood={c.mood} cx={cx} cy={cy} pal={HANUMAN_PAL} st={st} crown={c.head === 'monkey' || c.head === 'human' ? 5 : 0} />
            <text x={cx} y={cy + 150} fontSize={24} fill="#ffd98a" textAnchor="middle" fontFamily="sans-serif" fontWeight={700}>{c.label}</text>
          </g>
        );
      })}
    </g>
  );
};

const LABEL: React.FC<{x: number; y: number; t: string}> = ({x, y, t}) => (
  <text x={x} y={y} fontSize={26} fill="#ffd98a" textAnchor="middle" fontFamily="sans-serif" fontWeight={700}>{t}</text>
);

export const HanumanTest: React.FC<{outline?: boolean}> = ({outline = true}) => {
  const page = useCurrentFrame();
  const common = {y: 1000, s: 1.2, outline};
  if (page === 0) return <Stage><Hanuman x={960} {...common} pose="stand" /></Stage>;
  if (page === 1) return <Stage><Hanuman x={960} {...common} pose="stand" view="front" weapon="none" /></Stage>;
  if (page === 2) return <Stage><Hanuman x={960} {...common} pose="namaste" weapon="none" /></Stage>;
  if (page === 3) return <Stage><Hanuman x={960} {...common} y={920} pose="leap" weapon="none" /></Stage>;
  if (page === 4) return <Stage><Hanuman x={960} {...common} pose="point" weapon="none" /></Stage>;
  if (page === 5) return <Stage><Hanuman x={960} {...common} pose="sit" weapon="none" /></Stage>;
  if (page === 6) return <Stage><Hanuman x={960} {...common} pose="mountain" /></Stage>;
  if (page === 7) return <Hero />;
  if (page === 8) {
    return (
      <Stage>
        <Hanuman x={960} y={1000} s={0.36} pose="stand" outline={outline} />
        <LABEL x={960} y={1060} t="250 px tall (s 0.36)" />
      </Stage>
    );
  }
  if (page === 9) {
    return (
      <Stage>
        {CROWD.map((c, i) => (
          <Hanuman key={i} x={110 + i * 150} y={1000} s={0.087} pose={c.pose} f={c.f} crown={c.crown} weapon={c.weapon} flip={c.flip} outline={outline} pal={SOLDIER_PALS[c.p]} />
        ))}
      </Stage>
    );
  }
  if (page === 10) {
    return (
      <Stage>
        <Heads outline={outline} />
      </Stage>
    );
  }
  if (page === 11) return <Stage><Hanuman x={960} {...common} pose="walk" f={1} /></Stage>;
  if (page === 12) return <Stage><Hanuman x={960} {...common} pose="hold" /></Stage>;
  return <Stage><Hanuman x={960} {...common} pose="bow" weapon="none" /></Stage>;
};

// Labelled sheet: the poses on top, faces below. 2400 x 1400.
export const HanumanSheet: React.FC<{outline?: boolean}> = ({outline = true}) => {
  const poses: {pose: MannPose; view?: 'side' | 'front'; weapon?: 'mace' | 'none'; f?: number; label: string}[] = [
    {pose: 'stand', weapon: 'mace', label: 'stand with mace'},
    {pose: 'stand', view: 'front', weapon: 'none', label: 'stand (front)'},
    {pose: 'namaste', weapon: 'none', label: 'namaste'},
    {pose: 'leap', weapon: 'none', label: 'leap'},
    {pose: 'point', weapon: 'none', label: 'point'},
    {pose: 'sit', weapon: 'none', label: 'sit'},
    {pose: 'mountain', label: 'Sanjeevani'},
    {pose: 'walk', f: 1, weapon: 'mace', label: 'walk (mace)'},
    {pose: 'bow', weapon: 'none', label: 'bow'},
  ];
  const st = {ol: outline ? 5 : 0, ink: HANUMAN_PAL.ink};
  return (
    <AbsoluteFill style={{background: '#2a1a24'}}>
      <svg width={2400} height={1400} viewBox="0 0 2400 1400" style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <linearGradient id="hsBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2b1b33" />
            <stop offset="0.6" stopColor="#7a3a2a" />
            <stop offset="1" stopColor="#3a2216" />
          </linearGradient>
        </defs>
        <rect width={2400} height={1400} fill="url(#hsBg)" />
        <text x={40} y={60} fontSize={38} fill="#ffd98a" fontFamily="sans-serif" fontWeight={700}>{`Hanuman sheet (${outline ? 'with outline' : 'no outline'})`}</text>
        {poses.map((p, i) => {
          const cx = 170 + i * 255;
          return (
            <g key={i}>
              <Hanuman x={cx} y={760} s={0.5} pose={p.pose} view={p.view} f={p.f ?? 0} weapon={p.weapon} outline={outline} />
              <text x={cx} y={800} fontSize={22} fill="#ffd98a" textAnchor="middle" fontFamily="sans-serif" fontWeight={700}>{p.label}</text>
            </g>
          );
        })}
        <line x1={40} y1={840} x2={2360} y2={840} stroke="#ffd98a" strokeOpacity={0.4} strokeWidth={2} />
        {MOODS.map((m, i) => {
          const cx = 200 + i * 300;
          return (
            <g key={m}>
              <MannHead head="monkey" view="profile" mood={m} cx={cx} cy={1060} pal={HANUMAN_PAL} st={st} crown={5} />
              <text x={cx} y={1220} fontSize={24} fill="#ffd98a" textAnchor="middle" fontFamily="sans-serif" fontWeight={700}>{`face: ${m}`}</text>
            </g>
          );
        })}
        {(['front', 'three'] as HeadView[]).map((v, i) => (
          <g key={v}>
            <MannHead head="monkey" view={v} mood="calm" cx={2000 + i * 260} cy={1060} pal={HANUMAN_PAL} st={st} crown={5} />
            <text x={2000 + i * 260} y={1220} fontSize={24} fill="#ffd98a" textAnchor="middle" fontFamily="sans-serif" fontWeight={700}>{`head: monkey ${v}`}</text>
          </g>
        ))}
        {(['human', 'bird', 'deer'] as HeadKind[]).map((h, i) => (
          <g key={h}>
            <MannHead head={h} view="profile" mood="calm" cx={1600 + i * 280} cy={1260} pal={HANUMAN_PAL} st={st} crown={0} />
          </g>
        ))}
        <text x={1600} y={1100} fontSize={24} fill="#ffd98a" fontFamily="sans-serif" fontWeight={700}>{`other heads: human, bird, deer (profile)`}</text>
        <text x={1600} y={1360} fontSize={22} fill="#ffd98a" fontFamily="sans-serif" fontWeight={700}>human · bird · deer</text>
      </svg>
    </AbsoluteFill>
  );
};
