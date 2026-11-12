// Flat-vector backgrounds built from layers. Each layer drifts at its own speed
// (parallax) and the whole scene slowly pushes in, so nothing is ever static.
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export type SceneName = 'city' | 'market' | 'stage' | 'room' | 'sunrise' | 'coast' | 'sky' | 'launchpad' | 'kurukshetra' | 'interview' | 'lab' | 'studio' | 'workshop';

const W = 1080;
const H = 1920;
export const GROUND_Y = 1330; // characters stand on this line

const Layer: React.FC<{speed: number; children: React.ReactNode}> = ({speed, children}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{transform: `translateX(${-f * speed}px)`}}>
      <svg width={W + 400} height={H} viewBox={`0 0 ${W + 400} ${H}`}>{children}</svg>
    </AbsoluteFill>
  );
};

const Sky: React.FC<{top: string; bottom: string}> = ({top, bottom}) => (
  <AbsoluteFill style={{background: `linear-gradient(${top}, ${bottom})`}} />
);

const Clouds: React.FC<{color?: string}> = ({color = '#ffffff'}) => (
  <Layer speed={0.25}>
    {[[120, 260, 1], [620, 180, 0.8], [1100, 300, 1.1]].map(([x, y, s], i) => (
      <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill={color} opacity={0.85}>
        <ellipse cx={0} cy={0} rx={110} ry={38} />
        <ellipse cx={-60} cy={10} rx={70} ry={30} />
        <ellipse cx={70} cy={8} rx={80} ry={32} />
      </g>
    ))}
  </Layer>
);

const Ground: React.FC<{color: string; edge: string}> = ({color, edge}) => (
  <AbsoluteFill>
    <svg width={W} height={H}>
      <rect x={0} y={GROUND_Y - 20} width={W} height={H - GROUND_Y + 20} fill={color} />
      <rect x={0} y={GROUND_Y - 20} width={W} height={14} fill={edge} />
    </svg>
  </AbsoluteFill>
);

const City: React.FC = () => (
  <>
    <Sky top="#7cc6f0" bottom="#d9f1fb" />
    <Clouds />
    <Layer speed={0.4}>
      {Array.from({length: 14}).map((_, i) => {
        const h = 260 + ((i * 97) % 240);
        return <rect key={i} x={i * 110} y={GROUND_Y - 120 - h} width={100} height={h + 120} fill="#9bb7cc" />;
      })}
    </Layer>
    <Layer speed={0.9}>
      {Array.from({length: 10}).map((_, i) => {
        const h = 200 + ((i * 131) % 260);
        const x = i * 150;
        const colors = ['#f2b45a', '#e07a5f', '#5f9ea0', '#c9a0dc', '#81b29a'];
        return (
          <g key={i}>
            <rect x={x} y={GROUND_Y - 20 - h} width={130} height={h} fill={colors[i % colors.length]} />
            {Array.from({length: Math.floor(h / 70)}).map((__, r) => (
              <g key={r}>
                <rect x={x + 18} y={GROUND_Y - h + r * 70} width={34} height={40} fill="#fff8e7" opacity={0.85} />
                <rect x={x + 78} y={GROUND_Y - h + r * 70} width={34} height={40} fill="#fff8e7" opacity={0.85} />
              </g>
            ))}
          </g>
        );
      })}
    </Layer>
    <Ground color="#6b7280" edge="#4b5563" />
  </>
);

const Market: React.FC = () => (
  <>
    <Sky top="#ffcf8b" bottom="#ffeccc" />
    <Clouds color="#fff6e8" />
    <Layer speed={0.35}>
      <path d={`M0 ${GROUND_Y - 300} Q 300 ${GROUND_Y - 420} 600 ${GROUND_Y - 320} T 1480 ${GROUND_Y - 330} V ${GROUND_Y} H 0 Z`} fill="#e9b97a" />
    </Layer>
    <Layer speed={0.9}>
      {Array.from({length: 9}).map((_, i) => {
        const x = i * 170;
        const awn = ['#e63946', '#2a9d8f', '#f4a261', '#457b9d', '#e76f51'][i % 5];
        return (
          <g key={i}>
            <rect x={x + 10} y={GROUND_Y - 260} width={150} height={240} fill="#8d5a3b" />
            <rect x={x + 22} y={GROUND_Y - 170} width={126} height={110} fill="#f8e5c4" />
            {[0, 1, 2, 3].map((k) => (
              <circle key={k} cx={x + 42 + k * 30} cy={GROUND_Y - 120} r={11} fill={['#ffb703', '#fb8500', '#8ac926', '#ff595e'][k]} />
            ))}
            {Array.from({length: 5}).map((__, s) => (
              <path key={s} d={`M${x + s * 34} ${GROUND_Y - 300} h34 v60 q-17 22 -34 0 z`} fill={s % 2 ? '#fff' : awn} />
            ))}
          </g>
        );
      })}
      <path d={`M0 ${GROUND_Y - 330} Q 700 ${GROUND_Y - 280} 1480 ${GROUND_Y - 330}`} stroke="#5c4033" strokeWidth={3} fill="none" />
      {Array.from({length: 24}).map((_, i) => (
        <circle key={i} cx={i * 62 + 20} cy={GROUND_Y - 318 + Math.sin(i / 3) * 8} r={7} fill={['#ffd166', '#ef476f', '#06d6a0'][i % 3]} />
      ))}
    </Layer>
    <Ground color="#c9a46c" edge="#a47e4b" />
  </>
);

const Stage: React.FC = () => {
  const f = useCurrentFrame();
  const sweep = Math.sin(f / 25) * 120;
  return (
    <>
      <Sky top="#1b1340" bottom="#3d2c6b" />
      <AbsoluteFill>
        <svg width={W} height={H}>
          {[-1, 1].map((d) => (
            <polygon key={d} points={`${540 + d * 420},0 ${540 + d * 470},0 ${540 + sweep * d + 160},${GROUND_Y} ${540 + sweep * d - 160},${GROUND_Y}`} fill="#fff6c2" opacity={0.12} />
          ))}
          <rect x={0} y={GROUND_Y - 40} width={W} height={60} fill="#5b3a8c" />
        </svg>
      </AbsoluteFill>
      <Ground color="#2a1f4d" edge="#7b5cc4" />
    </>
  );
};

const Room: React.FC = () => (
  <>
    <Sky top="#f6e7d8" bottom="#f1dcc6" />
    <Layer speed={0.3}>
      <rect x={640} y={420} width={300} height={360} rx={12} fill="#9ad1f5" stroke="#8b5e3c" strokeWidth={18} />
      <line x1={790} y1={420} x2={790} y2={780} stroke="#8b5e3c" strokeWidth={10} />
      <rect x={140} y={520} width={220} height={150} fill="#e9c46a" opacity={0.6} />
      <circle cx={1180} cy={560} r={70} fill="#2a9d8f" opacity={0.5} />
    </Layer>
    <AbsoluteFill>
      <svg width={W} height={H}>
        <rect x={560} y={GROUND_Y - 260} width={460} height={30} fill="#8b5e3c" />
        <rect x={590} y={GROUND_Y - 230} width={24} height={230} fill="#6d4426" />
        <rect x={966} y={GROUND_Y - 230} width={24} height={230} fill="#6d4426" />
        <rect x={880} y={GROUND_Y - 340} width={70} height={80} rx={10} fill="#e76f51" />
        <path d={`M915 ${GROUND_Y - 340} q -40 -90 0 -120 q 40 30 0 120`} fill="#52b788" />
      </svg>
    </AbsoluteFill>
    <Ground color="#b07d56" edge="#8b5e3c" />
  </>
);

const Sunrise: React.FC = () => {
  const f = useCurrentFrame();
  const sunY = interpolate(f, [0, 90], [GROUND_Y - 120, GROUND_Y - 520], {extrapolateRight: 'clamp'});
  return (
    <>
      <Sky top="#ff9a62" bottom="#ffe29a" />
      <AbsoluteFill>
        <svg width={W} height={H}>
          <circle cx={540} cy={sunY} r={170} fill="#FFD400" />
          <circle cx={540} cy={sunY} r={240} fill="#FFD400" opacity={0.25} />
        </svg>
      </AbsoluteFill>
      <Layer speed={0.3}>
        <path d={`M0 ${GROUND_Y - 180} Q 400 ${GROUND_Y - 360} 800 ${GROUND_Y - 200} T 1480 ${GROUND_Y - 220} V ${H} H 0 Z`} fill="#e76f51" opacity={0.85} />
      </Layer>
      <Layer speed={0.7}>
        <path d={`M0 ${GROUND_Y - 90} Q 500 ${GROUND_Y - 220} 1000 ${GROUND_Y - 100} T 1480 ${GROUND_Y - 110} V ${H} H 0 Z`} fill="#9c4a3c" />
      </Layer>
      <Ground color="#5e2f2a" edge="#7a3b33" />
    </>
  );
};

// Seaside town at dawn: temple tower, boats bobbing, waves drifting.
const Coast: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Sky top="#8fd3f4" bottom="#fdf1d6" />
      <Clouds />
      <Layer speed={0.3}>
        <g fill="#d9a066">
          <path d={`M180 ${GROUND_Y - 300} L 230 ${GROUND_Y - 560} L 280 ${GROUND_Y - 300} Z`} />
          {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={190 + k * 4} y={GROUND_Y - 520 + k * 50} width={80 - k * 8} height={10} fill="#b5793f" />)}
        </g>
      </Layer>
      <AbsoluteFill>
        <svg width={W} height={H}>
          <rect x={0} y={GROUND_Y - 300} width={W} height={300} fill="#2a9d8f" />
          {Array.from({length: 8}).map((_, i) => (
            <path key={i} d={`M${((i * 160 + f * 1.5) % 1240) - 120} ${GROUND_Y - 250 + (i % 3) * 70} q 30 -16 60 0 q 30 16 60 0`} stroke="#bff0e6" strokeWidth={6} fill="none" />
          ))}
          {[300, 760].map((x, i) => (
            <g key={x} transform={`translate(${x} ${GROUND_Y - 200 + Math.sin(f / 12 + i) * 8})`}>
              <path d="M-90 0 L 90 0 L 60 40 L -60 40 Z" fill="#8b5a2b" />
              <path d="M0 0 L 0 -130 L 70 -10 Z" fill="#f4f1e6" />
            </g>
          ))}
        </svg>
      </AbsoluteFill>
      <Ground color="#e9cf9b" edge="#d4b47a" />
    </>
  );
};

// Open sky with a jet crossing: dreams of flying.
const SkyScene: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Sky top="#4aa3df" bottom="#cfeafb" />
      <Clouds />
      <AbsoluteFill>
        <svg width={W} height={H}>
          <g transform={`translate(${-200 + f * 7} ${520 - f * 0.8}) rotate(-8)`}>
            <path d="M0 0 L 160 -10 L 200 0 L 160 10 Z" fill="#5c677d" />
            <path d="M70 0 L 40 -60 L 90 -4 Z M70 0 L 40 60 L 90 4 Z" fill="#33415c" />
            <line x1={-10} y1={0} x2={-260} y2={6} stroke="#ffffff" strokeWidth={8} opacity={0.7} />
          </g>
        </svg>
      </AbsoluteFill>
      <Layer speed={0.5}>
        <path d={`M0 ${GROUND_Y - 120} Q 400 ${GROUND_Y - 220} 800 ${GROUND_Y - 130} T 1480 ${GROUND_Y - 140} V ${H} H 0 Z`} fill="#7fb069" />
      </Layer>
      <Ground color="#6a994e" edge="#557c3e" />
    </>
  );
};

// Night launch site: gantry, rocket, searchlights, stars.
const Launchpad: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Sky top="#0b132b" bottom="#3a506b" />
      <AbsoluteFill>
        <svg width={W} height={H}>
          {Array.from({length: 40}).map((_, i) => (
            <circle key={i} cx={(i * 211) % W} cy={(i * 97) % 900} r={i % 4 === 0 ? 4 : 2} fill="#fff" opacity={0.4 + 0.4 * Math.sin(f / 8 + i)} />
          ))}
          <g transform={`translate(930 ${GROUND_Y - 20})`}>
            <rect x={-120} y={-620} width={24} height={620} fill="#9aa5b1" />
            {Array.from({length: 10}).map((_, k) => <line key={k} x1={-120} y1={-60 * k} x2={-96} y2={-60 * k - 60} stroke="#9aa5b1" strokeWidth={6} />)}
            <rect x={-50} y={-520} width={100} height={500} rx={20} fill="#f4f4f4" />
            <path d="M-50 -520 Q 0 -640 50 -520 Z" fill="#e63946" />
            <path d="M-50 -60 L -90 0 L -50 0 Z M50 -60 L 90 0 L 50 0 Z" fill="#e63946" />
            <text x={0} y={-300} textAnchor="middle" fontSize={34} fontWeight={900} fill="#1d3557" transform="rotate(-90 0 -300)">INDIA</text>
          </g>
        </svg>
      </AbsoluteFill>
      <Ground color="#2b2d42" edge="#4a4e69" />
    </>
  );
};

// Battlefield of Kurukshetra: dusty plain, flags, a chariot.
const Kurukshetra: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Sky top="#f4a259" bottom="#f9dcc4" />
      <Layer speed={0.25}>
        {Array.from({length: 18}).map((_, i) => (
          <g key={i} transform={`translate(${i * 85} ${GROUND_Y - 160})`}>
            <line x1={0} y1={0} x2={0} y2={-180} stroke="#6d4c3d" strokeWidth={5} />
            <path d={`M0 -180 L ${50 + Math.sin(f / 6 + i) * 8} -165 L 0 -150 Z`} fill={i % 2 ? '#e76f51' : '#f4d35e'} />
          </g>
        ))}
      </Layer>
      <AbsoluteFill>
        <svg width={W} height={H}>
          <g transform={`translate(880 ${GROUND_Y - 30})`}>
            <rect x={-130} y={-170} width={260} height={110} rx={14} fill="#c08b30" />
            <path d="M-110 -170 L -80 -330 L 80 -330 L 110 -170 Z" fill="#e9c46a" opacity={0.6} />
            <line x1={0} y1={-330} x2={0} y2={-470} stroke="#6d4c3d" strokeWidth={8} />
            <path d={`M0 -470 L ${90 + Math.sin(f / 5) * 10} -445 L 0 -420 Z`} fill="#e63946" />
            {[-80, 80].map((x) => (
              <g key={x} transform={`translate(${x} -40) rotate(${f * 2})`}>
                <circle r={46} fill="none" stroke="#6d4c3d" strokeWidth={10} />
                <line x1={-46} y1={0} x2={46} y2={0} stroke="#6d4c3d" strokeWidth={6} />
                <line x1={0} y1={-46} x2={0} y2={46} stroke="#6d4c3d" strokeWidth={6} />
              </g>
            ))}
          </g>
        </svg>
      </AbsoluteFill>
      <Ground color="#d4a373" edge="#bc8a5f" />
    </>
  );
};


// ---- Topic scenes: a room built for the subject (AI lab, interview office, creator studio, workshop) ----
const Blink: React.FC<{x: number; y: number; r?: number; c: string; at: number}> = ({x, y, r = 6, c, at}) => {
  const f = useCurrentFrame();
  return <circle cx={x} cy={y} r={r} fill={c} opacity={0.35 + 0.65 * Math.abs(Math.sin((f + at) / 9))} />;
};

const Interview: React.FC = () => (
  <>
    <Sky top="#e8edf5" bottom="#dbe3ef" />
    <Layer speed={0.25}>
      <rect x={620} y={300} width={380} height={420} rx={10} fill="#a9d6f5" stroke="#7a8aa6" strokeWidth={16} />
      <rect x={660} y={520} width={60} height={160} fill="#5b7aa8" /><rect x={740} y={440} width={70} height={240} fill="#4a6893" /><rect x={830} y={560} width={60} height={120} fill="#6b8ab8" />
      <circle cx={200} cy={420} r={110} fill="#fff" stroke="#14182a" strokeWidth={14} /><line x1={200} y1={420} x2={200} y2={350} stroke="#14182a" strokeWidth={9} /><line x1={200} y1={420} x2={250} y2={440} stroke="#e5484d" strokeWidth={9} />
    </Layer>
    <AbsoluteFill>
      <svg width={W} height={H}>
        <rect x={380} y={GROUND_Y - 190} width={640} height={26} rx={8} fill="#8b6b4a" /><rect x={420} y={GROUND_Y - 164} width={22} height={164} fill="#6d4f33" /><rect x={960} y={GROUND_Y - 164} width={22} height={164} fill="#6d4f33" />
        <rect x={60} y={GROUND_Y - 150} width={40} height={150} fill="#7a5c3e" /><path d={`M80 ${GROUND_Y - 150} q -70 -80 0 -150 q 70 70 0 150`} fill="#52b788" />
      </svg>
    </AbsoluteFill>
    <Ground color="#b8c2d6" edge="#8f9bb4" />
  </>
);

const Lab: React.FC = () => (
  <>
    <Sky top="#0f1b3a" bottom="#1c2f5c" />
    <Layer speed={0.2}>
      {Array.from({length: 5}).map((_, i) => (
        <g key={i} transform={`translate(${60 + i * 260} 380)`}>
          <rect width={200} height={420} rx={12} fill="#27324a" stroke="#3d4d6e" strokeWidth={6} />
          {Array.from({length: 6}).map((__, j) => <rect key={j} x={20} y={24 + j * 62} width={160} height={40} rx={6} fill="#1b2336" />)}
        </g>
      ))}
      {Array.from({length: 5}).flatMap((_, i) => Array.from({length: 6}).map((__, j) => <Blink key={`${i}-${j}`} x={160 + i * 260} y={424 + j * 62} c={j % 2 ? '#4de1ff' : '#06d6a0'} at={i * 7 + j * 3} />))}
    </Layer>
    <AbsoluteFill>
      <svg width={W} height={H}>
        <g transform={`translate(80 ${GROUND_Y - 520})`}><rect width={420} height={250} rx={14} fill="#0b1226" stroke="#4de1ff" strokeWidth={6} />{Array.from({length: 7}).map((_, i) => <rect key={i} x={26} y={30 + i * 30} width={90 + ((i * 53) % 220)} height={12} rx={6} fill="#4de1ff" opacity={0.7} />)}</g>
        <g transform={`translate(620 ${GROUND_Y - 480})`}><circle cx={120} cy={120} r={110} fill="none" stroke="#4de1ff" strokeWidth={6} opacity={0.5} /><circle cx={120} cy={120} r={70} fill="none" stroke="#ffd400" strokeWidth={6} opacity={0.5} /><circle cx={120} cy={120} r={14} fill="#4de1ff" /></g>
      </svg>
    </AbsoluteFill>
    <Ground color="#1b2a4d" edge="#4de1ff" />
  </>
);

const Studio: React.FC = () => (
  <>
    <Sky top="#5b3b8c" bottom="#8a5fc4" />
    <Layer speed={0.25}>
      <rect x={120} y={260} width={420} height={600} rx={12} fill="#7a53b8" opacity={0.6} />
      <rect x={700} y={260} width={420} height={600} rx={12} fill="#a37be0" opacity={0.5} />
    </Layer>
    <AbsoluteFill>
      <svg width={W} height={H}>
        <g transform={`translate(840 ${GROUND_Y})`}>
          <line x1={0} y1={0} x2={0} y2={-420} stroke="#2b2b3a" strokeWidth={10} /><line x1={0} y1={0} x2={-70} y2={0} stroke="#2b2b3a" strokeWidth={10} /><line x1={0} y1={0} x2={70} y2={0} stroke="#2b2b3a" strokeWidth={10} />
          <circle cy={-500} r={90} fill="none" stroke="#fff7c2" strokeWidth={26} /><circle cy={-500} r={34} fill="#1b1b28" />
        </g>
        <g transform={`translate(110 ${GROUND_Y})`}>
          <line x1={0} y1={0} x2={-50} y2={0} stroke="#2b2b3a" strokeWidth={10} /><line x1={0} y1={0} x2={50} y2={0} stroke="#2b2b3a" strokeWidth={10} /><line x1={0} y1={0} x2={0} y2={-260} stroke="#2b2b3a" strokeWidth={10} />
          <rect x={-60} y={-340} width={120} height={80} rx={12} fill="#1b1b28" /><circle cx={0} cy={-300} r={26} fill="#4de1ff" /><Blink x={44} y={-326} c="#ff3b3b" at={0} r={6} />
        </g>
      </svg>
    </AbsoluteFill>
    <Ground color="#4a2f78" edge="#2f1c52" />
  </>
);

const Workshop: React.FC = () => (
  <>
    <Sky top="#f1dcc0" bottom="#e6c9a0" />
    <Layer speed={0.25}>
      <rect x={80} y={280} width={520} height={380} rx={12} fill="#c8a373" stroke="#8b5e3c" strokeWidth={10} />
      {[[140, 340, '#ef476f'], [260, 340, '#118ab2'], [380, 340, '#ffd166'], [500, 340, '#06d6a0']].map(([x, y, c], i) => <g key={i}><rect x={x as number} y={y as number} width={60} height={160} rx={10} fill={c as string} /></g>)}
      <rect x={700} y={300} width={300} height={200} rx={10} fill="#9ad1f5" stroke="#8b5e3c" strokeWidth={14} />
    </Layer>
    <AbsoluteFill>
      <svg width={W} height={H}>
        <rect x={420} y={GROUND_Y - 230} width={600} height={34} rx={10} fill="#8b5e3c" /><rect x={460} y={GROUND_Y - 196} width={26} height={196} fill="#6d4426" /><rect x={960} y={GROUND_Y - 196} width={26} height={196} fill="#6d4426" />
        <g transform={`translate(560 ${GROUND_Y - 330})`}><rect width={170} height={100} rx={10} fill="#27324a" /><rect x={10} y={10} width={150} height={74} rx={5} fill="#4de1ff" opacity={0.8} /></g>
      </svg>
    </AbsoluteFill>
    <Ground color="#b88a5a" edge="#8b5e3c" />
  </>
);

export const Scene: React.FC<{name: SceneName}> = ({name}) => {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [0, 300], [1.0, 1.08], {extrapolateRight: 'clamp'});
  const Comp = {city: City, market: Market, stage: Stage, room: Room, sunrise: Sunrise,
    coast: Coast, sky: SkyScene, launchpad: Launchpad, kurukshetra: Kurukshetra,
    interview: Interview, lab: Lab, studio: Studio, workshop: Workshop}[name] ?? City;
  return (
    <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: '50% 70%'}}>
      <Comp />
    </AbsoluteFill>
  );
};
