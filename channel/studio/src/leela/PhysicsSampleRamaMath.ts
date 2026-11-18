// Body-physics math for the Rama seated sample (2026-11-18). Pure TypeScript, no React, no imports: the same code
// renders the composition and runs the audit (node type-stripping). Geometry copied from Figure.tsx (body 'male', s = 1).
// Rig frame: x = facing direction, y DOWN, rotate(a) = clockwise; limbs hang along +y, so a NEGATIVE hip/shoulder swings the limb forward.
// Rama: sitCross (sukhasana). The legs are built in 3D (x forward, y up, z toward the viewer), checked there (true hip flexion /
// abduction, knee flexion, support polygon in x-z) and DRAWN in a 3/4 view (legs yawed VIEW deg, torso stays side view) through
// the rig's optional leg foreshortening `ls`. Design script: characters/drafts/rama/rama-legs-design.ts.
export type Hand = 'relax' | 'open' | 'fist' | 'point' | 'flat';
export type Pose = {
  pelvis: number; torso: number; head: number;
  hipL: number; knL: number; footL: number; hipR: number; knR: number; footR: number;
  shL: number; elL: number; shR: number; elR: number; wrL: number; wrR: number;
};
export const JOINTS: (keyof Pose)[] = ['pelvis', 'torso', 'head', 'hipL', 'knL', 'footL', 'hipR', 'knR', 'footR', 'shL', 'elL', 'shR', 'elR', 'wrL', 'wrR'];
export const FPS = 30;
export const CLIP_SEC = 7.7; // voice.wav 247.10 .. 254.80
export const CLIP_FRAMES = Math.round(CLIP_SEC * FPS); // 231

// ---- geometry (Figure.tsx)
export const LEG_X = 19, L_THIGH = 124, L_SHANK = 126, ANK = 4; // knee -> ankle pivot = L_SHANK * ls + 4
export const TORSO_TOP = -168, SH_X = 56, SH_Y = -150, HEAD_C: [number, number] = [4, -238];
export const L_UARM = 94, L_FARM = 88, WRIST_D = L_FARM + 2, GRIP = 14;
export const FOOT_PTS: [number, number][] = [[-7, 17], [30, 17], [32.6, 14.9], [33.5, 12.5]];
type V = [number, number];
const R = (a: number, v: V): V => { const r = (a * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; };
const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1]];
const mid = (a: V, b: V, f = 0.5): V => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
export const swayOf = (t: number) => Math.sin(t / 45) * 1.2; // t = frame number, same idle sway Figure.tsx adds (torso +1.4 sway, pelvis +0.4 sway)

export type Skel = {
  O: V; thp: number; tht: number; HL: V; HR: V; KL: V; KR: V; AL: V; AR: V; aL: number; aR: number;
  SL: V; SR: V; EL: V; ER: V; WL: V; WR: V; GL: V; GR: V; neck: V; head: V; headAbs: number; footL: V[]; footR: V[];
};
export function fk(p: Pose, ls: [number, number, number, number], ox: number, hipY: number, t: number): Skel {
  const sway = swayOf(t), O: V = [ox, hipY];
  const thp = p.pelvis + sway * 0.4, tht = p.torso + 1.4 * sway;
  const leg = (x: number, hip: number, kn: number, foot: number, l1: number, l2: number) => {
    const H = add(O, R(thp, [x, 0])), a1 = thp + hip, a2 = a1 + kn;
    const K = add(H, R(a1, [0, L_THIGH * l1])), A = add(K, R(a2, [0, L_SHANK * l2 + ANK])), af = a2 + foot;
    return {H, K, A, af, pts: FOOT_PTS.map((q) => add(A, R(af, q))) };
  };
  const l = leg(-LEG_X, p.hipL, p.knL, p.footL, ls[0], ls[1]), r = leg(LEG_X, p.hipR, p.knR, p.footR, ls[2], ls[3]);
  const arm = (side: number, sh: number, el: number, wr: number) => {
    const S = add(O, R(tht, [side * SH_X, SH_Y])), a1 = tht + sh, a2 = a1 + el, a3 = a2 + wr;
    const E = add(S, R(a1, [0, L_UARM])), W = add(E, R(a2, [0, WRIST_D])), G = add(W, R(a3, [0, GRIP]));
    return {S, E, W, G};
  };
  const aL = arm(-1, p.shL, p.elL, p.wrL), aR = arm(1, p.shR, p.elR, p.wrR);
  return {O, thp, tht, HL: l.H, HR: r.H, KL: l.K, KR: r.K, AL: l.A, AR: r.A, aL: l.af, aR: r.af, SL: aL.S, SR: aR.S, EL: aL.E, ER: aR.E,
    WL: aL.W, WR: aR.W, GL: aL.G, GR: aR.G, neck: add(O, R(tht, [0, TORSO_TOP])), head: add(O, R(tht, HEAD_C)), headAbs: tht + p.head, footL: l.pts, footR: r.pts};
}

// numeric two-bone arm IK (design helper, not used while rendering): search shoulder / elbow rig values that put the wrist on `target`
export function armIK(tht: number, side: number, ox: number, hipY: number, target: V, pick: 'low' | 'back' = 'back'): {sh: number; el: number; err: number} {
  const S = add([ox, hipY], R(tht, [side * SH_X, SH_Y]));
  let best = {sh: 0, el: 0, err: 1e9, elbowX: 0};
  for (let sh = -120; sh <= 70; sh += 0.25) for (let el = -145; el <= 0; el += 0.25) {
    const a1 = tht + sh, E = add(S, R(a1, [0, L_UARM])), W = add(E, R(a1 + el, [0, WRIST_D]));
    const err = Math.hypot(W[0] - target[0], W[1] - target[1]);
    const score = err + (pick === 'back' ? -E[0] * 0.002 : 0);
    if (score < best.err - 1e-9) best = {sh, el, err: score, elbowX: E[0]};
  }
  const a1 = tht + best.sh, E = add(S, R(a1, [0, L_UARM])), W = add(E, R(a1 + best.el, [0, WRIST_D]));
  return {sh: best.sh, el: best.el, err: Math.hypot(W[0] - target[0], W[1] - target[1])};
}

// ================================================================ legs of Rama in 3D (sukhasana)
export type V3 = [number, number, number];
const d2r = Math.PI / 180, r2d = 180 / Math.PI;
export const SEAT_H = 22; // hip joint height above the floor (thigh underside on it)
export const DESIGN = {yaw: 24, pitchNear: 22, pitchFar: 0, axNear: 80, axFar: 82, htNear: 36, htFar: 17, view: 5};
export type Leg3 = {hip: V3; knee: V3; ankle: V3; hipFlex: number; hipAbd: number; kneeFlex: number; rigHip: number; rigKn: number; ls1: number; ls2: number};
function leg3(side: 1 | -1, yaw: number, pitch: number, ax: number, ah: number): Leg3 {
  const hip: V3 = [0, SEAT_H, side * LEG_X];
  const dir: V3 = [Math.cos(yaw * d2r) * Math.cos(pitch * d2r), Math.sin(pitch * d2r), side * Math.sin(yaw * d2r) * Math.cos(pitch * d2r)];
  const knee: V3 = [hip[0] + L_THIGH * dir[0], hip[1] + L_THIGH * dir[1], hip[2] + L_THIGH * dir[2]];
  const SH = L_SHANK + ANK, dx = ax - knee[0], dy = ah - knee[1];
  const ankle: V3 = [ax, ah, knee[2] - side * Math.sqrt(Math.max(0, SH * SH - dx * dx - dy * dy))];
  const th: V3 = [knee[0] - hip[0], knee[1] - hip[1], knee[2] - hip[2]], sh: V3 = [ankle[0] - knee[0], ankle[1] - knee[1], ankle[2] - knee[2]];
  const dot = th[0] * sh[0] + th[1] * sh[1] + th[2] * sh[2];
  const kneeFlex = Math.acos(dot / (Math.hypot(...th) * Math.hypot(...sh))) * r2d;
  const view = DESIGN.view * d2r;
  const proj = (v: V3) => { const x = v[0] * Math.cos(view) + v[2] * Math.sin(view); return {a: Math.atan2(-x, -v[1]) * r2d, l: Math.hypot(x, v[1])}; };
  const pt = proj(th), ps = proj(sh);
  return {hip, knee, ankle, hipFlex: Math.atan2(th[0], -th[1]) * r2d, hipAbd: Math.asin(Math.abs(th[2]) / L_THIGH) * r2d, kneeFlex,
    rigHip: pt.a, rigKn: ps.a - pt.a, ls1: pt.l / L_THIGH, ls2: ps.l / SH};
}
export const NEAR = leg3(1, DESIGN.yaw, DESIGN.pitchNear, DESIGN.axNear, DESIGN.htNear); // hipR, drawn in front
export const FAR = leg3(-1, DESIGN.yaw, DESIGN.pitchFar, DESIGN.axFar, DESIGN.htFar);                   // hipL, drawn behind
export const LS: [number, number, number, number] = [FAR.ls1, FAR.ls2, NEAR.ls1, NEAR.ls2];
// Tucked feet lie flat on the floor / the other shin, toes pointing forward (absolute angle 0): rig foot value = minus the projected shin angle.
// The true ankle angle is computed in 3D: neutral = foot at 90 deg to the shank, plantarflexion + / dorsiflexion -.
export const FOOT_R = -(NEAR.rigHip + NEAR.rigKn), FOOT_L = -(FAR.rigHip + FAR.rigKn);
function ankle3(L: Leg3): number {
  const u: V3 = [L.ankle[0] - L.knee[0], L.ankle[1] - L.knee[1], L.ankle[2] - L.knee[2]], n = Math.hypot(...u);
  return 90 - Math.acos(u[0] / n) * r2d; // foot direction f = (1, 0, 0)
}
export const ANKLE3 = {near: ankle3(NEAR), far: ankle3(FAR)};

// ================================================================ 2D ground contact (Hanuman, side view only, all limbs in the plane)
export const GROUND_Y = 0;     // rig y of the floor for both characters (sitCross: thigh underside = hip y + 22 = 0)
export const KNEE_R = 16, ANKLE_R = 11, TOL = 8; // limb half-width under a knee / ankle; a contact point within TOL of the floor counts as touching
export type Contact = {name: string; p: V};
export function candidates(s: Skel): Contact[] {
  const dn = (q: V, r: number): V => [q[0], q[1] + r];
  return [
    ...s.footL.map((q, i) => ({name: 'footL' + i, p: q})), ...s.footR.map((q, i) => ({name: 'footR' + i, p: q})),
    {name: 'kneeL', p: dn(s.KL, KNEE_R)}, {name: 'kneeR', p: dn(s.KR, KNEE_R)},
    {name: 'ankleL', p: dn(s.AL, ANKLE_R)}, {name: 'ankleR', p: dn(s.AR, ANKLE_R)},
  ];
}
// solve hipY so the lowest candidate rests on the floor; ox puts the rear (left) knee x at anchorX
export function ground2D(p: Pose, ls: [number, number, number, number], t: number, anchorX?: number) {
  const s0 = fk(p, ls, 0, 0, t);
  const low = Math.max(...candidates(s0).map((c) => c.p[1]));
  const hipY = GROUND_Y - low, ox = anchorX === undefined ? 0 : anchorX - s0.KL[0];
  const s = fk(p, ls, ox, hipY, t);
  const cs = candidates(s).map((c) => ({...c, gap: GROUND_Y - c.p[1]}));
  const touching = cs.filter((c) => c.gap <= TOL);
  const xs = touching.map((c) => c.p[0]);
  return {hipY, ox, s, gaps: cs, bos: xs.length ? ([Math.min(...xs), Math.max(...xs)] as [number, number]) : null};
}

// ================================================================ centre of mass (skill ratios: head 8, trunk 50, upper arms 5, forearms+hands 4, thighs 20, shanks+feet 13)
const W = {head: 8, trunk: 50, uarm: 2.5, farm: 2, thigh: 10, shank: 6.5};
export type P3 = [number, number, number]; // x forward, y down, z toward the viewer
function upperParts(s: Skel, zArm: number): [number, P3][] {
  const p3 = (q: V, z = 0): P3 => [q[0], q[1], z];
  const fore = (E: V, Wr: V): V => mid(E, Wr, 72 / 90);
  return [[W.head, p3(s.head)], [W.trunk, p3(mid(s.O, s.neck))],
    [W.uarm, p3(mid(s.SL, s.EL), -zArm)], [W.uarm, p3(mid(s.SR, s.ER), zArm)],
    [W.farm, p3(fore(s.EL, s.WL), -zArm)], [W.farm, p3(fore(s.ER, s.WR), zArm)]];
}
export function com3(parts: [number, P3][]): P3 {
  let m = 0, x = 0, y = 0, z = 0;
  for (const [w, p] of parts) { m += w; x += w * p[0]; y += w * p[1]; z += w * p[2]; }
  return [x / m, y / m, z / m];
}
// Rama: legs from the 3D design (static), upper body from the side-view skeleton, arms offset +-ARM_Z in depth
export const ARM_Z = 22;
export function ramaCom(s: Skel): P3 {
  const ox = s.O[0], hy = s.O[1];
  const q = (v: V3, f = 0): P3 => [ox + v[0], hy + SEAT_H - v[1], v[2]]; // leg point -> (x, y down, z)
  const lerp3 = (a: V3, b: V3, f: number): V3 => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
  const parts: [number, P3][] = upperParts(s, ARM_Z);
  for (const L of [NEAR, FAR]) {
    parts.push([W.thigh, q(lerp3(L.hip, L.knee, 0.5))]);
    parts.push([W.shank, q(lerp3(L.knee, L.ankle, 0.55))]);
  }
  return com3(parts);
}
// support polygon of Rama on the floor in x-z (relative to the pelvis origin x): sitting bones + every other low point within TOL of the floor
export function ramaSupport(ox: number): {pts: [number, number][]; hull: [number, number][]} {
  const pts: [number, number][] = [[-12, -LEG_X], [6, -LEG_X], [-12, LEG_X], [6, LEG_X]];
  for (const L of [NEAR, FAR]) {
    if (L.knee[1] - KNEE_R <= TOL) pts.push([L.knee[0], L.knee[2]]);   // knee underside touches
    if (L.ankle[1] - ANKLE_R <= TOL) pts.push([L.ankle[0], L.ankle[2]]); // ankle / foot touches
  }
  const P = pts.map((p) => [p[0] + ox, p[1]] as [number, number]);
  return {pts: P, hull: hull2(P)};
}
function hull2(P: [number, number][]): [number, number][] {
  const p = [...P].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o: [number, number], a: [number, number], b: [number, number]) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: [number, number][] = [], up: [number, number][] = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of [...p].reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return [...lo.slice(0, -1), ...up.slice(0, -1)];
}
// margin = smallest distance from the CoM (x, z) to a hull edge (positive = inside)
export function hullMargin(h: [number, number][], c: [number, number]): number {
  let m = 1e9;
  for (let i = 0; i < h.length; i++) {
    const a = h[i], b = h[(i + 1) % h.length], ex = b[0] - a[0], ez = b[1] - a[1];
    const d = (ex * (c[1] - a[1]) - ez * (c[0] - a[0])) / Math.hypot(ex, ez); // left of a->b is inside for a counter-clockwise hull
    m = Math.min(m, d);
  }
  return m;
}
// Hanuman: everything in the side plane
export function hanCom(s: Skel): {x: number; y: number} {
  const parts = upperParts(s, 0);
  parts.push([W.thigh, [...mid(s.HL, s.KL), 0] as P3], [W.thigh, [...mid(s.HR, s.KR), 0] as P3]);
  parts.push([W.shank, [...mid(s.KL, s.AL, 0.55), 0] as P3], [W.shank, [...mid(s.KR, s.AR, 0.55), 0] as P3]);
  const c = com3(parts);
  return {x: c[0], y: c[1]};
}

// ================================================================ anatomical limits (skill rule 1), rig value -> anatomical angle
export type Lim = {name: string; lo: number; hi: number; val: (p: Pose) => number; note: string};
export const UPPER_LIMITS: Lim[] = [
  {name: 'Neck', lo: -45, hi: 45, val: (p) => p.head, note: 'flexion + / extension -'},
  {name: 'Lumbar+thoracic', lo: -20, hi: 50, val: (p) => p.torso - p.pelvis, note: 'flexion + / extension -'},
  {name: 'R shoulder (near arm)', lo: -45, hi: 180, val: (p) => -p.shR, note: 'flexion + / extension -'},
  {name: 'L shoulder (far arm)', lo: -45, hi: 180, val: (p) => -p.shL, note: 'flexion + / extension -'},
  {name: 'R elbow', lo: -5, hi: 145, val: (p) => -p.elR, note: 'flexion'},
  {name: 'L elbow', lo: -5, hi: 145, val: (p) => -p.elL, note: 'flexion'},
];
export const LEG_LIMITS_2D: Lim[] = [ // Hanuman (side view, true angles)
  {name: 'R hip (front)', lo: -20, hi: 120, val: (p) => -p.hipR, note: 'flexion + / extension -'},
  {name: 'L hip (back)', lo: -20, hi: 120, val: (p) => -p.hipL, note: 'flexion + / extension -'},
  {name: 'R knee', lo: -5, hi: 135, val: (p) => p.knR, note: 'flexion'},
  {name: 'L knee', lo: -5, hi: 135, val: (p) => p.knL, note: 'flexion'},
  {name: 'R ankle', lo: -20, hi: 45, val: (p) => p.footR, note: 'plantarflexion + / dorsiflexion -'},
  {name: 'L ankle', lo: -20, hi: 45, val: (p) => p.footL, note: 'plantarflexion + / dorsiflexion -'},
];
// Rama legs: true 3D values (static pose). abduction limit 45; ankles are the projected rig values
export const RAMA_LEG_ROWS = [
  {name: 'Near hip flexion', lo: -20, hi: 120, val: NEAR.hipFlex}, {name: 'Near hip abduction', lo: 0, hi: 45, val: NEAR.hipAbd}, {name: 'Near knee flexion', lo: -5, hi: 135, val: NEAR.kneeFlex}, {name: 'Near ankle (true 3D, tucked foot, +plantar/-dorsi)', lo: -20, hi: 45, val: ANKLE3.near},
  {name: 'Far hip flexion', lo: -20, hi: 120, val: FAR.hipFlex}, {name: 'Far hip abduction', lo: 0, hi: 45, val: FAR.hipAbd}, {name: 'Far knee flexion', lo: -5, hi: 135, val: FAR.kneeFlex}, {name: 'Far ankle (true 3D, tucked foot, +plantar/-dorsi)', lo: -20, hi: 45, val: ANKLE3.far},
];
export const SHOULDER_RHYTHM_MAX = 90;
export const WRIST_LIM = 60;
export const easeInOut = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
const lerpPose = (a: Pose, b: Pose, u: number): Pose => { const o: any = {}; for (const j of JOINTS) o[j] = a[j] + (b[j] - a[j]) * u; return o as Pose; };
export type Key = {id: string; t: number; p: Pose; note: string};
export function poseAt(keys: Key[], t: number): Pose {
  if (t <= keys[0].t) return {...keys[0].p};
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (t <= b.t) return lerpPose(a.p, b.p, b.t === a.t ? 1 : easeInOut((t - a.t) / (b.t - a.t)));
  }
  return {...keys[keys.length - 1].p};
}

// ================================================================ keyframes. Time zero = voice.wav 247.10 s.
// Lines (local s): 06.10 0.277-2.101, 06.11 2.101-4.814, 06.12 5.368-7.348 (and the caption next-times 2.101, 5.368, 7.966); clip 7.7 s.
export const LINES = [
  {id: '06.10', cap: 'Rama heard everyone.', start: 0.277, end: 2.101, next: 2.101},
  {id: '06.11', cap: "Hanuman's honesty pleased him.", start: 2.101, end: 4.814, next: 5.368},
  {id: '06.12', cap: 'Then he told a story of a dove.', start: 5.368, end: 7.348, next: 7.966},
];
// ---- Rama (sitCross). Legs fixed; hands on the knees come from armIK (design script), see audit file.
export const RAMA_LEGS = {hipL: FAR.rigHip, knL: FAR.rigKn, footL: FOOT_L, hipR: NEAR.rigHip, knR: NEAR.rigKn, footR: FOOT_R};
const RB = {...RAMA_LEGS, pelvis: 0, torso: 2, head: -3, shR: 13.75, elR: -118, shL: -30.75, elL: -42.25, wrL: 0, wrR: 0};
export const RAMA_KEYS: Key[] = [
  {id: 'R0', t: 0.0, p: RB, note: '06.10 start: sits tall, listens, head turned a little toward the speaker on his far side (head -3)'},
  {id: 'R0h', t: 0.3, p: RB, note: 'hold'},
  {id: 'R1', t: 1.2, p: {...RB, head: 3, torso: 3}, note: '06.10: head turns to Hanuman (+3), breath of a lean (torso 3)'},
  {id: 'R1h', t: 2.3, p: {...RB, head: 3, torso: 3}, note: 'hold'},
  {id: 'R2', t: 2.9, p: {...RB, head: 10, torso: 4}, note: '06.11: small nod, smile'},
  {id: 'R3', t: 3.6, p: {...RB, head: 3, torso: 3}, note: 'nod returns'},
  {id: 'R3h', t: 4.5, p: {...RB, head: 3, torso: 3}, note: 'hold'},
  {id: 'R4', t: 5.4, p: {...RB, head: 1, torso: 2, shR: -36, elR: -85, wrR: 6}, note: '06.12: right hand rises to the teaching gesture, open palm, elbow 85, shoulder flexion 36'},
  {id: 'R4h', t: CLIP_SEC, p: {...RB, head: 1, torso: 2, shR: -36, elR: -85, wrR: 6}, note: 'hold, talking'},
];
export const ramaHandR = (t: number): Hand => (t < 4.9 ? 'relax' : 'open');
export const ramaMood = (t: number): 'calm' | 'smile' => (t >= 2.3 && t < 5.0 ? 'smile' : 'calm');
export const ramaTalk = (t: number) => (t >= 5.45 && t <= 7.25 ? 1 : 0);

// ---- Hanuman (kneeling on his left knee, front foot flat): differs from Rama's cross-legged seat
export const HAN_LEGS = {hipL: 18, knL: 74, footL: 30, hipR: -93.7, knR: 109.7, footR: -16};
// hands folded at the chest (anjali): wrists on one point 62 forward / 62 below the shoulder, from armIK (design script)
const HB = {...HAN_LEGS, pelvis: 0, torso: 4, head: 4, shL: -55.5, elL: -34, shR: 16.5, elR: -130.25, wrL: 0, wrR: 0};
export const HAN_KEYS: Key[] = [
  {id: 'H0', t: 0.0, p: {...HB, shR: -45, elR: -70, shL: 5, elL: -40, torso: 3, head: 2}, note: '06.10 start: right hand up, small talk gesture (open palm), still speaking'},
  {id: 'H0h', t: 0.7, p: {...HB, shR: -45, elR: -70, shL: 5, elL: -40, torso: 3, head: 2}, note: 'hold'},
  {id: 'H1', t: 1.5, p: {...HB, torso: 4, head: 6}, note: 'hands fold at the chest (anjali), listens, head a little down'},
  {id: 'H1h', t: 2.6, p: {...HB, torso: 4, head: 6}, note: 'hold'},
  {id: 'H2', t: 3.4, p: {...HB, torso: 9, head: 10}, note: '06.11: modest bow of thanks'},
  {id: 'H3', t: 5.0, p: {...HB, torso: 4, head: 6}, note: 'comes back up'},
  {id: 'H3h', t: CLIP_SEC, p: {...HB, torso: 4, head: 6}, note: 'hold, listening'},
];
export const hanHandR = (t: number): Hand => (t < 0.9 ? 'open' : 'flat');
export const hanHandL = (t: number): Hand => (t < 1.1 ? 'relax' : 'flat');
export const hanTalk = (t: number) => (t < 0.85 ? 1 : 0);
export const hanMood = (): 'calm' => 'calm';

export type CharEval = {
  pose: Pose; hipY: number; ox: number; skel: Skel;
  com: P3; margin: number; support: [number, number] | null; // support = x-range of the support polygon
  limits: {name: string; val: number; lo: number; hi: number; margin: number}[];
  wristOk: boolean; shoulderOver90: boolean; gaps?: {name: string; gap: number}[]; clearance?: number;
};
const rows = (lims: Lim[], p: Pose) => lims.map((l) => { const v = l.val(p); return {name: l.name, val: v, lo: l.lo, hi: l.hi, margin: Math.min(v - l.lo, l.hi - v)}; });
export function evalRama(f: number): CharEval {
  const t = f / FPS, pose = poseAt(RAMA_KEYS, t);
  // talking: tiny wrist swing on the raised hand (audited like everything else)
  if (ramaTalk(t)) pose.wrR += 5 * Math.sin(f * 0.35);
  const hipY = -SEAT_H, ox = 0;
  const s = fk(pose, LS, ox, hipY, f);
  const c = ramaCom(s), sup = ramaSupport(ox);
  const margin = hullMargin(sup.hull, [c[0], c[2]]);
  const limits = [...rows(UPPER_LIMITS, pose), ...RAMA_LEG_ROWS.map((r) => ({name: r.name, val: r.val, lo: r.lo, hi: r.hi, margin: Math.min(r.val - r.lo, r.hi - r.val)}))];
  const xs = sup.hull.map((q) => q[0]);
  // lowest point of any non-supporting body part above the floor: both hands, head (nothing may go below the floor)
  const clearance = Math.min(...[s.WL, s.WR, s.GL, s.GR, s.head, s.EL, s.ER].map((q) => GROUND_Y - q[1]));
  return {pose, hipY, ox, skel: s, com: c, margin, support: [Math.min(...xs), Math.max(...xs)], limits,
    wristOk: Math.abs(pose.wrL) <= WRIST_LIM && Math.abs(pose.wrR) <= WRIST_LIM, shoulderOver90: -pose.shR > SHOULDER_RHYTHM_MAX || -pose.shL > SHOULDER_RHYTHM_MAX, clearance};
}
export function evalHan(f: number): CharEval {
  const t = f / FPS, pose = poseAt(HAN_KEYS, t);
  const g = ground2D(pose, [1, 1, 1, 1], f);
  const c = hanCom(g.s);
  const margin = g.bos ? Math.min(c.x - g.bos[0], g.bos[1] - c.x) : -999;
  return {pose, hipY: g.hipY, ox: g.ox, skel: g.s, com: [c.x, c.y, 0], margin, support: g.bos,
    limits: rows([...UPPER_LIMITS, ...LEG_LIMITS_2D], pose), wristOk: Math.abs(pose.wrL) <= WRIST_LIM && Math.abs(pose.wrR) <= WRIST_LIM,
    shoulderOver90: -pose.shR > SHOULDER_RHYTHM_MAX || -pose.shL > SHOULDER_RHYTHM_MAX, gaps: g.gaps.map((q) => ({name: q.name, gap: q.gap}))};
}
