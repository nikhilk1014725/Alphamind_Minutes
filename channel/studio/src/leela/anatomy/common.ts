// Shared builder for the two body models + rig constants read from Figure.tsx (2026-11-21).
// Every number that comes from Figure.tsx has a `Figure.tsx:` line reference. Pure TypeScript.
import type {BodyModel, Geo, Rom, Seg, V2} from './types.ts';

// Rig constants (Figure.tsx)
export const RIG = {
  H_REF: 600,            // rig px for stature 1.00 used by the new models (old adult rig is ~589 px crown to sole)
  headRef: 120,          // head height at scale 1: crown -62 to chin 58 (HumanHead path) -> 120
  crown: -62,            // HumanHead path top, head units
  chin: 58,              // HumanHead path chin, head units
  footPivotUp: 17,       // ankle pivot is 17 above the sole (foot path y 17)
  ankleOff: 4,           // Leg: foot group translate(0, L2 + 4) -> ankle pivot = knee + shank + 4
  wristOff: 2,           // Arm: hand group translate(0, L2 + 2)
  handLen: 40,           // hand length from the wrist pivot, rig px (fingers reach about y 36-46)
  footLen: 50,           // foot length heel -13 .. toe 37 (Leg foot path)
  trunkShOff: 18,        // shoulder joint = trunk top + 18 (Figure.tsx shY)
  seatBone: 24,          // buttock bottom below the hip joint in the pelvis frame (Waist garment ends near +30)
  seatHFrac: 0.245,      // chair seat top = 0.245 H (anthropometry, from memory)
};

// Foot outline in the ankle frame (Figure.tsx Leg foot path, sampled): heel, back of heel, sole, toe tip, toe top, instep.
export const FOOT_OUT: V2[] = [[-13, -6], [-12, 12], [-7, 17], [30, 17], [35, 12], [30, 7], [11, -6]];
export const FOOT_COM: V2 = [7, 6]; // foot centre of mass, ankle frame (about 40% of the foot length from the heel)

// Anthropometric fractions of stature (Drillis & Contini 1966; NASA-STD-3000 style tables). FROM MEMORY: verify before publishing.
export type Frac = {
  head: number; shoulderJoint: number; hipJoint: number; knee: number;
  uarm: number; farm: number; hand: number; foot: number;
  biacromial: number; biIliac: number; waist: number; hipSep: number;
};

export function buildGeo(H: number, f: Frac, headScaleMult = 1): Geo {
  const hipH = f.hipJoint * H;
  const thigh = (f.hipJoint - f.knee) * H;
  const shank = (f.knee * H - RIG.footPivotUp) - RIG.ankleOff;
  return {
    stature: H,
    headScale: (f.head * H / RIG.headRef) * headScaleMult,
    headY: -(H - hipH) + f.head * H / 2,
    top: -((f.shoulderJoint - f.hipJoint) * H) - RIG.trunkShOff,
    sh: f.biacromial * H / 2,
    shX: f.biacromial * H / 2 - 6,
    wa: f.waist * H / 2,
    hw: f.biIliac * H / 2,
    legX: f.hipSep * H / 2,
    thigh, shank,
    footSX: f.foot * H / RIG.footLen,
    upper: f.uarm * H,
    fore: f.farm * H - RIG.wristOff,
    handS: f.hand * H / RIG.handLen,
  };
}

// The rig as Figure.tsx draws it today (adult defaults, no Char.geo). Used to audit the old presets.
export const OLD_MALE: Geo = {
  stature: 589, headScale: 1.14, headY: -238, top: -168, sh: 62, shX: 56, wa: 38, hw: 38, legX: 19,
  thigh: 124, shank: 126, footSX: 1, upper: 94, fore: 88, handS: 1,
};
export const OLD_FEMALE: Geo = {
  stature: 589, headScale: 1.14, headY: -238, top: -168, sh: 48, shX: 44, wa: 28, hw: 28, legX: 19,
  thigh: 124, shank: 126, footSX: 1, upper: 94, fore: 88, handS: 1,
};

// Joint limits, RIG sign (body-physics SKILL.md; converted: hip flex 120 / ext 20 -> [-120, 20]; knee 0..135 floor -5;
// ankle plantar 45 / dorsi 20 -> [-20, 45]; lumbar flex 50 / ext 20 -> [-20, 50]; neck +-45; shoulder flex 180 / ext 45 -> [-180, 45];
// elbow flex 145, hyper -5 -> [-145, 5]; wrist +-70 is NOT in the skill (assumed).
export const ROM: Rom = {
  hip: [-120, 20], knee: [-5, 135], foot: [-20, 45], lumbar: [-20, 50], neck: [-45, 45],
  sh: [-180, 45], el: [-145, 5], wr: [-70, 70],
};

export function buildModel(p: {
  sex: BodyModel['sex']; label: string; frac: Frac; geo?: Geo; mass: Record<Seg, number>; com: Record<Seg, number>;
  gait: BodyModel['gait']; src: string[];
}): BodyModel {
  const geo = p.geo ?? buildGeo(RIG.H_REF, p.frac);
  // limb values are per side: head and trunk once, every other segment twice
  const sum = p.mass.head + p.mass.trunk + 2 * (p.mass.uarm + p.mass.farm + p.mass.hand + p.mass.thigh + p.mass.shank + p.mass.foot);
  if (Math.abs(sum - 1) > 1e-3) throw new Error(`mass fractions of ${p.label} sum to ${sum}`);
  return {
    sex: p.sex, label: p.label, geo, mass: p.mass, com: p.com, rom: ROM, gait: p.gait,
    seatH: RIG.seatHFrac * geo.stature, hipH: -(geo.thigh + geo.shank + RIG.ankleOff + RIG.footPivotUp),
    frac: {...p.frac} as unknown as Record<string, number>, src: p.src,
  };
}
