// Physics audit core (2026-11-21). Pure TypeScript. Re-measures every pose from its joint angles (never trusts the solver):
//  rom       joint angles vs the model limits (rig sign), with the clamp value
//  ground    the named points sit on the floor (0) or the seat height, within tol px. Float = gap above, sink = below
//  noSink    no body point below the floor (y > tol)
//  bos       centre of mass (sagittal x) inside the base of support (x range of the named groups)
//  com       centre of mass position and total mass check
// Sequences: foot slip per frame for grounded feet (single and double support), and ease at pose changes.
// Status: PASS / WARN / FAIL / NA. Rig px tolerance tol = 4 (about 0.7 % of stature).
import type {BodyModel, Geo, Pose, V2} from './types.ts';
import {fk, type Skel} from './fk.ts';
import {romViolations} from './solve.ts';
import {smooth, track, speeds, NUM_KEYS} from './motion.ts';

export type Status = 'PASS' | 'WARN' | 'FAIL' | 'NA';
export type Check = {id: string; status: Status; value: string; note?: string};
export type Support = {ground: {g: string | string[]; y: number}[]; bos?: string[]; lying?: boolean; seatY?: number};   // g may be a union of groups (e.g. both hands)
export const TOL = 4;

const worst = (s: Status[]): Status => (s.includes('FAIL') ? 'FAIL' : s.includes('WARN') ? 'WARN' : s.every((x) => x === 'NA') ? 'NA' : 'PASS');
export function ptsOf(sk: Skel, g: string): V2[] {
  if (g === 'soles') return [...sk.groups.soleL, ...sk.groups.soleR];
  return sk.groups[g] ?? [];
}

export function auditPose(m: BodyModel, geo: Geo, pose: Pose, sup: Support, t = 0): {checks: Check[]; status: Status; sk: Skel} {
  const sk = fk(pose, geo, t, m.mass, m.com);
  const checks: Check[] = [];

  // 1. joint limits
  // knee past 135 or foot past its limit is allowed only when that shin is foreshortened (ls < 1: it turns out of the side plane, as in sitCross / padmasana): WARN, not FAIL
  const fore = (key: string) => (pose.ls ? (key.endsWith('L') ? pose.ls[1] : pose.ls[3]) : 1);   // shank scale of that leg
  const v = romViolations(pose);
  const kneeFore = v.filter((r) => (r.key === 'knL' || r.key === 'knR' || r.key === 'footL' || r.key === 'footR') && fore(r.key) < 1);
  const hard = v.filter((r) => !kneeFore.includes(r));
  const over = Math.max(0, ...hard.map((r) => r.over));
  const st: Status = over <= 1 && !kneeFore.length ? 'PASS' : over <= 1 ? 'WARN' : over <= 5 ? 'WARN' : 'FAIL';
  checks.push({
    id: 'rom', status: st,
    value: v.length ? v.map((r) => `${r.key} ${r.v.toFixed(1)} (lim ${r.lo}..${r.hi})`).join('; ') : 'all joints within limits',
    note: (hard.length ? 'clamp to: ' + hard.map((r) => `${r.key} ${r.v > r.hi ? r.hi : r.lo}`).join(', ') : '') + (kneeFore.length ? ' | knee past limit on a foreshortened shin (ls<1): allowed, 3D-projected' : '') || undefined,
  });

  // 2. ground contacts (named groups: lowest point at y)
  const gs: Status[] = []; const gv: string[] = [];
  for (const {g, y} of sup.ground) {
    const names = Array.isArray(g) ? g : [g];
    const label = names.join('+');
    const pts = names.flatMap((n) => ptsOf(sk, n));
    const ymax = Math.max(...pts.map((q) => q[1]));
    const gap = ymax - y;                 // > 0 = below the line (sink), < 0 = above (float)
    const s: Status = Math.abs(gap) <= TOL ? 'PASS' : 'FAIL';
    gs.push(s);
    gv.push(`${label} ${Math.abs(gap) <= TOL ? 'on' : gap < 0 ? 'FLOATS ' + (-gap).toFixed(1) + ' px above' : 'SINKS ' + gap.toFixed(1) + ' px into'} y=${y}`);
  }
  if (sup.ground.length) checks.push({id: 'ground', status: worst(gs), value: gv.join('; ')});
  else checks.push({id: 'ground', status: 'NA', value: 'no contact declared'});

  // 3. nothing below the floor (every point except 'all')
  let deepest = -Infinity, where = '';
  for (const [k, pts] of Object.entries(sk.groups)) { if (k === 'all') continue; for (const q of pts) if (q[1] > deepest) { deepest = q[1]; where = k; } }
  checks.push({id: 'noSink', status: deepest <= TOL ? 'PASS' : 'FAIL', value: deepest <= TOL ? 'nothing below the floor' : `${where} is ${(deepest).toFixed(1)} px under the floor`});

  // 4. centre of mass over the base of support
  if (sup.bos && sup.bos.length && !sup.lying) {
    const xs = sup.bos.flatMap((g) => ptsOf(sk, g).map((q) => q[0]));
    const lo = Math.min(...xs), hi = Math.max(...xs);
    const margin = Math.min(sk.com[0] - lo, hi - sk.com[0]);
    checks.push({id: 'bos', status: margin >= 0 ? 'PASS' : margin >= -5 ? 'WARN' : 'FAIL',
      value: `CoM x ${sk.com[0].toFixed(1)} in [${lo.toFixed(1)}, ${hi.toFixed(1)}] margin ${margin.toFixed(1)} px`});
  } else checks.push({id: 'bos', status: 'NA', value: sup.lying ? 'lying: body is its own base' : 'no base declared'});
  checks.push({id: 'com', status: Math.abs(sk.mass - 1) < 1e-3 ? 'PASS' : 'WARN', value: `CoM (${sk.com[0].toFixed(1)}, ${sk.com[1].toFixed(1)}) rel. hip; mass ${sk.mass.toFixed(3)}`});

  return {checks, status: worst(checks.map((c) => c.status)), sk};
}

// Foot slip over a sequence (frames). Heel of a grounded foot must not move in its own stance.
export function auditSequence(m: BodyModel, geo: Geo, frames: Pose[]): {checks: Check[]; status: Status; single: number; double: number; airFrames: number} {
  const sks = frames.map((p) => fk(p, geo, 0, m.mass, m.com));
  let single = 0, double = 0, air = 0;
  const grounded = (sk: Skel, side: 'L' | 'R') => Math.max(...(side === 'L' ? sk.L.sole : sk.R.sole).map((q) => q[1])) >= -TOL / 2;
  for (let i = 0; i + 1 < sks.length; i++) {   // no wrap: a gait cycle translates the body, so last -> first is not a slip
    const a = sks[i], b = sks[i + 1];
    const gl = grounded(a, 'L') && grounded(b, 'L'), gr = grounded(a, 'R') && grounded(b, 'R');
    const dl = Math.abs(b.L.sole[2][0] - a.L.sole[2][0]), dr = Math.abs(b.R.sole[2][0] - a.R.sole[2][0]);
    if (gl && gr) double = Math.max(double, dl, dr);
    else if (gl) single = Math.max(single, dl);
    else if (gr) single = Math.max(single, dr);
    else air++;
  }
  const checks: Check[] = [
    {id: 'slipSingle', status: single <= 0.5 ? 'PASS' : single <= 2 ? 'WARN' : 'FAIL', value: `max foot slip, one foot on the floor: ${single.toFixed(2)} px/frame`},
    {id: 'slipDouble', status: double <= 2 ? 'PASS' : double <= 6 ? 'WARN' : 'FAIL', value: `max foot slip, both feet on the floor: ${double.toFixed(2)} px/frame`},
    {id: 'airborne', status: 'NA', value: `${air} frames with no foot on the floor`},
  ];
  return {checks, status: worst(checks.map((c) => c.status)), single, double, airFrames: air};
}

// Ease at a pose change: speed must start and end near zero (smootherstep). Overshoot is reported, not failed.
export function auditEase(from: Pose, to: Pose, n = 30, overshoot?: number): {checks: Check[]; status: Status} {
  const tr = track(from, to, n, overshoot ? {overshoot} : undefined);
  const keys = NUM_KEYS.filter((k) => k !== 'hipY' && k !== 'ox');
  let worstRatio = 0, which = '';
  let maxOver = 0;
  for (const k of keys) {
    const sp = speeds(tr, k);
    const peak = Math.max(...sp, 1e-9);
    const r = Math.max(sp[0], sp[sp.length - 1]) / peak;
    if (r > worstRatio) { worstRatio = r; which = k; }
    const delta = Math.abs(((to as any)[k] ?? 0) - ((from as any)[k] ?? 0));
    if (delta > 5) {
      const vals = tr.map((p) => (p as any)[k] as number);
      const tgt = (to as any)[k] as number;
      const beyond = vals.map((x) => ((tgt - (from as any)[k]) * (x - (from as any)[k]) > 0 ? Math.abs(x - tgt) : 0));
      maxOver = Math.max(maxOver, beyond.length ? Math.max(...beyond) / delta : 0);
    }
  }
  const st: Status = worstRatio <= 0.15 ? 'PASS' : worstRatio <= 0.35 ? 'WARN' : 'FAIL';
  return {status: st, checks: [{id: 'ease', status: st, value: `start/end speed ${(worstRatio * 100).toFixed(0)} % of peak (${which})`,
    note: overshoot ? `overshoot ${(maxOver * 100).toFixed(1)} % of the move` : undefined}]};
}

// Limb proportions of a preset vs the model (per stature). Within 5 % = PASS, within 15 % = WARN.
export function limbCheck(m: BodyModel, geo: Geo): Check[] {
  const s = m.geo.stature / geo.stature;
  const cmp = (id: string, rig: number, model: number) => {
    const r = rig * s / model;
    const d = Math.abs(r - 1);
    return {id, status: (d <= 0.05 ? 'PASS' : d <= 0.15 ? 'WARN' : 'FAIL') as Status, value: `${id}: rig ${(rig * s).toFixed(1)} vs model ${model.toFixed(1)} px (x${r.toFixed(2)})`};
  };
  const hipW = geo.hw * 2, shW = geo.sh * 2;
  return [
    cmp('thigh', geo.thigh, m.geo.thigh),
    cmp('shank (knee to ankle pivot)', geo.shank + 4, m.geo.shank + 4),
    cmp('upper arm', geo.upper, m.geo.upper),
    cmp('forearm', geo.fore + 2, m.geo.fore + 2),
    cmp('foot length', 50 * geo.footSX, 50 * m.geo.footSX),
    cmp('head height', 120 * geo.headScale, 120 * m.geo.headScale),
    {id: 'shoulder:hip width', status: 'NA' as Status, value: `rig ${(shW / hipW).toFixed(2)} vs model ${(m.geo.sh * 2 / (m.geo.hw * 2)).toFixed(2)} (male 1.36, female 1.11)`},
  ];
}
