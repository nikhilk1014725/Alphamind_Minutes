# Editor note, 16-micro-niche (2026-10-31)

Built from draft `scripts/drafts/16-micro-niche.json` (now `scripts/week04/16-micro-niche.json`; the draft file was removed so there is one copy).

- **Hook type:** surprising claim, worded "aksar". Log it in `stats/log.md` "Variable tested" when posted. Source of the idea: FO376 wide-pass #13, our own words. Craft lesson (hook in line one, three small payoffs before the landing): decision.md entry of 2026-10-31.
- **New cards:** `studio/src/visuals_microniche.tsx` (7 kinds), registered in `visual_registry.json` with tag `micro-niche`; `bolt_builds_fix` also carries `ai` because it shows Bolt on a line that says AI. Wired in `visuals_topic.tsx`.
- **Voice:** `build_voice.py`, 23.6 s, hi-IN-MadhurNeural. No `features` flags on (no SFX, no frame0).
- **Renders:** v1 had the "Badi company" label cut off at the right edge of card 1; fixed in v2 (label x clamped). v2 is the one in `ready/`.
- **Thumbnail:** `thumbs/16-micro-niche.png` (SPEC added in `tools/make_thumbs.py`), gold-bar hero line.
- **Pop scan (v2), 3 UNEXPLAINED marked intended:** 1.07 s (giant's legs cross in front of the pebble row), 4.47 s (person walking towards the gap), 6.37 s (a new letter typed on the notebook line). Each peak is 2.65 to 3.08 against a floor of 2.5, inside the new cards' own motion. Looked at the frames either side of each.
- **Audit:** PASS, 0 blockers, 3 warnings (those same three). Round 1 blocker was `visual-keyword` 'ai' on line 3 (fixed by the registry tag). `frame_review` still pending for the auditor.
- **Open, not mine to change:** the end card still says "Subscribe" with a bell (known owner item R-F). Frame 0 fill is 51% vs 75% for line 0 (known `frame0` limit). Sound not listened to.
- **Not posted.** Private first, owner's yes per video (PRINCIPLES rules 7 and 13).
