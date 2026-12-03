// Forward kinematics for the Leela rig, written to mirror Figure.tsx transform by transform (2026-11-21).
// Root = hip centre (ox, hipY). Root angle = rot + pelvis + 0.4 sway. Trunk angle = rot + torso + 1.4 sway.
// Legs hang from the root at x = +-legX (x scaled by depth). Arms hang from the trunk at x = +-shX, y = top + 18.
// Head: translate(4, headY) in the trunk frame, rotated by head, scaled by headScale. Foot outline per Figure.tsx Leg.
import type {Geo, Pose, Seg, V2} from './types.ts';
import {FOOT_COM, FOOT_OUT, RIG} from './common.ts';

const D = Math.PI / 180;
export const rot = (a: number, v: V2): V2 => { const r = a * D, c = Math.cos(r), s = Math.sin(r); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; };
export const add = (a: V2, b: V2): V2 => [a[0] + b[0], a[1] + b[1]];
export const lerp = (a: V2, b: V2, f: number): V2 => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];

export type LegSk = {H: V2; K: V2; A: V2; aThigh: number; aShank: number; aFoot: number; sole: V2[]};
export type ArmSk = {S: V2; E: V2; W: V2; tip: V2; aUp: number; aFore: number; aHand: number};
export type Part = {name: string; p: V2; m: number};
export type Skel = {
  O: V2; Ra: number; Ta: number;
  L: LegSk; R: LegSk; AL: ArmSk; AR: ArmSk;
  C: V2; hA: number; headPts: V2[]; torso: V2[]; seat: V2[];
  parts: Part[]; com: V2; mass: number;
  groups: Record<string, V2[]>;
};

export function fk(p: Pose, g: Geo, t = 0, mass?: Record<Seg, number>, com?: Record<Seg, number>): Skel {
  const sway = Math.sin(t / 45) * 1.2;
  const dz = p.depth ?? 1;
  const rr = p.rot ?? 0;
  const Ra = rr + p.pelvis + 0.4 * sway;
  const Ta = rr + p.torso + 1.4 * sway;
  const O: V2 = [p.ox ?? 0, p.hipY];
  const legX = g.legX * dz;
  const ls = p.ls ?? [1, 1, 1, 1];

  const leg = (sd: -1 | 1, hip: number, kn: number, foot: number, l1: number, l2: number): LegSk => {
    const H = add(O, rot(Ra, [sd * legX, 0]));
    const aT = Ra + hip;
    const K = add(H, rot(aT, [0, g.thigh * l1]));
    const aS = aT + kn;
    const A = add(K, rot(aS, [0, g.shank * l2 + RIG.ankleOff]));
    const aF = aS + foot;
    const sole = FOOT_OUT.map(([x, y]) => add(A, rot(aF, [x * g.footSX, y])));
    return {H, K, A, aThigh: aT, aShank: aS, aFoot: aF, sole};
  };
  const L = leg(-1, p.hipL, p.knL, p.footL, ls[0], ls[1]);
  const R = leg(1, p.hipR, p.knR, p.footR, ls[2], ls[3]);

  const arm = (sd: -1 | 1, sh: number, el: number, wr: number): ArmSk => {
    const S = add(O, rot(Ta, [sd * g.shX * dz, g.top + RIG.trunkShOff]));
    const aU = Ta + sh;
    const E = add(S, rot(aU, [0, g.upper]));
    const aF = aU + el;
    const W = add(E, rot(aF, [0, g.fore + RIG.wristOff]));
    const aH = aF + wr;
    const tip = add(W, rot(aH, [0, RIG.handLen * g.handS]));
    return {S, E, W, tip, aUp: aU, aFore: aF, aHand: aH};
  };
  const AL = arm(-1, p.shL, p.elL, p.wrL);
  const AR = arm(1, p.shR, p.elR, p.wrR);

  const hA = Ta + p.head + Math.sin(t / 40) * 1.2;
  const C = add(O, rot(Ta, [4, g.headY]));
  const hs = g.headScale;
  const headPts = [[0, RIG.crown], [0, RIG.chin], [-44, 0], [47, 0], [-30, -50], [30, -50]].map(([x, y]) => add(C, rot(hA, [x * hs, y * hs])));
  const torso = [[-g.hw * dz, -2], [g.hw * dz, -2], [-g.sh * dz, g.top + 18], [g.sh * dz, g.top + 18], [0, g.top - 4]].map((q) => add(O, rot(Ta, q as V2)));
  const seat = [[-0.45 * g.hw * dz, RIG.seatBone], [0.45 * g.hw * dz, RIG.seatBone]].map((q) => add(O, rot(Ra, q as V2)));

  // segment centres of mass (de Leva fractions), limbs counted once per side
  const M = mass, Cf = com;
  const parts: Part[] = [];
  if (M && Cf) {
    parts.push({name: 'head', p: C, m: M.head});
    parts.push({name: 'trunk', p: add(O, rot(Ta, [0, (g.top + 18) * Cf.trunk])), m: M.trunk});
    for (const [sd, a, l] of [[-1, AL, L], [1, AR, R]] as const) {
      parts.push({name: sd < 0 ? 'uarmL' : 'uarmR', p: lerp(a.S, a.E, Cf.uarm), m: M.uarm});
      parts.push({name: sd < 0 ? 'farmL' : 'farmR', p: lerp(a.E, a.W, Cf.farm), m: M.farm});
      parts.push({name: sd < 0 ? 'handL' : 'handR', p: lerp(a.W, a.tip, Cf.hand), m: M.hand});
      parts.push({name: sd < 0 ? 'thighL' : 'thighR', p: lerp(l.H, l.K, Cf.thigh), m: M.thigh});
      parts.push({name: sd < 0 ? 'shankL' : 'shankR', p: lerp(l.K, l.A, Cf.shank), m: M.shank});
      parts.push({name: sd < 0 ? 'footL' : 'footR', p: add(l.A, rot(l.aFoot, [FOOT_COM[0] * g.footSX, FOOT_COM[1]])), m: M.foot});
    }
  }
  const mass1 = parts.reduce((s, q) => s + q.m, 0);
  const com1: V2 = mass1 > 0 ? [parts.reduce((s, q) => s + q.m * q.p[0], 0) / mass1, parts.reduce((s, q) => s + q.m * q.p[1], 0) / mass1] : [0, 0];

  const groups: Record<string, V2[]> = {
    soleL: L.sole, soleR: R.sole,
    ankleL: [L.A], ankleR: [R.A], kneeL: [L.K], kneeR: [R.K],
    seat, handL: [AL.W, AL.tip], handR: [AR.W, AR.tip], elbowL: [AL.E], elbowR: [AR.E],
    head: headPts, torso,
  };
  groups.all = Object.values(groups).flat();
  return {O, Ra, Ta, L, R, AL, AR, C, hA, headPts, torso, seat, parts, com: com1, mass: mass1, groups};
}

// Hip height that puts the lowest point of the named groups on `y` (0 = floor, -seatH = chair seat top).
export function solveHipY(p: Pose, g: Geo, groupNames: string[], y = 0, t = 0): number {
  const sk = fk({...p, hipY: 0}, g, t);
  const ymax = Math.max(...groupNames.flatMap((n) => sk.groups[n].map((q) => q[1])));
  return y - ymax;
}
