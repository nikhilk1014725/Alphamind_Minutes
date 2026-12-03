// CLI for the anatomy audit (2026-11-21). Run from channel/studio via run-audit.sh (bundles Figure.tsx for the old presets).
//   audit old   [--preset rama|sita]          every existing pose() name on the current rig (old geometry), plus old walk cycle
//   audit new   [--sex male|female|both] [--pose NAME]   every new pose (PHASE B set) on the new body model
//   audit gait  [--sex ...] [--kind walk|slowRoyal|run] [--frames 33]   foot lock, slip, ROM over a full cycle
//   audit ease  [--sex ...] [--from NAME] [--to NAME] [--overshoot 0.8]  ease at a pose change
//   audit all   [--json PATH]                 everything above (writes JSON when --json is given)
//   solve       [--sex ...] [--pose NAME] [--write]   re-run the constraint solver; --write freezes numbers into poses.ts SOLVED
import {writeFileSync, readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pose as oldPose, type PoseName} from '../Figure.tsx';
import {CAST} from '../Cast.tsx';
import {MODELS, SPECS, SOLVED, buildPose, solvePose} from './poses.ts';
import {OLD_MALE, OLD_FEMALE} from './common.ts';
import {auditPose, auditSequence, auditEase, limbCheck, type Check, type Status, type Support} from './audit.ts';
import {gaitCycle, type GaitKind} from './gait.ts';
import type {BodyModel, Geo, Pose, Sex} from './types.ts';

const args = process.argv.slice(2);
const cmd = args[0];
const opt = (k: string, d?: string) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const all = (k: string) => args.flatMap((a, i) => (a === '--' + k ? [args[i + 1]] : []));
const sexes = (): Sex[] => { const s = opt('sex', 'both'); return s === 'both' ? ['male', 'female'] : [s as Sex]; };
const results: {group: string; item: string; status: Status; checks: Check[]}[] = [];

const FEET = (extra: Support = {ground: []}): Support => ({...extra, ground: [{g: 'soleL', y: 0}, {g: 'soleR', y: 0}], bos: ['soleL', 'soleR']});
// Support declared for every existing pose() name (the floor or seat it is meant to sit on, as the film uses it)
const OLD_SUP: Record<string, Support> = {
  stand: FEET(), bless: FEET(), bow: FEET(), fold: FEET(), point: FEET(), hold: FEET(), proud: FEET(), angry: FEET(), think: FEET(),
  flute: FEET(), veena: FEET(), cradle: FEET(), touch: FEET(), coverMouth: FEET(), lungeMace: FEET(),
  walk: {ground: [{g: 'soles', y: 0}], bos: ['soles']},
  sit: {ground: [{g: 'soleL', y: 0}, {g: 'soleR', y: 0}, {g: 'seat', y: -147}], bos: ['seat', 'soleL', 'soleR']},
  sitThrone: {ground: [{g: 'soleL', y: 0}, {g: 'soleR', y: 0}], bos: ['seat', 'soleL', 'soleR']},
  sitFloor: {ground: [{g: 'seat', y: 0}], bos: ['seat']},
  sitFloorHold: {ground: [{g: 'seat', y: 0}], bos: ['seat']},
  sitCross: {ground: [{g: 'seat', y: 0}], bos: ['seat', 'kneeL', 'kneeR', 'soleL', 'soleR']},   // cross-legged: the knees and feet widen the base
  kneel: {ground: [{g: 'kneeL', y: 0}, {g: 'kneeR', y: 0}], bos: ['kneeL', 'kneeR']},
  kneel1: {ground: [{g: 'kneeL', y: 0}, {g: 'soleR', y: 0}], bos: ['kneeL', 'soleR']},
  pranam: {ground: [{g: 'all', y: 0}], lying: true},
  lie: {ground: [{g: 'all', y: 0}], lying: true},
};
// old poses the film draws with a fixed hip height: report the seat height they imply (for the film's own drawn seat)
const OLD_NOTE: Record<string, string> = {
  sit: 'chair seat assumed 0.245 H = 147 px', sitThrone: 'throne cushion height is set by the film; feet checked on the floor',
  sitFloor: 'floor sit needs the seat at the floor or a mat of the implied height', sitFloorHold: 'same as sitFloor',
};

function report(group: string, item: string, checks: Check[]) {
  const status = checks.some((c) => c.status === 'FAIL') ? 'FAIL' : checks.some((c) => c.status === 'WARN') ? 'WARN' : 'PASS';
  results.push({group, item, status, checks});
  console.log(`${status.padEnd(5)} ${group} / ${item}`);
  for (const c of checks) if (c.status !== 'PASS') console.log(`        ${c.id.padEnd(10)} ${c.status.padEnd(5)} ${c.value}${c.note ? '  [' + c.note + ']' : ''}`);
}

function oldGeoFor(preset: string): {geo: Geo; body: 'male' | 'female'; c: any} {
  const e = CAST[preset];
  if (!e) throw new Error(`no preset ${preset}`);
  const body = e.c.body === 'female' ? 'female' : 'male';
  return {geo: body === 'female' ? OLD_FEMALE : OLD_MALE, body, c: e.c};
}

function doOld() {
  const presets = all('preset').length ? all('preset') : ['rama', 'sita'];
  for (const preset of presets) {
    const {geo, body} = oldGeoFor(preset);
    const model: BodyModel = MODELS[body];
    const lim = limbCheck(model, geo);
    report('old-limbs', `${preset} (${body}) vs ${body} model`, lim);
    for (const name of Object.keys(OLD_SUP)) {
      const p = oldPose(name as PoseName, 0) as unknown as Pose;
      const r = auditPose(model, geo, p, OLD_SUP[name], 0);
      if (OLD_NOTE[name]) r.checks.push({id: 'note', status: 'NA', value: OLD_NOTE[name]});
      report('old-pose', `${preset}: ${name}`, r.checks);
    }
    // old walk over one full cycle (the film's walk is a plain sine, no foot lock)
    const frames: Pose[] = Array.from({length: 38}, (_, t) => oldPose('walk', t) as unknown as Pose);
    const sq = auditSequence(model, geo, frames);
    report('old-walk', `${preset}: walk cycle (38 frames, t=0..37)`, sq.checks);
  }
}

function doNew(which?: string) {
  for (const sex of sexes()) {
    const model = MODELS[sex];
    for (const name of Object.keys(SPECS)) {
      if (which && which !== name) continue;
      const spec = SPECS[name];
      const p = buildPose(sex, name);
      const sup: Support = {
        ground: [{g: spec.anchor.groups.length === 1 ? spec.anchor.groups[0] : spec.anchor.groups, y: spec.anchor.y}, ...(spec.eq ?? []).map((e) => ({g: e.group, y: e.y}))],
        bos: spec.bos, lying: spec.anchor.groups.includes('all'),
      };
      const r = auditPose(model, model.geo, p, sup, 0);
      r.checks.push({id: 'frozen', status: SOLVED[sex][name] || !spec.free.length ? 'PASS' : 'WARN', value: SOLVED[sex][name] ? 'numbers frozen from solver' : 'not solved yet: run solve --write'});
      report(`new-${sex}`, name, r.checks);
    }
  }
}

function doGait() {
  for (const sex of sexes()) for (const kind of (opt('kind') ? [opt('kind')!] : ['walk', 'slowRoyal', 'run']) as GaitKind[]) {
    const model = MODELS[sex];
    const N = Number(opt('frames', '33'));
    const frames = gaitCycle(model, kind, N);
    const sq = auditSequence(model, model.geo, frames);
    const worstPose = frames.map((p) => auditPose(model, model.geo, p, {ground: []}).checks.find((c) => c.id === 'rom')!.status).filter((s) => s !== 'PASS');
    const rom: Check = {id: 'rom', status: worstPose.length ? 'WARN' : 'PASS', value: `${worstPose.length} of ${frames.length} frames with a joint outside its limit`};
    const hipRange = Math.max(...frames.map((p) => p.hipY)) - Math.min(...frames.map((p) => p.hipY));
    report(`gait-${sex}`, `${kind} (${N} frames)`, [...sq.checks, rom, {id: 'bob', status: 'NA', value: `hip height range ${hipRange.toFixed(1)} px`}]);
  }
}

function doEase() {
  for (const sex of sexes()) {
    const from = buildPose(sex, opt('from', 'standIdle')!), to = buildPose(sex, opt('to', 'sitChair')!);
    const os = opt('overshoot');
    report(`ease-${sex}`, `${opt('from', 'standIdle')} -> ${opt('to', 'sitChair')}`, [auditEase(from, to, 30, os ? Number(os) : undefined).checks[0]]);
  }
}

function doSolve() {
  const frozen: Record<string, Record<string, Partial<Pose>>> = {male: {}, female: {}};
  for (const sex of sexes()) for (const name of Object.keys(SPECS)) {
    if (opt('pose') && opt('pose') !== name) continue;
    if (!SPECS[name].free.length) continue;
    const r = solvePose(sex, name);
    const vals: Record<string, number> = {};
    for (const k of SPECS[name].free) vals[k] = (r.pose as any)[k];
    frozen[sex][name] = vals;
    console.log(`${sex} ${name}: cost ${r.cost.toFixed(1)}, eq err ${r.eqErr.toFixed(2)}, CoM margin ${r.comMargin.toFixed(1)}, lowest point under floor ${r.sinkMax.toFixed(1)}, ROM over ${r.rom.map((v) => v.key).join(',') || 'none'}`);
  }
  if (args.includes('--write')) {
    const file = resolve('src/leela/anatomy/poses.ts');
    const src = readFileSync(file, 'utf8');
    const block = `export const SOLVED: Record<Sex, Record<string, Partial<Pose>>> = ${JSON.stringify(frozen, null, 1).replace(/\n/g, '\n')};`;
    const next = src.replace(/export const SOLVED: Record<Sex, Record<string, Partial<Pose>>> = [\s\S]*?;\n/, block + '\n');
    writeFileSync(file, next);
    console.log('wrote SOLVED to', file);
  }
}

if (cmd === 'audit') {
  const what = args[1];
  if (what === 'old') doOld();
  else if (what === 'new') doNew(opt('pose'));
  else if (what === 'gait') doGait();
  else if (what === 'ease') doEase();
  else if (what === 'all') { doOld(); doNew(); doGait(); for (const s of sexes()) { process.argv.push(); } }
} else if (cmd === 'solve') doSolve();
else console.log('usage: audit old|new|gait|ease|all, or solve [--write]  (see header of cli.ts)');

const jsonPath = opt('json');
if (jsonPath) writeFileSync(jsonPath, JSON.stringify(results, null, 1));
const tally = {PASS: 0, WARN: 0, FAIL: 0};
for (const r of results) tally[r.status]++;
if (results.length) console.log(`\n${results.length} items: PASS ${tally.PASS}, WARN ${tally.WARN}, FAIL ${tally.FAIL}${jsonPath ? '  json: ' + jsonPath : ''}`);
