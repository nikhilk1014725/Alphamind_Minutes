// Re-run: node channel/characters/drafts/vibhishana/fix-v3-pose-audit-run.ts > channel/characters/drafts/vibhishana/fix-v3-pose-audit.md
// Physics audit (body-physics skill) of every pose the Vibhishana film v3 places that is new or newly combined:
//  A. sitCross + arm variants (Rama sample math: 3D legs, support polygon in x-z, CoM from the skill segment ratios)
//  B. sitThrone + arm variants (Vibhishana sample math: seat contact + feet)
//  C. kneelHan (one-knee kneel, ground2D + side-plane CoM) in 'fold', 'talk', 'bow'
//  D. spot-check of the standing poses used in the stills (stand, bless, point, proud, think, hold, fold, lungeMace)
import * as R from '../../../studio/src/leela/PhysicsSampleRamaMath.ts';
import * as V from '../../../studio/src/leela/PhysicsSampleVibMath.ts';
import {ARMV, TARMV, KH, KH_ARMS} from '../../../studio/src/leela/films/VibhishanaPoseData.ts';
const f1 = (x: number) => x.toFixed(1);
const out: string[] = []; const P = (s = '') => out.push(s);
const BASE: any = {pelvis: -3, torso: 4, head: -3, hipL: 3, knL: 0, footL: 0, hipR: -12, knR: 16, footR: 0, shL: 14, elL: -16, shR: -16, elR: -26, wrL: 0, wrR: 0};
const lim = (rows: {name: string; val: number; lo: number; hi: number}[]) => rows.map((r) => ({...r, ok: r.val >= r.lo - 1e-9 && r.val <= r.hi + 1e-9, margin: Math.min(r.val - r.lo, r.hi - r.val)}));

P('# Physics audit: Vibhishana film v3 pose library');
P();
P('Skill: joint limits (neck +-45, lumbar flex 50 / ext 20, shoulder flex 180 / ext 45, elbow 0..145 (floor -5), hip flex 120 / ext 20 / abd 45, knee 0..135 (floor -5), ankle plantar 45 / dorsi 20) and CoM over the base of support (segment ratios head 8, trunk 50, upper arms 5, forearms+hands 4, thighs 20, shanks+feet 13). Sign: + flexion, - extension. Same math files as the two physics samples (PhysicsSampleRamaMath.ts, PhysicsSampleVibMath.ts); arm numbers from VibhishanaPoseData.ts.');
P('Re-run: `node channel/characters/drafts/vibhishana/fix-v3-pose-audit-run.ts`.');
P();

// ---------------- A. sitCross
P('## A. sitCross (ground sukhasana) with arm variants');
P();
P('Legs, hips, torso 2 and floor contact are the audited Rama-sample pose; a variant changes only shoulders, elbows, wrist, hand and head. Hips 22 above the floor, support polygon = sitting bones + knee / ankle contacts (x-z plane).');
P();
P('| Variant | CoM x / z (rig) | support hull x range | margin to hull edge | min joint-limit margin | lowest hand / head clearance above floor | verdict |');
P('|---|---|---|---|---|---|---|');
const SC: any = {pelvis: 0, torso: 2, head: 0, hipL: -90, knL: 166.1, footL: -76.1, hipR: -113.1, knR: 160.9, footR: -47.7, shR: 13.75, elR: -118, shL: -30.75, elL: -42.25, wrL: 0, wrR: 0};
for (const [name, v] of Object.entries(ARMV)) {
  const p = {...SC, ...v};
  const s = R.fk(p, R.LS, 0, -22, 0);
  const c = R.ramaCom(s), sup = R.ramaSupport(0);
  const mg = R.hullMargin(sup.hull, [c[0], c[2]]);
  const rows = lim(R.UPPER_LIMITS.map((l) => ({name: l.name, val: l.val(p), lo: l.lo, hi: l.hi})));
  const worst = rows.reduce((a, b) => (b.margin < a.margin ? b : a));
  const clr = Math.min(...[s.WL, s.WR, s.GL, s.GR, s.head, s.EL, s.ER].map((q) => R.GROUND_Y - q[1]));
  const xs = sup.hull.map((q) => q[0]);
  P(`| ${name} | ${f1(c[0])} / ${f1(c[2])} | ${f1(Math.min(...xs))} to ${f1(Math.max(...xs))} | ${f1(mg)} | ${f1(worst.margin)} (${worst.name}) | ${f1(clr)} | ${mg > 0 && rows.every((r) => r.ok) && clr > 0 ? 'PASS' : 'FAIL'} |`);
}
P();
P('Leg joints (true 3D, unchanged): near hip flexion / abduction / knee 113.9 / 22.2 / 127.9, far 90.0 / 24.0 / 127.9, all inside the skill windows (see rama/physics-sample-audit.md section 1).');
P();

// ---------------- B. sitThrone
P('## B. sitThrone (Ravana on the throne) with arm variants');
P();
P('Hip joint 22 above the cushion (rig y -122 with the feet on the dais step), both feet flat. CoM must sit over [rear of pelvis / seat contact .. front of the feet].');
P();
P('| Variant | CoM x (rig) | seat + feet x range | margin | min joint-limit margin | verdict |');
P('|---|---|---|---|---|---|');
const ST: any = {pelvis: 0, torso: 2, head: 0, hipL: -96.6, knL: 116.6, footL: -20, hipR: -100, knR: 95, footR: 5, shL: 20, elL: -70, shR: -28, elR: -100, wrL: 0, wrR: 0};
const mid = (a: number[], b: number[], f = 0.5) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
for (const [name, v] of Object.entries(TARMV)) {
  const p = {...ST, ...v};
  const s = V.fk(p, -40, -122, 0);
  const parts: [number, number[]][] = [[8, s.head], [50, mid(s.O, s.neck)], [2.5, mid(s.SL, s.EL)], [2.5, mid(s.SR, s.ER)], [2, mid(s.EL, s.WL, .8)], [2, mid(s.ER, s.WR, .8)],
    [10, mid(s.HL, s.KL)], [10, mid(s.HR, s.KR)], [6.5, mid(s.KL, s.AL, .55)], [6.5, mid(s.KR, s.AR, .55)]];
  let m = 0, cx = 0; for (const [w, q] of parts) { m += w; cx += w * q[0]; } cx /= m;
  const fx = [...s.footL, ...s.footR].map((q) => q[0]);
  const lo = Math.min(-40 - 26, ...fx), hi = Math.max(s.KR[0], ...fx);
  const mg = Math.min(cx - lo, hi - cx);
  const rows = V.limitCheck(p);
  const worst = rows.reduce((a, b) => (b.margin < a.margin ? b : a));
  P(`| ${name} | ${f1(cx)} | ${f1(lo)} to ${f1(hi)} | ${f1(mg)} | ${f1(worst.margin)} (${worst.name}) | ${mg > 0 && rows.every((r) => r.ok) ? 'PASS' : 'FAIL'} |`);
}
P();

// ---------------- C. kneelHan + D. standing
const flat = (p: any) => ({...p});
function side(name: string, p: any, ls = [1, 1, 1, 1] as [number, number, number, number], extra: {name: string; lo: number; hi: number; val: number}[] = []) {
  const g = R.ground2D(p, ls, 0);
  const c = R.hanCom(g.s);
  const bos = g.bos;
  const mg = bos ? Math.min(c.x - bos[0], bos[1] - c.x) : -999;
  const rows = lim([...R.UPPER_LIMITS.map((l) => ({name: l.name, val: l.val(p), lo: l.lo, hi: l.hi})), ...R.LEG_LIMITS_2D.map((l) => ({name: l.name, val: l.val(p), lo: l.lo, hi: l.hi})), ...extra]);
  const bad = rows.filter((r) => !r.ok);
  const worst = rows.reduce((a, b) => (b.margin < a.margin ? b : a));
  return {name, hipY: g.hipY, rigHipY: p.hipY, mg, bos, worst, bad, c};
}
P('## C. kneelHan (one-knee kneel): fold / talk / bow');
P();
P('| Variant | grounded hipY (ground2D) vs pose hipY | CoM x | support x range | margin | min joint-limit margin | limits out | verdict |');
P('|---|---|---|---|---|---|---|---|');
for (const [name, a] of Object.entries(KH_ARMS)) {
  const p: any = {...BASE, ...KH, ...a};
  const r = side(name, p);
  P(`| ${name} | ${f1(r.hipY)} vs ${f1(r.rigHipY)} | ${f1(r.c.x)} | ${r.bos ? f1(r.bos[0]) + ' to ' + f1(r.bos[1]) : 'none'} | ${f1(r.mg)} | ${f1(r.worst.margin)} (${r.worst.name}) | ${r.bad.map((b) => b.name).join(', ') || 'none'} | ${r.mg > 0 && r.bad.length === 0 && Math.abs(r.hipY - r.rigHipY) < 3 ? 'PASS' : 'CHECK'} |`);
}
P();
P('## D. Standing poses spot-check (side plane, ground2D, support = every foot contact)');
P();
P('| Pose | CoM x | support x range | margin | min joint-limit margin | limits out | verdict |');
P('|---|---|---|---|---|---|---|');
const POSES: Record<string, any> = {
  stand: {}, bless: {shR: -28, elR: -112, wrR: 8, shL: 10, elL: -20}, point: {shR: -92, elR: -8, head: -6}, hold: {shR: -22, elR: -74},
  proud: {hipR: -16, knR: 8, shR: 26, elR: -104, shL: 34, elL: -70, head: -8, torso: 2}, think: {shR: -30, elR: -140, wrR: 30, head: 8, shL: 18, elL: -60},
  fold: {shR: 20, elR: -146, shL: -30, elL: -120, head: 6}, foldStand: {shR: 20, elR: -140, shL: -30, elL: -118, head: 6},
  lungeMace: {pelvis: -3, torso: 8, head: -6, hipL: 14, knL: 49, footL: 12, hipR: -45, knR: 54, footR: -6, shL: 18, elL: -40, shR: -88, elR: -92},
};
for (const [name, o] of Object.entries(POSES)) {
  const p: any = {...BASE, ...o};
  const r = side(name, p);
  P(`| ${name} | ${f1(r.c.x)} | ${r.bos ? f1(r.bos[0]) + ' to ' + f1(r.bos[1]) : 'none'} | ${f1(r.mg)} | ${f1(r.worst.margin)} (${r.worst.name}) | ${r.bad.map((b) => `${b.name} ${f1(b.val)}`).join(', ') || 'none'} | ${r.mg > 0 && r.bad.length === 0 ? 'PASS' : 'CHECK'} |`);
}
P();
P('Notes. (1) lungeMace is audited in full (every frame) in physics-sample-audit.md; here it is only a static re-check. (2) the old `fold` pose has its elbow at -146, 1 degree past the 145 flexion limit; the film now draws every standing fold as `foldStand` (same pose, elbows -140 / -118) which passes. (3) sitThrone leaves the left ankle exactly on the 20 degree dorsiflexion limit (margin 0.0, inside); it is the audited pose from the Vibhishana sample and is left as it is. (4) The old both-knee `kneel` / `kneel1` poses are NOT used any more: their ankle value (90) is past the 45 plantarflexion limit; every kneel is kneelHan.');
console.log(out.join('\n'));
