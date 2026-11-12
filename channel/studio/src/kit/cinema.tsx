// Cinema look (features.cine). A dark, lit room behind the picture: mood-coloured key glow,
// a floor spotlight, dust and light beams over the picture, one warm key light across
// everything, a vignette, film grain and a glowing caption. Every piece is drawn over or under
// the existing layers and is off unless the script or the render asks, so old videos render
// exactly as before. Pure functions of the frame number: no Math.random, so renders repeat.
import React from 'react';
import {useCurrentFrame} from 'remotion';

const W = 1080;
const H = 1920;

// Seeded pseudo-random 0..1 for item i, channel k.
const rnd = (i: number, k: number) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// Floating dust in the light beams. Rises slowly, twinkles.
const Motes: React.FC<{color: string; n?: number}> = ({color, n = 44}) => {
  const f = useCurrentFrame();
  return (
    <>
      {Array.from({length: n}, (_, i) => {
        const size = 2 + rnd(i, 1) * 4;
        const rise = (rnd(i, 2) * 1900 + (f * (8 + rnd(i, 3) * 14)) / 30) % 1900;
        return (
          <div key={i} style={{position: 'absolute', left: rnd(i, 5) * W, top: 1900 - rise, width: size, height: size,
            borderRadius: '50%', background: color, boxShadow: `0 0 ${size * 3}px ${color}`, mixBlendMode: 'screen',
            opacity: (0.3 + 0.5 * rnd(i, 6)) * (0.6 + 0.4 * Math.sin(f / 9 + i))}} />
        );
      })}
    </>
  );
};

// Back layer (under the cast and cards): a mood-coloured glow behind the picture with a slow flicker,
// and a warm pool of light on the floor where the cast stands.
export const CineLight: React.FC<{color: string; groundY: number}> = ({color, groundY}) => {
  const f = useCurrentFrame();
  const flicker = 0.92 + 0.08 * Math.sin(f / 7) * Math.cos(f / 23);
  return (
    <div style={{position: 'absolute', inset: 0, mixBlendMode: 'screen', pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: W / 2 - 900, top: -620, width: 1800, height: 1800, borderRadius: '50%',
        background: `radial-gradient(closest-side, ${color}b3, ${color}00)`, opacity: 0.7 * flicker}} />
      <div style={{position: 'absolute', left: W / 2 - 620, top: groundY - 160, width: 1240, height: 320, borderRadius: '50%',
        background: `radial-gradient(closest-side, ${color}8c, ${color}00)`, opacity: 0.5 * flicker}} />
    </div>
  );
};

// Dim the scene so the lit cream cards and the characters stand out. Also a dark pool under the feet.
export const CineShade: React.FC<{groundY: number}> = ({groundY}) => (
  <>
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none',
      background: 'linear-gradient(180deg, #07050ccc 0%, #07050c59 40%, #07050c8c 100%)'}} />
    <div style={{position: 'absolute', left: -200, width: W + 400, top: groundY - 40, height: 140, borderRadius: '50%',
      pointerEvents: 'none', background: 'radial-gradient(closest-side, #000000b3, #00000000)'}} />
  </>
);

// Front layer over the picture (over the cards): god rays falling from above and drifting dust.
export const CineBeams: React.FC<{color: string}> = ({color}) => {
  const f = useCurrentFrame();
  const flicker = 0.92 + 0.08 * Math.sin(f / 7) * Math.cos(f / 23);
  const sway = Math.sin(f / 90) * 30;
  const spread = [-420, -240, -80, 80, 240, 420];
  return (
    <div style={{position: 'absolute', inset: 0, mixBlendMode: 'screen', pointerEvents: 'none'}}>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0, filter: 'blur(18px)', opacity: 0.8 * flicker}}>
        {spread.map((dx, i) => {
          const bx = W / 2 + dx + (i % 2 ? sway : -sway);
          return <polygon key={i} points={`${W / 2} -40 ${bx - 120} ${H} ${bx + 120} ${H}`} fill={color} opacity={0.12 + 0.07 * rnd(i, 4)} />;
        })}
      </svg>
      <Motes color={color} />
    </div>
  );
};

// Rim light on the cast: a warm edge glow so the figures lift off the dim scene.
export const CineRim: React.FC<{color: string; children: React.ReactNode}> = ({color, children}) => (
  <div style={{position: 'absolute', inset: 0, filter: `drop-shadow(0 0 8px ${color}cc) drop-shadow(0 0 2px ${color})`}}>{children}</div>
);

// Relief light for the picture (the example card and everything drawn in it). The picture's
// brightness is read as a height map, and a diffuse light from the upper left is multiplied in.
// Flat areas stay almost as they are; every edge between two shapes gets a lit side and a shaded side.
const RELIEF_FILTER = (
  <filter id="cine-relief" colorInterpolationFilters="sRGB">
    <feColorMatrix in="SourceGraphic" type="luminanceToAlpha" result="height" />
    <feGaussianBlur in="height" stdDeviation="1.5" result="bump" />
    <feDiffuseLighting in="bump" surfaceScale="2.5" diffuseConstant="1.2" lightingColor="#fff6e6" result="light">
      <feDistantLight azimuth="235" elevation="55" />
    </feDiffuseLighting>
    <feBlend in="SourceGraphic" in2="light" mode="multiply" result="lit" />
    <feComposite in="lit" in2="SourceGraphic" operator="in" />
  </filter>
);

// Wraps the picture (a card and its drawings) in the relief light above.
export const CineRelief: React.FC<{children: React.ReactNode}> = ({children}) => (
  <>
    <svg width={0} height={0} style={{position: 'absolute'}}><defs>{RELIEF_FILTER}</defs></svg>
    <div style={{position: 'absolute', inset: 0, filter: 'url(#cine-relief)'}}>{children}</div>
  </>
);

// Last layer over the picture: one warm key light from the upper left (soft-light, so colours keep
// their hue), a vignette, and animated film grain (the seed changes every frame).
export const CineGrade: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', mixBlendMode: 'soft-light',
        background: 'linear-gradient(155deg, #fff1cc 0%, #fff1cc00 42%, #0a0610 100%)', opacity: 0.85}} />
      <div style={{position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 50% 42%, #00000000 52%, #000000b3 100%)'}} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0, opacity: 0.09, mixBlendMode: 'overlay', pointerEvents: 'none'}}>
        <filter id="cine-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 41} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width={W} height={H} filter="url(#cine-grain)" />
      </svg>
    </>
  );
};
