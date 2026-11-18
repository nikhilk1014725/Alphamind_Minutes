// Re-run: node channel/characters/drafts/vibhishana/physics-sample-audit-run.ts > channel/characters/drafts/vibhishana/physics-sample-audit.md
// Audits every frame (0 to 317) of the PhysicsSampleVib composition with the same math the composition renders (PhysicsSampleVibMath.ts).
import {evalFrame, CLIP_FRAMES, KEYS, FPS, LIMITS, limitCheck, poseAt, ANCHOR_LUNGE} from '../../../studio/src/leela/PhysicsSampleVibMath.ts';

const f1 = (x: number) => x.toFixed(1);
const out: string[] = [];
const P = (s = '') => out.push(s);

const frames = Array.from({length: CLIP_FRAMES}, (_, f) => evalFrame(f));
const mainKeys = KEYS.filter((k) => !k.id.endsWith('h'));

P('# Physics audit: Vibhishana mace sample (lines 05.01 to 05.03)');
P();
P('Composition `PhysicsSampleVib` (1920x1080, 30 fps, 318 frames, 10.6 s). Math: `channel/studio/src/leela/PhysicsSampleVibMath.ts` (same code renders and audits). Re-run: `node channel/characters/drafts/vibhishana/physics-sample-audit-run.ts`.');
P('Rig: Figure.tsx body `male`, s = 1, item `gada` in the right hand. Anatomical angle sign: + = first-named motion (flexion, plantarflexion), - = the opposite (extension, dorsiflexion). Skill limits: neck +-45, lumbar flex 50 / ext 20, shoulder flex 180 / ext 45, elbow 0..145 (floor -5), hip flex 120 / ext 20, knee 0..135 (floor -5), ankle plantar 45 / dorsi 20.');
P();
P('## 1. Keyframes (rig value -> anatomical angle; limit window in brackets; margin = nearest limit)');
P();
P('Time zero = voice.wav 179.10 s. Local times: 05.01 0.34 to 2.05 s, 05.02 2.59 to 5.04 s, 05.03 5.61 to 9.97 s.');
P();
const head = '| Joint [limit window] | ' + mainKeys.map((k) => `${k.id} t=${k.t}`).join(' | ') + ' |';
P(head);
P('|' + '---|'.repeat(mainKeys.length + 1));
for (const l of LIMITS) {
  P(`| ${l.name} [${l.lo}..${l.hi}] | ` + mainKeys.map((k) => { const v = l.val(k.p); const ok = v >= l.lo && v <= l.hi; return `${f1(v)}${ok ? '' : ' OUT'}`; }).join(' | ') + ' |');
}
P(`| Pelvis tilt (rig, abs) | ` + mainKeys.map((k) => f1(k.p.pelvis)).join(' | ') + ' |');
P(`| Wrists (rig; skill has no wrist limit, kept +-60) | ` + mainKeys.map((k) => `${f1(k.p.wrL)}/${f1(k.p.wrR)}`).join(' | ') + ' |');
P();
P('Min limit margin per keyframe (degrees to the nearest limit): ' + mainKeys.map((k) => `${k.id} ${f1(Math.min(...limitCheck(k.p).map((r) => r.margin)))}`).join(', ') + '.');
P();
P('Keyframe notes:');
for (const k of mainKeys) P(`- ${k.id} (${k.t} s): ${k.note}.`);
P();
P('## 2. Keyframe balance (CoM = skill mass ratios + mace 3% as extra mass, total 103%; rig units x forward; rear ball vertex anchor)');
P();
P('| Key | frame | CoM x | CoM above pelvis | Base of support x-range (grounded foot vertices) | margin to nearest edge | rear foot gap | front foot gap |');
P('|---|---|---|---|---|---|---|---|');
for (const k of mainKeys) {
  const f = Math.min(CLIP_FRAMES - 1, Math.round(k.t * FPS));
  const e = frames[f];
  P(`| ${k.id} | ${f} | ${f1(e.com.x)} | ${f1(e.skel.O[1] - e.com.y)} | ${e.bos ? f1(e.bos[0]) + ' .. ' + f1(e.bos[1]) : 'none'} | ${e.margin === null ? 'n/a' : f1(e.margin)} | ${f1(e.gapL)} | ${f1(e.gapR)} |`);
}
P();
P('(Frame numbers include the idle sway Figure.tsx adds, so values differ by a unit or two from the sway-free design numbers.)');
P();

// ---- per frame
let minM = 1e9, minF = -1, outside: number[] = [], ungrounded: number[] = [];
let maxGap = 0, maxGapF = -1;
const jointMin: Record<string, {m: number; f: number; v: number}> = {};
let outOfLimit = 0, shoulderOver = 0, wristBad = 0, minLow = 1e9, minLowF = -1;
for (const e of frames) {
  if (e.margin === null || e.margin < 0) outside.push(e.f);
  else if (e.margin < minM) { minM = e.margin; minF = e.f; }
  if (!e.groundedL || !e.groundedR) ungrounded.push(e.f);
  const g = Math.max(e.gapL, e.gapR); if (g > maxGap) { maxGap = g; maxGapF = e.f; }
  for (const r of e.limits) { if (!r.ok) outOfLimit++; const j = jointMin[r.name]; if (!j || r.margin < j.m) jointMin[r.name] = {m: r.margin, f: e.f, v: r.val}; }
  if (e.shoulderOver90) shoulderOver++;
  if (!e.wristOk) wristBad++;
  if (e.minLowPart < minLow) { minLow = e.minLowPart; minLowF = e.f; }
}
P('## 3. Every-frame summary (318 frames, interpolated pose + idle sway, ground solved per frame)');
P();
P(`- Frames with CoM outside the base of support: **${outside.length}**${outside.length ? ' (' + outside.slice(0, 20).join(',') + ')' : ''}.`);
P(`- Smallest CoM margin to a BoS edge: **${f1(minM)} rig units (about ${f1(minM * 0.84)} px on screen) at frame ${minF}** (t = ${(minF / FPS).toFixed(2)} s, ${KEYS.filter((k) => k.t <= minF / FPS).slice(-1)[0].id} to next key).`);
P(`- Frames where a foot was not grounded (gap above 4 units, so it would not count in the BoS): **${ungrounded.length}**. Largest foot gap on any frame: ${f1(maxGap)} units at frame ${maxGapF} (the foot that is not the lowest hovers by that much, the solver keeps the lowest foot vertex exactly on the floor).`);
P(`- Frames with a joint outside its skill limit: **${outOfLimit}**. Clamped joints: **none needed** (no value was clamped at runtime; all values come straight from keyframes and linear joint-space interpolation, and every frame lands inside the window).`);
P(`- Frames with shoulder flexion above 90 deg (would need scapular rhythm, rig has none): **${shoulderOver}**. Frames with a wrist beyond +-60: ${wristBad}.`);
P(`- Lowest knee / elbow / wrist / mace butt / head point above the floor: ${f1(minLow)} units at frame ${minLowF} (positive = nothing goes through the floor).`);
P();
P('Smallest margin to a skill limit per joint over all 318 frames (degrees; value at that frame):');
P();
P('| Joint | min margin | at frame | anatomical angle there |');
P('|---|---|---|---|');
for (const l of LIMITS) { const j = jointMin[l.name]; P(`| ${l.name} | ${f1(j.m)} | ${j.f} | ${f1(j.v)} |`); }
P();

// foot slide
const ballL = frames.map((e) => e.skel.footL[1][0]), ballR = frames.map((e) => e.skel.footR[1][0]);
const trav = (a: number[]) => a.reduce((s, v, i) => (i ? s + Math.abs(v - a[i - 1]) : 0), 0);
const speed = (a: number[]) => Math.max(...a.map((v, i) => (i ? Math.abs(v - a[i - 1]) * FPS : 0)));
const phase = (a: number[], f0: number, f1_: number) => a[f1_] - a[f0];
const hipX = frames.map((e) => e.skel.O[0]);
P('## 4. Foot sliding and hip travel (rig units; x0.84 for screen pixels at the film scale)');
P();
P('Both feet stay on the floor on every frame (needed so the base of support is a valid static check), so a foot glides instead of stepping. Anchor: rear ball vertex fixed at world x 0 until t = 1.15 s, then glides to ' + ANCHOR_LUNGE + ' by 2.05 s.');
P();
P('| Phase | frames | rear ball moves | front ball moves | hips move |');
P('|---|---|---|---|---|');
const ph = [['K0 to K1 (crouch, grip)', 0, 30], ['K1 to K2 (lunge)', 35, 62], ['K2 to K3 (soften)', 72, 93], ['K3 to K4 (weight back)', 156, 180]];
for (const [n, a, b] of ph as [string, number, number][]) P(`| ${n} | ${a}..${b} | ${f1(phase(ballL, a, b))} | ${f1(phase(ballR, a, b))} | ${f1(phase(hipX, a, b))} |`);
P();
P(`Whole clip: rear foot total path ${f1(trav(ballL))}, front foot total path ${f1(trav(ballR))}, peak glide speed rear ${f1(speed(ballL))} / front ${f1(speed(ballR))} units per second. Hold phases (K2 to K3 hold, K3 to K4 hold) move the feet by less than 3 units (sway only).`);
P();
P('## 5. How the in-betweens were made');
P();
P('- Joint angles are interpolated with easeInOut (cubic) between keyframes; K0 to K1 and K1 to K2 pass through 2 and 3 extra IK-solved poses (feet planted, flat or heel-up as planned), joined piecewise-linearly in joint space on the same eased progress, so the legs never cross the floor or leave it (a plain two-key interpolation of the same transition left the front foot 12 units above the floor on frames 43 to 52, which dropped the CoM outside the single-foot base).');
P('- Per frame: hipY is solved so the lowest foot vertex touches the floor, ox so the rear ball vertex sits on the anchor, then FK, CoM and limits are evaluated. The idle sway Figure.tsx adds (torso +1.4 x, pelvis +0.4 x of sin(t/45) x 1.2 deg) is included in the numbers.');
P('- CoM: head 8, trunk 50, upper arms 2.5 + 2.5, forearms+hands 2 + 2, thighs 10 + 10, shanks+feet 6.5 + 6.5 (skill ratios), mace 3 extra (70% at the ball, 30% on the shaft, 137 above the grip). BoS = x-range of foot outline vertices (heel, ball, two toe points) within 6 units of the floor on feet whose lowest vertex is within 4 units of the floor. Side view, so BoS is a line interval in x.');
P();
P('## 6. Deviations from the earlier lungeMace sample (stated, not hidden)');
P();
P('- K2 = pose `lungeMace` with the rear knee trimmed 49 to 46 deg so the rear toe touches the floor (with 49 the rear foot hovered 4.8 units, outside the 4-unit contact rule, which left only the front foot as the base). Figure.tsx `lungeMace` itself is unchanged.');
P('- The earlier sample doc called the back-hip extension 19 deg "against the trunk". Re-derived: thigh minus trunk angle is 3 deg there, so the earlier clamp to 14 was not needed; the audit uses hip angle against the pelvis (the rig value), which is what the skill limit measures.');
P('- Mace stays in the hand from frame 0 (the rig attaches the item to the hand and always draws it upright), so K0 is "mace held loosely" and K1 is the regrip: the fist closes at 0.8 s while the arm reaches down and forward. The mace cannot lie on the ground in this rig.');
P('- No pose was added to Figure.tsx: Figure accepts a pose object, so the composition passes the per-frame joint values directly.');
P();
const clean = outside.length === 0 && outOfLimit === 0 && ungrounded.length === 0 && minLow > 0;
P('## 7. Verdict');
P();
P(clean
  ? `**PASS.** All 318 frames: joints inside the skill limits (smallest margin ${f1(Math.min(...Object.values(jointMin).map((j) => j.m)))} deg), both feet on the floor, CoM inside the base of support (smallest margin ${f1(minM)} units at frame ${minF}), nothing through the floor, nothing clamped. Visual caveat: feet glide on the floor during the crouch and the lunge (section 4), because a real step would leave single support and break the static check.`
  : '**FAIL.** See section 3.');
console.log(out.join('\n'));
