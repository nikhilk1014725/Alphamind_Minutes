// Movement poses for the ORIGINAL Leela rig (2026-11-21). Figure faces +x (right).
// Rig signs (anatomy/types.ts): hip - = thigh forward; knee + = shin back; foot + = toes down (relative to the shank);
// torso + = trunk leans forward; sh - = arm forward / up; el - = forearm folds forward; rot + = whole body turns clockwise
// (rot 90: head to the right, face down; rot -90: head to the left, face up).
// Every pose is grounded by the engine (lowest allowed point on the floor), so hipY here does not matter.
import type {PoseData} from '../Figure';
import {P, WITH_HANDS, type Ground} from './engine';

// a foot that lies flat on the floor needs foot = -(pelvis + hip + knee) (absolute angle 0)
const flat = (pelvis: number, hip: number, kn: number, abs = 0) => abs - (pelvis + hip + kn);

export type MovePose = {p: PoseData; ground?: Ground; label: string};

const stand = P('stand');

export const MOVES: Record<string, MovePose> = {
  stand: {label: 'Khade (stand)', p: stand},

  // ---- chair: thighs level, shins vertical, feet flat, hands resting on the thighs
  sitChair: {label: 'Kursi pe baithna', ground: {seatY: -123},
    p: P(stand, {pelvis: 0, torso: 3, head: 0, hipL: -86, knL: 86, footL: 0, hipR: -92, knR: 92, footR: 0,
      shL: -24, elL: -52, handL: 'relax', shR: -34, elR: -46, handR: 'relax', wrR: 10})},
  // anticipation before standing up / sitting down: trunk leans forward over the feet
  sitChairLean: {label: 'uthne se pehle aage jhukna', ground: {seatY: -123},
    p: P(stand, {pelvis: 14, torso: 34, head: -14, hipL: -100, knL: 92, footL: 0, hipR: -104, knR: 96, footR: 0,
      shL: -40, elL: -40, handL: 'relax', shR: -52, elR: -36, handR: 'relax'})},
  // half squat on the way down/up (weight over the feet)
  halfSquat: {label: 'beech ka jhukav',
    p: P(stand, {pelvis: 18, torso: 36, head: -16, hipL: -66, knL: 76, footL: flat(18, -66, 76), hipR: -70, knR: 80, footR: flat(18, -70, 80),
      shL: -46, elL: -30, shR: -56, elR: -26})},

  // ---- floor
  malasana: {label: 'Ukdu baithna (Malasana)',
    p: P(stand, {pelvis: 4, torso: 30, head: -10, hipL: -96, knL: 140, footL: flat(4, -96, 140), hipR: -100, knR: 144, footR: flat(4, -100, 144), cloth: 0.7,
      shL: -30, elL: -120, handL: 'flat', wrL: 0, shR: 20, elR: -146, handR: 'flat', wrR: 0})},
  sitCross: {label: 'Paalthi maar ke (Sukhasana)', p: P('sitCross', {shL: -40, elL: -16, handL: 'open', shR: -22, elR: -30, handR: 'open'})},
  padmasana: {label: 'Padmasana', p: P('sitCross', {head: 2, torso: 0, ls: [0.875, 0.16, 0.953, 0.3], shL: -36, elL: -22, handL: 'point', shR: -26, elR: -26, handR: 'point'})},
  dandasana: {label: 'Pair seedhe (Dandasana)',
    p: P(stand, {pelvis: 0, torso: -2, head: 2, hipL: -90, knL: 0, footL: -14, hipR: -92, knR: 0, footR: -16, cloth: 0.62,
      shL: -30, elL: -34, handL: 'flat', shR: -40, elR: -26, handR: 'flat'})},
  // lying on the back: head to the left, face up (shavasana: arms a little away from the body)
  lieBack: {label: 'Peeth ke bal letna (Shavasana)', ground: WITH_HANDS,
    p: P(stand, {rot: -90, pelvis: 0, torso: 0, head: -4, hipL: 4, knL: 0, footL: 20, hipR: 0, knR: 0, footR: 24, cloth: 0.62,
      shL: 2, elL: -4, handL: 'relax', shR: -2, elR: -6, handR: 'relax'})},
  // half way between sitting and lying: leaning back on the elbows
  leanBack: {label: 'kohni pe peeche', ground: WITH_HANDS,
    p: P(stand, {rot: -40, pelvis: 0, torso: -10, head: 14, hipL: -50, knL: 0, footL: -14, hipR: -52, knR: 0, footR: -16, cloth: 0.62,
      shL: 40, elL: -60, handL: 'flat', shR: 34, elR: -66, handR: 'flat'})},

  // ---- knees
  kneelUp: {label: 'Ghutno pe khade',
    p: P(stand, {pelvis: 0, torso: 3, head: 2, hipL: 2, knL: 92, footL: 88, hipR: -2, knR: 92, footR: 88,
      shL: 8, elL: -20, shR: -6, elR: -26})},
  vajrasana: {label: 'Vajrasana (ediyon pe baithna)',
    p: P(stand, {pelvis: 0, torso: 2, head: 2, hipL: -88, knL: 168, footL: 100, hipR: -92, knR: 170, footR: 100, cloth: 0.62,
      shL: -30, elL: -40, handL: 'flat', shR: -36, elR: -36, handR: 'flat'})},
  balasana: {label: 'Balasana (bachche ki mudra)', ground: WITH_HANDS,
    p: P(stand, {pelvis: 40, torso: 99, head: 6, hipL: -128, knL: 168, footL: 100, hipR: -132, knR: 170, footR: 100, cloth: 0.62,
      shL: -186, elL: 0, handL: 'flat', shR: -190, elR: 0, handR: 'flat'})},
  allFours: {label: 'haath aur ghutne', ground: WITH_HANDS,
    p: P(stand, {pelvis: 72, torso: 56, head: -26, hipL: -72, knL: 90, footL: 88, hipR: -74, knR: 92, footR: 88, cloth: 0.62,
      shL: -24, elL: -58, wrL: -62, handL: 'flat', shR: -28, elR: -56, wrR: -62, handR: 'flat'})},
  // ---- belly (rot 90: head right, face down)
  lieFront: {label: 'Pet ke bal letna', ground: WITH_HANDS,
    p: P(stand, {rot: 90, pelvis: 0, torso: 0, head: -10, hipL: 0, knL: 0, footL: 70, hipR: 2, knR: 0, footR: 72, cloth: 0.62,
      shL: -24, elL: -118, handL: 'flat', shR: -30, elR: -112, handR: 'flat'})},
  cobra: {label: 'Bhujangasana (cobra)', ground: WITH_HANDS,
    p: P(stand, {rot: 90, pelvis: 0, torso: -44, head: -26, hipL: 4, knL: 0, footL: 72, hipR: 6, knR: 0, footR: 74, cloth: 0.62,
      shL: -40, elL: -10, handL: 'flat', shR: -46, elR: -8, handR: 'flat'})},
  downDog: {label: 'Adho Mukha Svanasana', ground: WITH_HANDS,
    p: P(stand, {pelvis: 108, torso: 132, head: 8, hipL: -74, knL: 0, footL: flat(108, -74, 0, -8), hipR: -78, knR: 2, footR: flat(108, -78, 2, -8),
      shL: -166, elL: 0, handL: 'flat', shR: -170, elR: 0, handR: 'flat', cloth: 0.62})},
  forwardFold: {label: 'aage jhukna (Uttanasana)', ground: WITH_HANDS,
    p: P(stand, {pelvis: 70, torso: 128, head: 10, hipL: -70, knL: 6, footL: flat(70, -70, 6), hipR: -72, knR: 8, footR: flat(70, -72, 8),
      shL: -150, elL: -10, handL: 'flat', shR: -156, elR: -8, handR: 'flat'})},

  // ---- standing yoga
  tree: {label: 'Vrikshasana (tree)',
    p: P(stand, {pelvis: 0, torso: 0, head: -2, hipL: 0, knL: 0, footL: 0, hipR: -44, knR: 118, footR: 30,
      shL: -172, elL: -14, handL: 'flat', shR: -168, elR: -18, handR: 'flat'})},
  warrior2: {label: 'Virabhadrasana II (warrior)',
    p: P(stand, {pelvis: 0, torso: 0, head: -6, hipL: 38, knL: 0, footL: flat(0, 38, 0), hipR: -62, knR: 66, footR: flat(0, -62, 66),
      shL: 90, elL: 0, handL: 'flat', shR: -90, elR: 0, handR: 'flat'})},
};
