// Body-physics math for the Vibhishana mace sample (2026-11-18). Pure TypeScript, no React, no imports,
// so the same code runs in the Remotion composition and in the audit script (node, type-stripping).
// Geometry copied from Figure.tsx (body 'male', s = 1). Rig frame: x = facing direction, y DOWN, rotate(a) = clockwise.
// Limbs hang along +y, so a NEGATIVE hip/shoulder value swings the limb forward.

export type Hand = 'relax' | 'open' | 'fist' | 'point' | 'flat';
export type Pose = {
  pelvis: number; torso: number; head: number;
  hipL: number; knL: number; footL: number; hipR: number; knR: number; footR: number;
  shL: number; elL: number; shR: number; elR: number; wrL: number; wrR: number;
};
export const JOINTS: (keyof Pose)[] = ['pelvis', 'torso', 'head', 'hipL', 'knL', 'footL', 'hipR', 'knR', 'footR', 'shL', 'elL', 'shR', 'elR', 'wrL', 'wrR'];

// ---- geometry (Figure.tsx)
export const LEG_X = 19, L_THIGH = 124, L_SHANK = 126, L_ANKLE = L_SHANK + 4; // knee -> ankle pivot is L2 + 4
export const TORSO_TOP = -168, SH_X = 56, SH_Y = -150, HEAD_C: [number, number] = [4, -238];
export const L_UARM = 94, L_FARM = 88, L_WRIST = 90, GRIP = 14; // forearm pivot -> wrist = L2 + 2; grip pivot 14 past the wrist
export const GROUND_Y = 3; // rig y of the ground (sole = ankle + 17 sits on it)
export const MACE = {mass: 3, up: 137}; // mace CoM 137 above the grip pivot (70% ball at 172 up, 30% shaft at 55 up), 3% of body mass
// foot outline vertices in the ankle frame (from the foot path in Figure.tsx)
export const FOOT_PTS: [number, number][] = [[-7, 17], [30, 17], [32.6, 14.9], [33.5, 12.5]]; // heel, ball, two points on the rounded toe (quadratic 30,17 -> 37,13 -> 30,7)
export const GRIP_TOL = 6; // a foot vertex within 6 rig units of the ground counts as ground contact

type V = [number, number];
const R = (a: number, v: V): V => { const r = (a * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; };
const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1]];
const sc = (a: V, k: number): V => [a[0] * k, a[1] * k];

export type Skel = {
  O: V; thp: number; tht: number;
  HL: V; HR: V; KL: V; KR: V; AL: V; AR: V; aL: number; aR: number; // knees, ankles, foot absolute angles
  SL: V; SR: V; EL: V; ER: V; WL: V; WR: V; GL: V; GR: V;
  neck: V; head: V; headAbs: number;
  footL: V[]; footR: V[]; // outline vertices (heel, ball, toe tip), world rig frame
  absThighL: number; absThighR: number; absShankL: number; absShankR: number;
};

// t = frame number: the same idle sway Figure.tsx adds (torso +1.4 x sway, pelvis +0.4 x sway)
export function swayOf(t: number) { return Math.sin(t / 45) * 1.2; }

export function fk(p: Pose, ox: number, hipY: number, t: number): Skel {
  const sway = swayOf(t);
  const O: V = [ox, hipY];
  const thp = p.pelvis + sway * 0.4;
  const tht = p.torso + 1.4 * sway; // torso group = pelvis + (torso - pelvis + sway) + 0.4 sway
  const leg = (x: number, hip: number, kn: number, foot: number) => {
    const H = add(O, R(thp, [x, 0]));
    const a1 = thp + hip, a2 = a1 + kn;
    const K = add(H, R(a1, [0, L_THIGH]));
    const A = add(K, R(a2, [0, L_ANKLE]));
    const af = a2 + foot;
    return {H, K, A, af, a1, a2, pts: FOOT_PTS.map((q) => add(A, R(af, q as V)))};
  };
  const l = leg(-LEG_X, p.hipL, p.knL, p.footL), r = leg(LEG_X, p.hipR, p.knR, p.footR);
  const arm = (side: number, sh: number, el: number, wr: number) => {
    const S = add(O, R(tht, [side * SH_X, SH_Y]));
    const a1 = tht + sh, a2 = a1 + el, a3 = a2 + wr;
    const E = add(S, R(a1, [0, L_UARM]));
    const W = add(E, R(a2, [0, L_WRIST]));
    const G = add(W, R(a3, [0, GRIP]));
    return {S, E, W, G};
  };
  const aL = arm(-1, p.shL, p.elL, p.wrL), aR = arm(1, p.shR, p.elR, p.wrR);
  return {
    O, thp, tht,
    HL: l.H, HR: r.H, KL: l.K, KR: r.K, AL: l.A, AR: r.A, aL: l.af, aR: r.af,
    SL: aL.S, SR: aR.S, EL: aL.E, ER: aR.E, WL: aL.W, WR: aR.W, GL: aL.G, GR: aR.G,
    neck: add(O, R(tht, [0, TORSO_TOP])), head: add(O, R(tht, HEAD_C)), headAbs: tht + p.head,
    footL: l.pts, footR: r.pts,
    absThighL: l.a1, absThighR: r.a1, absShankL: l.a2, absShankR: r.a2,
  };
}

const mid = (a: V, b: V, f = 0.5): V => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];

// Segment masses: skill ratios (head 8, trunk 50, upper arms 5, forearms+hands 4, thighs 20, shanks+feet 13), paired groups split per side,
// plus the mace as 3 extra units (total 103). Segment CoM: head centre, trunk mid hip->neck, limb mid, forearm+hand 72 from elbow, shank+foot 55% of 130.
export function com(s: Skel, maceTilt: number): {x: number; y: number; total: number} {
  const parts: [number, V][] = [];
  parts.push([8, s.head]);
  parts.push([50, mid(s.O, s.neck)]);
  parts.push([2.5, mid(s.SL, s.EL)], [2.5, mid(s.SR, s.ER)]);
  const fore = (E: V, W: V): V => mid(E, W, 72 / 90);
  parts.push([2, fore(s.EL, s.WL)], [2, fore(s.ER, s.WR)]);
  parts.push([10, mid(s.HL, s.KL)], [10, mid(s.HR, s.KR)]);
  parts.push([6.5, mid(s.KL, s.AL, 0.55)], [6.5, mid(s.KR, s.AR, 0.55)]);
  parts.push([MACE.mass, add(s.GR, R(maceTilt, [0, -MACE.up]))]);
  let m = 0, x = 0, y = 0;
  for (const [w, p] of parts) { m += w; x += w * p[0]; y += w * p[1]; }
  return {x: x / m, y: y / m, total: m};
}

// ---------------------------------------------------------------- ground / base of support
export type Ground = {
  hipY: number; ox: number;
  gapL: number; gapR: number;          // height of each foot's lowest vertex above the ground (0 = touching)
  bos: [number, number] | null;        // x-extent of the contact vertices of grounded feet (rig x, after ox)
  groundedL: boolean; groundedR: boolean;
  minLowPart: number;                  // lowest clearance of knees / elbows / wrists / mace butt above the ground (negative = through the floor)
};

// Solve hipY so the LOWEST foot vertex touches the ground; solve ox so the rear foot's ball vertex stays at world x = anchorX.
export function ground(p: Pose, t: number, anchorX: number): Ground & {s: Skel} {
  const s0 = fk(p, 0, 0, t);
  const lowL = Math.max(...s0.footL.map((q) => q[1])), lowR = Math.max(...s0.footR.map((q) => q[1]));
  const hipY = GROUND_Y - Math.max(lowL, lowR);
  const ox = anchorX - s0.footL[1][0]; // footL[1] = rear ball vertex
  const s = fk(p, ox, hipY, t);
  const gap = (pts: V[]) => GROUND_Y - Math.max(...pts.map((q) => q[1]));
  const gapL = gap(s.footL), gapR = gap(s.footR);
  const gL = gapL <= 4, gR = gapR <= 4;
  const xs: number[] = [];
  if (gL) for (const q of s.footL) if (GROUND_Y - q[1] <= GRIP_TOL) xs.push(q[0]);
  if (gR) for (const q of s.footR) if (GROUND_Y - q[1] <= GRIP_TOL) xs.push(q[0]);
  const bos: [number, number] | null = xs.length ? [Math.min(...xs), Math.max(...xs)] : null;
  const maceButt = add(s.GR, R(swayOf(t) * 0.4, [0, 30]));
  const lows = [s.KL, s.KR, s.EL, s.ER, s.WL, s.WR, s.GR, maceButt, s.head];
  const minLowPart = Math.min(...lows.map((q) => GROUND_Y - q[1]));
  return {hipY, ox, gapL, gapR, bos, groundedL: gL, groundedR: gR, minLowPart, s};
}

// ---------------------------------------------------------------- anatomical joint limits (skill rule 1), rig value -> anatomical angle
export type Lim = {name: string; key: string; lo: number; hi: number; val: (p: Pose) => number; label: string};
// val() is the signed anatomical angle: positive = the first-named motion (flexion / dorsiflexion ...)
export const LIMITS: Lim[] = [
  {name: 'Neck', key: 'head', lo: -45, hi: 45, val: (p) => p.head, label: 'flexion + / extension - (skill 0-45 each)'},
  {name: 'Lumbar+thoracic', key: 'torso', lo: -20, hi: 50, val: (p) => p.torso - p.pelvis, label: 'flexion + / extension - (skill flex 0-50, ext 0-20)'},
  {name: 'R shoulder (mace arm)', key: 'shR', lo: -45, hi: 180, val: (p) => -p.shR, label: 'flexion + / extension - (skill flex 0-180, ext 0-45)'},
  {name: 'L shoulder', key: 'shL', lo: -45, hi: 180, val: (p) => -p.shL, label: 'flexion + / extension -'},
  {name: 'R elbow', key: 'elR', lo: -5, hi: 145, val: (p) => -p.elR, label: 'flexion (skill 0-145, no hyperext past -5)'},
  {name: 'L elbow', key: 'elL', lo: -5, hi: 145, val: (p) => -p.elL, label: 'flexion'},
  {name: 'R hip (front)', key: 'hipR', lo: -20, hi: 120, val: (p) => -p.hipR, label: 'flexion + / extension - vs pelvis (skill flex 0-120, ext 0-20)'},
  {name: 'L hip (back)', key: 'hipL', lo: -20, hi: 120, val: (p) => -p.hipL, label: 'flexion + / extension - vs pelvis'},
  {name: 'R knee', key: 'knR', lo: -5, hi: 135, val: (p) => p.knR, label: 'flexion (skill 0-135, no hyperext past -5)'},
  {name: 'L knee', key: 'knL', lo: -5, hi: 135, val: (p) => p.knL, label: 'flexion'},
  {name: 'R ankle', key: 'footR', lo: -20, hi: 45, val: (p) => p.footR, label: 'plantarflexion + / dorsiflexion - (skill plantar 0-45, dorsi 0-20)'},
  {name: 'L ankle', key: 'footL', lo: -20, hi: 45, val: (p) => p.footL, label: 'plantarflexion + / dorsiflexion -'},
];
export const WRIST_LIM = 60; // not in the skill; sanity only

export function limitCheck(p: Pose): {name: string; val: number; lo: number; hi: number; ok: boolean; margin: number}[] {
  const rows = LIMITS.map((l) => { const v = l.val(p); return {name: l.name, val: v, lo: l.lo, hi: l.hi, ok: v >= l.lo - 1e-6 && v <= l.hi + 1e-6, margin: Math.min(v - l.lo, l.hi - v)}; });
  return rows;
}
// scapular rhythm: shoulder flexion above 90 needs clavicle/scapula help (rig has no scapula): flag it
export const SHOULDER_RHYTHM_MAX = 90;

// ================================================================ keyframes for the 'Vibhishana took up his mace' sample
// Time zero = voice.wav 179.10 s. Lines (local seconds): 05.01 0.339-2.054, 05.02 2.59-5.037, 05.03 5.61-9.972; clip length 10.6 s.
export const FPS = 30;
export const CLIP_SEC = 10.6;
export const CLIP_FRAMES = Math.round(CLIP_SEC * FPS); // 318
export type Key = {id: string; t: number; p: Pose; note: string; via?: Pose[]; anchor: number};
// Both feet always touch the floor (static balance stays valid on every frame), so a foot may glide along it (puppet-theatre style);
// the audit reports how far. `anchor` = world x of the rear (left) foot ball vertex, in rig units. Leg angles of K0, K1, K4 and of
// the `via` poses come from two-bone IK onto planted ankles (design script, see audit file), then rounded to 0.1 deg.
// `via` = extra poses between this key and the next, evenly spaced in the eased progress s, joined piecewise-linearly in joint space.
const K0: Pose = {pelvis: -2, torso: 3, head: -2, hipL: -4.2, knL: 16.1, footL: -9.9, hipR: -6, knR: 10.7, footR: -2.7, shL: 10, elL: -14, shR: -12, elR: -20, wrL: 0, wrR: 0};
const K1: Pose = {pelvis: -3, torso: 26, head: -20, hipL: -36.5, knL: 79.9, footL: -4.4, hipR: -42.7, knR: 62.6, footR: -16.9, shL: 20, elL: -30, shR: -50, elR: -40, wrL: 0, wrR: 0};
// K2 = pose 'lungeMace' from Figure.tsx, rear knee trimmed 49 -> 46 so the rear toe really touches the floor (see audit)
const K2: Pose = {pelvis: -3, torso: 8, head: -6, hipL: 14, knL: 46, footL: 12, hipR: -45, knR: 54, footR: -6, shL: 18, elL: -40, shR: -88, elR: -92, wrL: 0, wrR: 0};
const K3: Pose = {...K2, torso: 2, head: 8, shR: -84, elR: -90, shL: 14, elL: -34};
const K4: Pose = {pelvis: -3, torso: 2, head: 10, hipL: -0.5, knL: 61.6, footL: 10.9, hipR: -44.8, knR: 40.4, footR: 7.4, shL: 10, elL: -26, shR: -76, elR: -72, wrL: 0, wrR: 0};
const VIA01: Pose[] = [{pelvis: -2.3, torso: 10.7, head: -8, hipL: -20.4, knL: 48.6, footL: -13.9, hipR: -23.1, knR: 38.2, footR: -12.8, shL: 13.3, elL: -19.3, shR: -24.7, elR: -26.7, wrL: 0, wrR: 0}, {pelvis: -2.7, torso: 18.3, head: -14, hipL: -29.4, knL: 66.4, footL: -10.4, hipR: -33.7, knR: 52.3, footR: -16, shL: 16.7, elL: -24.7, shR: -37.3, elR: -33.3, wrL: 0, wrR: 0}];
const VIA12: Pose[] = [{pelvis: -3, torso: 21.5, head: -16.5, hipL: -26.3, knL: 78.3, footL: -4.7, hipR: -43.4, knR: 60.6, footR: -14.2, shL: 19.5, elL: -32.5, shR: -59.5, elR: -53, wrL: 0, wrR: 0}, {pelvis: -3, torso: 17, head: -13, hipL: -14.5, knL: 72.4, footL: -2.4, hipR: -43.9, knR: 58.3, footR: -11.4, shL: 19, elL: -35, shR: -69, elR: -66, wrL: 0, wrR: 0}, {pelvis: -3, torso: 12.5, head: -9.5, hipL: -1.1, knL: 61.8, footL: 3.1, hipR: -44.3, knR: 55.8, footR: -8.6, shL: 18.5, elL: -37.5, shR: -78.5, elR: -79, wrL: 0, wrR: 0}];
export const ANCHOR_LUNGE = -70; // rear ball glides 70 back while the front foot glides forward (the stance widens)
export const KEYS: Key[] = [
  {id: 'K0', t: 0.0, p: K0, anchor: 0, note: 'stand, mace held loosely at the side'},
  {id: 'K0h', t: 0.25, p: K0, anchor: 0, note: 'hold', via: VIA01},
  {id: 'K1', t: 1.0, p: K1, anchor: 0, note: 'crouch, reach and grip; hips back over the rear foot'},
  {id: 'K1h', t: 1.15, p: K1, anchor: 0, note: 'hold', via: VIA12},
  {id: 'K2', t: 2.05, p: K2, anchor: ANCHOR_LUNGE, note: 'lungeMace, end of 05.01'},
  {id: 'K2h', t: 2.4, p: K2, anchor: ANCHOR_LUNGE, note: 'hold'},
  {id: 'K3', t: 3.1, p: K3, anchor: ANCHOR_LUNGE, note: '05.02: lunge softens, torso upright, head bowed, sad'},
  {id: 'K3h', t: 5.2, p: K3, anchor: ANCHOR_LUNGE, note: 'hold'},
  {id: 'K4', t: 6.0, p: K4, anchor: ANCHOR_LUNGE, note: '05.03: mace lowered, weight back over both feet'},
  {id: 'K4h', t: CLIP_SEC, p: K4, anchor: ANCHOR_LUNGE, note: 'hold'},
];
export const easeInOut = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
const lerpPose = (a: Pose, b: Pose, u: number): Pose => { const o: any = {}; for (const j of JOINTS) o[j] = a[j] + (b[j] - a[j]) * u; return o as Pose; };
export function poseAt(t: number): {pose: Pose; anchor: number} {
  if (t <= KEYS[0].t) return {pose: {...KEYS[0].p}, anchor: KEYS[0].anchor};
  for (let i = 0; i < KEYS.length - 1; i++) {
    const a = KEYS[i], b = KEYS[i + 1];
    if (t <= b.t) {
      const s = b.t === a.t ? 1 : easeInOut((t - a.t) / (b.t - a.t));
      const chain = [a.p, ...(a.via ?? []), b.p];
      const x = s * (chain.length - 1), i0 = Math.min(chain.length - 2, Math.floor(x));
      return {pose: lerpPose(chain[i0], chain[i0 + 1], x - i0), anchor: a.anchor + (b.anchor - a.anchor) * s};
    }
  }
  const l = KEYS[KEYS.length - 1];
  return {pose: {...l.p}, anchor: l.anchor};
}
// discrete things: hands, mood, tear (not interpolated)
export const handRAt = (t: number): Hand => (t < 0.8 ? 'relax' : 'fist');
export const handLAt = (t: number): Hand => (t < 1.2 ? 'relax' : 'open');
export const moodAt = (t: number): 'calm' | 'sad' => (t < 2.5 ? 'calm' : 'sad');
export const tearAt = (t: number) => Math.max(0, Math.min(1, (t - 2.7) / 1.8)) * 0.6;
export const talkAt = (t: number) => (t >= 5.61 && t <= 9.972 ? 1 : 0);

export type FrameEval = {
  f: number; t: number; pose: Pose; anchor: number; hipY: number; ox: number;
  com: {x: number; y: number}; comX: number; bos: [number, number] | null; margin: number | null;
  gapL: number; gapR: number; groundedL: boolean; groundedR: boolean; minLowPart: number;
  limits: ReturnType<typeof limitCheck>; wristOk: boolean; shoulderOver90: boolean;
  skel: Skel;
};
export function evalFrame(f: number): FrameEval {
  const t = f / FPS;
  const {pose, anchor} = poseAt(t);
  const g = ground(pose, f, anchor);
  const c = com(g.s, swayOf(f) * 0.4);
  const margin = g.bos ? Math.min(c.x - g.bos[0], g.bos[1] - c.x) : null;
  const lim = limitCheck(pose);
  return {
    f, t, pose, anchor, hipY: g.hipY, ox: g.ox, com: {x: c.x, y: c.y}, comX: c.x, bos: g.bos, margin,
    gapL: g.gapL, gapR: g.gapR, groundedL: g.groundedL, groundedR: g.groundedR, minLowPart: g.minLowPart,
    limits: lim, wristOk: Math.abs(pose.wrL) <= WRIST_LIM && Math.abs(pose.wrR) <= WRIST_LIM,
    shoulderOver90: -pose.shR > SHOULDER_RHYTHM_MAX || -pose.shL > SHOULDER_RHYTHM_MAX, skel: g.s,
  };
}
