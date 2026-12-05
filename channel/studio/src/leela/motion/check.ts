// motion check (2026-11-21): physics of every pose a video uses, as the video draws it.
// Run through channel/tools/motion_check.py (bundles this file with esbuild). Pure TypeScript.
//   node check.cjs --list                      -> JSON list of every pose name the tools know
//   node check.cjs --poses a,b,c [--female]    -> JSON report for those poses
// For each pose: drawn as authored (origin on the floor, its own hipY) -> how far the lowest allowed point floats above
// or sinks below the floor; grounded by the motion tool -> the same after <Actor>/grounded(); joint limits.
import {pose as rigPose, type PoseName} from '../Figure';
import {MOVES} from './poses';
import {resolvePose, grounded} from './Actor';
import {fk} from '../anatomy/fk';
import {OLD_MALE, OLD_FEMALE} from '../anatomy/common';
import {romViolations} from '../anatomy/solve';
import type {Pose} from '../anatomy/types';

const RIG_NAMES: PoseName[] = ['stand', 'bless', 'bow', 'fold', 'point', 'hold', 'sit', 'walk', 'proud', 'flute', 'veena', 'cradle', 'angry', 'think',
  'pranam', 'kneel', 'kneel1', 'lie', 'touch', 'coverMouth', 'sitFloor', 'sitFloorHold', 'lungeMace', 'sitThrone', 'sitCross'];
const NAMES = [...new Set([...RIG_NAMES, ...Object.keys(MOVES)])];
const TOL = 4;
const DEFAULT = ['soleL', 'soleR', 'seat', 'kneeL', 'kneeR', 'ankleL', 'ankleR', 'head', 'torso'];

const args = process.argv.slice(2);
if (args.includes('--list')) {
  console.log(JSON.stringify(NAMES));
} else if (args.includes('--rig')) {
  console.log(JSON.stringify(RIG_NAMES));
} else {
  const i = args.indexOf('--poses');
  const want = (i >= 0 ? args[i + 1] : '').split(',').filter(Boolean);
  const geo = args.includes('--female') ? OLD_FEMALE : OLD_MALE;
  const out = want.filter((n) => NAMES.includes(n)).map((name) => {
    const r = resolvePose(name as PoseName);
    const groups = r.ground?.groups ?? DEFAULT;
    const low = (p: Pose) => {
      const sk = fk(p, geo);
      return Math.max(...groups.flatMap((g) => sk.groups[g]?.map((q) => q[1]) ?? []));
    };
    // authored: the rig pose with its own hipY (MOVES poses carry the stand hipY, so they are always "authored" as grounded by the tool)
    const authored = (RIG_NAMES as string[]).includes(name) && !MOVES[name] ? rigPose(name as PoseName) : grounded(name as PoseName);
    const gapRaw = low(authored as Pose);           // > 0 sinks, < 0 floats
    const gapTool = low(grounded(name as PoseName) as Pose);
    const fore = (k: string) => (authored.ls ? (k.endsWith('L') ? authored.ls[1] : authored.ls[3]) : 1);
    const rom = romViolations(authored as Pose).filter((v) => !(/^(kn|foot)[LR]$/.test(v.key) && fore(v.key) < 1));
    return {
      name,
      raw: Math.abs(gapRaw) <= TOL ? 'on the floor' : gapRaw < 0 ? `floats ${(-gapRaw).toFixed(0)} px` : `sinks ${gapRaw.toFixed(0)} px`,
      rawOk: Math.abs(gapRaw) <= TOL,
      toolOk: Math.abs(gapTool) <= TOL,
      rom: rom.map((v) => `${v.key} ${v.v.toFixed(0)} (limit ${v.lo}..${v.hi})`),
      romOk: rom.every((v) => v.over <= 5),
    };
  });
  console.log(JSON.stringify(out));
}
