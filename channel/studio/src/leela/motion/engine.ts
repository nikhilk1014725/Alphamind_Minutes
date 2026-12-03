// Leela motion engine (2026-11-21, owner: "purana 2D hi rakho, body physics aur dynamic karo, body movements ki video banao").
// Works on the ORIGINAL rig (old proportions: anatomy/common.ts OLD_MALE / OLD_FEMALE). Pure TypeScript, deterministic.
//
// What it adds on top of the hand-made poses:
//   1. Ground solve: every frame the lowest body point that may touch the floor sits exactly on it (no floating, no sinking).
//   2. Anchor lock: a chosen point (heel, seat, hip, hand) keeps its x while the body changes pose (no sliding feet).
//   3. Easing: smootherstep between keys, optional overshoot ("back") on arrival, optional anticipation (small dip first).
//   4. Follow-through: head and forearms lag behind fast trunk / upper-arm turns and settle with a damped spring.
//   5. Gait: walk / run cycles with a pinned stance foot (anatomy/gait.ts), looped across the stage.
import type {PoseData} from '../Figure';
import {pose as rigPose, type PoseName} from '../Figure';
import type {Geo, Pose, V2} from '../anatomy/types';
import {fk} from '../anatomy/fk';
import {OLD_MALE, OLD_FEMALE} from '../anatomy/common';
import {MALE} from '../anatomy/male';
import {FEMALE} from '../anatomy/female';
import {gaitCycle, type GaitKind} from '../anatomy/gait';

export const OLDM = {...MALE, geo: OLD_MALE};
export const OLDF = {...FEMALE, geo: OLD_FEMALE};

const NUM = ['hipY', 'pelvis', 'torso', 'head', 'hipL', 'knL', 'footL', 'hipR', 'knR', 'footR', 'shL', 'elL', 'shR', 'elR', 'wrL', 'wrR'] as const;
type NumKey = (typeof NUM)[number];

export type Ease = 'smooth' | 'back' | 'linear' | 'in' | 'out';
export const ease = (e: Ease, u0: number, k = 1.2): number => {
  const u = Math.min(1, Math.max(0, u0));
  switch (e) {
    case 'linear': return u;
    case 'in': return u * u * u;
    case 'out': return 1 - Math.pow(1 - u, 3);
    case 'back': { const c = k, c3 = c + 1; return 1 + c3 * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); }
    default: return u * u * u * (u * (u * 6 - 15) + 10);
  }
};

export const P = (name: PoseName | PoseData, over: Partial<PoseData> = {}): PoseData => ({...(typeof name === 'string' ? rigPose(name) : name), ...over});

export const mix = (a: PoseData, b: PoseData, u: number): PoseData => {
  const o: PoseData = {...a};
  for (const k of NUM) (o as Record<NumKey, number>)[k] = a[k] + (b[k] - a[k]) * u;
  o.rot = (a.rot ?? 0) + ((b.rot ?? 0) - (a.rot ?? 0)) * u;
  o.ox = (a.ox ?? 0) + ((b.ox ?? 0) - (a.ox ?? 0)) * u;
  const la = a.ls ?? [1, 1, 1, 1], lb = b.ls ?? [1, 1, 1, 1];
  o.ls = [0, 1, 2, 3].map((i) => la[i] + (lb[i] - la[i]) * u) as [number, number, number, number];
  o.cloth = (a.cloth ?? 1) + ((b.cloth ?? 1) - (a.cloth ?? 1)) * u;
  o.handL = u < 0.5 ? a.handL : b.handL;
  o.handR = u < 0.5 ? a.handR : b.handR;
  o.fan = u < 0.5 ? a.fan : b.fan;
  if (o.rot === 0 && a.rot === undefined && b.rot === undefined) delete o.rot;
  return o;
};

// ---------------------------------------------------------------- points on the body (world, rig px, +y down, floor y = 0)
export type Pt = 'heelL' | 'heelR' | 'toeL' | 'toeR' | 'seat' | 'hip' | 'handL' | 'handR' | 'head' | 'kneeL' | 'kneeR';
const pointOf = (sk: ReturnType<typeof fk>, pt: Pt): V2 => {
  switch (pt) {
    case 'heelL': return sk.L.sole[2];
    case 'heelR': return sk.R.sole[2];
    case 'toeL': return sk.L.sole[3];
    case 'toeR': return sk.R.sole[3];
    case 'seat': return [(sk.seat[0][0] + sk.seat[1][0]) / 2, (sk.seat[0][1] + sk.seat[1][1]) / 2];
    case 'hip': return sk.O;
    case 'handL': return sk.AL.tip;
    case 'handR': return sk.AR.tip;
    case 'kneeL': return sk.L.K;
    case 'kneeR': return sk.R.K;
    default: return sk.C;
  }
};

// groups that may touch the floor; hands only when the pose leans on them
export type Ground = {floor?: number; groups?: string[]; seatY?: number};
const DEFAULT_GROUPS = ['soleL', 'soleR', 'seat', 'kneeL', 'kneeR', 'ankleL', 'ankleR', 'head', 'torso'];
// poses that lean on the hands (cobra, down dog, child pose, hands-and-knees)
export const WITH_HANDS: Ground = {groups: [...DEFAULT_GROUPS, 'handL', 'handR', 'elbowL', 'elbowR']};

// hipY so the lowest allowed point sits on the floor; for chair poses the seat sits on seatY instead (feet then reach the floor by design)
export const groundPose = (p: PoseData, geo: Geo, g: Ground = {}, t = 0): PoseData => {
  const floor = g.floor ?? 0;
  const sk = fk({...(p as Pose), hipY: 0, ox: p.ox ?? 0}, geo, t);
  if (g.seatY !== undefined) {
    const seatLow = Math.max(...sk.seat.map((q) => q[1]));
    const feetLow = Math.max(...sk.L.sole.map((q) => q[1]), ...sk.R.sole.map((q) => q[1]));
    // sit on the seat unless the feet would go through the floor (then stand on the feet)
    const hy = Math.min(g.seatY - seatLow, floor - feetLow);
    return {...p, hipY: hy};
  }
  const names = g.groups ?? DEFAULT_GROUPS;
  const ymax = Math.max(...names.flatMap((n) => sk.groups[n]?.map((q) => q[1]) ?? []));
  return {...p, hipY: floor - ymax};
};

// shift ox so that `pt` lands at world x = `x`
export const anchorX = (p: PoseData, geo: Geo, pt: Pt, x: number, t = 0): PoseData => {
  const sk = fk({...(p as Pose), ox: 0}, geo, t);
  return {...p, ox: x - pointOf(sk, pt)[0]};
};
export const worldPt = (p: PoseData, geo: Geo, pt: Pt, t = 0): V2 => pointOf(fk(p as Pose, geo, t), pt);

// ---------------------------------------------------------------- timeline
// A key = a pose to reach at frame `at`. Between keys the pose eases; the ground and the anchor are solved every frame.
export type Key = {
  at: number;            // frame where this pose is reached
  p: PoseData;           // target pose (hipY / ox are solved, the values here are ignored)
  ease?: Ease;           // ease used to arrive at this key
  back?: number;         // overshoot strength for ease 'back'
  ground?: Ground;       // how this key touches the ground (used for the whole move into it)
  lock?: Pt;             // point kept in place during the move into this key
  x?: number;            // world x of the lock point at this key (default: where it was at the previous key)
  mirror?: boolean;      // facing left at this key (the turn happens during the move in)
};
export type Seg = {kind: 'keys'; keys: Key[]} | {kind: 'gait'; from: number; to: number; gait: GaitKind; x0: number; dir?: 1 | -1; cycle?: number};

export type Frame = {p: PoseData; face: number; g?: Ground; gait?: boolean}; // face: +1 right, -1 left, in between = mid-turn (x scale); g = ground rule; gait = foot-locked cycle

// gait cache: one cycle per (sex, kind, length)
const gaitCache = new Map<string, Pose[]>();
export const gaitFrames = (sex: 'm' | 'f', kind: GaitKind, n: number): Pose[] => {
  const key = `${sex}|${kind}|${n}`;
  let c = gaitCache.get(key);
  if (!c) { c = gaitCycle(sex === 'm' ? OLDM : OLDF, kind, n); gaitCache.set(key, c); }
  return c;
};

// Solve a key-frame track into one pose per frame (no spring yet).
export const solveKeys = (keys: Key[], geo: Geo, from: number, to: number): Frame[] => {
  // resolve every key's own grounded, anchored pose first (so the next move knows where the anchor was)
  const solved: {p: PoseData; face: number}[] = [];
  keys.forEach((k, i) => {
    let p = groundPose(k.p, geo, k.ground);
    const prev = solved[i - 1];
    const face = k.mirror ? -1 : 1;
    if (k.lock) {
      const x = k.x ?? (prev ? prev.face * worldPt(prev.p, geo, k.lock)[0] : 0) * face;
      p = anchorX(p, geo, k.lock, x);
    } else if (k.x !== undefined) {
      p = {...p, ox: k.x * face};   // k.x is a world x; local ox = world x * facing
    } else if (prev) {
      p = {...p, ox: (prev.p.ox ?? 0) * prev.face * face};
    }
    solved.push({p, face});
  });
  const out: Frame[] = [];
  for (let f = from; f <= to; f++) {
    let i = keys.findIndex((k) => k.at >= f);
    if (i < 0) i = keys.length - 1;
    if (i === 0 || f >= keys[keys.length - 1].at) { const j = i === 0 ? 0 : keys.length - 1, s = solved[j]; out.push({p: s.p, face: s.face, g: keys[j].ground}); continue; }
    const a = keys[i - 1], b = keys[i], sa = solved[i - 1], sb = solved[i];
    const u = (f - a.at) / Math.max(1, b.at - a.at);
    const e = ease(b.ease ?? 'smooth', u, b.back ?? 1.2);
    let p = mix(sa.p, sb.p, e);
    p = groundPose(p, geo, b.ground ?? a.ground);
    const face = sa.face + (sb.face - sa.face) * ease('smooth', u);
    if (b.lock) {
      // the lock point glides from where it was to where it must end (usually the same spot)
      const xa = sa.face * worldPt(sa.p, geo, b.lock)[0];
      const xb = sb.face * worldPt(sb.p, geo, b.lock)[0];
      const fs = Math.sign(face) || 1;
      p = anchorX(p, geo, b.lock, (xa + (xb - xa) * e) * fs);
    } else {
      const fs = Math.sign(face) || 1;
      p = {...p, ox: ((sa.face * (sa.p.ox ?? 0)) + ((sb.face * (sb.p.ox ?? 0)) - (sa.face * (sa.p.ox ?? 0))) * e) * fs};
    }
    out.push({p, face, g: b.ground ?? a.ground});
  }
  return out;
};

export const solveGait = (sex: 'm' | 'f', g: Extract<Seg, {kind: 'gait'}>): Frame[] => {
  const n = g.cycle ?? (g.gait === 'run' ? 22 : g.gait === 'slowRoyal' ? 54 : 34);
  const cyc = gaitFrames(sex, g.gait, n);
  // stride length: x travelled by the body over one full cycle
  const geo = sex === 'm' ? OLD_MALE : OLD_FEMALE;
  void geo;
  const stride = (cyc[n - 1].ox ?? 0) - (cyc[0].ox ?? 0) + ((cyc[n - 1].ox ?? 0) - (cyc[n - 2].ox ?? 0));
  const dir = g.dir ?? 1;
  const out: Frame[] = [];
  for (let f = g.from; f <= g.to; f++) {
    const k = f - g.from, c = Math.floor(k / n), i = k % n;
    const q = cyc[i];
    const ox = g.x0 + dir * (((q.ox ?? 0) - (cyc[0].ox ?? 0)) + c * stride);
    out.push({p: {...(q as PoseData), ox: dir * ox}, face: dir, gait: true});
  }
  return out;
};

// ---------------------------------------------------------------- follow-through (secondary motion)
// Head lags the trunk, forearms lag the upper arms: a damped spring on the relative angle, driven by the parent's speed.
export const followThrough = (frames: Frame[], k = 0.35, damp = 0.78): Frame[] => {
  const pairs: [NumKey, NumKey][] = [['torso', 'head'], ['shL', 'elL'], ['shR', 'elR']];
  const off: Record<string, number> = {}, vel: Record<string, number> = {};
  return frames.map((fr, i) => {
    if (i === 0) return fr;
    const prev = frames[i - 1].p, p = {...fr.p};
    for (const [par, ch] of pairs) {
      const dv = (p[par] - prev[par]) + (par === 'torso' ? ((p.rot ?? 0) - (prev.rot ?? 0)) : 0);
      vel[ch] = ((vel[ch] ?? 0) - dv * k - (off[ch] ?? 0) * 0.18) * damp;
      off[ch] = (off[ch] ?? 0) + vel[ch];
      const lim = ch === 'head' ? 9 : 14;
      off[ch] = Math.max(-lim, Math.min(lim, off[ch]));
      p[ch] = p[ch] + off[ch];
    }
    return {...fr, p};
  });
};

// ---------------------------------------------------------------- whole program
export const buildTrack = (segs: Seg[], sex: 'm' | 'f', total: number): Frame[] => {
  const geo = sex === 'm' ? OLD_MALE : OLD_FEMALE;
  const frames: Frame[] = new Array(total);
  for (const s of segs) {
    const part = s.kind === 'gait' ? solveGait(sex, s) : solveKeys(s.keys, geo, s.keys[0].at, s.keys[s.keys.length - 1].at);
    const start = s.kind === 'gait' ? s.from : s.keys[0].at;
    part.forEach((fr, i) => { if (start + i < total) frames[start + i] = fr; });
  }
  // fill gaps by holding the last frame
  for (let i = 0; i < total; i++) if (!frames[i]) frames[i] = frames[i - 1] ?? {p: P('stand'), face: 1};
  // follow-through can push a lagging head or hand into the floor: lift the body back so nothing sinks
  return followThrough(frames).map((fr) => {
    if (fr.gait) return fr;
    const groups = [...(fr.g?.groups ?? DEFAULT_GROUPS)];
    const sk = fk(fr.p as Pose, geo);
    const ymax = Math.max(...groups.flatMap((n) => sk.groups[n]?.map((q) => q[1]) ?? []));
    const floor = fr.g?.floor ?? 0;
    return ymax > floor ? {...fr, p: {...fr.p, hipY: fr.p.hipY - (ymax - floor)}} : fr;
  });
};
