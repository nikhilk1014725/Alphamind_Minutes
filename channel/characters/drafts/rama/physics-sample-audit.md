# Physics audit: Rama seated sample (lines 06.10 to 06.12)

Composition `PhysicsSampleRama` (1920x1080, 30 fps, 231 frames, 7.7 s, voice.wav 247.10 to 254.80 s). Math: `channel/studio/src/leela/PhysicsSampleRamaMath.ts` (same code renders and audits). Re-run: `node channel/characters/drafts/rama/physics-sample-audit-run.ts`. Leg design script: `rama-legs-design.ts` (first draft of the 3D idea; final numbers live in the Math file, DESIGN).
Rig: Figure.tsx body `male`, s = 1. New pose `sitCross` (additive) uses two new optional pose fields: `ls` (leg foreshortening) and `cloth` (shorter waist drape and shawl on the floor). Sign: + = flexion / plantarflexion, - = extension / dorsiflexion. Skill limits: neck +-45, lumbar flex 50 / ext 20, shoulder flex 180 / ext 45, elbow 0..145 (floor -5), hip flex 120 / ext 20 / abd 45, knee 0..135 (floor -5), ankle plantar 45 / dorsi 20.

## 0. How the cross-legged seat is built (honest note)

A true side view cannot show sukhasana: the thighs spread out sideways (abduction) and the shins cross in depth, so in a pure profile the rig (one flat plane, fixed bone lengths) would fold the shin back flat over the thigh (knee flexion 180 deg, over the 135 limit) or push it through the floor. So the legs are built in 3D (x forward, y up, z toward the viewer) with true angles that obey the skill limits, and then projected to the picture (view turned 5 deg). The projection shortens the bones, which the rig draws through `ls` (thigh near/far x0.95 / x0.87, shin near/far x0.37 / x0.16). The torso and arms stay in the side plane. Consequences for the audit:
- Leg joint angles in sections 1 and 3 are the TRUE 3D angles (hip flexion + abduction, knee flexion, ankle), not the projected rig values (which are -113 / 161 etc. and meaningless as anatomy).
- Support polygon and centre of mass are computed in 3D, on the floor plane (x forward, z sideways).
- Not modelled: hip external rotation (needed for a real sukhasana, about 30 to 45 deg; the skill has no limit for it), pelvic tilt (fixed 0), the tail of Hanuman (about 3% of mass), the dhoti and shawl.

3D leg design (rig units, hip joint 22 above the floor, x forward from the pelvis, z toward the viewer; ht = height above the floor):

| Leg | knee (x, ht, z) | ankle (x, ht, z) | hip flexion | hip abduction | knee flexion | true ankle (foot flat, toes forward) |
|---|---|---|---|---|---|---|
| near (right, drawn in front, knee raised) | 105.0, 68.5, 65.8 | 80.0, 36.0, -57.6 | 113.9 | 22.2 | 127.9 | -11.1 |
| far (left, behind, knee on the floor) | 113.3, 22.0, -69.4 | 82.0, 17.0, 56.6 | 90.0 | 24.0 | 127.9 | -13.9 |

Near shin crosses over the far shin at z = 0: near shin centre line is 51.2 vs 19.2 above the floor, 31.9 apart (shin thickness about 25 to 30, so the near shin rests on the far one).

## 1. Keyframes (anatomical angle; limit window in brackets)

Time zero = voice.wav 247.10 s. Local times: 06.10 0.28 to 2.10 s, 06.11 2.10 to 4.81 s, 06.12 5.37 to 7.35 s.

### Rama

| Joint [window] | R0 t=0 | R1 t=1.2 | R2 t=2.9 | R3 t=3.6 | R4 t=5.4 |
|---|---|---|---|---|---|
| Neck [-45..45] | -3.0 | 3.0 | 10.0 | 3.0 | 1.0 |
| Lumbar+thoracic [-20..50] | 2.0 | 3.0 | 4.0 | 3.0 | 2.0 |
| R shoulder (near arm) [-45..180] | -13.8 | -13.8 | -13.8 | -13.8 | 36.0 |
| L shoulder (far arm) [-45..180] | 30.8 | 30.8 | 30.8 | 30.8 | 30.8 |
| R elbow [-5..145] | 118.0 | 118.0 | 118.0 | 118.0 | 85.0 |
| L elbow [-5..145] | 42.3 | 42.3 | 42.3 | 42.3 | 42.3 |
| Near hip flexion [-20..120] | 113.9 | 113.9 | 113.9 | 113.9 | 113.9 |
| Near hip abduction [0..45] | 22.2 | 22.2 | 22.2 | 22.2 | 22.2 |
| Near knee flexion [-5..135] | 127.9 | 127.9 | 127.9 | 127.9 | 127.9 |
| Near ankle (true 3D, tucked foot, +plantar/-dorsi) [-20..45] | -11.1 | -11.1 | -11.1 | -11.1 | -11.1 |
| Far hip flexion [-20..120] | 90.0 | 90.0 | 90.0 | 90.0 | 90.0 |
| Far hip abduction [0..45] | 24.0 | 24.0 | 24.0 | 24.0 | 24.0 |
| Far knee flexion [-5..135] | 127.9 | 127.9 | 127.9 | 127.9 | 127.9 |
| Far ankle (true 3D, tucked foot, +plantar/-dorsi) [-20..45] | -13.9 | -13.9 | -13.9 | -13.9 | -13.9 |
| Pelvis tilt (rig) | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |
| Wrists (rig, +-60 sanity) R | 0.0 | 0.0 | 0.0 | 0.0 | 6.0 |

Rama notes:
- R0 (0 s): 06.10 start: sits tall, listens, head turned a little toward the speaker on his far side (head -3).
- R1 (1.2 s): 06.10: head turns to Hanuman (+3), breath of a lean (torso 3).
- R2 (2.9 s): 06.11: small nod, smile.
- R3 (3.6 s): nod returns.
- R4 (5.4 s): 06.12: right hand rises to the teaching gesture, open palm, elbow 85, shoulder flexion 36.
- Teaching gesture (R4): right shoulder flexion 36 (limit for the gesture 90), elbow flexion 85 (asked 70 to 100), open palm, plus a tiny wrist swing +-5 while talking.
- "Head turn" in 06.10: the rig is a side view, so axial neck rotation (limit +-70) cannot be drawn. The turn is shown as a 6 deg head pitch change (-3 to +3, limit +-45) plus a 1 deg torso lean, from glancing slightly up at the earlier speaker to Hanuman.

### Hanuman (kneels on his left knee, front foot flat; true side-view angles)

| Joint [window] | H0 t=0 | H1 t=1.5 | H2 t=3.4 | H3 t=5 |
|---|---|---|---|---|
| Neck [-45..45] | 2.0 | 6.0 | 10.0 | 6.0 |
| Lumbar+thoracic [-20..50] | 3.0 | 4.0 | 9.0 | 4.0 |
| R shoulder (near arm) [-45..180] | 45.0 | -16.5 | -16.5 | -16.5 |
| L shoulder (far arm) [-45..180] | -5.0 | 55.5 | 55.5 | 55.5 |
| R elbow [-5..145] | 70.0 | 130.3 | 130.3 | 130.3 |
| L elbow [-5..145] | 40.0 | 34.0 | 34.0 | 34.0 |
| R hip (front) [-20..120] | 93.7 | 93.7 | 93.7 | 93.7 |
| L hip (back) [-20..120] | -18.0 | -18.0 | -18.0 | -18.0 |
| R knee [-5..135] | 109.7 | 109.7 | 109.7 | 109.7 |
| L knee [-5..135] | 74.0 | 74.0 | 74.0 | 74.0 |
| R ankle [-20..45] | -16.0 | -16.0 | -16.0 | -16.0 |
| L ankle [-20..45] | 30.0 | 30.0 | 30.0 | 30.0 |

Hanuman notes:
- H0 (0 s): 06.10 start: right hand up, small talk gesture (open palm), still speaking.
- H1 (1.5 s): hands fold at the chest (anjali), listens, head a little down.
- H2 (3.4 s): 06.11: modest bow of thanks.
- H3 (5 s): comes back up.

Min limit margin per keyframe (degrees to the nearest limit): Rama R0 6.1, R1 6.1, R2 6.1, R3 6.1, R4 6.1; Hanuman H0 2.0, H1 2.0, H2 2.0, H3 2.0.

## 2. Keyframe balance

Rama: CoM from the skill mass ratios (head 8, trunk 50, upper arms 2 x 2.5, forearms+hands 2 x 2, thighs 2 x 10, shanks+feet 2 x 6.5; arms offset +-22 in z), legs from the 3D design. Support polygon on the floor plane (x forward from the pelvis, z sideways) = convex hull of the sitting bones (x -12..6, z +-19) and every other point within 8 units of the floor (the far knee underside and the far ankle). Hanuman: side plane only, support = x-range of all contact points (back knee and instep/toes, front foot) within 8 units of the floor.

| Key | frame | Rama CoM (x, z) | Rama CoM height above the seat | support x-range | margin to nearest hull edge |
|---|---|---|---|---|---|
| R0 | 0 | 29.4, -0.3 | 72.7 | -12.0 .. 113.3 | 32.8 |
| R1 | 36 | 32.1, -0.3 | 72.4 | -12.0 .. 113.3 | 33.8 |
| R2 | 87 | 33.7, -0.3 | 72.2 | -12.0 .. 113.3 | 34.4 |
| R3 | 108 | 32.0, -0.3 | 72.4 | -12.0 .. 113.3 | 33.7 |
| R4 | 162 | 30.9, -0.3 | 73.6 | -12.0 .. 113.3 | 33.3 |

| Key | frame | Hanuman CoM x | CoM height above the floor | support x-range | margin to nearest edge |
|---|---|---|---|---|---|
| H0 | 0 | 11.8 | 186.7 | -217.6 .. 140.4 | 128.6 |
| H1 | 45 | 15.1 | 187.6 | -218.5 .. 139.5 | 124.4 |
| H2 | 102 | 21.0 | 186.3 | -218.4 .. 139.6 | 118.5 |
| H3 | 150 | 13.2 | 188.6 | -217.3 .. 140.6 | 127.5 |

## 3. Every-frame summary (231 frames, interpolated pose + idle sway, support recomputed per frame)

- Rama: frames with CoM outside the support polygon: **0**. Smallest margin: **32.8 rig units (about 29.5 px on screen) at frame 0**. The sitting bones are on the floor on all 231 frames (hip joint fixed 22 above the floor, thigh underside = floor).
- Hanuman: frames with CoM outside the support: **0**. Smallest margin: **118.5 rig units (about 109.0 px) at frame 99**.
- Rama: lowest hand / elbow / head point above the floor over all frames: 51.7 units (nothing goes through the floor). Frames with shoulder flexion above 90: 0; wrists beyond +-60: 0.
- Hanuman: largest gap of a contact point (back knee, front foot ball and heel, back toe tip) above the floor on any frame: 8.7 units; frames with shoulder flexion above 90: 0; wrists beyond +-60: 0.
- Frames with a joint outside its skill limit: Rama **0**, Hanuman **0**. Clamped joints: **none** (every value comes straight from keyframes with eased linear interpolation, then lands inside its window).

Smallest margin to a skill limit per joint over all 231 frames (degrees; value at that frame):

| Character | Joint | min margin | at frame | anatomical angle there |
|---|---|---|---|---|
| Rama | Neck | 35.0 | 87 | 10.0 |
| Rama | Lumbar+thoracic | 22.0 | 0 | 2.0 |
| Rama | R shoulder (near arm) | 31.3 | 0 | -13.8 |
| Rama | L shoulder (far arm) | 75.8 | 0 | 30.8 |
| Rama | R elbow | 27.0 | 0 | 118.0 |
| Rama | L elbow | 47.3 | 0 | 42.3 |
| Rama | Near hip flexion | 6.1 | 0 | 113.9 |
| Rama | Near hip abduction | 22.2 | 0 | 22.2 |
| Rama | Near knee flexion | 7.1 | 0 | 127.9 |
| Rama | Near ankle (true 3D, tucked foot, +plantar/-dorsi) | 8.9 | 0 | -11.1 |
| Rama | Far hip flexion | 30.0 | 0 | 90.0 |
| Rama | Far hip abduction | 21.0 | 0 | 24.0 |
| Rama | Far knee flexion | 7.1 | 0 | 127.9 |
| Rama | Far ankle (true 3D, tucked foot, +plantar/-dorsi) | 6.1 | 0 | -13.9 |
| Hanuman | Neck | 35.0 | 102 | 10.0 |
| Hanuman | Lumbar+thoracic | 23.0 | 0 | 3.0 |
| Hanuman | R shoulder (near arm) | 28.5 | 45 | -16.5 |
| Hanuman | L shoulder (far arm) | 40.0 | 0 | -5.0 |
| Hanuman | R elbow | 14.8 | 45 | 130.3 |
| Hanuman | L elbow | 39.0 | 45 | 34.0 |
| Hanuman | R hip (front) | 26.3 | 0 | 93.7 |
| Hanuman | L hip (back) | 2.0 | 0 | -18.0 |
| Hanuman | R knee | 25.3 | 0 | 109.7 |
| Hanuman | L knee | 61.0 | 0 | 74.0 |
| Hanuman | R ankle | 4.0 | 0 | -16.0 |
| Hanuman | L ankle | 15.0 | 0 | 30.0 |

## 4. Verdict

**PASS.** Hips on the floor, nothing hovers, CoM inside the support on every frame for both characters, every joint inside its skill window on every frame.

Open points: (1) hip external rotation of the sukhasana is not in the skill and not modelled; (2) the leg shapes are a 3D design projected to the flat rig (shins foreshortened to x0.37 / x0.16), so the picture is a puppet-theatre reading of the pose, not a measured side view; (3) the near foot rests on the far shin (feet overlap in the drawing by design); (4) Hanuman is audited in the side plane only.
