---
name: body-physics
description: Enforces realistic human biomechanics, anatomical joint angle limits, center-of-mass balance, and spinal curvature when generating or editing character poses, rigs, or physics simulations.
---

# Realistic Human Body Physics & Posture Rules

Whenever generating or editing human body coordinates, rotations, skeletons, or character rigs, enforce these biomechanical constraints:

1. **Anatomical Joint Limits (Degrees)**
   - **Neck (Cervical):** Flexion 0°–45°, Extension 0°–45°, Lateral bend ±40°, Rotation ±70°.
   - **Spine (Thoracic + Lumbar):** Natural S-curve at rest. Lumbar flexion 0°–50°, extension 0°–20°. Distribute rotation across pelvis, lumbar, and thoracic segments—never treat the spine as a single rigid stick.
   - **Shoulder (Glenohumeral):** Flexion 0°–180°, Extension 0°–45°, Abduction 0°–180°. Pair arm elevation above 90° with upward scapula/clavicle rotation (2:1 scapulohumeral rhythm).
   - **Elbow:** Hinge joint only: 0° (straight) to 145° (flexed). Never allow hyperextension past -5°.
   - **Hip:** Flexion 0°–120°, Extension 0°–20°, Abduction 0°–45°.
   - **Knee:** Hinge joint only: 0° (straight) to 135° (flexed). Never bend sideways or hyperextend past -5°.
   - **Ankle:** Dorsiflexion 0°–20°, Plantarflexion 0°–45°.

2. **Center-of-Mass (CoM) & Gravity Balance**
   - Compute weighted CoM using segmental mass ratios: Head (8%), Trunk (50%), Upper Arms (5%), Forearms/Hands (4%), Thighs (20%), Shanks/Feet (13%).
   - **Static Equilibrium Rule:** For any grounded pose, the horizontal `(x, z)` projection of the total CoM MUST stay inside the Base of Support (the polygon formed by the feet on the ground). Counter-balance forward torso lean by shifting the hips backward.

3. **Contraposto & Weight Shift**
   - When weight shifts onto one leg, elevate the hip over the weight-bearing leg and counter-tilt the shoulders in the opposite direction to keep the head level and CoM over the supporting foot.

4. **Physics Verification Output**
   - Always include a brief physics audit (CoM coordinates vs. Base of Support bounds, and any clamped joint angles) alongside every generated or edited character pose.
