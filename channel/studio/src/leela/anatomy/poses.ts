// New pose library for PHASE B (2026-11-21). Additive: nothing here touches Figure.tsx's pose() or the old presets.
// Each pose is a Spec (rig values as the starting point, which joints are free, what must touch the floor or the seat,
// where the centre of mass must sit). `solveSpec` (solve.ts) fits the free joints; the fitted numbers are frozen in
// SOLVED below per sex, so the render path never runs the solver. `node cli.ts solve` reprints them.
import type {BodyModel, Pose, Sex} from './types.ts';
import {MALE} from './male.ts';
import {FEMALE} from './female.ts';
import {evalSpec, solveSpec, type Spec} from './solve.ts';
import {fk, solveHipY} from './fk.ts';

export const MODELS: Record<Sex, BodyModel> = {male: MALE, female: FEMALE};

const NEUTRAL: Pose = {
  hipY: 0, pelvis: 0, torso: 0, head: 0, hipL: 0, knL: 0, footL: 0, hipR: 0, knR: 0, footR: 0,
  shL: 8, elL: -12, shR: 8, elR: -12, handL: 'relax', handR: 'relax', wrL: 0, wrR: 0,
};
const ALL_FREE_LEGS: (keyof Pose)[] = ['hipL', 'knL', 'footL', 'hipR', 'knR', 'footR'];

// Rig sign reminder (types.ts): hip - = forward flexion; knee + = bend; foot + = toes down; torso + = lean forward.
export const SPECS: Record<string, Spec> = {
  // standing on the back (left) leg, free front knee bent (contrapposto). Only the hip is solved.
  standIdle: {name: 'standIdle', base: {...NEUTRAL, pelvis: -2, torso: 3, head: -3, hipR: -6, knR: 14, shL: 10, elL: -18, shR: -10, elR: -22},
    free: [], anchor: {groups: ['soleL'], y: 0}, note: 'weight on the left leg; right foot free'},
  sitChair: {name: 'sitChair', base: {...NEUTRAL, torso: 2, hipL: -90, knL: 90, hipR: -90, knR: 90, shL: 15, elL: -70, shR: 15, elR: -70},
    free: [...ALL_FREE_LEGS, 'pelvis', 'torso'], anchor: {groups: ['seat'], y: -147},
    eq: [{group: 'soleL', y: 0}, {group: 'soleR', y: 0}], bos: ['seat', 'soleL', 'soleR'],
    pref: {hipL: -90, knL: 90, footL: 0, hipR: -90, knR: 90, footR: 0, torso: 2, pelvis: 0},
    note: 'straight back on a chair seat 0.245 H high; thighs level, shins vertical, feet flat'},
  dandasana: {name: 'dandasana', base: {...NEUTRAL, hipL: -90, hipR: -90, shL: 0, elL: 0, shR: 0, elR: 0, handL: 'flat', handR: 'flat'},
    free: [...ALL_FREE_LEGS, 'pelvis', 'torso', 'shL', 'elL', 'shR', 'elR'], anchor: {groups: ['seat'], y: 0},
    eq: [{group: 'soleL', y: 0}, {group: 'soleR', y: 0}, {group: 'handL', y: 0}, {group: 'handR', y: 0}], bos: ['seat', 'soleL', 'soleR'],
    pref: {hipL: -90, hipR: -90, knL: 0, knR: 0, footL: 0, footR: 0, torso: 0, shL: 0, shR: 0, elL: 0, elR: 0},
    note: 'legs straight out, hands flat beside the hips'},
  padmasana: {name: 'padmasana', base: {...NEUTRAL, torso: 0, hipL: -85, knL: 130, footL: -20, hipR: -85, knR: 130, footR: -20, shL: 25, elL: -50, shR: 25, elR: -50, ls: [1, 0.3, 1, 0.3]},
    free: [...ALL_FREE_LEGS, 'torso', 'shL', 'elL', 'shR', 'elR'], anchor: {groups: ['seat'], y: 0}, bos: ['seat'],
    pref: {hipL: -85, knL: 130, footL: -20, hipR: -85, knR: 130, footR: -20, torso: 0},
    note: 'lotus (padmasana): both shins folded, shortened with ls 0.3 (out of the side plane); hands on knees'},
  vajrasanaCushion: {name: 'vajrasanaCushion', base: {...NEUTRAL, torso: 2, hipL: -40, knL: 120, footL: 45, hipR: -40, knR: 120, footR: 45, shL: 10, elL: -30, shR: 10, elR: -30},
    free: [...ALL_FREE_LEGS, 'pelvis'], anchor: {groups: ['seat'], y: -113}, eq: [{group: 'kneeL', y: 0}, {group: 'kneeR', y: 0}, {group: 'soleL', y: 0}, {group: 'soleR', y: 0}],
    bos: ['seat', 'soleL', 'soleR'], pref: {hipL: -40, knL: 120, footL: 45, hipR: -40, knR: 120, footR: 45, pelvis: 0},
    note: 'vajrasana on a 113 px cushion with toes tucked (the classic sit-on-heels version breaks the ankle limit; see AUDIT)'},
  malasana: {name: 'malasana', base: {...NEUTRAL, torso: 35, pelvis: 15, hipL: -70, knL: 105, footL: -20, hipR: -70, knR: 105, footR: -20, shL: -80, elL: -10, shR: -80, elR: -10},
    free: [...ALL_FREE_LEGS, 'torso', 'pelvis'], anchor: {groups: ['soleL'], y: 0}, eq: [{group: 'soleR', y: 0}, {group: 'seat', y: -40}],
    bos: ['soleL', 'soleR'], pref: {hipL: -70, knL: 105, footL: -20, hipR: -70, knR: 105, footR: -20, torso: 35, pelvis: 15},
    note: 'deep squat, heels on the floor: buttocks about 40 px above the floor'},
  tree: {name: 'tree', base: {...NEUTRAL, hipL: 0, knL: 0, footL: 0, hipR: -40, knR: 110, footR: 0, shL: -170, elL: -8, shR: -170, elR: -8, head: -4},
    free: ['hipR', 'knR', 'footR', 'pelvis', 'torso'], anchor: {groups: ['soleL'], y: 0}, near: [{a: 'ankleR', b: 'kneeL', w: 1}], bos: ['soleL'],
    pref: {hipR: -40, knR: 110, footR: 0, torso: 0, pelvis: 0}, note: 'vrksasana: stands on the left leg, right foot at the inner thigh, arms overhead'},
  warrior2: {name: 'warrior2', base: {...NEUTRAL, hipL: 12, knL: 0, footL: 0, hipR: -90, knR: 90, footR: 0, shL: -90, elL: 0, shR: -90, elR: 0},
    free: [...ALL_FREE_LEGS, 'torso', 'pelvis'], anchor: {groups: ['soleR'], y: 0}, eq: [{group: 'soleL', y: 0}], near: [{a: 'kneeR', b: 'ankleR', w: 1, axis: 'x'}],
    bos: ['soleL', 'soleR'], pref: {hipL: 12, knL: 0, hipR: -90, knR: 90, footL: 0, footR: 0, torso: 0, pelvis: 0},
    note: 'virabhadrasana II: front knee over the ankle (shin vertical, thigh level), back leg straight, arms level'},
  balasana: {name: 'balasana', base: {...NEUTRAL, torso: 60, pelvis: 30, hipL: -30, knL: 125, footL: 60, hipR: -30, knR: 125, footR: 60, shL: -150, elL: 0, shR: -150, elR: 0},
    free: [...ALL_FREE_LEGS, 'torso', 'pelvis', 'shL', 'shR'], anchor: {groups: ['kneeL'], y: 0},
    eq: [{group: 'kneeR', y: 0}, {group: 'handL', y: 0}, {group: 'handR', y: 0}, {group: 'seat', y: -100}], bos: ['kneeL', 'kneeR', 'handL', 'handR'],
    pref: {hipL: -30, knL: 125, footL: 60, hipR: -30, knR: 125, footR: 60, torso: 60, pelvis: 30, shL: -150, shR: -150},
    note: 'child pose on a bolster: buttocks 100 px up (bolster), forehead and hands forward on the floor; sitting on the heels (no cushion) breaks the knee and ankle limits'},
  bhujangasana: {name: 'bhujangasana', base: {...NEUTRAL, rot: 90, depth: 0.55, torso: 0, pelvis: 0, head: -25, footL: 40, footR: 40, shL: 5, elL: -10, shR: 5, elR: -10},
    free: ['torso', 'pelvis', 'head', 'shL', 'elL', 'shR', 'elR', 'hipL', 'hipR'], anchor: {groups: ['handL', 'handR'], y: 0},
    eq: [{group: 'handL', y: 0}, {group: 'handR', y: 0}, {group: 'soleL', y: 0}, {group: 'soleR', y: 0}], bos: ['handL', 'handR', 'soleL', 'soleR'],
    pref: {torso: -15, pelvis: 0, head: -25, hipL: 0, hipR: 0}, note: 'cobra: lying face down, hands under the shoulders, back lifted (lumbar extension)'},
  adhoMukha: {name: 'adhoMukha', base: {...NEUTRAL, torso: 135, pelvis: 85, hipL: -45, knL: 0, footL: 0, hipR: -45, knR: 0, footR: 0, shL: -145, elL: 0, shR: -145, elR: 0},
    free: [...ALL_FREE_LEGS, 'torso', 'pelvis', 'shL', 'elL', 'shR', 'elR'], anchor: {groups: ['handL', 'handR'], y: 0},
    eq: [{group: 'handL', y: 0}, {group: 'handR', y: 0}, {group: 'soleL', y: 0}, {group: 'soleR', y: 0}], bos: ['handL', 'handR', 'soleL', 'soleR'],
    pref: {knL: 0, knR: 0, torso: 135, pelvis: 85, hipL: -45, hipR: -45, shL: -145, shR: -145, elL: 0, elR: 0},
    note: 'downward dog: hands and feet on the floor, hips high, legs and arms straight'},
  // PROPOSAL for the old kneel (audit): same kneeling, toes lifted to the 45 ankle limit (old foot 90 breaks it)
  kneelFix: {name: 'kneelFix', base: {...NEUTRAL, torso: 3, hipL: 2, knL: 90, footL: 45, hipR: -3, knR: 90, footR: 45, shR: 20, elR: -140, shL: -30, elL: -120, handR: 'flat', handL: 'flat', head: 6},
    free: ['hipL', 'knL', 'footL', 'hipR', 'knR', 'footR', 'torso', 'elR'], anchor: {groups: ['kneeL'], y: 0}, eq: [{group: 'kneeR', y: 0}],
    bos: ['kneeL', 'kneeR'], pref: {hipL: 2, knL: 90, footL: 45, hipR: -3, knR: 90, footR: 45, torso: 3, elR: -140},
    note: 'kneel with the ankles at the 45 limit (proposal for the old kneel)'},
  // lying poses: no free joints, the lowest body point is set on the floor (anchor 'all')
  lieBack: {name: 'lieBack', base: {...NEUTRAL, rot: -90, depth: 0.55, shL: 0, elL: 0, shR: 0, elR: 0, handL: 'flat', handR: 'flat'},
    free: [], anchor: {groups: ['all'], y: 0}, note: 'lying on the back, head to the left, face up (rot -90, depth 0.55)'},
  shavasana: {name: 'shavasana', base: {...NEUTRAL, rot: -90, depth: 0.55, shL: 12, elL: -4, shR: 12, elR: -4, handL: 'open', handR: 'open', footL: 0, footR: 0},
    free: [], anchor: {groups: ['all'], y: 0}, note: 'corpse pose: lying on the back, arms a little away from the body'},
  lieFront: {name: 'lieFront', base: {...NEUTRAL, rot: 90, depth: 0.55, head: -15, shL: 0, elL: -6, shR: 0, elR: -6},
    free: [], anchor: {groups: ['all'], y: 0}, note: 'lying face down (rot +90)'},
  lieSideL: {name: 'lieSideL', base: {...NEUTRAL, rot: -90, depth: 1, shL: 0, elL: -6, shR: -20, elR: -20},
    free: [], anchor: {groups: ['all'], y: 0}, note: 'lying on the left side (rig: stacked shoulders, head in profile, a known limit)'},
  lieSideR: {name: 'lieSideR', base: {...NEUTRAL, rot: 90, depth: 1, shL: -20, elL: -20, shR: 0, elR: -6},
    free: [], anchor: {groups: ['all'], y: 0}, note: 'lying on the right side (rig: stacked shoulders, head in profile, a known limit)'},
};

// Frozen solver output (rig values, per sex). Filled by `node anatomy/cli.ts solve --write`. Keys = SPECS keys.
export const SOLVED: Record<Sex, Record<string, Partial<Pose>>> = {
 "male": {
  "sitChair": {
   "hipL": -90,
   "knL": 90,
   "footL": 0,
   "hipR": -90,
   "knR": 90,
   "footR": 0,
   "pelvis": 0,
   "torso": 2
  },
  "dandasana": {
   "hipL": -95.5,
   "knL": -4,
   "footL": -9,
   "hipR": -101.5,
   "knR": 3.5,
   "footR": -4.5,
   "pelvis": 9.5,
   "torso": 27.5,
   "shL": 10,
   "elL": -0.5,
   "shR": 26.5,
   "elR": 5
  },
  "padmasana": {
   "hipL": -113,
   "knL": 120,
   "footL": 12,
   "hipR": -112,
   "knR": 135,
   "footR": -2.5,
   "torso": -12,
   "shL": -124,
   "elL": 5,
   "shR": 33.5,
   "elR": -75
  },
  "vajrasanaCushion": {
   "hipL": -21,
   "knL": 119,
   "footL": 44.5,
   "hipR": -23.5,
   "knR": 122.5,
   "footR": 41,
   "pelvis": 2
  },
  "malasana": {
   "hipL": -109,
   "knL": 135,
   "footL": -0.5,
   "hipR": -89,
   "knR": 101.5,
   "footR": -11,
   "torso": 18,
   "pelvis": -32
  },
  "tree": {
   "hipR": -36.5,
   "knR": 115.5,
   "footR": 0,
   "pelvis": 0,
   "torso": 0
  },
  "warrior2": {
   "hipL": 20,
   "knL": 9,
   "footL": -9.5,
   "hipR": -90,
   "knR": 68,
   "footR": 5.5,
   "torso": 2.5,
   "pelvis": 22.5
  },
  "balasana": {
   "hipL": -32,
   "knL": 118,
   "footL": 45,
   "hipR": -59,
   "knR": 135,
   "footR": 45,
   "torso": 74,
   "pelvis": 24,
   "shL": -94,
   "shR": -139
  },
  "bhujangasana": {
   "torso": -26.5,
   "pelvis": -9.5,
   "head": -6.5,
   "shL": 3,
   "elL": -77.5,
   "shR": -3,
   "elR": 2.5,
   "hipL": -0.5,
   "hipR": 5
  },
  "adhoMukha": {
   "hipL": -56.5,
   "knL": -4.5,
   "footL": 40.5,
   "hipR": -42,
   "knR": 1.5,
   "footR": 6,
   "torso": 123.5,
   "pelvis": 89.5,
   "shL": -138,
   "elL": 5,
   "shR": -170.5,
   "elR": -18.5
  },
  "kneelFix": {
   "hipL": 5.5,
   "knL": 94.5,
   "footL": 45,
   "hipR": 5.5,
   "knR": 94.5,
   "footR": 45,
   "torso": 2,
   "elR": -143
  }
 },
 "female": {
  "sitChair": {
   "hipL": -89.5,
   "knL": 90,
   "footL": 0,
   "hipR": -90,
   "knR": 90,
   "footR": 0,
   "pelvis": 0.5,
   "torso": 2
  },
  "dandasana": {
   "hipL": -95,
   "knL": -4.5,
   "footL": -1.5,
   "hipR": -104,
   "knR": 8.5,
   "footR": 0,
   "pelvis": 9.5,
   "torso": 29.5,
   "shL": 7,
   "elL": -3,
   "shR": 23,
   "elR": 5
  },
  "padmasana": {
   "hipL": -108.5,
   "knL": 130,
   "footL": -12,
   "hipR": -106,
   "knR": 126.5,
   "footR": -18.5,
   "torso": -4,
   "shL": 42.5,
   "elL": 5,
   "shR": -2.5,
   "elR": -71
  },
  "vajrasanaCushion": {
   "hipL": -15.5,
   "knL": 114.5,
   "footL": 43.5,
   "hipR": -18,
   "knR": 117,
   "footR": 43,
   "pelvis": 1
  },
  "malasana": {
   "hipL": -117,
   "knL": 135,
   "footL": -20,
   "hipR": -98,
   "knR": 114,
   "footR": -17,
   "torso": 23.5,
   "pelvis": -26.5
  },
  "tree": {
   "hipR": -32.5,
   "knR": 114,
   "footR": 0,
   "pelvis": 0,
   "torso": 0
  },
  "warrior2": {
   "hipL": 20,
   "knL": 15,
   "footL": -4,
   "hipR": -89,
   "knR": 70,
   "footR": 13,
   "torso": -1,
   "pelvis": 19
  },
  "balasana": {
   "hipL": -20,
   "knL": 112.5,
   "footL": 32.5,
   "hipR": -54,
   "knR": 134.5,
   "footR": 45,
   "torso": 70,
   "pelvis": 19.5,
   "shL": -70.5,
   "shR": -129
  },
  "bhujangasana": {
   "torso": -14.5,
   "pelvis": -8,
   "head": -20.5,
   "shL": -11,
   "elL": -34.5,
   "shR": -5.5,
   "elR": -7.5,
   "hipL": -4.5,
   "hipR": 2.5
  },
  "adhoMukha": {
   "hipL": -53,
   "knL": -5,
   "footL": 25,
   "hipR": -31.5,
   "knR": -0.5,
   "footR": -5,
   "torso": 126.5,
   "pelvis": 79,
   "shL": -137.5,
   "elL": 5,
   "shR": -172,
   "elR": -15
  },
  "kneelFix": {
   "hipL": 4.5,
   "knL": 95.5,
   "footL": 43,
   "hipR": 4.5,
   "knR": 95.5,
   "footR": 44,
   "torso": -0.5,
   "elR": -137
  }
 }
};

// Pose for a sex: base + frozen solved joints, hipY (and ox for lying) set from the anchor. Falls back to the solver.
export function buildPose(sex: Sex, name: string, opts?: {ox?: number}): Pose {
  const m = MODELS[sex];
  const spec = SPECS[name];
  if (!spec) throw new Error(`no pose spec ${name}`);
  const frozen = SOLVED[sex][name];
  const p: Pose = {...spec.base, ...(frozen ?? {})};
  if (opts?.ox !== undefined) p.ox = opts.ox;
  p.hipY = solveHipY(p, m.geo, spec.anchor.groups, spec.anchor.y);
  return p;
}

// Re-run the solver for one pose (slow: a few seconds). Used by the CLI.
export function solvePose(sex: Sex, name: string) { return solveSpec(MODELS[sex], SPECS[name]); }
export {evalSpec, fk};
