// Pure numbers (no imports) for the v3 pose library, so the audit script can run them in node (node type-stripping).
// Used by VibhishanaPoses.ts (render) and channel/characters/drafts/vibhishana/fix-v3-pose-audit-run.ts (audit).
export type Hand = 'relax' | 'open' | 'fist' | 'point' | 'flat';
export type Arms = {shL?: number; elL?: number; shR?: number; elR?: number; wrR?: number; handL?: Hand; handR?: Hand; head?: number; torso?: number};

export type Var = 'rest' | 'talk' | 'think' | 'fold' | 'point' | 'hold';
// arm / head variants on top of a seated body (torso is upright, so the same angles as the standing poses read the same)
export const ARMV: Record<Var, Arms> = {
  rest: {},
  talk: {shR: -52, elR: -80, handR: 'open', wrR: 6},
  think: {shR: -30, elR: -138, handR: 'relax', wrR: 30, head: 8},
  fold: {shR: 20, elR: -140, handR: 'flat', shL: -30, elL: -118, handL: 'flat', head: 6},
  point: {shR: -80, elR: -20, handR: 'point'},
  hold: {shR: -46, elR: -58, handR: 'fist', head: 6, torso: 3},
};
export type TVar = 'rest' | 'angry' | 'talk' | 'proud' | 'smile';
export const TARMV: Record<TVar, Arms> = {
  rest: {},
  smile: {head: -2, shR: -34, elR: -90},
  angry: {shR: -60, elR: -50, handR: 'fist', shL: 30, elL: -40, handL: 'fist', head: 4, torso: 7},
  talk: {shR: -72, elR: -58, handR: 'point', head: 2},
  proud: {shR: 26, elR: -104, handR: 'fist', shL: 34, elL: -70, handL: 'fist', head: -8},
};
// one knee down, front shin vertical: the Hanuman pose of the Rama sample (HAN_LEGS, hipY -135.2 from ground2D)
export const KH = {hipY: -135.2, ox: 0, pelvis: 0, hipL: 18, knL: 74, footL: 30, hipR: -93.7, knR: 109.7, footR: -16};
export const KH_ARMS = {
  fold: {torso: 4, head: 6, shL: -55.5, elL: -34, handL: 'flat', shR: 16.5, elR: -130.25, handR: 'flat', wrL: 0, wrR: 0},
  talk: {torso: 3, head: 2, shL: 5, elL: -40, handL: 'relax', shR: -45, elR: -70, handR: 'open', wrL: 0, wrR: 0},
  bow: {torso: 9, head: 10, shL: -55.5, elL: -34, handL: 'flat', shR: 16.5, elR: -130.25, handR: 'flat', wrL: 0, wrR: 0},   // a modest bow of respect (H2 of the Rama sample, torso 8 to 9)
} as const;
export type KVar = keyof typeof KH_ARMS;
