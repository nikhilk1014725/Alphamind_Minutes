// Motion helpers for the AlphaMind toolkit: easing, squash and stretch,
// real projectile arcs, shake that is never random. Pure functions, no React.
import {Easing, spring} from 'remotion';

export type EaseName = 'linear' | 'in' | 'out' | 'inout' | 'back' | 'hold';

// 'hold' = hard cut: stays at the first value until the end of the segment.
export const EASE: Record<EaseName, (u: number) => number> = {
  linear: (u) => u,
  in: Easing.in(Easing.cubic),
  out: Easing.out(Easing.cubic),
  inout: Easing.inOut(Easing.cubic),
  back: Easing.out(Easing.back(1.6)),
  hold: (u) => (u >= 1 ? 1 : 0),
};

export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const clamp01 = (u: number) => Math.min(1, Math.max(0, u));
// Interpolate a scale in log space so zooms feel even.
export const logLerp = (a: number, b: number, u: number) => Math.exp(lerp(Math.log(a), Math.log(b), u));

// Squash and stretch around a "hit" frame: 5 frames of anticipation squash
// (wide and short), then a stretch that settles with a damped spring.
// Apply with squashAbout(sx, sy, footX, footY).
export const squashStretch = (frame: number, hit: number, fps: number, strength = 1) => {
  const lead = 5;
  if (frame < hit - lead) return {sx: 1, sy: 1};
  if (frame < hit) {
    const u = (frame - (hit - lead)) / lead;
    return {sx: 1 + 0.04 * u * strength, sy: 1 - 0.06 * u * strength};
  }
  const d = 1 - spring({frame: frame - hit, fps, config: {damping: 9, stiffness: 220}});
  return {sx: 1 - 0.03 * d * strength, sy: 1 + 0.05 * d * strength};
};

// SVG transform string that scales about a point (usually the feet).
export const squashAbout = (sx: number, sy: number, fx: number, fy: number) =>
  `translate(${fx} ${fy}) scale(${sx} ${sy}) translate(${-fx} ${-fy})`;

// Turn squash/stretch into a quick turn: squash X to ~0.8 and swap on the narrowest frame.
export const turnSquash = (u: number) => ({sx: 1 - 0.2 * Math.sin(Math.PI * clamp01(u)), sy: 1 + 0.03 * Math.sin(Math.PI * clamp01(u))});

// Shake = sums of sines (13.3 Hz + 7.1 Hz ...), scaled by an amplitude. Never per-frame random jumps.
export const shake = (t: number, amp: number) => ({
  x: amp * (Math.sin(t * 2 * Math.PI * 13.3) + 0.55 * Math.sin(t * 2 * Math.PI * 7.1 + 1.3)),
  y: amp * (Math.sin(t * 2 * Math.PI * 11.1 + 0.7) + 0.55 * Math.sin(t * 2 * Math.PI * 5.3 + 2.1)),
});

// A thrown or falling thing: x and z move at constant speed, y follows a
// gravity parabola. `h` is the arc height in px above the straight line (up).
// tau = seconds since release. Returns x, y, z, progress u (0..1) and a spin angle.
export const projectile = (o: {x0: number; y0: number; x1: number; y1: number; T: number; h?: number; z0?: number; z1?: number; spin?: number}) =>
  (tau: number) => {
    const u = clamp01(tau / o.T);
    return {
      x: lerp(o.x0, o.x1, u),
      y: lerp(o.y0, o.y1, u) - 4 * (o.h ?? 300) * u * (1 - u),
      z: lerp(o.z0 ?? 0, o.z1 ?? 0, u),
      u,
      rot: u * 360 * (o.spin ?? 1),
    };
  };

// Breathing about the feet: scaleY 1 +- 0.9 % at ~0.6 Hz.
export const breathe = (frame: number, fps: number) => 1 + 0.009 * Math.sin((frame / fps) * 2 * Math.PI * 0.6);

// Tremble when scared: 1-2 px sines.
export const tremble = (frame: number, amp = 1.5) => ({x: amp * Math.sin(frame * 1.9), y: amp * Math.sin(frame * 2.3 + 1)});

// Damped spring pop with overshoot, 0 -> 1 (>1 briefly).
export const popIn = (frame: number, at: number, fps: number) => spring({frame: frame - at, fps, config: {damping: 9, stiffness: 190}});
