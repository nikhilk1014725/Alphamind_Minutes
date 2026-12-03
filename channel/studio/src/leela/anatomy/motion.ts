// Motion helpers (2026-11-21): eased pose-to-pose transitions, optional overshoot on big arm moves, and a
// spring follow-through for cloth (shawl, pallu, dhoti hem) and hair. Pure TypeScript.
import type {Pose} from './types.ts';

export const NUM_KEYS = ['hipY', 'pelvis', 'torso', 'head', 'hipL', 'knL', 'footL', 'hipR', 'knR', 'footR', 'shL', 'elL', 'shR', 'elR', 'wrL', 'wrR', 'ox'] as const;

// smootherstep: zero speed and zero acceleration at both ends (the ease in / ease out every pose change needs)
export const smooth = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * x * (x * (x * 6 - 15) + 10); };

// easeOutBack: lands past the target and settles. s = 1.70158 is the classic ~10% overshoot; use 0.6-1.0 for big arm moves.
export function easeOutBack(u: number, s = 0.8) {
  const x = Math.min(1, Math.max(0, u)) - 1;
  return 1 + (s + 1) * x * x * x + s * x * x;
}

// Tween two poses. Numbers are eased, hand shapes switch at the midpoint, optional fields interpolate when both set.
export function tween(a: Pose, b: Pose, u: number, opts?: {overshoot?: number}): Pose {
  const e = opts?.overshoot ? easeOutBack(u, opts.overshoot) : smooth(u);
  const out: any = {...a};
  for (const k of NUM_KEYS) out[k] = (a as any)[k] + ((b as any)[k] - (a as any)[k]) * e;
  out.handL = u < 0.5 ? a.handL : b.handL;
  out.handR = u < 0.5 ? a.handR : b.handR;
  out.fan = u < 0.5 ? a.fan : b.fan;
  out.rot = (a.rot ?? 0) + ((b.rot ?? 0) - (a.rot ?? 0)) * (opts?.overshoot ? e : smooth(u));
  out.depth = (a.depth ?? 1) + ((b.depth ?? 1) - (a.depth ?? 1)) * smooth(u);
  if (a.ls || b.ls) {
    const la = a.ls ?? [1, 1, 1, 1], lb = b.ls ?? [1, 1, 1, 1];
    out.ls = la.map((v, i) => v + (lb[i] - v) * smooth(u)) as [number, number, number, number];
  }
  return out as Pose;
}

// Frame-by-frame track from a to b (n frames, the first is a, the last is b).
export function track(a: Pose, b: Pose, n: number, opts?: {overshoot?: number}): Pose[] {
  return Array.from({length: n}, (_, i) => tween(a, b, n <= 1 ? 1 : i / (n - 1), opts));
}

// Spring follow-through: a cloth or hair point lags the body by a few frames and settles after the body stops.
// values = the driving angle per frame (e.g. torso). Returns the lagged angle per frame.
export function followThrough(values: number[], k = 0.22, damp = 0.68): number[] {
  const out: number[] = [];
  let x = values[0] ?? 0, v = 0;
  for (const target of values) {
    v = (v + (target - x) * k) * damp;
    x += v;
    out.push(x);
  }
  return out;
}

// Peak speed of each key along a track (deg or px per frame). Used by the ease audit.
export function speeds(tr: Pose[], key: keyof Pose): number[] {
  return tr.slice(1).map((p, i) => Math.abs(((p as any)[key] as number) - ((tr[i] as any)[key] as number)));
}
