import React, {useContext} from 'react';
import {C, W, rand, STK} from './theme';
import {V2Swap} from './v2-adapter';
import {V2Figure, V2_CAST} from '../soft/cast/V2Cast';
import {Flame, Stars} from './fx';
import {ramp} from './props';

// Ramayana prop kit (Indrajit film): night smoke, refrain altar, chariot, Garuda, snake net, banyan, grove set, armies, fallen, arrow rain.
export const Smoke: React.FC<{f: number; a?: number}> = ({f, a = 0.3}) => (
  <g>{Array.from({length: 8}).map((_, i) => <ellipse key={i} cx={((rand(i + 3) * 2600 + f * (0.5 + rand(i) * 0.9)) % 2600) - 340} cy={420 + rand(i + 8) * 520} rx={300 + rand(i + 2) * 260} ry={70 + rand(i + 5) * 60} fill="#0a1812" opacity={a * (0.5 + 0.5 * Math.sin(f / 60 + i))} />)}</g>
);

// REFRAIN picture: the small altar flame, close. Always drawn at the same place so every return is the same framing. size 0..1.4, lean degrees, steady = no flicker.
export const AltarClose: React.FC<{f: number; size?: number; lean?: number; steady?: boolean; petal?: boolean; hold?: number}> = ({f, size = 1, lean = 0, steady, petal}) => (
  <g transform="translate(960 760)">
    <ellipse cx={0} cy={150} rx={420} ry={44} fill="#000" opacity={0.28} />
    <path d="M-250 150 C-250 90 -230 30 -200 20 L200 20 C230 30 250 90 250 150 Z" fill="#7a5a4a" />
    <path d="M60 20 L200 20 C230 30 250 90 250 150 L170 150 C180 90 160 40 120 20 Z" fill="#5a3e32" opacity={0.7} />
    <ellipse cx={0} cy={14} rx={190} ry={34} fill="#d9a020" /><ellipse cx={0} cy={6} rx={150} ry={24} fill="#3a2a30" />
    {size > 0.02 && <circle cx={0} cy={-130 * size} r={320 * size} fill="#ffcf70" opacity={0.28} />}
    {size > 0.02 && <g transform={`rotate(${lean} 0 0) scale(${size * 3.4}) translate(0 ${steady ? 0 : Math.sin(f / 3) * 0.6})`}><path d="M0 0 C-22 -10 -18 -46 0 -76 C18 -46 22 -10 0 0 Z" fill="#ffb84a" transform={`scale(1 ${1 + Math.sin(f / 3.1) * (steady ? 0.02 : 0.1)})`} /><path d="M0 -2 C-9 -10 -8 -28 0 -46 C8 -28 9 -10 0 -2 Z" fill="#fff2c4" /></g>}
    {petal && <ellipse cx={40} cy={4} rx={26} ry={12} fill="#f4a8c8" />}
  </g>
);
export const Chariot: React.FC<{x: number; y: number; s?: number; fire?: number; f: number; yoked?: boolean}> = ({x, y, s = 1, fire = 0, f, yoked = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {yoked && [0, 1].map((i) => <g key={i} transform={`translate(${-190 - i * 90} ${-70 + i * 6})`}><path d="M0 44 C-10 0 12 -44 56 -56 C74 -52 84 -38 70 -24 C60 -14 58 14 64 44 Z" fill="#2a2240" /><circle cx={58} cy={-50} r={14} fill="#2a2240" /></g>)}
    <path d="M-170 -40 C-176 -120 -150 -170 -110 -172 L110 -172 C150 -170 176 -120 160 -40 Z" fill="#f2c23a" />
    <path d="M40 -172 L110 -172 C150 -170 176 -120 160 -40 L90 -40 C100 -100 80 -150 40 -172 Z" fill="#d9a020" opacity={0.7} />
    <circle cx={-60} cy={-6} r={50} fill="#7a4a2a" /><circle cx={-60} cy={-6} r={36} fill="#e8c070" />
    {Array.from({length: 8}).map((_, i) => <line key={i} x1={-60} y1={-6} x2={-60 + Math.cos(i * 0.785 + f * 0.05) * 36} y2={-6 + Math.sin(i * 0.785 + f * 0.05) * 36} stroke="#7a4a2a" strokeWidth={6} strokeLinecap="round" />)}
    {fire > 0 && <g opacity={fire}>{[-90, -30, 30, 90].map((dx, i) => <g key={dx} transform={`translate(${dx} -50) scale(1.5)`}><path d="M0 0 C-22 -10 -18 -46 0 -76 C18 -46 22 -10 0 0 Z" fill="#ffb84a" transform={`scale(1 ${1 + Math.sin(f / 3 + i) * 0.1})`} /></g>)}</g>}
    <line x1={30} y1={-172} x2={30} y2={-270} stroke="#7a4a2a" strokeWidth={8} strokeLinecap="round" /><path d="M32 -266 C70 -270 96 -256 104 -246 C80 -236 56 -230 32 -228 Z" fill="#d8323a" />
  </g>
);
export const Garuda: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => {
  const fl = Math.sin(f / 5) * 0.28;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={0} cy={0} r={340} fill="#ffcf70" opacity={0.22} />
      {[-1, 1].map((d) => [0, 1, 2, 3, 4].map((i) => <ellipse key={`${d}${i}`} cx={d * (150 + i * 56)} cy={-40 + i * 34 - fl * (50 + i * 40)} rx={140 - i * 8} ry={34} fill={i % 2 ? '#d8523a' : '#c8342a'} transform={`rotate(${d * (-24 + i * 14) + fl * d * 30} ${d * 70} 0)`} />))}
      <path d="M-50 120 C-60 250 -30 330 0 350 C30 330 60 250 50 120 Z" fill="#e8b84a" />
      <ellipse cx={0} cy={50} rx={86} ry={118} fill="#f2c85a" />
      {[0, 1, 2].map((r) => [-1, 0, 1].map((c) => <path key={`${r}${c}`} d={`M${c * 36 - 14} ${r * 40 + 10} q14 18 28 0`} fill="none" stroke="#d9a020" strokeWidth={6} strokeLinecap="round" />))}
      <circle cx={0} cy={-100} r={62} fill="#fff4de" />
      <path d="M-14 -92 C-12 -50 12 -50 14 -92 C26 -72 12 -32 0 -20 C-12 -32 -26 -72 -14 -92 Z" fill="#f08a1e" />
      <circle cx={-26} cy={-104} r={9} fill="#2a1a24" /><circle cx={26} cy={-104} r={9} fill="#2a1a24" />
      <path d="M-46 -124 l32 12 M46 -124 l-32 12" stroke="#2a1a24" strokeWidth={9} strokeLinecap="round" />
      <path d="M-56 -150 C-44 -214 44 -214 56 -150 C20 -176 -20 -176 -56 -150 Z" fill="#f2c23a" /><circle cx={0} cy={-176} r={10} fill="#d8323a" />
    </g>
  );
};
export const SnakeNet: React.FC<{k: number; f: number; x0?: number; x1?: number; y0?: number; y1?: number}> = ({k, f, x0 = 560, x1 = 1360, y0 = 80, y1 = 860}) => (
  <g fill="none" strokeLinecap="round">
    {Array.from({length: 18}).map((_, i) => {
      const x = x0 + (x1 - x0) * (i + 0.5) / 18, ky = Math.min(1, Math.max(0, k * 1.4 - i * 0.02));
      const y = y0 + (y1 - y0) * ky;
      const sn = ramp(0.5, 0.9, k);
      const d = `M${x} ${y0} ` + Array.from({length: 8}).map((_, j) => { const yy = y0 + (y - y0) * ((j + 1) / 8); return `Q${x + (j % 2 ? 22 : -22) * sn * Math.sin(f / 6 + i)} ${yy - (y - y0) / 16} ${x} ${yy}`; }).join(' ');
      return <g key={i}><path d={d} stroke="#0a0710" strokeWidth={sn > 0.2 ? 10 : 3} /><path d={d} stroke={C.gold} strokeWidth={sn > 0.2 ? 2 : 1.5} opacity={0.8} />{sn > 0.2 && <circle cx={x} cy={y} r={9} fill="#0a0710" stroke="#6ab06a" strokeWidth={2} />}</g>;
    })}
  </g>
);

export const Banyan: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={380} ry={30} fill="#000" opacity={0.4} />
    <path d="M-70 0 C-50 -160 -40 -300 -30 -420 L40 -420 C50 -300 60 -160 80 0 Z" fill="#2a1e18" stroke={STK} strokeWidth={5} />
    {[[-250, -470, 190], [-60, -560, 230], [160, -520, 200], [330, -430, 160], [-370, -380, 140], [20, -420, 190]].map(([dx, dy, r], i) => <g key={i}><circle cx={dx} cy={dy} r={r} fill={i % 2 ? '#1c3a24' : '#16301e'} stroke={STK} strokeWidth={4} /><circle cx={dx - 30} cy={dy - 34} r={r * 0.5} fill="#3a6a40" opacity={0.25} /></g>)}
    {[-300, -210, -120, 150, 240, 330].map((x2, i) => <path key={i} d={`M${x2} -330 C${x2 + 8} -200 ${x2 - 8} -100 ${x2 + Math.sin(f / 30 + i) * 6} 0`} fill="none" stroke="#3a2a20" strokeWidth={9} />)}
  </g>
);

// GRV set: the dark grove at Nikumbhila (night). cold = no light at the altar.
export const GroveBack: React.FC<{f: number; light?: number}> = ({f, light = 0.5}) => (
  <g>
    <defs><linearGradient id="grvSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#060a0c" /><stop offset="0.6" stopColor="#0f1c1a" /><stop offset="1" stopColor="#1a2a22" /></linearGradient><linearGradient id="grvFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#16201a" /><stop offset="1" stopColor="#070c0a" /></linearGradient></defs>
    <rect x={-900} y={-400} width={W + 1800} height={1900} fill="url(#grvSky)" />
    <Stars n={30} />
    <circle cx={1560} cy={160} r={44} fill="#e8e2c0" opacity={0.85} /><circle cx={1580} cy={148} r={40} fill="#0b1210" />
    {[100, 300, 560, 1360, 1600, 1830].map((x, i) => <g key={x}><path d={`M${x - 26} 700 L${x - 20} 120 L${x + 20} 120 L${x + 26} 700 Z`} fill={i % 2 ? '#0d1612' : '#101c16'} stroke={STK} strokeWidth={4} /><circle cx={x} cy={110} r={110} fill="#0a1410" /></g>)}
    <Banyan x={960} y={720} s={0.85} f={f} />
    <rect x={-300} y={700} width={W + 600} height={600} fill="url(#grvFloor)" />
    <g transform="translate(960 800)"><ellipse cx={0} cy={0} rx={180} ry={26} fill="#241a14" stroke={STK} strokeWidth={4} /><path d="M-90 -2 L-70 -46 H70 L90 -2 Z" fill="#5a3a2a" stroke={STK} strokeWidth={4} />{light > 0 && <><circle cx={0} cy={-70} r={200 * light} fill="url(#lampGlow)" opacity={0.7} /><Flame x={0} y={-48} s={1.1 * light + 0.3} seed={f % 9} /></>}</g>
    <Smoke f={f} a={0.35} />
  </g>
);

// Armies as faceless silhouettes: vanar (tail) or rakshasa (spiked crown, spear). rim = warm torch rim light.
// Owner 2026-11-16 ("characters dark like shadow kyu hain?"): in the v2 film the army is drawn as small lit v2 figures, not black cut-outs.
const ARMY_V = ['hanuman', 'sugriva', 'angada', 'mainda', 'sharabha'];
const ARMY_R = ['comp1', 'comp2', 'comp3', 'comp4'];
export const Army: React.FC<{x0: number; x1: number; y: number; n: number; seed?: number; f: number; kind: 'vanar' | 'rak'; scale?: number; fall?: number; shake?: number}> = (props) => {
  const v2 = useContext(V2Swap);
  if (!v2) return <ArmyOld {...props} />;
  const {x0, x1, y, n, seed = 1, f, kind, scale = 0.6, fall = 0, shake = 0} = props;
  const keys = kind === 'vanar' ? ARMY_V : ARMY_R;
  return (
    <g>{Array.from({length: n}).map((_, i) => {
      const r = rand(seed + i * 4.3), x = x0 + (x1 - x0) * (i + 0.5) / n + (r - 0.5) * 20 + (shake ? Math.sin(f * 1.7 + i) * shake : 0);
      const down = fall > 0 && rand(seed + i * 9) < fall;
      const sc = scale * (0.85 + r * 0.3) * 0.36, by = y + (i % 2) * 18;
      const pose = i % 3 === 0 ? 'raise' : i % 3 === 1 ? 'stand' : 'cheer';
      return (
        <g key={i} transform={`translate(${x} ${by}) scale(${sc}) ${down ? 'rotate(82 0 0)' : ''}`}>
          <V2Figure cfg={V2_CAST[keys[(i + seed) % keys.length]].cfg} pose={pose} mood={kind === 'vanar' ? 'firm' : 'angry'} />
        </g>
      );
    })}</g>
  );
};
const ArmyOld: React.FC<{x0: number; x1: number; y: number; n: number; seed?: number; f: number; kind: 'vanar' | 'rak'; scale?: number; fall?: number; shake?: number}> = ({x0, x1, y, n, seed = 1, f, kind, scale = 0.6, fall = 0, shake = 0}) => (
  <g>{Array.from({length: n}).map((_, i) => {
    const r = rand(seed + i * 4.3), x = x0 + (x1 - x0) * (i + 0.5) / n + (r - 0.5) * 20 + (shake ? Math.sin(f * 1.7 + i) * shake : 0);
    const down = fall > 0 && rand(seed + i * 9) < fall;
    const sc = scale * (0.85 + r * 0.3), by = y + (i % 2) * 18;
    return (
      <g key={i} transform={`translate(${x} ${by}) scale(${sc}) ${down ? 'rotate(82 0 0) translate(0 6)' : ''}`}>
        {kind === 'vanar' && <path d="M24 -20 C70 -30 80 -90 60 -130" fill="none" stroke="#1c1018" strokeWidth={12} strokeLinecap="round" />}
        <path d="M-32 0 C-36 -70 -22 -118 0 -120 C22 -118 36 -70 32 0 Z" fill="#1c1018" stroke="#ff9a55" strokeWidth={2} strokeOpacity={0.55} />
        <circle cx={0} cy={-140} r={20} fill="#1c1018" stroke="#ff9a55" strokeWidth={2} strokeOpacity={0.55} />
        {kind === 'rak' && <><path d="M-20 -150 L-14 -186 L-4 -156 L4 -190 L12 -156 L22 -184 L24 -150 Z" fill="#1c1018" /><line x1={44} y1={0} x2={44} y2={-210} stroke="#1c1018" strokeWidth={6} /><path d="M44 -210 L36 -190 H52 Z" fill="#1c1018" /></>}
        {kind === 'vanar' && <><path d="M-18 -152 L-26 -176 L-10 -158 Z M18 -152 L26 -176 L10 -158 Z" fill="#1c1018" />{(i % 4 === 0) && <path d="M-40 -60 L-60 -150" stroke="#1c1018" strokeWidth={8} strokeLinecap="round" />}</>}
      </g>
    );
  })}</g>
);

export const Fallen: React.FC<{x0: number; x1: number; y: number; n: number; seed?: number; k?: number}> = ({x0, x1, y, n, seed = 2, k = 1}) => (
  <g>{Array.from({length: n}).map((_, i) => (i / n < k) ? <g key={i} transform={`translate(${x0 + (x1 - x0) * (i + 0.5) / n} ${y + (rand(seed + i) - 0.5) * 50}) rotate(${(rand(seed + i * 3) - 0.5) * 24})`}><ellipse cx={0} cy={0} rx={52} ry={14} fill="#1c1018" stroke="#ff9a55" strokeWidth={1.5} strokeOpacity={0.4} /><circle cx={-46} cy={-6} r={14} fill="#1c1018" />{i % 3 === 0 && <path d="M52 0 C80 -6 90 -30 80 -44" stroke="#1c1018" strokeWidth={8} fill="none" strokeLinecap="round" />}</g> : null)}</g>
);

export const ArrowRain: React.FC<{k: number; f: number; n?: number; seed?: number; color?: string; x0?: number; x1?: number}> = ({k, f, n = 40, seed = 1, color = C.gold, x0 = -100, x1 = 2000}) => (k <= 0) ? null : (
  <g>{Array.from({length: n}).map((_, i) => { const r = rand(seed + i * 2.7), a = ((f * 0.06 * (0.6 + r) + r * 3) % 1); const x = x0 + (x1 - x0) * r + a * 300, y = -60 + a * 1200; return i / n < k ? <line key={i} x1={x} y1={y} x2={x - 70} y2={y - 150} stroke={color} strokeWidth={4} opacity={0.8} /> : null; })}</g>
);

export const Helmet: React.FC<{x: number; y: number; glint: number}> = ({x, y, glint}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={30} rx={150} ry={20} fill="#000" opacity={0.3} />
    <path d="M-86 22 C-100 -70 -44 -110 0 -110 C44 -110 100 -70 86 22 Z" fill="#c8a040" />
    <path d="M10 -108 C60 -100 100 -60 86 22 L40 22 C60 -40 40 -90 10 -108 Z" fill="#a88228" opacity={0.7} />
    <path d="M-30 -104 L0 -158 L30 -104 Z" fill="#f2c23a" />
    <circle cx={124} cy={28} r={28} fill="#f2c23a" /><circle cx={124} cy={28} r={12} fill="#d9a020" />
    <g opacity={glint} transform="translate(124 28)"><path d="M0 -60 L8 -8 L60 0 L8 8 L0 60 L-8 8 L-60 0 L-8 -8 Z" fill="#fff" /></g>
  </g>
);
export const Swans: React.FC<{t: number; x0: number; x1: number; y: number; f: number}> = ({t, x0, x1, y, f}) => (
  <g>{[0, 1, 2, 3, 4].map((i) => { const k = ramp(0 + i * 0.12, 1.4 + i * 0.12, t); return k > 0 && k < 1 ? <g key={i} transform={`translate(${x0 + (x1 - x0) * k} ${y - Math.sin(k * 3.14) * 80 + i * 22 + Math.sin(f / 5 + i) * 6}) scale(1.4)`}><path d="M-30 12 C-20 24 20 24 30 8 C22 6 16 0 14 -12 C12 -26 24 -32 30 -26 L22 -22 C18 -18 20 -4 8 -2 C-4 0 -22 0 -30 12 Z" fill="#fdfaf0" stroke={STK} strokeWidth={3} /></g> : null; })}</g>
);

export const Plate: React.FC<{hi: string; en: string; k: number}> = ({hi, en, k}) => k <= 0 ? null : (
  <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', opacity: k}}>
    <div style={{padding: '10px 36px', textAlign: 'center', background: 'linear-gradient(#e7b24c,#a9761f)', border: `4px solid ${C.ink}`, borderRadius: 12}}><div style={{font: '800 58px/1.1 sans-serif', color: C.ink}}>{hi}</div><div style={{font: '700 30px Georgia, serif', color: '#3a1f12', letterSpacing: 2}}>{en}</div></div>
  </div>
);
