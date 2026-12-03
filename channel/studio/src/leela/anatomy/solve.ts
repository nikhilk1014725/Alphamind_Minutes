// Constraint solver for new poses (2026-11-21). Nelder-Mead over the free joint angles, with a fixed seed so the
// numbers it prints are reproducible. Cost = joint-limit violations (hard, x1000) + floor contacts + no part below the
// floor + centre of mass inside the base of support + soft preferences. Pure TypeScript.
import type {BodyModel, Pose} from './types.ts';
import {fk, solveHipY} from './fk.ts';
import {ROM} from './common.ts';

export type Spec = {
  name: string;
  base: Pose;                                   // rig values (hipY is solved)
  free: (keyof Pose)[];                         // joints the solver may change
  anchor: {groups: string[]; y: number};        // hipY is set so the lowest point of these groups sits at y (0 = floor)
  eq?: {group: string; y: number}[];            // lowest point of group at y (soft, strong)
  near?: {a: string; b: string; w?: number; axis?: 'x' | 'xy'}[];  // point 0 of group a close to point 0 of group b ('x': same x only, e.g. shin vertical)
  bos?: string[];                               // CoM x must lie inside the x-range of these groups
  pref?: Partial<Record<keyof Pose, number>>;   // preferred rig values (soft)
  note?: string;
};

export const JOINT_ROM: [keyof Pose, keyof typeof ROM | 'lumbar'][] = [
  ['hipL', 'hip'], ['hipR', 'hip'], ['knL', 'knee'], ['knR', 'knee'], ['footL', 'foot'], ['footR', 'foot'],
  ['shL', 'sh'], ['shR', 'sh'], ['elL', 'el'], ['elR', 'el'], ['wrL', 'wr'], ['wrR', 'wr'], ['head', 'neck'],
];

// violation list in rig sign: [key, value, lo, hi]
export function romViolations(p: Pose): {key: string; v: number; lo: number; hi: number; over: number}[] {
  const out: {key: string; v: number; lo: number; hi: number; over: number}[] = [];
  const chk = (key: string, v: number, [lo, hi]: [number, number]) => {
    const over = v < lo ? lo - v : v > hi ? v - hi : 0;
    if (over > 0) out.push({key, v, lo, hi, over});
  };
  for (const [k, r] of JOINT_ROM) chk(k, p[k] as number, key2rom(r));
  chk('lumbar', p.torso - p.pelvis, ROM.lumbar);
  return out;
}
const key2rom = (r: string): [number, number] => (ROM as unknown as Record<string, [number, number]>)[r];

// deterministic PRNG (mulberry32)
function rng(seed: number) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export function nelderMead(f: (x: number[]) => number, x0: number[], step: number[], iters = 1500): number[] {
  const n = x0.length;
  let S = [x0.slice(), ...x0.map((_, i) => x0.map((v, j) => (j === i ? v + step[i] : v)))];
  let F = S.map(f);
  for (let it = 0; it < iters; it++) {
    const idx = F.map((_, i) => i).sort((a, b) => F[a] - F[b]);
    S = idx.map((i) => S[i]); F = idx.map((i) => F[i]);
    if (Math.abs(F[n] - F[0]) < 1e-10) break;
    const c = new Array(n).fill(0);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) c[j] += S[i][j] / n;
    const xr = c.map((v, j) => v + (v - S[n][j]));
    const fr = f(xr);
    if (fr < F[0]) {
      const xe = c.map((v, j) => v + 2 * (v - S[n][j]));
      const fe = f(xe);
      if (fe < fr) { S[n] = xe; F[n] = fe; } else { S[n] = xr; F[n] = fr; }
    } else if (fr < F[n - 1]) { S[n] = xr; F[n] = fr; }
    else {
      const inside = fr >= F[n];
      const xc = inside ? c.map((v, j) => v + 0.5 * (S[n][j] - v)) : c.map((v, j) => v + 0.5 * (xr[j] - v));
      const fc = f(xc);
      if (fc < (inside ? F[n] : fr)) { S[n] = xc; F[n] = fc; }
      else for (let i = 1; i <= n; i++) { S[i] = S[i].map((v, j) => S[0][j] + 0.5 * (v - S[0][j])); F[i] = f(S[i]); }
    }
  }
  return S[F.indexOf(Math.min(...F))];
}

export type Report = {name: string; cost: number; pose: Pose; rom: ReturnType<typeof romViolations>; eqErr: number; comMargin: number; sinkMax: number};

export function evalSpec(m: BodyModel, spec: Spec, x: number[]): {cost: number; pose: Pose; parts: Record<string, number>; rom: ReturnType<typeof romViolations>; comMargin: number; sinkMax: number; eqErr: number} {
  const p: Pose = {...spec.base};
  spec.free.forEach((k, i) => { (p as any)[k] = x[i]; });
  p.hipY = solveHipY(p, m.geo, spec.anchor.groups, spec.anchor.y);
  const sk = fk(p, m.geo, 0, m.mass, m.com);
  const parts: Record<string, number> = {};
  const rom = romViolations(p);
  parts.rom = 1000 * rom.reduce((s, r) => s + r.over * r.over, 0);
  let eqErr = 0;
  for (const e of spec.eq ?? []) { const ym = Math.max(...sk.groups[e.group].map((q) => q[1])); eqErr += (ym - e.y) ** 2; }
  parts.eq = 400 * eqErr;
  let near = 0;
  for (const n of spec.near ?? []) { const a = sk.groups[n.a][0], b = sk.groups[n.b][0]; near += (n.w ?? 1) * ((a[0] - b[0]) ** 2 + (n.axis === 'x' ? 0 : (a[1] - b[1]) ** 2)); }
  parts.near = 0.5 * near;
  // nothing below the floor (y > 0.5 is under the floor line)
  let sinkMax = 0;
  for (const [k, pts] of Object.entries(sk.groups)) { if (k === 'all') continue; for (const q of pts) if (q[1] > 0.5) { sinkMax = Math.max(sinkMax, q[1]); } }
  parts.sink = 300 * (sinkMax > 0 ? Object.values(sk.groups).flat().reduce((s, q) => s + (q[1] > 0.5 ? (q[1] - 0.5) ** 2 : 0), 0) : 0);
  // centre of mass over the base of support (x only, sagittal plane)
  let comMargin = Infinity;
  if (spec.bos && spec.bos.length) {
    const xs = spec.bos.flatMap((g) => sk.groups[g].map((q) => q[0]));
    const lo = Math.min(...xs), hi = Math.max(...xs);
    comMargin = Math.min(sk.com[0] - lo, hi - sk.com[0]);
    parts.com = 300 * (comMargin < 3 ? (3 - comMargin) ** 2 : 0);   // CoM at least 3 px inside the base
  }
  let pr = 0;
  for (const [k, v] of Object.entries(spec.pref ?? {})) pr += 0.05 * ((p as any)[k] - (v as number)) ** 2;
  parts.pref = pr;
  const cost = Object.values(parts).reduce((a, b) => a + b, 0);
  return {cost, pose: p, parts, rom, comMargin, sinkMax, eqErr};
}

export function solveSpec(m: BodyModel, spec: Spec, seed = 7): Report {
  const x0 = spec.free.map((k) => (spec.pref?.[k] ?? (spec.base as any)[k]) as number);
  if (!spec.free.length) { const e = evalSpec(m, spec, []); return {name: spec.name, cost: e.cost, pose: e.pose, rom: e.rom, eqErr: e.eqErr, comMargin: e.comMargin, sinkMax: e.sinkMax}; }
  const f = (x: number[]) => evalSpec(m, spec, x).cost;
  const R = rng(seed);
  let best: number[] = x0, bestF = f(x0);
  for (let r = 0; r < 4; r++) {
    const start = r === 0 ? x0 : x0.map((v) => v + (R() - 0.5) * 30);
    const step = spec.free.map(() => 8);
    const x = nelderMead(f, start, step, 1400);
    const fx = f(x);
    if (fx < bestF) { bestF = fx; best = x; }
  }
  const x = best.map((v) => Math.round(v * 2) / 2);
  const e = evalSpec(m, spec, x);
  return {name: spec.name, cost: e.cost, pose: e.pose, rom: e.rom, eqErr: e.eqErr, comMargin: e.comMargin, sinkMax: e.sinkMax};
}
