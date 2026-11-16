import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Garuda, GarudaPose} from './Garuda';
import {FxStack, FxConfig} from './Fx';

// Stills only (Garuda sample, 2026-11-16). Not used by any film.
// Use: npx remotion still GarudaTest ../out/garuda-test/garuda-fan.png --props='{"pose":"fan"}'
// Props: pose (fan | perch | front), x, y (origin = chest centre), size, flip, glow.
const DUSK: FxConfig = {clouds: {layers: 2, tint: '#f0c8a8', alpha: 0.5}, stars: {n: 6}, decor: ['arches', 'pillars', 'toran', 'diyas'], embers: {n: 24}, vignette: 0.5};

export const GarudaTest: React.FC<{pose: GarudaPose; x?: number; y?: number; size?: number; flip?: boolean; glow?: boolean}> = ({pose, x = 960, y = 600, size = 1, flip = false, glow = true}) => (
  <AbsoluteFill style={{background: '#000'}}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <linearGradient id="gdSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a1426" />
          <stop offset="0.55" stopColor="#7a3a2a" />
          <stop offset="0.82" stopColor="#d07a3a" />
          <stop offset="1" stopColor="#f0b060" />
        </linearGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#gdSky)" />
      <rect x={0} y={860} width={1920} height={220} fill="#3a1e1a" />
    </svg>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      <FxStack fx={DUSK} layer="back" />
    </svg>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
      <Garuda pose={pose} x={x} y={y} size={size} flip={flip} glow={glow} f={0} />
    </svg>
    <FxStack fx={{embers: {n: 24}, vignette: 0.5}} layer="front" />
  </AbsoluteFill>
);
