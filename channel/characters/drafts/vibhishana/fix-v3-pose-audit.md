# Physics audit: Vibhishana film v3 pose library

Skill: joint limits (neck +-45, lumbar flex 50 / ext 20, shoulder flex 180 / ext 45, elbow 0..145 (floor -5), hip flex 120 / ext 20 / abd 45, knee 0..135 (floor -5), ankle plantar 45 / dorsi 20) and CoM over the base of support (segment ratios head 8, trunk 50, upper arms 5, forearms+hands 4, thighs 20, shanks+feet 13). Sign: + flexion, - extension. Same math files as the two physics samples (PhysicsSampleRamaMath.ts, PhysicsSampleVibMath.ts); arm numbers from VibhishanaPoseData.ts.
Re-run: `node channel/characters/drafts/vibhishana/fix-v3-pose-audit-run.ts`.

## A. sitCross (ground sukhasana) with arm variants

Legs, hips, torso 2 and floor contact are the audited Rama-sample pose; a variant changes only shoulders, elbows, wrist, hand and head. Hips 22 above the floor, support polygon = sitting bones + knee / ankle contacts (x-z plane).

| Variant | CoM x / z (rig) | support hull x range | margin to hull edge | min joint-limit margin | lowest hand / head clearance above floor | verdict |
|---|---|---|---|---|---|---|
| rest | 29.4 / -0.3 | -12.0 to 113.3 | 32.8 | 22.0 (Lumbar+thoracic) | 57.6 | PASS |
| talk | 32.3 / -0.3 | -12.0 to 113.3 | 33.9 | 22.0 (Lumbar+thoracic) | 57.6 | PASS |
| think | 30.6 / -0.3 | -12.0 to 113.3 | 33.2 | 7.0 (R elbow) | 57.6 | PASS |
| fold | 28.4 / -0.3 | -12.0 to 113.3 | 32.4 | 5.0 (R elbow) | 82.8 | PASS |
| point | 33.3 / -0.3 | -12.0 to 113.3 | 34.2 | 22.0 (Lumbar+thoracic) | 57.6 | PASS |
| hold | 33.6 / -0.3 | -12.0 to 113.3 | 34.3 | 23.0 (Lumbar+thoracic) | 56.0 | PASS |

Leg joints (true 3D, unchanged): near hip flexion / abduction / knee 113.9 / 22.2 / 127.9, far 90.0 / 24.0 / 127.9, all inside the skill windows (see rama/physics-sample-audit.md section 1).

## B. sitThrone (Ravana on the throne) with arm variants

Hip joint 22 above the cushion (rig y -122 with the feet on the dais step), both feet flat. CoM must sit over [rear of pelvis / seat contact .. front of the feet].

| Variant | CoM x (rig) | seat + feet x range | margin | min joint-limit margin | verdict |
|---|---|---|---|---|---|
| rest | -7.6 | -66.0 to 145.9 | 58.4 | 0.0 (L ankle) | PASS |
| smile | -7.3 | -66.0 to 145.9 | 58.7 | 0.0 (L ankle) | PASS |
| angry | -1.5 | -66.0 to 145.9 | 64.5 | 0.0 (L ankle) | PASS |
| talk | -6.1 | -66.0 to 145.9 | 59.9 | 0.0 (L ankle) | PASS |
| proud | -11.1 | -66.0 to 145.9 | 54.9 | 0.0 (L ankle) | PASS |

## C. kneelHan (one-knee kneel): fold / talk / bow

| Variant | grounded hipY (ground2D) vs pose hipY | CoM x | support x range | margin | min joint-limit margin | limits out | verdict |
|---|---|---|---|---|---|---|---|
| fold | -135.2 vs -135.2 | 13.5 | -217.6 to 140.4 | 126.9 | 2.0 (L hip (back)) | none | PASS |
| talk | -135.2 vs -135.2 | 11.8 | -217.6 to 140.4 | 128.6 | 2.0 (L hip (back)) | none | PASS |
| bow | -135.2 vs -135.2 | 19.6 | -217.6 to 140.4 | 120.8 | 2.0 (L hip (back)) | none | PASS |

## D. Standing poses spot-check (side plane, ground2D, support = every foot contact)

| Pose | CoM x | support x range | margin | min joint-limit margin | limits out | verdict |
|---|---|---|---|---|---|---|
| stand | 9.7 | -26.0 to 81.1 | 35.6 | 5.0 (L knee) | none | PASS |
| bless | 10.8 | -26.0 to 81.1 | 36.8 | 5.0 (L knee) | none | PASS |
| point | 12.6 | -26.0 to 81.1 | 38.6 | 5.0 (L knee) | none | PASS |
| hold | 10.5 | -26.0 to 81.1 | 36.5 | 5.0 (L knee) | none | PASS |
| proud | 7.4 | -26.0 to 14.5 | 7.1 | 5.0 (L knee) | none | PASS |
| think | 10.6 | -26.0 to 81.1 | 36.5 | 5.0 (R elbow) | none | PASS |
| fold | 11.3 | -26.0 to 81.1 | 37.2 | -1.0 (R elbow) | R elbow 146.0 | CHECK |
| foldStand | 11.4 | -26.0 to 81.1 | 37.3 | 5.0 (R elbow) | none | PASS |
| lungeMace | 16.3 | -162.1 to 131.0 | 114.8 | 6.0 (L hip (back)) | none | PASS |

Notes. (1) lungeMace is audited in full (every frame) in physics-sample-audit.md; here it is only a static re-check. (2) the old `fold` pose has its elbow at -146, 1 degree past the 145 flexion limit; the film now draws every standing fold as `foldStand` (same pose, elbows -140 / -118) which passes. (3) sitThrone leaves the left ankle exactly on the 20 degree dorsiflexion limit (margin 0.0, inside); it is the audited pose from the Vibhishana sample and is left as it is. (4) The old both-knee `kneel` / `kneel1` poses are NOT used any more: their ankle value (90) is past the 45 plantarflexion limit; every kneel is kneelHan.
