# AlphaMind Minutes — Project Learnings & Production Memory

> **Purpose:** This document records critical architectural, technical, aesthetic, and operational lessons learned during actual production runs. Every agent, coordinator, and contributor must review these learnings before starting new films or shorts.

---

## Session 2026-11-19 to 2026-11-20: Vibhishana Leela Shorts (#51, #52, #53)

### 1. Delegation Rule & Subagent Lifecycle (Principle 54)
* **What Happened:** When revisions were requested on already-rendered assets (e.g., Ravana's crown/mukut placement and styling), the main coordinator attempted to inspect and modify JSX and character files directly. This burned excessive tokens, took extra time, and lacked immediate component context.
* **Owner Directive:** *"Jab bhi mai bolu ki kuch change karna hai already workdone to usi se karwana jisne yeh kaam kara ho... time token aur efforts sab bachega!"*
* **Core Rule:**
  - The coordinator is an **orchestrator**, never a direct code patcher for existing creative subagent deliverables.
  - Dispatch changes to the specialized creator:
    - `editor` -> Compositions, layouts, visual props, shot timing, audio cues.
    - `scripter` -> Scripts, shlokas, dialogues, retention ladder.
    - `visual-director` -> Shot plans, storyboard, camera angles.
    - `character-editor` -> Rigs, physical poses, anatomical joint limits.

---

### 2. Asset Canon & Visual Continuity (The Mukut Lesson)
* **What Happened:** In Short 3, Ravana's crown on the battlefield was initially represented as a generic royal crown positioned unnaturally near his face. The owner immediately noted that the crown was the wrong shape, too large, and did not match Ravana's authentic court crown.
* **Core Rule:**
  - **Zero Discrepancy between Film & Shorts:** When creating shorts derived from a master film, characters, props, ornaments, and regalia MUST be 100% identical in style and canonical definition.
  - **Source of Truth:** Use canonical rig presets (`Figure.tsx` `c.crown === 'ravana'`: stepped tiered gold, emerald center `#3fb37a`, ruby dots `#c8372b`, top spire).
  - **Realistic Scaling:** Ground/detached props must be scaled proportionally to the character body (`s=0.78-0.80`), resting naturally on the ground plane, never blocking faces or floating.

---

### 3. Audio Loudness & Limiter Physics (EBU R128 + AAC True Peak)
* **What Happened:** Initial attempts to mux audio with positive gain (`volume=2.9dB`) and plain `alimiter` resulted in **-11.3 LUFS** (+2.7 dB overshoot above the -14.0 LUFS target) and positive peak overshoot (+0.7 dBFS).
* **The Root Cause:**
  1. **FFmpeg `alimiter` Auto-Gain Makeup:** By default, `alimiter` engages automatic sidechain / makeup gain (`asc=1`). Decreasing the limit or adding gain actually raises the perceived loudness of quiet passages, compressing dynamic range and overshooting integrated LUFS.
  2. **Lossy AAC True-Peak Overshoot:** Inter-sample reconstruction in AAC lossy compression causes peaks to reconstruct up to +1.5 to +2.0 dB higher than the raw PCM sample values.
* **The Golden Calibration Formula:**
  - Target: **Integrated -14.0 LUFS (±0.5)**, **True Peak ≤ -1.5 dBFS**.
  - Calibrate with slight negative gain and strict peak capping:
    ```bash
    ffmpeg -y -i video_muted.mp4 -i audio_with_outro.wav \
      -c:v copy \
      -filter:a "volume=-0.8dB,alimiter=limit=0.67,apad=whole_dur=<exact_duration>" \
      -c:a aac -b:a 256k -shortest output.mp4
    ```
  - Always verify with:
    ```bash
    ffmpeg -i output.mp4 -filter:a ebur128=peak=true -f null -
    ```

---

### 4. GPU Chunked Rendering Strategy (Stability & Speed)
* **What Happened:** Remotion Chromium instances can crash or exhaust memory when rendering 90s+ vertical 1080x1920 compositions (2700-3000 frames) in a single run.
* **The Solution:**
  - Split render into 1,500-frame chunks (e.g. 0-1499, 1500-2941).
  - Enable GPU acceleration via ANGLE + VideoToolbox hardware encoder (`concurrency=4`).
  - Concatenate muted chunks losslessly with `ffmpeg -f concat -safe 0 -i concat.txt -c copy video_muted.mp4`.
  - Mux audio stem separately.
  - **Result:** Render time cut to ~2 minutes with zero Chromium crashes.

---

### 5. Sandboxing & Operational Guardrails
* **Sandbox Boundaries:**
  - Remotion headless Chromium and external filesystem writes (such as copying to `/Users/nikhilkumar/Movies/AlphaMind - Shorts/ready/`) fail in restricted sandbox modes on macOS. Use elevated execution (`BypassSandbox: true`) specifically for these commands while keeping standard build/test tasks sandboxed.
* **Ready Guard Verification:**
  - Always run `python3 channel/tools/ready_guard.py <id>` to verify duration, metadata entry, and naming format before marking deliverables complete.
* **Publishing Discipline:**
  - Deliverables copied to `ready/` are NEVER auto-published. Social platform uploads occur strictly upon explicit instruction from the channel owner.

---

## Checklist for Future Films & Shorts
1. [ ] Script checked with `leela_script_check.py` (incl. Maya v2 `pic`/`motif` checks, PRINCIPLES 72) and cold-read by auditor & coordinator.
2. [ ] Mandatory Shloka included in script and visuals (Principle 45).
3. [ ] Character assets drawn from canonical `Cast.tsx` and `Figure.tsx` presets — no generic props.
4. [ ] Any visual/script fix delegated immediately to original subagent (Principle 54).
5. [ ] Audio sped to 1.1x (speech only, chants 1.0x) and loudnorm calibrated to -14.0 LUFS (±0.5), Peak ≤ -1.5 dBFS.
6. [ ] Muted video rendered in GPU chunks (concurrency 4), muxed with audio, verified with `ebur128`.
7. [ ] Metadata entry created in `channel/metadata/weekXX.md`.
8. [ ] Validated via `channel/tools/ready_guard.py`.
9. [ ] Safe copy to `/Movies/.../ready/` (NOT published).
