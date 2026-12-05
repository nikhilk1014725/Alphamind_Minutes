// Gait cycles for PHASE B (2026-11-21): walk (male, female), slow royal walk, run. Pure TypeScript.
// Keyframes are anatomical degrees from the owner brief (Univ. Missouri Normal Gait, Wikipedia lower-limb walking pattern):
//   walk: hip about 30 flexed at heel strike, extends 10-15 just before toe-off (30-50% of the cycle); knee 10-15 at 15%,
//   near straight at heel-off, peak 60-65 in early swing; ankle near neutral at heel strike, 10-20 plantarflexion at push-off;
//   stance 60%, swing 40%. Run: flight phase, knee swing to about 90-100, trunk lean 5-10, arms bent about 90.
// Foot lock: the stance foot's heel is pinned to the floor; the body (ox) moves over it. The hip is solved from the feet.
import type {BodyModel, Pose} from './types.ts';
import {fk} from './fk.ts';

export type GaitKind = 'walk' | 'slowRoyal' | 'run';

// piecewise cosine interpolation over keys [phase, value], phase in [0, 1]
function curve(keys: [number, number][], ph: number): number {
  const p = ((ph % 1) + 1) % 1;
  for (let i = 0; i < keys.length - 1; i++) {
    const [p0, v0] = keys[i], [p1, v1] = keys[i + 1];
    if (p >= p0 && p <= p1) { const f = (p - p0) / (p1 - p0); return v0 + (v1 - v0) * (1 - Math.cos(Math.PI * f)) / 2; }
  }
  return keys[keys.length - 1][1];
}

export function gaitKeys(m: BodyModel, kind: GaitKind) {
  const g = m.gait;
  if (kind === 'run') {
    return {
      hip: [[0, 30], [0.1, 18], [0.2, 0], [0.3, -16], [0.5, -24], [0.6, -8], [0.7, 16], [0.85, 30], [1, 30]] as [number, number][],
      knee: [[0, 25], [0.1, 30], [0.2, 28], [0.3, 25], [0.4, 85], [0.5, 100], [0.6, 95], [0.75, 70], [0.9, 40], [1, 25]] as [number, number][],
      foot: [[0, 0], [0.2, 0], [0.28, 25], [0.36, -20], [0.5, -30], [0.7, -5], [0.9, 5], [1, 0]] as [number, number][],
      stance: (p: number): 'L' | 'R' | 'flight' => (p < 0.3 ? 'L' : p >= 0.5 && p < 0.8 ? 'R' : 'flight'),
      armK: 0.8, elbow: 90, pelvisAmp: 4, lean: 8, cycle: 0.8,
    };
  }
  const hs = kind === 'slowRoyal' ? 22 : g.hipHS, ext = kind === 'slowRoyal' ? 6 : g.hipExt;
  const kmax = kind === 'slowRoyal' ? 40 : g.kneeMax;
  return {
    hip: [[0, hs], [0.12, hs * 0.7], [0.3, (hs - ext) / 2 - 2], [0.5, -ext], [0.6, -ext * 0.85], [0.75, hs * 0.45], [0.9, hs * 0.95], [1, hs]] as [number, number][],
    // knee at heel strike 12: shank tilt = hip - knee = 18 (dorsiflexion 18 with a flat foot, inside the 20 limit)
    knee: [[0, 12], [0.12, 16], [0.22, 12], [0.35, 6], [0.45, 4], [0.6, 8], [0.7, kmax], [0.8, kmax * 0.8], [0.92, 20], [1, 12]] as [number, number][],
    foot: [[0, 0], [0.15, 0], [0.45, 0], [0.55, 10], [0.62, 18], [0.7, -6], [0.82, -12], [0.92, -4], [1, 0]] as [number, number][],
    stance: (p: number): 'L' | 'R' | 'flight' => (p < 0.5 ? 'L' : 'R'),
    armK: kind === 'slowRoyal' ? g.armAmp * 0.5 : g.armAmp, elbow: kind === 'slowRoyal' ? 12 : g.elbow,
    pelvisAmp: kind === 'slowRoyal' ? 1.5 : g.pelvisAmp, lean: kind === 'slowRoyal' ? 6 : g.lean,
    cycle: kind === 'slowRoyal' ? 1.8 : g.cycle,
  };
}

// Angles of one frame (phase p in [0,1)), before the foot lock. Returns the rig pose with hipY = 0, ox = 0.
export function gaitAngles(m: BodyModel, kind: GaitKind, p: number): Pose {
  const k = gaitKeys(m, kind);
  const phL = p, phR = (p + 0.5) % 1;
  const hipFL = curve(k.hip, phL), hipFR = curve(k.hip, phR);
  const knL = curve(k.knee, phL), knR = curve(k.knee, phR);
  const ftL = curve(k.foot, phL), ftR = curve(k.foot, phR);
  const pelvis = k.pelvisAmp * Math.sin(4 * Math.PI * p);
  const torso = k.lean - 0.3 * pelvis;
  // rig: hip = -flexion; foot is relative to the shank, so foot = wanted absolute angle - (pelvis + hip + knee)
  const hipL = -hipFL, hipR = -hipFR;
  const footL = ftL - (pelvis + hipL + knL), footR = ftR - (pelvis + hipR + knR);
  return {
    hipY: 0, pelvis, torso, head: -2 - 0.5 * k.lean, hipL, knL, footL, hipR, knR, footR,
    shL: -k.armK * hipFR, elL: -k.elbow, shR: -k.armK * hipFL, elR: -k.elbow, handL: 'relax', handR: 'relax', wrL: 0, wrR: 0, ox: 0,
  };
}

// Two-bone IK (rig frame): hip H, ankle pivot A, thigh L1, shank L2. Knee points forward (+x). Returns rig-frame absolute angles.
export function ik2(H: [number, number], A: [number, number], L1: number, L2: number): {thighAbs: number; shankAbs: number} | null {
  const dx = A[0] - H[0], dy = A[1] - H[1];
  const D = Math.hypot(dx, dy);
  if (D > L1 + L2 - 1e-6 || D < Math.abs(L1 - L2) + 1e-6) return null;
  const base = Math.atan2(-dx, dy) * 180 / Math.PI;            // thigh absolute angle that points at A
  const gam = Math.acos((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D)) * 180 / Math.PI;
  const c1 = base + gam, c2 = base - gam;
  const kneeX = (t: number) => H[0] - L1 * Math.sin(t * Math.PI / 180);
  const thighAbs = kneeX(c1) > kneeX(c2) ? c1 : c2;             // the knee that sits further forward
  const K: [number, number] = [H[0] - L1 * Math.sin(thighAbs * Math.PI / 180), H[1] + L1 * Math.cos(thighAbs * Math.PI / 180)];
  const shankAbs = Math.atan2(-(A[0] - K[0]), A[1] - K[1]) * 180 / Math.PI;
  return {thighAbs, shankAbs};
}

// A full cycle (frames), locked to the floor. Every stance foot is pinned flat at the spot it landed (heel anchor on the
// floor). The most recent heel strike is the 'front' foot: its keyframe leg sets the body (ox) and the hip height. A
// trailing stance foot (double support) is solved by two-bone IK from the hip to its anchor, so it does not slide.
// Swing legs follow the keyframes. Push-off roll is not modelled (the stance foot stays flat until toe-off).
// Two cycles are generated and the second is returned, so the anchors are settled.
export function gaitCycle(m: BodyModel, kind: GaitKind, frames: number): Pose[] {
  const k = gaitKeys(m, kind);
  const N = frames;
  const stanceFrac = kind === 'run' ? 0.3 : 0.6;
  const out: Pose[] = [];
  const g = m.geo;
  const isStance = (sd: 'L' | 'R', p: number) => {
    const ph = sd === 'L' ? p : (p + 0.5) % 1;
    if (kind === 'run') return sd === 'L' ? p < 0.3 : (p >= 0.5 && p < 0.8);
    return ph < stanceFrac;
  };
  // flat stance foot: absolute foot angle 0 (rig foot = -(root + hip + knee)). Swing feet keep their keyframe angle.
  const flatOne = (a: Pose, sd: 'L' | 'R'): Pose => (sd === 'L' ? {...a, footL: -(a.pelvis + a.hipL + a.knL)} : {...a, footR: -(a.pelvis + a.hipR + a.knR)});
  let Ox = 0, front: 'L' | 'R' | null = null;
  const anchor: {L: number; R: number} = {L: 0, R: 0};
  let prev = {L: false, R: false};
  for (let c = 0; c < 2; c++) for (let i = 0; i < N; i++) {
    const p = i / N;
    const a = gaitAngles(m, kind, p);
    const st = {L: isStance('L', p), R: isStance('R', p)};
    const flight = !st.L && !st.R;
    const heelLocal = (sd: 'L' | 'R') => fk({...flatOne(flatOne(a, 'L'), 'R'), ox: 0, hipY: 0}, g)[sd].sole[2][0];
    for (const sd of ['L', 'R'] as const) if (st[sd] && !prev[sd]) { anchor[sd] = Ox + heelLocal(sd); front = sd; }
    if (flight) {
      // run flight: the body keeps its position (the next stance re-anchors it)
    } else if (front && st[front]) {
      Ox = anchor[front] - heelLocal(front);
    } else {
      const other: 'L' | 'R' = front === 'L' ? 'R' : 'L';
      if (st[other]) { front = other; Ox = anchor[other] - heelLocal(other); }
    }
    let pose: Pose = {...a, ox: Ox, hipY: 0};
    // swing foot (in a single-support frame): keyframe angle, clamped to the ankle limits
    if (!flight) {
      const sw: 'L' | 'R' = st.L ? 'R' : 'L';
      if (sw === 'L') pose.footL = Math.min(45, Math.max(-20, a.footL)); else pose.footR = Math.min(45, Math.max(-20, a.footR));
    }
    if (!flight) {
      const fr: 'L' | 'R' = front && st[front] ? front : (st.L ? 'L' : 'R');
      const tr: 'L' | 'R' = fr === 'L' ? 'R' : 'L';
      pose = flatOne(pose, fr);
      pose.hipY = -Math.max(...fk({...pose, hipY: 0}, g)[fr].sole.map((q) => q[1]));
      if (st[tr]) {
        // trailing stance foot: two-bone IK from its hip to the ankle that keeps the heel on its anchor (foot flat)
        const sk1 = fk(pose, g);
        const H = tr === 'L' ? sk1.L.H : sk1.R.H;
        const heelW: [number, number] = [anchor[tr], 0];
        const Aank: [number, number] = [heelW[0] + 7 * g.footSX, heelW[1] - 17];
        const L1 = g.thigh, L2 = g.shank + 4;
        const dx = Aank[0] - H[0], dy = Aank[1] - H[1];
        const D = Math.hypot(dx, dy), maxD = L1 + L2 - 0.5;
        if (D > maxD) { Aank[0] = H[0] + dx * maxD / D; Aank[1] = H[1] + dy * maxD / D; }   // out of reach: clamp (shows as slip)
        const ik = ik2(H, Aank, L1, L2);
        if (ik) {
          const hip = ik.thighAbs - sk1.Ra, kn = ik.shankAbs - ik.thighAbs;
          if (tr === 'L') { pose.hipL = hip; pose.knL = kn; } else { pose.hipR = hip; pose.knR = kn; }
          pose = flatOne(pose, tr);
        }
      }
    } else {
      // flight: both feet swing. Their foot angle relative to the shank is the keyframe clamped to the ankle limits.
      pose.footL = Math.min(45, Math.max(-20, a.footL)); pose.footR = Math.min(45, Math.max(-20, a.footR));
      const sk = fk({...pose, hipY: 0}, g);
      pose.hipY = -Math.max(...sk.L.sole.map((q) => q[1]), ...sk.R.sole.map((q) => q[1]));
      const bump = (p >= 0.3 && p < 0.5) ? Math.sin(Math.PI * (p - 0.3) / 0.2) : (p >= 0.8) ? Math.sin(Math.PI * (p - 0.8) / 0.2) : 0;
      pose.hipY -= 40 * bump;
    }
    prev = st;
    if (c === 1) out.push(pose);
  }
  return out;
}
