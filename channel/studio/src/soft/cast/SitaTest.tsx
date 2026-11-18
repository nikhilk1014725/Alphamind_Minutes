import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Sita, SitaHead, SitaPose, SitaMood} from './Sita';
import {BackGlow} from '../Fx';

// Stills only (no render). The frame picks the page. Use:
// npx remotion still CastSita ../characters/drafts/sita/<name>.png --frame=N [--props='{"outline":false}']
// 0 hero: seated pray-sit with glow and light beam (1920x1080) · 1 sheet: all poses and faces, labelled
// 2 small: the seated figure about 250 px tall (crop after) · 3 silhouette: solid black, seated

const Frame: React.FC<{bg: React.ReactNode; children: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: '#e7e1d3'}}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      {bg}
      {children}
    </svg>
  </AbsoluteFill>
);

// Light beam from the top with sparkle dots (opt-in look; the glow comes from the Fx layer).
const Beam: React.FC = () => {
  const dots: [number, number, number][] = [[930, 140, 3], [975, 230, 2.5], [905, 330, 2], [1000, 420, 3], [950, 520, 2], [1040, 610, 2.5], [880, 700, 2], [1010, 780, 2]];
  return (
    <g>
      <path d="M900 0 L1020 0 L1230 1000 L690 1000 Z" fill="url(#sitaBeam)" />
      {dots.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff6d6" opacity={0.8} />)}
    </g>
  );
};

const Hero: React.FC<{outline: boolean}> = ({outline}) => (
  <Frame bg={(
    <g>
      <defs>
        <linearGradient id="sitaBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a39d93" /><stop offset="1" stopColor="#5f5950" />
        </linearGradient>
        <linearGradient id="sitaBeam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff6d6" stopOpacity={0.5} /><stop offset="1" stopColor="#fff6d6" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#sitaBg)" />
      <path d="M0 1000 L300 760 L520 880 L760 700 L1000 860 L1260 690 L1500 850 L1920 720 L1920 1080 L0 1080 Z" fill="#7d776d" opacity={0.45} />
      <Beam />
      <BackGlow x={0.5} y={0.42} r={0.3} color="#ffc070" strength={0.9} />
    </g>
  )}>
    <Sita x={960} y={1040} s={1.35} pose="pray-sit" outline={outline} />
  </Frame>
);

type Cell = {pose: SitaPose; label: string; x: number; s: number};
const POSES: Cell[] = [
  {pose: 'pray-sit', label: '1 pray-sit (seated, hands at chest)', x: 192, s: 0.5},
  {pose: 'stand-front', label: '2 stand (front)', x: 576, s: 0.5},
  {pose: 'stand-profile', label: '3 stand (profile, hands at hips)', x: 960, s: 0.5},
  {pose: 'walk-profile', label: '4 walk (profile)', x: 1344, s: 0.5},
  {pose: 'point-profile', label: '5 point (one arm out)', x: 1728, s: 0.5},
];
const FACES: {mood: SitaMood; label: string}[] = [
  {mood: 'calm', label: 'calm (default)'}, {mood: 'devotion', label: 'devotion'}, {mood: 'sad', label: 'sad'},
  {mood: 'worry', label: 'worry'}, {mood: 'joy', label: 'joy'},
];

// The labelled sheet: poses on the top row, close-up and five faces on the bottom row.
export const SitaSheet: React.FC<{outline?: boolean}> = ({outline = true}) => (
  <Frame bg={<rect width={1920} height={1080} fill="#e7e1d3" />}>
    <text x={960} y={44} fontSize={30} fill="#3b2a1c" textAnchor="middle" fontFamily="sans-serif" fontWeight={700}>
      SITA (mannequin look, draft) - poses and faces {outline ? '(outline)' : '(no outline)'}
    </text>
    {POSES.map((c) => (
      <g key={c.pose}>
        <Sita x={c.x} y={480} s={c.s} pose={c.pose} outline={outline} />
        <text x={c.x} y={530} fontSize={20} fill="#3b2a1c" textAnchor="middle" fontFamily="sans-serif">{c.label}</text>
      </g>
    ))}
    <g transform="translate(230 760) scale(1.3)">
      <SitaHead view="three" mood="calm" outline={outline} />
    </g>
    <text x={230} y={1040} fontSize={20} fill="#3b2a1c" textAnchor="middle" fontFamily="sans-serif">6 three-quarter close-up</text>
    {FACES.map((c, i) => {
      const cx = 560 + i * 290;
      return (
        <g key={c.mood}>
          <g transform={`translate(${cx} 780) scale(0.95)`}>
            <SitaHead view="profile" mood={c.mood} outline={outline} />
          </g>
          <text x={cx} y={1040} fontSize={20} fill="#3b2a1c" textAnchor="middle" fontFamily="sans-serif">{`${7 + i} face: ${c.label}`}</text>
        </g>
      );
    })}
  </Frame>
);

const Small: React.FC<{outline: boolean}> = ({outline}) => (
  <Frame bg={<rect width={1920} height={1080} fill="#e7e1d3" />}>
    <Sita x={960} y={690} s={250 / 539} pose="pray-sit" outline={outline} />
  </Frame>
);

const Silhouette: React.FC = () => (
  <Frame bg={<rect width={1920} height={1080} fill="#ece6d8" />}>
    <Sita x={960} y={1010} s={1.25} pose="pray-sit" sil cushion={false} outline={false} />
  </Frame>
);

export const SitaTest: React.FC<{outline?: boolean}> = ({outline = true}) => {
  const f = useCurrentFrame();
  if (f === 1) return <SitaSheet outline={outline} />;
  if (f === 2) return <Small outline={outline} />;
  if (f === 3) return <Silhouette />;
  return <Hero outline={outline} />;
};
