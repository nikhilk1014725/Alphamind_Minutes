import React from 'react';
import {C, W, rand} from './theme';
import {Flame, Stars} from './fx';
import {ramp} from './props';

// Ramayana prop kit (Indrajit film): night smoke, refrain altar, chariot, Garuda, snake net, banyan, grove set, armies, fallen, arrow rain.
export const Smoke: React.FC<{f: number; a?: number}> = ({f, a = 0.3}) => (
  <g>{Array.from({length: 8}).map((_, i) => <ellipse key={i} cx={((rand(i + 3) * 2600 + f * (0.5 + rand(i) * 0.9)) % 2600) - 340} cy={420 + rand(i + 8) * 520} rx={300 + rand(i + 2) * 260} ry={70 + rand(i + 5) * 60} fill="#0a1812" opacity={a * (0.5 + 0.5 * Math.sin(f / 60 + i))} />)}</g>
);

// REFRAIN picture: the small altar flame, close. Always drawn at the same place so every return is the same framing. size 0..1.4, lean degrees, steady = no flicker.
export const AltarClose: React.FC<{f: number; size?: number; lean?: number; steady?: boolean; petal?: boolean; hold?: number}> = ({f, size = 1, lean = 0, steady, petal, hold = 0}) => (
  <g transform="translate(960 760)">
    <ellipse cx={0} cy={150} rx={420} ry={44} fill="#000" opacity={0.5} />
    <path d="M-250 150 L-210 20 H210 L250 150 Z" fill="#5a3a2a" stroke={C.ink} strokeWidth={5} />
    <path d="M-210 20 Q0 70 210 20 L170 -12 H-170 Z" fill={C.goldDeep} stroke={C.ink} strokeWidth={5} />
    <path d="M-150 -12 Q0 40 150 -12 Z" fill="#2a1a14" stroke={C.ink} strokeWidth={4} />
    {size > 0.02 && <g transform={`rotate(${lean} 0 -10)`}><g transform={`scale(${size * 3.2})`}><Flame x={0} y={-4} s={1} seed={steady ? 0 : f % 11} /></g></g>}
    {size > 0.02 && <circle cx={0} cy={-120 * size} r={300 * size} fill="url(#lampGlow)" opacity={0.55} />}
    {petal && <ellipse cx={30} cy={-10} rx={22} ry={10} fill="#e8a0b8" stroke={C.ink} strokeWidth={3} />}
    {hold >= 0 && null}
  </g>
);

export const Chariot: React.FC<{x: number; y: number; s?: number; fire?: number; f: number; yoked?: boolean}> = ({x, y, s = 1, fire = 0, f, yoked = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {yoked && [0, 1].map((i) => <g key={i} transform={`translate(${-190 - i * 80} ${-70 + i * 6})`}><path d="M0 40 C-6 0 10 -40 50 -52 L74 -36 C60 -20 58 10 62 40 Z" fill="#241420" stroke={C.gold} strokeWidth={3} /><path d="M50 -52 L60 -76 L68 -50 Z" fill="#241420" /></g>)}
    <path d="M-170 -50 L150 -50 L120 -170 L-140 -170 Z" fill={C.gold} stroke={C.ink} strokeWidth={5} />
    <path d="M-150 -62 H130" stroke={C.goldDeep} strokeWidth={6} />
    <circle cx={-70} cy={-10} r={46} fill="none" stroke={C.ink} strokeWidth={10} /><circle cx={-70} cy={-10} r={46} fill="none" stroke={C.gold} strokeWidth={5} />
    {Array.from({length: 8}).map((_, i) => <line key={i} x1={-70} y1={-10} x2={-70 + Math.cos(i * 0.785 + f * 0.05) * 44} y2={-10 + Math.sin(i * 0.785 + f * 0.05) * 44} stroke={C.ink} strokeWidth={3} />)}
    {fire > 0 && <g opacity={fire}>{[-90, -30, 30, 90].map((dx, i) => <Flame key={dx} x={dx} y={-50} s={1.6} seed={i + f % 5} />)}</g>}
    <line x1={20} y1={-170} x2={20} y2={-270} stroke={C.ink} strokeWidth={6} /><path d="M22 -266 L90 -250 L22 -226 Z" fill={C.velvetLit} stroke={C.ink} strokeWidth={3} />
  </g>
);

export const Garuda: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => {
  const fl = Math.sin(f / 5) * 0.28;
  const feather = (d: number, i: number) => {
    const L = 170 + i * 52, a = (-18 + i * 17 - fl * 38) * Math.PI / 180 * 1;
    const ex = d * (120 + Math.cos(a) * L), ey = -20 + Math.sin(a) * L * 0.9 - 60 + i * 30;
    return <path key={`${d}${i}`} d={`M${d * 90} ${-30 + i * 22} Q${d * (140 + i * 20)} ${(-90 + i * 16) - fl * 80} ${ex} ${ey} Q${d * (150 + i * 24)} ${30 + i * 16 - fl * 40} ${d * 90} ${20 + i * 24} Z`} fill={i % 2 ? '#a82a1a' : '#8a1c14'} stroke={C.ink} strokeWidth={5} />;
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={0} cy={0} r={330} fill="url(#backGlow)" opacity={0.55} />
      {[4, 3, 2, 1, 0].map((i) => feather(-1, i))}{[4, 3, 2, 1, 0].map((i) => feather(1, i))}
      <path d="M-60 120 L-30 300 L0 340 L30 300 L60 120 Z" fill="#c8a040" stroke={C.ink} strokeWidth={6} />
      {[-30, 0, 30].map((dx) => <path key={dx} d={`M${dx} 200 L${dx * 1.6} 330`} stroke={C.ink} strokeWidth={4} />)}
      <path d="M-78 -40 C-96 60 -70 150 0 170 C70 150 96 60 78 -40 C40 -66 -40 -66 -78 -40 Z" fill="#d8b04a" stroke={C.ink} strokeWidth={6} />
      {[0, 1, 2, 3].map((r) => [-1, 0, 1].map((c) => <path key={`${r}${c}`} d={`M${c * 34 - 14} ${r * 36 - 6} q14 20 28 0`} fill="none" stroke="#8a6a20" strokeWidth={4} />))}
      <circle cx={0} cy={-100} r={56} fill="#f2ead2" stroke={C.ink} strokeWidth={6} />
      <path d="M-14 -90 C-10 -50 10 -50 14 -90 C26 -72 12 -34 0 -22 C-12 -34 -26 -72 -14 -90 Z" fill={C.saffron} stroke={C.ink} strokeWidth={5} />
      <path d="M-44 -108 L-14 -96 M44 -108 L14 -96" stroke={C.ink} strokeWidth={9} strokeLinecap="round" />
      <ellipse cx={-26} cy={-100} rx={11} ry={8} fill="#ffd060" stroke={C.ink} strokeWidth={3} /><ellipse cx={26} cy={-100} rx={11} ry={8} fill="#ffd060" stroke={C.ink} strokeWidth={3} />
      <circle cx={-26} cy={-100} r={4} fill={C.ink} /><circle cx={26} cy={-100} r={4} fill={C.ink} />
      <path d="M-50 -142 L-34 -190 L-14 -150 L0 -200 L14 -150 L34 -190 L50 -142 Z" fill={C.gold} stroke={C.ink} strokeWidth={5} />
      <circle cx={0} cy={-160} r={8} fill={C.velvetLit} stroke={C.ink} strokeWidth={3} />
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
    <path d="M-70 0 C-50 -160 -40 -300 -30 -420 L40 -420 C50 -300 60 -160 80 0 Z" fill="#2a1e18" stroke={C.ink} strokeWidth={5} />
    {[[-250, -470, 190], [-60, -560, 230], [160, -520, 200], [330, -430, 160], [-370, -380, 140], [20, -420, 190]].map(([dx, dy, r], i) => <g key={i}><circle cx={dx} cy={dy} r={r} fill={i % 2 ? '#1c3a24' : '#16301e'} stroke={C.ink} strokeWidth={4} /><circle cx={dx - 30} cy={dy - 34} r={r * 0.5} fill="#3a6a40" opacity={0.25} /></g>)}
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
    {[100, 300, 560, 1360, 1600, 1830].map((x, i) => <g key={x}><path d={`M${x - 26} 700 L${x - 20} 120 L${x + 20} 120 L${x + 26} 700 Z`} fill={i % 2 ? '#0d1612' : '#101c16'} stroke="#050806" strokeWidth={4} /><circle cx={x} cy={110} r={110} fill="#0a1410" /></g>)}
    <Banyan x={960} y={720} s={0.85} f={f} />
    <rect x={-300} y={700} width={W + 600} height={600} fill="url(#grvFloor)" />
    <g transform="translate(960 800)"><ellipse cx={0} cy={0} rx={180} ry={26} fill="#241a14" stroke={C.ink} strokeWidth={4} /><path d="M-90 -2 L-70 -46 H70 L90 -2 Z" fill="#5a3a2a" stroke={C.ink} strokeWidth={4} />{light > 0 && <><circle cx={0} cy={-70} r={200 * light} fill="url(#lampGlow)" opacity={0.7} /><Flame x={0} y={-48} s={1.1 * light + 0.3} seed={f % 9} /></>}</g>
    <Smoke f={f} a={0.35} />
  </g>
);

// Armies as faceless silhouettes: vanar (tail) or rakshasa (spiked crown, spear). rim = warm torch rim light.
export const Army: React.FC<{x0: number; x1: number; y: number; n: number; seed?: number; f: number; kind: 'vanar' | 'rak'; scale?: number; fall?: number; shake?: number}> = ({x0, x1, y, n, seed = 1, f, kind, scale = 0.6, fall = 0, shake = 0}) => (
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
    <ellipse cx={0} cy={30} rx={150} ry={20} fill="#000" opacity={0.5} />
    <path d="M-80 20 C-90 -60 -40 -100 0 -100 C40 -100 90 -60 80 20 Z" fill="#6a5020" stroke={C.ink} strokeWidth={5} />
    <path d="M-80 20 C-90 -60 -40 -100 0 -100 C40 -100 90 -60 80 20 Z" fill="url(#clothShade)" />
    <path d="M-30 -100 L0 -150 L30 -100" fill={C.gold} stroke={C.ink} strokeWidth={4} />
    <circle cx={120} cy={26} r={26} fill={C.gold} stroke={C.ink} strokeWidth={4} /><circle cx={120} cy={26} r={11} fill={C.goldDeep} />
    <g opacity={glint} transform="translate(120 26)"><path d="M0 -60 L8 -8 L60 0 L8 8 L0 60 L-8 8 L-60 0 L-8 -8 Z" fill="#fff" /></g>
  </g>
);

export const Swans: React.FC<{t: number; x0: number; x1: number; y: number; f: number}> = ({t, x0, x1, y, f}) => (
  <g>{[0, 1, 2, 3, 4].map((i) => { const k = ramp(0 + i * 0.12, 1.4 + i * 0.12, t); return k > 0 && k < 1 ? <g key={i} transform={`translate(${x0 + (x1 - x0) * k} ${y - Math.sin(k * 3.14) * 80 + i * 22 + Math.sin(f / 5 + i) * 6}) scale(1.4)`}><path d="M-30 12 C-20 24 20 24 30 8 C22 6 16 0 14 -12 C12 -26 24 -32 30 -26 L22 -22 C18 -18 20 -4 8 -2 C-4 0 -22 0 -30 12 Z" fill="#fdfaf0" stroke={C.ink} strokeWidth={3} /></g> : null; })}</g>
);

export const Plate: React.FC<{hi: string; en: string; k: number}> = ({hi, en, k}) => k <= 0 ? null : (
  <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', opacity: k}}>
    <div style={{padding: '10px 36px', textAlign: 'center', background: 'linear-gradient(#e7b24c,#a9761f)', border: `4px solid ${C.ink}`, borderRadius: 12}}><div style={{font: '800 58px/1.1 sans-serif', color: C.ink}}>{hi}</div><div style={{font: '700 30px Georgia, serif', color: '#3a1f12', letterSpacing: 2}}>{en}</div></div>
  </div>
);
