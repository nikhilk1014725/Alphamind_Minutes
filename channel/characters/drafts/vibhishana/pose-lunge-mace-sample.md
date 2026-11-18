# Vibhishana: lunge with mace raised (line 05.01 "Vibhishana took up his mace") — SAMPLE, text only

Rig facts used (Figure.tsx, Cast.tsx; vibhishana = body 'male', s = 1, itemR would be 'gada'):
SVG frame, +y down, +x = facing direction. `rotate(a)` is clockwise: leg/arm hang along +y, so **negative hip/shoulder angle = limb swings forward**; positive knee/elbow-sign rules below. Absolute angle of a limb = sum of parent angles (pelvis → hip → knee → foot; torso → shoulder → elbow → wrist).
Segments: thigh 124, shank 126 (+4 to ankle = 130), foot heel -15 / toe +37 x, sole +17 below ankle; hip centre x = ±19 (L back = -19, R front = +19); torso hip→neck base 168, shoulders at (±56, -150) in torso frame; head centre (4, -238); upper arm 94, forearm 88 (+2 to wrist, grip pivot 14 past wrist). Hip standing height 268.
Chosen: R leg = front, L leg = back. Mace in R hand. Frame below: x forward, **h = height above ground** (ground = sole at rig y +3; rig y = 3 - h).

## 1. Joint table (rig field = value; "joint angle" = anatomical angle)
| Joint | Rig field | Rig value | Anatomical angle | Skill limit | Status |
|---|---|---|---|---|---|
| Neck | head (rel. torso) | -6 | 6 deg extension (abs head 2 deg) | ext 0-45 | ok |
| Thoracic+lumbar | torso (abs) | +8 (forward lean) | 11 deg flexion vs pelvis (torso - pelvis = 8 - (-3)); split ~7 lumbar / 4 thoracic (rig has one angle) | lumbar flex 0-50 | ok |
| Pelvis tilt | pelvis (abs) | -3 | 3 deg CCW, front hip 2 units higher | n/a | ok |
| R shoulder (mace arm) | shR | -88 | 88 deg flexion | flex 0-180; <=90 so no scapular rhythm needed | ok |
| L shoulder (guard, back) | shL | +18 | 18 deg extension | ext 0-45 | ok |
| R elbow | elR | -92 | 92 deg flexion (forearm abs -172 = vertical up) | 0-145 | ok |
| L elbow | elL | -40 | 40 deg flexion | 0-145 | ok |
| R hip (front) | hipR | -45 | 45 flexion vs pelvis (abs thigh -48; 56 vs trunk) | flex 0-120 | ok |
| L hip (back) | hipL | +14 | 14 extension vs pelvis (abs thigh +11; 19 vs trunk) | ext 0-20 | ok. CLAMPED: a longer stride needed hipL 24-28, held to 14 so it is <=20 measured against the trunk too |
| R knee | knR | +54 | 54 flexion (shank abs +6, knee just ahead of ankle) | 0-135 | ok |
| L knee | knL | +49 | 49 flexion | 0-135 | ok |
| R ankle | footR | -6 | 6 deg dorsiflexion, sole flat (foot abs 0) | dors 0-20 | ok |
| L ankle | footL | +12 | 12 deg plantarflexion (foot abs 72, heel raised, toe-tip contact) | plant 0-45 | ok |
| Wrists | wrR/wrL | 0 / 0 | neutral | not in skill | ok |
Only clamp: back hip extension (see above). No joint hyperextended.

## 2. Joint coordinates (x forward, h up, rig units; hip at x=0; rig y in brackets)
| Point | x | h | (rig y) |
|---|---|---|---|
| head centre | 37.1 | 463.4 | -460.4 |
| neck base | 23.4 | 394.6 | -391.6 |
| shoulder R / L | 76.3 / -34.6 | 369.0 / 384.6 | -366.0 / -381.6 |
| elbow R / L | 168.9 / -75.8 | 352.7 / 300.1 | -349.7 / -297.1 |
| wrist R / L | 181.4 / -54.0 | 441.8 / 212.8 | -438.8 / -209.8 |
| pelvis centre | 0.0 | 228.3 | -225.3 (= hipY) |
| hip R / L | 19.0 / -19.0 | 229.3 / 227.3 | -226.3 / -224.3 |
| knee R / L | 111.1 / -42.6 | 146.3 / 105.5 | -143.3 / -102.5 |
| ankle R / L | 97.5 / -155.2 | 17.0 / 40.5 | -14.0 / -37.5 |
| front foot heel / toe | 82.5 / 134.5 | 9.0 / 4.0 (sole flat at ground) | |
| back foot ball / toe tip | -162.1 / -156.1 | 6.8 / 1.3 (toe tip on ground; heel at x -167.5, h 52 = raised) | |
| mace grip pivot | 183.4 | 455.7 | -452.7 |
| mace head ball centre / tip | 183.4 | 627.7 / 691.7 | mace is vertical |

## 3. Mace as extra mass
Assumed 3% of body mass (about 2.5-3 kg wooden/brass gada vs ~85 kg man). Item art: shaft from 30 below to 140 above the grip pivot, ball head centre 172 above it, tip 236. Mace CoM = 70% mass at ball (172 up) + 30% on shaft (55 up) = 137 above pivot, x 183.4, h 592.6. Included below; total mass = 103%, all moments divided by 103.

## 4. Physics audit
Masses (skill ratios; paired groups split per side; segment COM at segment mid, trunk at 50% of hip→neck, forearm+hand at 72 from elbow, shank+foot at 55% of 130):
| Segment | m (%) | x | m*x |
|---|---|---|---|
| head | 8 | 37.1 | 296.7 |
| trunk | 50 | 11.7 | 584.5 |
| upper arm R | 2.5 | 122.6 | 306.5 |
| upper arm L | 2.5 | -55.2 | -138.0 |
| forearm+hand R | 2 | 178.9 | 357.8 |
| forearm+hand L | 2 | -58.4 | -116.7 |
| thigh R (front) | 10 | 65.0 | 650.5 |
| thigh L (back) | 10 | -30.8 | -308.0 |
| shank+foot R | 6.5 | 103.7 | 673.7 |
| shank+foot L | 6.5 | -104.6 | -679.6 |
| mace | 3 | 183.4 | 550.1 |
| sum | 103 | | 2177.5 |

CoM x = 2177.5 / 103 = **21.1**; CoM h = 277.7 (about hip height + 49, above the pelvis, as expected for a lunge). Without mace: 1627.4 / 100 = 16.3, so the mace pushes CoM only 4.8 units forward.

Base of support (conservative, back foot = toe contact only because heel is raised): x_min = -162.1 (back ball), x_max = 134.5 (front toe); front foot spans 82.5 to 134.5. The polygon between the two contacts is [-162.1, 134.5], width 296.6.
- Margin to back edge: 21.1 - (-162.1) = 183.0
- Margin to front edge: 134.5 - 21.1 = 113.4
- CoM sits 62% of the way from back to front: forward-biased, correct for a lunge, nowhere near either edge.

Contraposto: weight is mostly on the front leg, so front hip is higher (hip R h 229.3 vs hip L 227.3, pelvis -3 deg) and the trunk counter-rotates (+8 deg) against it: hip/shoulder line difference 11 deg, opposite signs. Head upright (abs 2 deg).
Counter-balance: left arm swings back/down (shL +18) to offset the forward mace arm and lean; trunk lean 8 deg offset by hips already behind the front foot.

**Verdict: PASS** (CoM inside base with >=113 units margin on both sides; one limit clamped, none violated).

## 5. Mapping to Figure.tsx
New pose entry (`PoseName` would need `'lungeMace'`, `pose()` switch case), all fields exist in type `P`:
`{hipY: -225.3, pelvis: -3, torso: 8, head: -6, hipL: 14, knL: 49, footL: 12, hipR: -45, knR: 54, footR: -6, shL: 18, elL: -40, shR: -88, elR: -92, wrL: 0, wrR: 0, handR: 'fist', handL: 'open', ox: 14}` with `itemR: 'gada'` on the preset (Vibhishana preset has no item now). `ox: 14` re-centres the base of support on the origin (BoS centre is x -13.8); note `ox` also exists for lying poses, so check it does not trigger the `rot` path (it does not; rot undefined). Rig limits found: (1) pelvis rotation carries both legs, so hip angles are pelvis-relative (I converted to absolute for the audit); (2) `up = -(base+sh+el+wr)` cancels all arm rotation, so every item stays exactly vertical, the mace cannot be cocked back or tilted without editing Arm; (3) one torso angle, no separate lumbar/thoracic, and the neck is a rigid rect, head turns about its own centre; (4) no scapula/clavicle joint, so I kept shoulder flexion <=90; (5) 2D only, no hip abduction, so the rear foot cannot toe out; (6) idle `sway` adds about +-1.2 deg to torso and 0.4 to pelvis, negligible for the audit; (7) the foot is one rigid shape, so the raised back heel is shown by rotating the whole foot (72 deg), toe art will look steep, check by eye. No code edited.
