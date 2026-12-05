// Female body model (2026-11-21). Fractions of stature from Drillis & Contini 1966 (from memory, verify).
// Mass fractions: de Leva 1996 female (from memory, verify). Female trunk CoM fraction is NOT recalled: 0.50 used, flagged.
import {buildModel, type Frac} from './common.ts';
import type {BodyModel} from './types.ts';

export const FEMALE_FRAC: Frac = {
  head: 0.125,
  shoulderJoint: 0.790,
  hipJoint: 0.520,
  knee: 0.282,
  uarm: 0.170,
  farm: 0.135,
  hand: 0.100,
  foot: 0.147,
  biacromial: 0.227,    // 0.227 / 0.205 = 1.11 (brief: 1.0-1.1)
  biIliac: 0.205,
  waist: 0.140,         // defined waist curve (waist / hip = 0.68)
  hipSep: 0.124,        // wider pelvis: hip joints further apart
};

export const FEMALE: BodyModel = buildModel({
  sex: 'female', label: 'female (adult, de Leva)', frac: FEMALE_FRAC,
  // de Leva 1996 female: head .0668, trunk .4257, upper arm .0255, forearm .0138, hand .0056, thigh .1478, shank .0481, foot .0129
  mass: {head: 0.0668, trunk: 0.4257, uarm: 0.0255, farm: 0.0138, hand: 0.0056, thigh: 0.1478, shank: 0.0481, foot: 0.0129},
  // trunk .50 (female value not recalled, flagged); upper arm .5754, forearm .4559, hand .7474, thigh .3612, shank .4352, foot .4014
  com: {head: 0.5, trunk: 0.50, uarm: 0.5754, farm: 0.4559, hand: 0.7474, thigh: 0.3612, shank: 0.4352, foot: 0.4014},
  gait: {cycle: 1.00, hipHS: 26, hipExt: 8, kneeMax: 62, armAmp: 0.6, elbow: 30, pelvisAmp: 4.5, lean: 4},
  src: [
    'Drillis & Contini 1966 (stature fractions; from memory)',
    'de Leva 1996 Table 4 female (mass; from memory; trunk CoM not recalled)',
    'BYU PMC7440644, PMC3124580: women more pelvic obliquity, bigger arm swing, shorter stride, faster cadence (owner brief)',
  ],
});
