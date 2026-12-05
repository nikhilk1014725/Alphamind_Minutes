// Male body model (2026-11-21). Fractions of stature from Drillis & Contini 1966 (from memory, verify).
// Mass fractions and CoM positions: de Leva 1996, adjusted Zatsiorsky-Seluyanov male table (from memory, verify).
import {buildModel, type Frac} from './common.ts';
import type {BodyModel} from './types.ts';

export const MALE_FRAC: Frac = {
  head: 0.130,          // crown to chin (7.7 heads)
  shoulderJoint: 0.810, // glenohumeral joint height
  hipJoint: 0.530,      // greater trochanter height
  knee: 0.285,          // knee joint height
  uarm: 0.186,          // shoulder -> elbow
  farm: 0.146,          // elbow -> wrist
  hand: 0.108,          // wrist -> fingertip
  foot: 0.152,          // heel -> toe
  biacromial: 0.259,    // shoulder width (acromion to acromion). 0.259 / 0.190 = 1.36 hip ratio (brief: 1.35-1.45)
  biIliac: 0.190,       // hip width
  waist: 0.160,         // waist width
  hipSep: 0.106,        // hip joint centres apart
};

export const MALE: BodyModel = buildModel({
  sex: 'male', label: 'male (adult, de Leva)', frac: MALE_FRAC,
  // de Leva 1996 male: head .0694, trunk .4346, upper arm .0271, forearm .0162, hand .0061, thigh .1416, shank .0433, foot .0137
  mass: {head: 0.0694, trunk: 0.4346, uarm: 0.0271, farm: 0.0162, hand: 0.0061, thigh: 0.1416, shank: 0.0433, foot: 0.0137},
  // de Leva 1996 male CoM from proximal joint: upper arm .5772, forearm .4574, hand .7900, thigh .4095, shank .4459, foot .4415 (from ankle); trunk .5138 (from hip)
  com: {head: 0.5, trunk: 0.5138, uarm: 0.5772, farm: 0.4574, hand: 0.79, thigh: 0.4095, shank: 0.4459, foot: 0.4415},
  gait: {cycle: 1.10, hipHS: 32, hipExt: 12, kneeMax: 62, armAmp: 0.45, elbow: 25, pelvisAmp: 2.5, lean: 3},
  src: [
    'Drillis & Contini 1966 (stature fractions; from memory)',
    'de Leva 1996 Table 4 male (mass, CoM; from memory)',
    'Gait: Univ. Missouri Normal Gait / Wikipedia lower-limb walking pattern (owner brief)',
    'BYU PMC7440644, PMC3124580 (sex differences; owner brief)',
  ],
});
