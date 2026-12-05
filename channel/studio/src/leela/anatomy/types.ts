// Anatomy model types (2026-11-21). Pure TypeScript, no React, no imports: the audit runs under node.
//
// RIG SIGN CONVENTION (Figure.tsx: +y down, SVG rotate(a) turns clockwise on screen, figure faces +x).
//   hipL / hipR     rig + = thigh swings BACK (extension); rig - = forward. anatomical hip flexion = -hip.
//   knL / knR       rig + = knee bends, shin swings back. anatomical knee flexion = kn.
//   footL / footR   rig + = toes DOWN (plantarflexion), rig - = toes UP (dorsiflexion), relative to the shank.
//   torso           absolute lean of the trunk (root frame). rig + = top leans FORWARD.
//   pelvis          absolute tilt of the pelvis (legs hang from it). rig + = front tips DOWN (anterior tilt).
//   lumbar flexion  = torso - pelvis (+ forward).
//   head            relative to the trunk. rig + = face tilts DOWN (neck flexion).
//   shL / shR       rig + = arm swings BACK (extension); rig - = forward. anatomical shoulder flexion = -sh.
//   elL / elR       rig - = elbow bends (forearm folds forward). anatomical elbow flexion = -el.
//   wrL / wrR       rig wrist, + = hand tilts down (no skill limit; audited at +-70).

export type Sex = 'male' | 'female';
export type V2 = [number, number];
export type Hand = 'relax' | 'open' | 'fist' | 'point' | 'flat';

// Same keys as PoseData in Figure.tsx (P), plus the optional fields Figure reads. Structurally identical.
export type Pose = {
  hipY: number; pelvis: number; torso: number; head: number;
  hipL: number; knL: number; footL: number; hipR: number; knR: number; footR: number;
  shL: number; elL: number; shR: number; elR: number;
  handL: Hand; handR: Hand; wrL: number; wrR: number;
  rot?: number; ox?: number; fan?: boolean;
  ls?: [number, number, number, number];
  cloth?: number;
  depth?: number; // lying poses: squeezes the trunk, hips and shoulders along the figure's own x (depth seen from the side)
};

// Body geometry used by Figure when Char.geo is set. Units = rig px at body size 1. Old presets do not set it.
export type Geo = {
  stature: number;   // rig px, crown to sole (reference only)
  headScale: number; // scale() of the head group (old adult 1.14)
  headY: number;     // head centre in the trunk frame (old -238)
  top: number;       // trunk top, neck base (old -168). shoulder joint = top + 18
  sh: number;        // trunk half-width at the shoulders (old 62 male / 48 female)
  shX: number;       // shoulder joint x (old 56 / 44)
  wa: number;        // trunk half-width at the waist (old 38 / 28)
  hw: number;        // trunk half-width at the hip (old = wa)
  legX: number;      // hip joint x offset from the pelvis centre (old 19)
  thigh: number;     // hip -> knee (old 124)
  shank: number;     // knee -> ankle pivot minus 4 (old 126)
  footSX: number;    // foot length scale (rig foot is 50 long; old 1)
  upper: number;     // shoulder -> elbow (old 94)
  fore: number;      // elbow -> wrist pivot minus 2 (old 88)
  handS: number;     // hand scale (rig hand is 40 long; old 1)
};

export type Seg = 'head' | 'trunk' | 'uarm' | 'farm' | 'hand' | 'thigh' | 'shank' | 'foot';
export type Range = [number, number];
// Joint limits in RIG sign (see the convention above). From body-physics SKILL.md.
export type Rom = {hip: Range; knee: Range; foot: Range; lumbar: Range; neck: Range; sh: Range; el: Range; wr: Range};

export type Gait = {
  cycle: number;     // seconds per full stride (both legs)
  hipHS: number;     // anatomical hip flexion at heel strike (deg)
  hipExt: number;    // anatomical hip extension at toe-off (deg, positive number)
  kneeMax: number;   // swing knee peak (deg)
  armAmp: number;    // arm swing = armAmp x opposite hip flexion
  elbow: number;     // elbow flexion during walk (deg)
  pelvisAmp: number; // pelvic tilt amplitude (deg), twice per stride
  lean: number;      // trunk forward lean (deg)
};

export type BodyModel = {
  sex: Sex;
  label: string;
  geo: Geo;
  mass: Record<Seg, number>;  // de Leva 1996 segment mass fraction (one side for limbs; sums to 1)
  com: Record<Seg, number>;   // de Leva 1996 CoM fraction from the proximal joint (trunk: from hip; foot: from ankle)
  rom: Rom;
  gait: Gait;
  seatH: number;              // chair seat top above the floor, rig px (0.245 H)
  hipH: number;               // hip joint height above the floor when standing (rig px)
  frac: Record<string, number>; // anthropometric fractions of stature used to build geo (for the audit report)
  src: string[];
};
