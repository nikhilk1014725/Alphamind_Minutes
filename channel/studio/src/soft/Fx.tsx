import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {CamCtx} from '../stage/Stage';
import {H, rand} from '../stage/theme';
import {DecorStack, DecorName, DecorCfg} from './Decor';
export type {DecorName, DecorCfg} from './Decor';

// Soft effects layer (owner, 2026-11-15): back-light glow, hanging stars/lamps, paper clouds, embers/leaves, vignette, grain, tone.
// All OPT-IN: a shot with no `fx` field draws exactly as before. Own generic shapes only; flat, rounded, no outlines, subtle.
// Back layers (clouds, stars, glow) are drawn inside the world svg, between the set and the puppets (see SoftShot.tsx).
// Front layers (embers, tone, vignette, grain) are drawn over the whole frame. Everything is drawn in SCREEN pixels
// (width x height of the composition), so it looks the same in 1920x1080 and 1080x1920.

export type GlowCfg = {x?: number; y?: number; r?: number; color?: string; strength?: number; speed?: number};
export type StarsCfg = {n?: number; kind?: 'star' | 'lamp' | 'mix'; color?: string; maxY?: number; size?: number};
export type CloudsCfg = {layers?: 2 | 3; tint?: string; alpha?: number; speed?: number; shiftY?: number};
export type EmbersCfg = {n?: number; kind?: 'ember' | 'leaf' | 'mix'; size?: number; color?: string};
export type Tone = 'warm' | 'cool' | 'dusk' | 'ash' | {color: string; a?: number};
export type FxConfig = {
  glow?: boolean | GlowCfg; stars?: boolean | StarsCfg; clouds?: boolean | CloudsCfg; embers?: boolean | EmbersCfg;
  vignette?: boolean | number; grain?: boolean | number; tone?: Tone;
  decor?: DecorName[] | DecorCfg;   // traditional decor, a mix picked by name (Decor.tsx): arches pillars toran diyas rangoli bells smoke frame lotus feather
};

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (a: number, n: number) => ((a % n) + n) % n;
const hexRgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const rgbHex = (c: number[]) => '#' + c.map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
export const mixHex = (a: string, b: string, k: number) => { const x = hexRgb(a), y = hexRgb(b); return rgbHex(x.map((v, i) => v + (y[i] - v) * k)); };
const pick = <T,>(v: boolean | T | undefined, def: T): T | null => (!v ? null : v === true ? def : (v as T));
const uOf = (w: number, h: number) => Math.min(w, h) / 1080;   // size unit: 1 on both 1920x1080 and 1080x1920

// ---------------------------------------------------------------------------------------------------------------------
// BackGlow: warm light blooming from behind the puppets. Slow breathing. `x`,`y` = 0..1 of the frame; without them the
// glow sits at the `anchor` (pixels, given by the shot view from the puppets) or the frame centre.
export const BackGlow: React.FC<GlowCfg & {anchor?: {x: number; y: number}}> = ({x, y, r, color = '#ff8a2e', strength = 1, speed = 1, anchor}) => {
  const f = useCurrentFrame();
  const {width: W, height: H2} = useVideoConfig();
  const cx = x !== undefined ? x * W : anchor?.x ?? W / 2;
  const cy = y !== undefined ? y * H2 : anchor?.y ?? H2 * 0.46;
  const R = (r ?? 0.36) * Math.max(W, H2);
  const b = Math.sin((f / 34) * speed);
  const k = 1 + 0.045 * b;
  const a = clamp((0.9 + 0.1 * b) * strength, 0, 1.5);
  const id = 'fxglow' + color.replace(/[^a-z0-9]/gi, '');
  const core = mixHex(color, '#ffe9b0', 0.6);
  return (
    <g style={{mixBlendMode: 'screen'}} opacity={Math.min(1, a)}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={core} stopOpacity={0.6} /><stop offset="0.3" stopColor={color} stopOpacity={0.38} />
          <stop offset="0.65" stopColor={color} stopOpacity={0.13} /><stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
        <radialGradient id={id + 'c'}>
          <stop offset="0" stopColor="#fff3cc" stopOpacity={0.4} /><stop offset="1" stopColor={core} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy} rx={R * k} ry={R * 0.92 * k} fill={`url(#${id})`} />
      <ellipse cx={cx} cy={cy} rx={R * 0.42 * k} ry={R * 0.4 * k} fill={`url(#${id}c)`} />
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// HangingStars: small gold stars (or lamps) on thin strings from the top edge, swaying slowly.
const starPath = (r: number, inner: number, rot = -90) => {
  const pts: [number, number][] = [];
  for (let i = 0; i < 10; i++) { const a = ((rot + i * 36) * Math.PI) / 180, rr = i % 2 ? inner : r; pts.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
  return pts;
};
const Star: React.FC<{r: number; c: string; f: number; ph: number}> = ({r, c, f, ph}) => {
  const p = starPath(r, r * 0.5), tw = 1 + 0.07 * Math.sin(f / 9 + ph * 7);
  const dk = mixHex(c, '#8a4a10', 0.35);
  const base = p.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ') + ' Z';
  // right-hand facets in a darker tone (one flat shade, like the puppets)
  const facets = [0, 2, 4, 6, 8].map((i) => { const a = p[i], b = p[(i + 1) % 10]; return `M0 0 L${a[0].toFixed(1)} ${a[1].toFixed(1)} L${b[0].toFixed(1)} ${b[1].toFixed(1)} Z`; });
  return (
    <g transform={`scale(${tw})`}>
      <circle r={r * 3} fill="url(#fxhalo)" />
      <path d={base} fill={c} stroke={c} strokeWidth={r * 0.2} strokeLinejoin="round" />
      {facets.map((d, i) => <path key={i} d={d} fill={dk} opacity={0.55} />)}
      <circle cx={-r * 0.14} cy={-r * 0.16} r={r * 0.2} fill="#fff6d8" opacity={0.7} />
    </g>
  );
};
const Lamp: React.FC<{r: number; f: number; ph: number}> = ({r, f, ph}) => {
  const fl = 1 + 0.1 * Math.sin(f / 3.3 + ph * 9);
  return (
    <g>
      <circle cy={r * 0.5} r={r * 3.2 * fl} fill="url(#fxhalo)" />
      <rect x={-r * 0.2} y={-r * 0.55} width={r * 0.4} height={r * 0.5} rx={r * 0.12} fill="#d9a020" />
      <rect x={-r * 0.62} y={-r * 0.12} width={r * 1.24} height={r * 1.5} rx={r * 0.62} fill="#d8323a" />
      <rect x={r * 0.1} y={-r * 0.12} width={r * 0.52} height={r * 1.5} rx={r * 0.26} fill="#a82028" opacity={0.7} />
      <ellipse cy={r * 0.62} rx={r * 0.24} ry={r * 0.4 * fl} fill="#fff2c4" />
      <rect x={-r * 0.16} y={r * 1.3} width={r * 0.32} height={r * 0.34} rx={r * 0.12} fill="#d9a020" />
    </g>
  );
};
export const HangingStars: React.FC<StarsCfg & {avoid?: number}> = ({n, kind = 'star', color = '#f2c23a', maxY = 0.4, size = 1, avoid}) => {
  const f = useCurrentFrame();
  const {width: W, height: Hh} = useVideoConfig();
  const u = uOf(W, Hh);
  const count = n ?? Math.max(3, Math.round(W / u / 300));
  return (
    <g>
      <defs><radialGradient id="fxhalo"><stop offset="0" stopColor="#ffd98a" stopOpacity={0.4} /><stop offset="1" stopColor="#ffd98a" stopOpacity={0} /></radialGradient></defs>
      {Array.from({length: count}).map((_, i) => {
        let x = ((i + 0.5 + (rand(i + 31) - 0.5) * 0.7) / count) * W;
        if (avoid !== undefined && Math.abs(x - avoid) < W * 0.1) x = avoid + (x < avoid ? -1 : 1) * W * 0.1;   // keep strings off the main puppet's head
        const len = Hh * (0.07 + (maxY - 0.07) * (0.25 + 0.75 * rand(i + 5))) ;
        const r = (13 + rand(i + 9) * 12) * u * size;
        const ph = rand(i + 2) * 6.28;
        const ang = 2.6 * Math.sin(f / 52 + ph) + 0.9 * Math.sin(f / 23 + ph * 2);
        const lamp = kind === 'lamp' || (kind === 'mix' && i % 2 === 1);
        return (
          <g key={i} transform={`translate(${x.toFixed(1)} -6) rotate(${ang.toFixed(2)})`}>
            <line x1={0} y1={0} x2={0} y2={len} stroke="#ffe2a0" strokeOpacity={0.4} strokeWidth={1.8 * u} strokeLinecap="round" />
            <g transform={`translate(0 ${len + r * (lamp ? 0.5 : 0.9)})`}>{lamp ? <Lamp r={r * 0.9} f={f} ph={ph} /> : <Star r={r} c={color} f={f} ph={ph} />}</g>
          </g>
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// PaperClouds: soft cut-paper clouds in 2 or 3 layers, each a little darker underneath, drifting at different speeds.
export const PaperClouds: React.FC<CloudsCfg> = ({layers = 3, tint = '#f4dccb', alpha = 1, speed = 1, shiftY = 0}) => {
  const f = useCurrentFrame();
  const {width: W, height: Hh} = useVideoConfig();
  const u = uOf(W, Hh);
  const under = mixHex(tint, '#3a2252', 0.55);
  const L: {y: number; s: number; sp: number; a: number; n: number}[] = [
    {y: 0.12, s: 0.5, sp: 5, a: 0.2, n: 3}, {y: 0.24, s: 0.8, sp: 9, a: 0.28, n: 3}, {y: 0.37, s: 1.05, sp: 14, a: 0.17, n: 2},
  ].slice(0, layers);
  return (
    <g>
      <defs><g id="fxcloud"><ellipse cx={0} cy={0} rx={150} ry={46} /><circle cx={-40} cy={-30} r={52} /><circle cx={30} cy={-46} r={66} /><circle cx={92} cy={-18} r={44} /></g></defs>
      {L.map((l, li) => {
        const s = l.s * u, margin = 260 * s, span = W + margin * 2;
        return Array.from({length: l.n}).map((_, i) => {
          const base = (i / l.n) * span + rand(li * 13 + i + 1) * (span / l.n) * 0.6;
          const x = mod(base + (f / 30) * l.sp * speed * u, span) - margin;
          const y = (l.y + shiftY + (rand(li * 7 + i + 4) - 0.5) * 0.07) * Hh;
          const sc = s * (0.85 + rand(li * 5 + i + 8) * 0.4);
          return (
            <g key={`${li}-${i}`} opacity={clamp(l.a * alpha, 0, 1)}>
              <use href="#fxcloud" fill={under} transform={`translate(${x.toFixed(1)} ${(y + 12 * sc).toFixed(1)}) scale(${sc.toFixed(3)})`} />
              <use href="#fxcloud" fill={tint} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${sc.toFixed(3)})`} />
            </g>
          );
        });
      })}
    </g>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// Embers: small rising sparks (and, as `leaf`, tumbling leaves). Seeded, so every render is the same.
const EMBER_COL = ['#ffd98a', '#ffb04a', '#ff8a3a'];
const LEAF_COL = ['#9bcf6a', '#d8b04a', '#e8914a'];
export const Embers: React.FC<EmbersCfg> = ({n = 34, kind = 'ember', size = 1, color}) => {
  const f = useCurrentFrame();
  const {width: W, height: Hh} = useVideoConfig();
  const u = uOf(W, Hh), s = f / 30;
  return (
    <svg width={W} height={Hh} viewBox={`0 0 ${W} ${Hh}`} style={{position: 'absolute', left: 0, top: 0}}>
      {Array.from({length: n}).map((_, i) => {
        const leaf = kind === 'leaf' || (kind === 'mix' && i % 3 === 2);
        const span = Hh + 80;
        if (leaf) {
          const sp = (28 + rand(i + 11) * 34) * u, life = mod(s * sp + rand(i + 3) * span, span) / span;
          const x = rand(i + 1) * (W + 200) - 100 - life * 120 * u + Math.sin(s * 1.3 + i) * 34 * u;
          const y = -40 + life * span;
          const a = Math.min(1, life / 0.08) * Math.min(1, (1 - life) / 0.1) * 0.8;
          const rot = s * (60 + rand(i + 6) * 80) + i * 40, flip = Math.abs(Math.cos(s * 2 + i));
          const lc = color ?? LEAF_COL[i % 3], ls = (6 + rand(i + 8) * 5) * u * size;
          return <ellipse key={i} cx={x} cy={y} rx={ls} ry={ls * 0.45 * (0.35 + 0.65 * flip)} fill={lc} opacity={a} transform={`rotate(${rot.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})`} />;
        }
        const sp = (50 + rand(i + 11) * 90) * u, life = mod(s * sp + rand(i + 3) * span, span) / span;
        const x = rand(i + 1) * W + Math.sin(s * (0.9 + rand(i + 5)) + i * 1.7) * 20 * u;
        const y = Hh + 40 - life * span;
        const flick = 0.6 + 0.4 * Math.sin(f / 5 + i * 2.3);
        const a = Math.min(1, life / 0.1) * Math.pow(1 - life, 0.9) * flick * 0.95;
        const ec = color ?? EMBER_COL[i % 3], er = (1.8 + rand(i + 8) * 2.6) * u * size;
        return <g key={i} opacity={a}><circle cx={x} cy={y} r={er * 3} fill={ec} opacity={0.2} /><circle cx={x} cy={y} r={er} fill={ec} /></g>;
      })}
    </svg>
  );
};

// ---------------------------------------------------------------------------------------------------------------------
// Vignette (strength 0..1), Grain (0..1, very light), ToneWash (a soft colour grade).
export const Vignette: React.FC<{strength?: number}> = ({strength = 0.5}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 48%, rgba(12,6,24,0) 48%, rgba(12,6,24,${(0.78 * strength).toFixed(3)}) 100%)`}} />
);
const GRAIN_SVG = "<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='240' height='240' filter='url(#n)'/></svg>";
const GRAIN_URL = `url("data:image/svg+xml;utf8,${encodeURIComponent(GRAIN_SVG)}")`;
export const Grain: React.FC<{amount?: number}> = ({amount = 0.5}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{backgroundImage: GRAIN_URL, backgroundSize: '240px 240px', backgroundPosition: `${Math.floor(rand(f + 1) * 240)}px ${Math.floor(rand(f + 77) * 240)}px`, opacity: 0.12 * amount, mixBlendMode: 'overlay'}} />;
};
const TONES: Record<string, {color: string; a: number}> = {warm: {color: '#ff9a50', a: 0.3}, cool: {color: '#4a86e8', a: 0.28}, dusk: {color: '#c0507a', a: 0.3}, ash: {color: '#8a96a8', a: 0.3}};
export const ToneWash: React.FC<{tone: Tone}> = ({tone}) => {
  const t = typeof tone === 'string' ? TONES[tone] : {color: tone.color, a: tone.a ?? 0.3};
  return <AbsoluteFill style={{background: t.color, opacity: t.a, mixBlendMode: 'soft-light'}} />;
};

// ---------------------------------------------------------------------------------------------------------------------
// ScreenSpace: lets pixel-space drawing live inside the world svg (so it sits between the set and the puppets).
const ScreenSpace: React.FC<{children: React.ReactNode}> = ({children}) => {
  const cam = React.useContext(CamCtx);
  const {width, height} = useVideoConfig();
  const vh = H / cam.zoom, vw = (vh * width) / height;
  return <g transform={`translate(${cam.x - vw / 2} ${cam.y - vh / 2}) scale(${vw / width})`}>{children}</g>;
};
const decorOf = (fx: FxConfig) => { const d = fx.decor; if (!d) return null; return Array.isArray(d) ? {items: d} : d; };
const BackLayers: React.FC<{fx: FxConfig; anchor?: {x: number; y: number}}> = ({fx, anchor}) => {
  const clouds = pick<CloudsCfg>(fx.clouds, {}), stars = pick<StarsCfg>(fx.stars, {}), glow = pick<GlowCfg>(fx.glow, {});
  const dc = decorOf(fx);
  return <>{clouds && <PaperClouds {...clouds} />}{stars && <HangingStars {...stars} avoid={anchor?.x} />}{dc && <DecorStack {...dc} part="a" />}{glow && <BackGlow {...glow} anchor={anchor} />}{dc && <DecorStack {...dc} part="b" avoid={anchor?.x} />}</>;
};
const FrontLayers: React.FC<{fx: FxConfig}> = ({fx}) => {
  const embers = pick<EmbersCfg>(fx.embers, {}), dc = decorOf(fx);
  const vig = fx.vignette === true ? 0.5 : fx.vignette || 0, grain = fx.grain === true ? 0.5 : fx.grain || 0;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {embers && <Embers {...embers} />}
      {fx.tone && <ToneWash tone={fx.tone} />}
      {vig > 0 && <Vignette strength={vig} />}
      {dc && <DecorStack {...dc} part="front" />}
      {grain > 0 && <Grain amount={grain} />}
    </AbsoluteFill>
  );
};

// FxStack. layer 'back' = inside the world svg (after the set, before the puppets); 'front' = over the frame; 'all' = standalone
// (its own svg for the back layers, then the front layers). `anchor` = glow centre in pixels (the shot view passes the puppets' middle).
export const FxStack: React.FC<{fx: FxConfig; layer?: 'back' | 'front' | 'all'; anchor?: {x: number; y: number}}> = ({fx, layer = 'all', anchor}) => {
  const {width, height} = useVideoConfig();
  if (layer === 'back') return <ScreenSpace><BackLayers fx={fx} anchor={anchor} /></ScreenSpace>;
  if (layer === 'front') return <FrontLayers fx={fx} />;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{position: 'absolute', left: 0, top: 0}}><BackLayers fx={fx} anchor={anchor} /></svg>
      <FrontLayers fx={fx} />
    </AbsoluteFill>
  );
};
