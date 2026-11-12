# Editor note, 17-peer-group (2026-10-31)

Built from draft `scripts/drafts/17-peer-group.json` (now `scripts/week04/17-peer-group.json`; the draft file was removed so there is one copy).

- **Hook type:** promise ("teen kadam", all three are shown). Log it in `stats/log.md` "Variable tested" when posted. Idea source: FO376 wide-pass #26 and #25, our own words. Craft lesson (hook in line one, three small payoffs before the landing): decision.md entry of 2026-10-31.
- **New cards:** `studio/src/visuals_peergroup.tsx` (6 kinds), registered in `visual_registry.json` with tag `peer-group`; `message_sent_tick` also carries `phone` because it shows a phone on a line that says message. Wired in `visuals_topic.tsx`. The first card has no digits (rule 4: the script says "teen" in words).
- **Voice:** `build_voice.py`, 22.4 s, hi-IN-MadhurNeural. The first two attempts failed with a connection error to the voice service (network could not reach `speech.platform.bing.com`); the third worked. No `features` flags on.
- **Renders:** v1 had the slope card's label ("Saathi uthne mein madad karte hain") clipped at the right edge; fixed in v2 (centred, size 38). v2 is the one in `ready/` as `Akele Mat Seekhiye.mp4`.
- **Thumbnail:** `thumbs/17-peer-group.png` (SPEC added in `tools/make_thumbs.py`), hero line 1 (the connecting dots).
- **Pop scan (v2):** 1 UNEXPLAINED at 7.80 to 8.17 s, peak 2.57 against a floor of 2.5. Looked at the frames: letters being typed in the note bubble and lightbulbs landing in the chat boxes. Marked intended.
- **Audit:** PASS (measured), 0 blockers, 1 warning (that same pop-scan event). Round 1 blocker was `visual-keyword` 'message' on line 5 (fixed by the `phone` tag). Frame 0 fill is 29% vs 73% for line 0 (known `frame0` limit). `frame_review` still pending for the auditor.
- **Open, not mine to change:** the end card still says "Subscribe" with a bell (R-F). Sound not listened to.
- **Not posted.** Private first, owner's yes per video (PRINCIPLES rules 7 and 13).
