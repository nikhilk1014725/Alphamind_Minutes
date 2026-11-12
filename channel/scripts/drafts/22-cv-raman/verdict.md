# Verdict: 22-cv-raman (script auditor, 2026-11-01)

**Winner: draft 1 (ship deck, 1921), 11/12, on the tie rule.** Drafts 1, 2 and 5 all score 11 with 0 warnings and 74 words each, so the rule (fewer warnings, then closer to 65 words, then lower number) picks draft 1. This is a close call, not a clear win: D1 11, D2 11, D5 11, D3 9, D4 9. Draft 1 has the freshest angle of the three (a scene, not the myth/truth or steps shapes used in #20 and #21); its one weak spot is the hook word "apna" (fix 1 below).

Honest limit: nobody can know which script will get more views. This pick is the draft that best meets our rules and reads best aloud. It is logged in `stats/script-picks.md` to be checked against real views after about 10 videos.

Checker (`tools/script_audit.py`): 0 blockers, 0 warnings on all 5 drafts.

| Draft | Angle | Blockers | Warns | Hook | Payoffs | Flow | Sayable | Drawable | Fresh/honest | Total | Note |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | ship deck scene, 1921 | 0 | 0 | 1 | 2 | 2 | 2 | 2 | 2 | **11** | Hook "par uska neela apna hai" says the blue is all the sea's own; sources say only that it is *not only* sky reflection and that water molecules scatter sunlight. Body is exact ("sirf ... parchhai"). Fresh scene angle. |
| 2 | myth versus truth | 0 | 0 | 2 | 2 | 2 | 2 | 2 | 1 | 11 | Hook matches the source word for word ("sirf ... nahi"). Same myth/truth shape as #20 (two videos ago). |
| 3 | three steps: looked, doubted, wrote | 0 | 0 | 1 | 2 | 2 | 1 | 2 | 1 | 9 | Hook "chhote shak se samjha gaya" is framing, a bit vague. "Gaur se dekha" is not in the brief's facts. "Mediterranean" is awkward aloud. Pehla/Doosra/Teesra shape = #21. No Nobel line (fine by the brief). |
| 4 | before and after | 0 | 0 | 1 | 2 | 2 | 1 | 2 | 1 | 9 | Hook "paani ka khud ka kaam" overstates (same issue as D1, worded stiffer). "Pehle ki soch" hints at a widely held view. Before/after shape won #18 and #19. |
| 5 | one question, answered | 0 | 0 | 2 | 2 | 1 | 2 | 2 | 2 | 11 | Honest hook ("jawab paani ke andar hai"). Line 2 "Toh rang aata kahan se hai?" re-asks what line 1 just answered (slow line). Ends on 1888 + 1930, a good fit for the 7 Nov birthday. |

**Runner-up:** draft 2 (11, exact hook) and draft 5 (11, cleanest facts) are level with the winner. If the owner prefers the most source-exact hook, use draft 2; if the 7 Nov birthday tie-in matters more, use draft 5 (say "use draft N").

## Fact check against the brief (week06 slot 22)
All drafts: 1921 voyage London to Bombay, did not accept the sky-reflection idea (with "sirf" in the body), note to Nature on reaching Bombay, colour from sunlight scattered by water molecules ("baad mein"), Nobel Physics 1930, 1928 Raman Effect, 1888 birth: all match the brief. Only overstatement found: the hooks of D1 ("neela apna hai") and D4 ("khud ka kaam"), scored down on Hook.

## Up to 3 small line fixes the editor may apply to draft 1
1. Line 1 (hook, honesty): "Samundar aasman jaisa dikhta hai, par uska neela apna hai." -> "Samundar aasman jaisa dikhta hai, par uska neela sirf aasman ka nahi." (say: "समुंदर आसमान जैसा दिखता है, पर उसका नीला सिर्फ़ आसमान का नहीं।"; beat word "nahi"; visual tag 'apna rang' -> 'sirf aasman nahi'). Keeps the claim within the sources. +1 word (75).
2. Line 7 (optional, brief says "no extra biography"): "1928 mein Raman Effect, 1930 mein Physics ka Nobel." -> "1930 mein Raman ko Physics ka Nobel mila." Drops a second date the viewer must hold. Optional; both dates are in `facts`.
3. None needed elsewhere; say and cap match on every line.

## Not checked
- Facts were checked against the brief's slot only; I did not open the three source pages.
- Hook type "claim" for the week was taken from the brief; whether claim is the right test this week was not judged.
- Visual cards (registry, 25% generic limit, recycling) are checked later by `audit.py`, not here.
- Read-aloud timing was judged by eye; no voice was built.
