# Physics audit: Vibhishana mace sample (lines 05.01 to 05.03)

Composition `PhysicsSampleVib` (1920x1080, 30 fps, 318 frames, 10.6 s). Math: `channel/studio/src/leela/PhysicsSampleVibMath.ts` (same code renders and audits). Re-run: `node channel/characters/drafts/vibhishana/physics-sample-audit-run.ts`.
Rig: Figure.tsx body `male`, s = 1, item `gada` in the right hand. Anatomical angle sign: + = first-named motion (flexion, plantarflexion), - = the opposite (extension, dorsiflexion). Skill limits: neck +-45, lumbar flex 50 / ext 20, shoulder flex 180 / ext 45, elbow 0..145 (floor -5), hip flex 120 / ext 20, knee 0..135 (floor -5), ankle plantar 45 / dorsi 20.

## 1. Keyframes (rig value -> anatomical angle; limit window in brackets; margin = nearest limit)

Time zero = voice.wav 179.10 s. Local times: 05.01 0.34 to 2.05 s, 05.02 2.59 to 5.04 s, 05.03 5.61 to 9.97 s.

| Joint [limit window] | K0 t=0 | K1 t=1 | K2 t=2.05 | K3 t=3.1 | K4 t=6 |
|---|---|---|---|---|---|
| Neck [-45..45] | -2.0 | -20.0 | -6.0 | 8.0 | 10.0 |
| Lumbar+thoracic [-20..50] | 5.0 | 29.0 | 11.0 | 5.0 | 5.0 |
| R shoulder (mace arm) [-45..180] | 12.0 | 50.0 | 88.0 | 84.0 | 76.0 |
| L shoulder [-45..180] | -10.0 | -20.0 | -18.0 | -14.0 | -10.0 |
| R elbow [-5..145] | 20.0 | 40.0 | 92.0 | 90.0 | 72.0 |
| L elbow [-5..145] | 14.0 | 30.0 | 40.0 | 34.0 | 26.0 |
| R hip (front) [-20..120] | 6.0 | 42.7 | 45.0 | 45.0 | 44.8 |
| L hip (back) [-20..120] | 4.2 | 36.5 | -14.0 | -14.0 | 0.5 |
| R knee [-5..135] | 10.7 | 62.6 | 54.0 | 54.0 | 40.4 |
| L knee [-5..135] | 16.1 | 79.9 | 46.0 | 46.0 | 61.6 |
| R ankle [-20..45] | -2.7 | -16.9 | -6.0 | -6.0 | 7.4 |
| L ankle [-20..45] | -9.9 | -4.4 | 12.0 | 12.0 | 10.9 |
| Pelvis tilt (rig, abs) | -2.0 | -3.0 | -3.0 | -3.0 | -3.0 |
| Wrists (rig; skill has no wrist limit, kept +-60) | 0.0/0.0 | 0.0/0.0 | 0.0/0.0 | 0.0/0.0 | 0.0/0.0 |

Min limit margin per keyframe (degrees to the nearest limit): K0 10.1, K1 3.1, K2 6.0, K3 6.0, K4 20.5.

Keyframe notes:
- K0 (0 s): stand, mace held loosely at the side.
- K1 (1 s): crouch, reach and grip; hips back over the rear foot.
- K2 (2.05 s): lungeMace, end of 05.01.
- K3 (3.1 s): 05.02: lunge softens, torso upright, head bowed, sad.
- K4 (6 s): 05.03: mace lowered, weight back over both feet.

## 2. Keyframe balance (CoM = skill mass ratios + mace 3% as extra mass, total 103%; rig units x forward; rear ball vertex anchor)

| Key | frame | CoM x | CoM above pelvis | Base of support x-range (grounded foot vertices) | margin to nearest edge | rear foot gap | front foot gap |
|---|---|---|---|---|---|---|---|
| K0 | 0 | 8.7 | 30.3 | -37.0 .. 61.6 | 45.7 | -0.0 | 0.0 |
| K1 | 30 | 65.8 | 32.7 | -0.0 .. 113.5 | 47.7 | 0.5 | 0.0 |
| K2 | 61 | 111.8 | 48.7 | -70.0 .. 217.8 | 106.0 | 1.3 | -0.0 |
| K3 | 93 | 104.1 | 49.9 | -70.0 .. 217.8 | 113.7 | 1.0 | -0.0 |
| K4 | 180 | 74.1 | 48.8 | -70.0 .. 217.1 | 142.9 | 0.0 | 2.6 |

(Frame numbers include the idle sway Figure.tsx adds, so values differ by a unit or two from the sway-free design numbers.)

## 3. Every-frame summary (318 frames, interpolated pose + idle sway, ground solved per frame)

- Frames with CoM outside the base of support: **0**.
- Smallest CoM margin to a BoS edge: **28.9 rig units (about 24.3 px on screen) at frame 17** (t = 0.57 s, K0h to next key).
- Frames where a foot was not grounded (gap above 4 units, so it would not count in the BoS): **0**. Largest foot gap on any frame: 3.1 units at frame 212 (the foot that is not the lowest hovers by that much, the solver keeps the lowest foot vertex exactly on the floor).
- Frames with a joint outside its skill limit: **0**. Clamped joints: **none needed** (no value was clamped at runtime; all values come straight from keyframes and linear joint-space interpolation, and every frame lands inside the window).
- Frames with shoulder flexion above 90 deg (would need scapular rhythm, rig has none): **0**. Frames with a wrist beyond +-60: 0.
- Lowest knee / elbow / wrist / mace butt / head point above the floor: 104.1 units at frame 303 (positive = nothing goes through the floor).

Smallest margin to a skill limit per joint over all 318 frames (degrees; value at that frame):

| Joint | min margin | at frame | anatomical angle there |
|---|---|---|---|
| Neck | 25.0 | 30 | -20.0 |
| Lumbar+thoracic | 21.0 | 30 | 29.0 |
| R shoulder (mace arm) | 57.0 | 0 | 12.0 |
| L shoulder | 25.0 | 30 | -20.0 |
| R elbow | 25.0 | 0 | 20.0 |
| L elbow | 19.0 | 0 | 14.0 |
| R hip (front) | 26.0 | 0 | 6.0 |
| L hip (back) | 6.0 | 62 | -14.0 |
| R knee | 15.7 | 0 | 10.7 |
| L knee | 21.1 | 0 | 16.1 |
| R ankle | 3.1 | 30 | -16.9 |
| L ankle | 6.5 | 17 | -13.5 |

## 4. Foot sliding and hip travel (rig units; x0.84 for screen pixels at the film scale)

Both feet stay on the floor on every frame (needed so the base of support is a valid static check), so a foot glides instead of stepping. Anchor: rear ball vertex fixed at world x 0 until t = 1.15 s, then glides to -70 by 2.05 s.

| Phase | frames | rear ball moves | front ball moves | hips move |
|---|---|---|---|---|
| K0 to K1 (crouch, grip) | 0..30 | -0.0 | 51.9 | 13.3 |
| K1 to K2 (lunge) | 35..62 | -70.0 | 104.3 | 77.2 |
| K2 to K3 (soften) | 72..93 | -0.0 | 0.0 | -0.2 |
| K3 to K4 (weight back) | 156..180 | 0.0 | 0.1 | -30.7 |

Whole clip: rear foot total path 70.0, front foot total path 156.5, peak glide speed rear 216.5 / front 324.5 units per second. Hold phases (K2 to K3 hold, K3 to K4 hold) move the feet by less than 3 units (sway only).

## 5. How the in-betweens were made

- Joint angles are interpolated with easeInOut (cubic) between keyframes; K0 to K1 and K1 to K2 pass through 2 and 3 extra IK-solved poses (feet planted, flat or heel-up as planned), joined piecewise-linearly in joint space on the same eased progress, so the legs never cross the floor or leave it (a plain two-key interpolation of the same transition left the front foot 12 units above the floor on frames 43 to 52, which dropped the CoM outside the single-foot base).
- Per frame: hipY is solved so the lowest foot vertex touches the floor, ox so the rear ball vertex sits on the anchor, then FK, CoM and limits are evaluated. The idle sway Figure.tsx adds (torso +1.4 x, pelvis +0.4 x of sin(t/45) x 1.2 deg) is included in the numbers.
- CoM: head 8, trunk 50, upper arms 2.5 + 2.5, forearms+hands 2 + 2, thighs 10 + 10, shanks+feet 6.5 + 6.5 (skill ratios), mace 3 extra (70% at the ball, 30% on the shaft, 137 above the grip). BoS = x-range of foot outline vertices (heel, ball, two toe points) within 6 units of the floor on feet whose lowest vertex is within 4 units of the floor. Side view, so BoS is a line interval in x.

## 6. Deviations from the earlier lungeMace sample (stated, not hidden)

- K2 = pose `lungeMace` with the rear knee trimmed 49 to 46 deg so the rear toe touches the floor (with 49 the rear foot hovered 4.8 units, outside the 4-unit contact rule, which left only the front foot as the base). Figure.tsx `lungeMace` itself is unchanged.
- The earlier sample doc called the back-hip extension 19 deg "against the trunk". Re-derived: thigh minus trunk angle is 3 deg there, so the earlier clamp to 14 was not needed; the audit uses hip angle against the pelvis (the rig value), which is what the skill limit measures.
- Mace stays in the hand from frame 0 (the rig attaches the item to the hand and always draws it upright), so K0 is "mace held loosely" and K1 is the regrip: the fist closes at 0.8 s while the arm reaches down and forward. The mace cannot lie on the ground in this rig.
- No pose was added to Figure.tsx: Figure accepts a pose object, so the composition passes the per-frame joint values directly.

## 7. Verdict

**PASS.** All 318 frames: joints inside the skill limits (smallest margin 3.1 deg), both feet on the floor, CoM inside the base of support (smallest margin 28.9 units at frame 17), nothing through the floor, nothing clamped. Visual caveat: feet glide on the floor during the crouch and the lunge (section 4), because a real step would leave single support and break the static check.

## 8. Ravana, pose `sitThrone` (added 2026-11-18, owner: "ravan ki taange abi b sahi nahi lag rehi")

Problem seen at t = 5 s with the old `sit`: hips floated in front of the seat, both legs drawn on top of each other (same angles), rigid L. New additive pose `sitThrone` in Figure.tsx (`sit` and every other pose untouched), used for Ravana in PhysicsSampleVib only. Audit script: `ravana-sit-audit-run.ts` (same FK and limits as sections 1-5; Figure.tsx draws the far leg at x -19 in the darker skin tone, the near leg at +19, so the fix is a different angle set, not a rig change).

Placement: the throne seat cushion top is y 626 (Places.tsx, rect y 626, h 56), the feet stand on the top step at y 716 (SABHA_SEAT), so the seat is 90 px = 98 rig units above the step. hipY -122, ox -40 (hips moved back toward the backrest). Hip joint at world y 603.8; underside of the thigh and buttock (22 below the hip joint) at 624.0, which is 2 px above the cushion top and covered by the dhoti, so he sits on the cushion. Both soles at rig y 2.9 / 3.0 (ground 3): both feet flat on the step.

| Joint | Value (rig) | Anatomical | Limit | Result |
|---|---|---|---|---|
| Near hip (R) | -100 | flexion 100 (thigh 10 above horizontal) | -20..120 | ok |
| Near knee (R) | 95 | flexion 95 | -5..135 | ok |
| Near ankle (R) | 5 | plantarflexion 5, foot flat | -20..45 | ok |
| Far hip (L) | -96.6 | flexion 96.6 (thigh 6.6 up) | -20..120 | ok |
| Far knee (L) | 116.6 | flexion 116.6, foot tucked under the knee | -5..135 | ok |
| Far ankle (L) | -20 | dorsiflexion 20 (edge of limit, 0 margin) | -20..45 | ok (at limit) |
| Lumbar + thoracic | 2 | flexion 2 | -20..50 | ok |
| Neck | 0 | 0 | -45..45 | ok |
| R shoulder / elbow (sword arm) | -28 / -100 | flexion 28 / 100 | 0..180 / 0..145 | ok (as in `sit`) |
| L shoulder / elbow | 20 / -70 | extension 20 / flexion 70 | -45..180 / -5..145 | ok |

Legs now read as two: near foot ball at x 145.9, far foot at x 12.7 (about 60 world px apart on screen); near knee (101, -144), far knee (64, -136), far shin darker and slanted back. Nothing clamped.

Seated CoM check (skill ratios, sword mass ignored): CoM rig (-7.6, -185.9), world x 967, y 545. Base of support for a seated body = seat contact (buttock rear x -66 to near knee x 101, thighs rest on the cushion) joined with the feet (x 12.7 to 145.9). Combined support x -66 to 146. CoM x -7.6 is inside it, 58 from the rear edge and 154 from the front; it sits over the seat, behind the feet (feet alone would not hold it, the seat does, which is correct for a seated figure). PASS.
