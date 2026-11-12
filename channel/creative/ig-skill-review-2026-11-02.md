# Instagram skill repo review (2026-11-02)

Source: github.com/Jakeschincariol/instagram-agent-skill (MIT). Read in full. Its 5 Python tools use only the standard library: no network, no shell calls.

## Verdict
Two parts are worth keeping: the **caption linter** and the **26-hook list**. One finding needs a decision today: **our Instagram captions use 7 hashtags, and Instagram now allows 5.**

## 1. Hashtag cap (needs your yes)
- Instagram's @creators account announced a cap of 5 hashtags per post on 18 Dec 2025 (before: 30). Checked on the web today. Sources are mostly news and tool sites, not Instagram's own page. Some say older accounts may still see the old limit; some say caption plus first comment are counted together.
- `agents/publisher.md` section 4 says Instagram uses **7** hashtags. Every Instagram caption so far (videos 12, 16 to 23) has 7.
- Linter result on video 18: `FAIL HASHTAGS 7 tags, over the cap of 5`.
- What 5 would look like: `#reels #motivation #hindi #hindimotivation` plus 1 topic tag. The repo also says `#reels` is a filler tag; keep it only if you want the Reels label.
- Not changed yet. This is your rule.

## 2. Caption lint on our captions
Run on 9 captions built from `metadata/week*.md` (description plus Instagram hashtags):
- **Hashtags:** all 9 FAIL (7 tags each).
- **First line:** video 18 first line is 144 characters; the feed cuts at about 125, mid-sentence ("Farak AI mein nahi, sa..."). Same shape on most of the others.
- **Ask:** no call to action in the captions that have none; the tool warns. (Slots with `CTA goal: none` are on purpose; ignore the warning there.)
- Tool is English-tuned. Length, cut point and tag count are reliable. Word checks are a rough guide only.

## 3. Hook list vs ours
- We log 3 hook types (question, claim, promise). The repo has 26 formulas, e.g. "Nobody Tells You", "The Receipt", "The Deadline", "The Verbatim Question", "Cold Open Demo", "Contrarian Flip".
- 5 of our 6 queued Shorts are Claim. Playbook section 6 already flags this as templating.
- `hookscore.py` on the 9 upcoming openers: best 50.6 (video 19), the rest 28 to 39. It is built for English, so scores are a rough guide. The repo's own test says it catches bad hooks (0.83) but cannot pick winners (0.56, a coin flip). Use it to reject, never to choose.
- Weak spot it shows: openers with nothing concrete (no number, name or thing). Example: "Pehla kaam aksar ek chhote sandesh se shuru hota hai" (video 21).

## 4. What was installed (project-local, nothing posts)
- `.claude/skills/ig-caption/` : `SKILL.md`, `caption.py`, licence file.
- `.claude/skills/ig-hooks/` : `hooks.json`, `hookscore.py`, `beats.py` (timed beat sheet, flags a hook past 3 s).
- Not installed: humanizer (English only), comment, reply, DM, story, carousel, profile, plan, viral, audit, repurpose.

## 5. Not checked
- Did not open Instagram's Help Center or the @creators post.
- Did not run `beats.py` on our scripts.
- Did not test whether the 5-tag cap is enforced on our account.

## Decisions
1. **Instagram hashtags 7 to 5 (publisher.md section 4):** Approve (5 tags from the next upload) / Reject (keep 7) / Test (one video with 5, next with 7) / Later. Suggestion: ____
2. **Add the caption lint to the publisher's pre-post step (blocker on tag count only, warnings otherwise):** Approve / Reject / Later. Suggestion: ____
3. **Hook variety: use the 26-formula list when the scripter picks hooks for videos 27 on:** Approve / Reject / Later. Suggestion: ____
4. **Use `hookscore.py` as a reject-only check on drafts (score under 30 means rewrite):** Approve / Reject / Later. Suggestion: ____
5. **This file:** Mark reviewed / Keep open. Suggestion: ____

## Owner answers (2026-11-02, in chat)
1. Instagram hashtags 7 to 5: **Approve**. Applied to `agents/publisher.md` (section 2 and 4.2 step 5) and to the 6 unpublished entries (18 to 23). Published entries (12, 16, 17) left as they are.
2. Caption lint in the publisher's pre-post step: **Approve**. Added to `agents/publisher.md` (4.2 step 5). Tag count blocks; other warnings are logged.
3. 26-formula hook list for the scripter, video 27 onward: **Approve**. Added to `agents/scripter.md`.
4. `hookscore.py` as a reject-only check: **Not decided.** Owner asked how an English-only tool can test Hinglish hooks. Answer: it cannot do that well. It scored 8 of our 9 openers under 40, so it would flag good Hinglish lines as weak. Not used until it is adapted or the owner decides.
5. Facebook tags: **use 5 on both** (one shared tag line).
6. Mark this file reviewed: **not said yet**, so not marked.
