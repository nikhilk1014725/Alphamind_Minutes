// Per-style finishing layers drawn over the shots: borders, grain, halftone, speed lines, haze.
import React, {useId} from 'react';
import {useCurrentFrame} from 'remotion';
import {CineBeams, CineGrade} from '../kit';
import {StylePack} from './style';

const W = 1080;
const H = 1920;
const clean = (s: string) => s.replace(/[^a-zA-Z0-9]/g, '');

export const useFxIds = () => {
  const u = clean(useId());
  return {poster: `${u}poster`, wobble: `${u}wobble`, grain: `${u}grain`, fibre: `${u}fibre`};
};

export const FxDefs: React.FC<{ids: ReturnType<typeof useFxIds>}> = ({ids}) => (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    <defs>
      <filter id={ids.poster} colorInterpolationFilters="sRGB">
        <feComponentTransfer>
          <feFuncR type="discrete" tableValues="0 0.16 0.34 0.52 0.7 0.86 1" />
          <feFuncG type="discrete" tableValues="0 0.16 0.34 0.52 0.7 0.86 1" />
          <feFuncB type="discrete" tableValues="0 0.16 0.34 0.52 0.7 0.86 1" />
        </feComponentTransfer>
      </filter>
      <filter id={ids.wobble} x="-2%" y="-2%" width="104%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency="0.012 0.016" numOctaves={2} seed={4} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale={10} xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
  </svg>
);

// Soft grain or paper fibre over the picture.
const Grain: React.FC<{id: string; freq: number; o: number; fibre?: boolean}> = ({id, freq, o, fibre}) => {
  const f = useCurrentFrame();
  return (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity: o, mixBlendMode: 'overlay', pointerEvents: 'none'}}>
      <filter id={id}>
        <feTurbulence type="fractalNoise" baseFrequency={fibre ? `${freq} ${freq * 6}` : freq} numOctaves={2} seed={fibre ? 3 : f % 41} stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width={W} height={H} filter={`url(#${id})`} />
    </svg>
  );
};

const Vignette: React.FC<{o: number}> = ({o}) => (
  <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', background: `radial-gradient(ellipse at 50% 46%, #00000000 55%, rgba(0,0,0,${o}) 100%)`}} />
);

// An ornamented frame in the spirit of a painted miniature: bands of red and gold with small lotus beads.
const MiniBorder: React.FC = () => (
  <svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
    <rect x={14} y={14} width={W - 28} height={H - 28} fill="none" stroke="#b8862b" strokeWidth={22} />
    <rect x={44} y={44} width={W - 88} height={H - 88} fill="none" stroke="#8c2d19" strokeWidth={16} />
    <rect x={62} y={62} width={W - 124} height={H - 124} fill="none" stroke="#e8b84a" strokeWidth={5} />
    {Array.from({length: 17}, (_, i) => <circle key={`t${i}`} cx={90 + i * 60.5} cy={29} r={5} fill="#f6e3b0" />)}
    {Array.from({length: 17}, (_, i) => <circle key={`b${i}`} cx={90 + i * 60.5} cy={H - 29} r={5} fill="#f6e3b0" />)}
    {Array.from({length: 30}, (_, i) => <circle key={`l${i}`} cx={29} cy={90 + i * 62} r={5} fill="#f6e3b0" />)}
    {Array.from({length: 30}, (_, i) => <circle key={`r${i}`} cx={W - 29} cy={90 + i * 62} r={5} fill="#f6e3b0" />)}
    {[[52, 52], [W - 52, 52], [52, H - 52], [W - 52, H - 52]].map(([x, y], i) => (
      <g key={i}>
        <circle cx={x} cy={y} r={26} fill="#8c2d19" stroke="#e8b84a" strokeWidth={5} />
        <circle cx={x} cy={y} r={11} fill="#e8b84a" />
      </g>
    ))}
  </svg>
);

const SpeedLines: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none', mixBlendMode: 'screen'}}>
      {Array.from({length: 44}, (_, i) => {
        const a = (i / 44) * Math.PI * 2 + (f % 3) * 0.01;
        const r0 = 700 + ((i * 53) % 140);
        const r1 = 1500;
        const w = 0.012 + ((i * 7) % 5) * 0.004;
        const cx = 540;
        const cy = 980;
        return <path key={i} d={`M${cx + Math.cos(a - w) * r0},${cy + Math.sin(a - w) * r0} L${cx + Math.cos(a) * r1},${cy + Math.sin(a) * r1} L${cx + Math.cos(a + w) * r0},${cy + Math.sin(a + w) * r0} Z`} fill="#ffffff" opacity={0.13} />;
      })}
    </svg>
  );
};

export const StyleFx: React.FC<{st: StylePack; line: number; ids: ReturnType<typeof useFxIds>}> = ({st, line, ids}) => {
  const scrim = st.id === 'diya' || st.id === 'dusk' || st.id === 'papercut';
  return (
    <>
      {st.id === 'diya' && (<><CineBeams color={st.pal.glow} /><CineGrade /></>)}
      {st.id === 'miniature' && (<><Grain id={ids.fibre} freq={0.05} o={0.22} fibre /><MiniBorder /></>)}
      {st.id === 'noir' && (
        <>
          <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', mixBlendMode: 'multiply', opacity: 0.4,
            backgroundImage: 'radial-gradient(#000 26%, transparent 28%)', backgroundSize: '15px 15px',
            WebkitMaskImage: 'linear-gradient(140deg, transparent 25%, #000 100%)', maskImage: 'linear-gradient(140deg, transparent 25%, #000 100%)'}} />
          {[3, 4, 6].includes(line) && <SpeedLines />}
          <Vignette o={0.55} />
          <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', boxShadow: 'inset 0 0 0 18px #05080c'}} />
        </>
      )}
      {st.id === 'papercut' && (<><Grain id={ids.fibre} freq={0.035} o={0.3} fibre /><Vignette o={0.28} /></>)}
      {st.id === 'dusk' && (
        <>
          <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', mixBlendMode: 'soft-light', background: 'linear-gradient(180deg, #ffd9a000 40%, #ffb27a99 100%)'}} />
          <Vignette o={0.5} />
          <Grain id={ids.grain} freq={0.8} o={0.08} />
        </>
      )}
      {scrim && <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 560, pointerEvents: 'none', background: 'linear-gradient(180deg, rgba(8,6,12,0.66) 0%, rgba(8,6,12,0) 100%)'}} />}
    </>
  );
};
