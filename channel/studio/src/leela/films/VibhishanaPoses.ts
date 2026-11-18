// Vibhishana film v3 (2026-11-18): the pose library the film uses for sitters, throne and kneelers. ADDITIVE: every pose here is built from
// existing rig poses (Figure.tsx pose()) plus arm / head variants (numbers in VibhishanaPoseData.ts), so no existing pose, default or Arm maths is touched.
// Audit: channel/characters/drafts/vibhishana/fix-v3-pose-audit.md (run: node channel/characters/drafts/vibhishana/fix-v3-pose-audit-run.ts).
//  - sitCross (ground sukhasana, audited with the Rama sample): arm variants only change shoulders / elbows / head; the hips, legs and floor contact stay.
//  - sitThrone (Ravana on the throne, audited with the Vibhishana sample): arm variants only.
//  - kneelHan: one-knee kneel, the audited Hanuman pose of the Rama sample (hipY from ground2D, feet and knee on the floor).
import {pose} from '../Figure';
import type {PoseData} from '../Figure';
import {ARMV, TARMV, KH, KH_ARMS} from './VibhishanaPoseData';
import type {Var, TVar, KVar} from './VibhishanaPoseData';
export type {Var, TVar, KVar};

export const sitCross = (v: Var): PoseData => ({...pose('sitCross'), ...ARMV[v]});
export const sitThrone = (v: TVar): PoseData => ({...pose('sitThrone'), ...TARMV[v]});
export const kneelHan = (v: KVar): PoseData => ({...pose('stand'), ...KH, ...KH_ARMS[v]} as PoseData);

// standing gesture used when a figure speaks (instead of the same idle stand on every talking line)
export const GESTURE = ['bless', 'point', 'proud', 'bless'] as const;
