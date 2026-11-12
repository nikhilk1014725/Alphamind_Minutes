# Visual upgrade plan (2026-11-02)

Owner ask: "I want only the best visuals, which I am not seeing in our videos."
Looked at: contact sheets of video 22 (C. V. Raman) and video 18 (Ek Kaam Do Sawaal). Read: `echris6/motion-video-kit` (MIT, motion rules from 28 launch films) and `hassancs91/claude-faceless-shorts-creator` (Remotion Shorts system). Nothing installed, nothing rendered.

## Verdict
Our kit is strong; our videos use almost none of it. The weak look comes from layout and from features being switched off, not from missing tools. All fixes below cost $0.

## What the frames show (contact sheets, 8 frames each)
1. **Small hero picture.** The main card (the picture that explains the line) fills about 60% of the width and about 20% of the height. The reference kit says the lead subject should fill 60 to 85% of the usable frame.
2. **Tiny text inside cards.** Card labels ("Aasman", "Samundar", "Deck par C. V. Raman") are about a sixth of the caption size. Hard to read on a phone.
3. **Empty lower third.** Sand or floor with only the caption on it, about 30% of the frame in 7 of 8 frames in video 22.
4. **Frozen character.** The same pose in every frame of videos 18 and 22. The kit has squash-and-stretch, eyes and moods, but they are not used.
5. **Same layout every line.** "Card on top, character bottom left, caption bottom" repeats. The reference kit says to vary the composition type.
6. **Kit features are off by default.** `KIT.md`: sfx, camera, ink, per-word captions all default OFF, one per video (the 14-day test plan). So most videos ship with the plain look.

## Ideas worth taking (all from the two repos, rewritten for us)
- **Fill the frame:** lead picture 60 to 85% of the frame in the key lines. Biggest visible change.
- **Card text floor:** nothing smaller than a set size at 1080 wide, checked on the phone-scale contact sheet. Value to be tested.
- **Character acts:** pick a mood per line from the existing `<Eyes>` and squash-stretch.
- **Foreground becomes the transition:** the picture of one line grows through the camera into the next, instead of the yellow wipe. Rule 1 of the reference grammar.
- **One persistent object:** carry one object (the ship, the drop, the gift) across scenes so it does not feel like a slideshow.
- **Change speed:** quick exit, slow landing (easing). Already in `motion.ts`; not used everywhere.
- **No frozen stretch over about 0.6 s:** a slow 3 to 5% push on reading holds. We have `camera: "push"`.
- **Loop:** last frame equals frame 0 so a second watch costs nothing (faceless repo). Conflicts with the end card; needs a decision.
- **Judge the real render with fresh eyes:** we already do a frame review. Add a short fixed visual checklist (fill %, smallest text, frozen stretch, repeated layout).

## Not recommended now
- AI-generated video clips: paid per clip (see the Open-Higgsfield cost check), garbles text, and our "pictures drawn for each topic" rule is already met by code-drawn scenes.
- Installing either repo as is. Both are English promo tools; we copy ideas only.

## Honest limits
- No proof that better visuals raise views. Our numbers are too small to show it. The test below can only compare retention and swipe-away on videos of similar topic, which is a hint at best.
- Card and text sizes above are judged by eye on a 216 px thumbnail; I did not measure them in pixels.
- I did not read every reference file (quality bar, gauntlet, case studies), only the motion grammar and the faceless repo's top files.

## Decisions
1. **How to roll out:** Prototype first (re-render video 22 or 24 with the new layout, side by side with the old, nothing posted) / Apply to all new videos from 27 / Later. Suggestion: ____
2. **14-day one-feature-per-video plan vs a "v2 look" bundle (camera + ink + sfx + new layout together):** Keep the plan as written / Test the v2 bundle on 3 videos, then compare / Change. Suggestion: ____
3. **Loop ending (frame 0 = last frame) instead of the Subscribe end card:** Test on one video / Reject / Later. Suggestion: ____
4. **Add the visual checklist to `audit.py` as warnings (fill %, smallest text, frozen stretch):** Approve / Reject / Later. Suggestion: ____
5. **This file:** Mark reviewed / Keep open. Suggestion: ____
