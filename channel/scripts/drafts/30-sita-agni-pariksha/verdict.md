# Verdict 30-sita-agni-pariksha

**Winner: draft 1 (everyday scene), net 11. Draft 2 net 10, draft 3 net 9.** Close call between 1 and 2. Nobody can know which script gets more views; this pick follows our rules and how it reads aloud. The length warning is not counted (story band 50 to 100 s, same as video 29); only draft 3's line-length warning is subtracted.

| Draft | Angle | Blockers | Warns counted | Hook | Payoffs | Flow | Sayable | Drawable | Fresh+honest | Total | Net |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | one courtyard, one woman, one answer | 0 | 0 | 2 | 2 | 2 | 1 | 2 | 2 | 11 | 11 |
| 2 | myth vs what the text says | 0 | 0 | 1 | 2 | 2 | 2 | 2 | 1 | 10 | 10 |
| 3 | three witnesses | 0 | 1 (line 7, 17 words) | 2 | 2 | 1 | 1 | 2 | 2 | 10 | 9 |

Why draft 1: it follows the text in order (Ram's doubt, Sita's answer, pyre, three witnesses called, Agni, Ram's reason). Sita keeps her dignity, Ram's harsh words are only summarised, no judgement on anyone. Cleanest tone.
Runner-up: draft 2. Good "Sita asked for the pyre herself" point, but its line 2 ("aksar suna jaata hai ki Ram ne Sita ko aag mein bheja") is an unverified claim about how people tell it, and the myth-vs-text frame leans toward defending, not telling. Draft 3: "Ram as a witness" skips his doubt, line 7 is stiff and too long, two lines in a row start "Ram ne kaha".

## Line fixes the editor may apply to draft 1 (winner.json stays unchanged)
1. Line 6 "chita ki parikrama karke": text says she circled Ram first, then walked around the fire. Fix: "Woh Ram ki parikrama karke, bina ruke agni mein utar gayi."
2. Line 3: Ram's words are summarised from sarga 115; keep "Valmiki ke anusaar" and do not add more of his harsh lines.
3. Length: 123 words. Run `audit.py 30-sita-agni-pariksha` after the voice build starts; if over 100 s, stuck and split (rule 18), do not cut the story.

## Verse check (read by auditor 2026-11-05, valmikiramayan.net prose, K.M.K. Murthy)
Read sargas 115, 116, 118 in full. Confirmed: Ram bowed-head scene and doubt about her character (115); Sita's reply "I was helpless, my heart abided in you" (116); she asks Lakshman for a pyre; Lakshman reads Ram's face; she circles Ram, prays, calls fire, sun, wind, moon and others as witnesses, enters without hesitation (116); Agni carries her out, ornaments unharmed, "no sin in her", "take her back" (118); Ram: knew her purity, did it to convince the three worlds; sea-bounds and sunlight images (118).
Not verified: exact verse numbers (sarga.verse, for example 6.116.17-19), because the site prose has no verse numbers; sarga 117 (the gods, Brahma) not read; printed edition not checked; regional editions order sargas differently. Hook type of the week not checked against the week brief (no slot in metadata for this id); all drafts use "question".
Also: voice length not measured; 112 to 124 words may land near the 50 s floor or 100 s cap, check after the voice build.

## Revision audit (draft-4), 2026-11-05 (fresh auditor, revision round)

**Decision: draft-4 is the new winner, with 3 small edits (below). The line 1 winner above (draft 1) is replaced. `winner.draft1.json` keeps the old winner. `draft-4.json` is not changed.** Line numbers below are 1-based (as in this verdict); index in brackets is the JSON index.

Checked against `agents/script-auditor.md` and PRINCIPLES 2, 4, 6, 18:
- Hook line 0 is the same as draft 1 (question, unchanged).
- Facts come only from the cited sargas and the `facts` field. One claim was not in `facts`: "pehle se" (before-hand) in line 9. Removed (edit 4).
- Sita keeps her dignity; Ram's words are summarised as Valmiki's account; no judgement of either; no gore; told as tradition ("Valmiki ke anusaar" on line 3).
- `cap` is the Roman Hinglish of `say`, line by line. No Devanagari in any `cap`. 10 lines.
- Each line's key word (`beat_word`) is still in its `cap`: kyun, khadi, shak, raha, bulaya, gayi, thi, nahi, tha, behtar.

Edits (3 edits, only these; `winner.json` = draft-4 plus these):
1. Line 5 [4] `say`: "कहा, और अग्नि" becomes "कहा, राम की परिक्रमा की, और अग्नि". `cap`: "kaha, aur Agni" becomes "kaha, Ram ki parikrama ki, aur Agni". `visual`: "Sita raises both hands" becomes "Sita walks once round Ram, then raises both hands". Key word "bulaya" kept.
2. Line 6 [5] `say`: "वे राम की परिक्रमा करके, चिता की ओर बढ़ीं" becomes "वे चिता की ओर बढ़ीं". `cap`: "Woh Ram ki parikrama karke, chita ki or badhi" becomes "Woh chita ki or badhi". `visual`: "Sita walks once round Ram, then steps into the pyre" becomes "Sita walks to the pyre and steps into it". Key word "gayi" kept.
3. Line 9 [8] `say`: "मैं उनकी शुद्धता पहले से जानता था" becomes "मैं उनकी शुद्धता जानता था". `cap`: "main unki shuddhata pehle se jaanta tha" becomes "main unki shuddhata jaanta tha". Reason: `facts` says only that Ram knew her purity; "before-hand" is not there. Key word "tha" kept.

**Order (lines 5 and 6): swap needed, done as a minimal move.** Sarga 116, read in the first verse check: she asks for the pyre, circles Ram, prays, calls the witnesses, then enters. Draft-4 had the witnesses before the circle. Fix: the circle moves from line 6 into line 5 (before the witnesses); line 6 keeps only the walk and the step in. Both key words stay. Not chosen: keeping the old order (tells a sequence the text does not have) and moving the whole witnesses clause (bigger change).

Length: `say` total **672 characters** (draft-4 had 682). 672 / 13 = **about 51.7 s**. Above the 665-character floor (50 s), so the voice should stay in the story band. Captions: 141 words. Upper limit 100 s is far away.

Checker (`python3 channel/tools/script_audit.py --file .../winner.json`, single file, no other file written): **0 blockers**. Warns: (a) `length` 141 words (band 55 to 80 is for normal Shorts; story band 50 to 100 s, rule 18, not counted, as in the first verdict). (b) `line-length`: line 5 now has 20 words (over 16). Accepted: it is one list of three actions. Dropping "उन्होंने" would bring `say` to 664 characters, below the 665 floor, so it stays. Draft-4's old line-length warns (line 6 with 17 words, line 9 with 17 words) are gone. Not re-scored on the six items; the structure is the same as draft 1, and the order and "before-hand" fixes remove the two points that were weak.

Verse check status (partly verified):
- Confirmed in the first read (sargas 115, 116, 118): bowed head before Ram; doubt about her character; her reply that she was helpless and her heart stayed with him; pyre request; Lakshman reads Ram's face; circle, prayer, witnesses (fire, sun, wind, moon and others); she enters; Agni carries her out with ornaments whole; "no sin in her"; "take her back"; Ram knew her purity, the fire was to convince the three worlds.
- Not confirmed: the weeping in line 4 (the facts cite 6.116.6-9); the exact words "cannot take her back" in line 3; the verse numbers (the site prose has none); sarga 117 (not read); printed edition (not checked).

Pictures (visual plan `visual-plan.json` NOT edited here; the visual director must update it):
- Line 5 [4], key word "bulaya": unchanged word and palms-up witness picture. ADD: Sita walks a short half-circle round Ram (Ram back-left, feet y 1350) before she raises her palms.
- Line 6 [5], key word "gayi": CHANGE: no circle round the pyre any more. Sita walks straight from the left lane to the pit rim (not a half-ellipse round the pit), steps in; the flame rises as she reaches the rim. The cue "chita ki parikrama" (plan beat 0.55 to 0.7) goes; the cue "bina ruke" stays.
- Line 9 [8], key word "tha": no picture change (the removed words were a claim about time, not a picture).
- All other lines: no change.
- Conflict to note for the visual director: draft-4 line 7 [6] `visual` says "Agni, a golden figure"; the plan says no figure of Agni (flame only, open question 4). The plan wins until the owner says otherwise.

Not verified / open: printed-edition verse check (above); voice length (only the 13-characters-per-second estimate); the one long line 5 in the voice (check it breathes); line 9 "before-hand" removed, not re-checked against any other source. Check the actual voice length after the voice build; if it lands under 50 s, tell the scripter (do not cut the story to fit).

## Second revision audit (draft-5 text), 2026-11-05 (fresh auditor, second revision round)

**Decision: the new winner is draft-5 text with edits (below). Option B (the sunlight simile) is used, and option A is used on lines 3, 8 and 9. The old winner (draft-4 with the 3 edits) is kept as `winner.draft4.json`. `winner.json` is now the new text (`"draft": 5`, facts field extended). `draft-5.json` is not changed. Option C (717 characters) is not taken.**

**Length: `say` total 766 characters (old winner 672; draft-5 717). 766 / 14.7 = about 52.1 s** (in the 50 to 100 s story band, rule 18; target 760 to 800 met). The voice has NOT been built. Check the real length after the build; if it lands under 50 s, tell the scripter (do not pad).

**Source check (English translation pages on valmikiramayan.net, read in full with curl; page text quoted, verse numbers as the page shows them):**
- Line 2 (sabke beech / in the midst of the assembly): sarga 115, "In the midst of monkeys and demons, Rama spoke (as follows) to Seetha". Also "Seeing that Seetha, who stood at his vicinity bowing low". Confirmed.
- Line 3 (Ram's doubt; refusal): 115.17 "You, with a suspicion arisen on your character, standing in front of me, are extremely disagreeable to me"; 115.18 "how can I accept again, you who were harassed in Ravana's lap". Confirmed (his refusal is worded as "how can I accept again"; the draft's "cannot take her back" is a fair summary).
- Line 4 (weeping, helpless, heart with him): 116 "Seetha shed profuse tears"; "wiping clean her face, which was bathed in tears". "I was helpless"; "My heart ... was abiding in you". Confirmed. (This closes the open "weeping" point of the first verse check.)
- Line 5 (pyre request, circle, witnesses): 116.23 "after doing circumambulation to Rama, who was standing with his head bent low, proceeded towards the blazing fire"; 116.28 sun-god, wind-god, the four quarters and others know her as virtuous ("so let the fire-god protect me"). Confirmed.
- Line 6 (no pause; in the presence of all): 116.29 "with her mind free from hesitation, entered the blazing fire"; 116.31 "in the presence of all people". Confirmed.
- Line 7 (garland and ornaments whole): sarga 118 opening verses "decked in ornaments of refined gold ... further adorned with ornaments of flowers, which had not abraded". Confirmed.
- Line 8 (Agni, "here is your Seetha"; take back): 118.5 "Here is your Seetha. No sin exists in her." Agni's speech "Take back Seetha, who is sinless, with a pure character." Confirmed.
- Line 9, option B simile: 118.19 "in as much as Seetha is not different from me, even as sunlight is not different from the sun". Confirmed, verbatim meaning. Used.
- Line 9, old claim "knew her purity": NOT literal. 118.15 says "I also know that Seetha ... is undivided in her affection to me" (devotion). Purity is stated in 118.20 ("completely pure in her character"). The claim was removed; the purity point is carried by line 8 ("no sin").

**Edits (final text vs draft-5):**
1. Line 3 `say`: "सबके बीच" becomes "वानरों और राक्षसों के बीच" (monkeys and demons, 115). `cap`: "sabke beech" becomes "vanaron aur rakshason ke beech". Key word "shak" kept. (21 words.)
2. Line 8 `say`: "अग्नि देव ने कहा" becomes "अग्नि देव ने राम से कहा" (spoke to Ram, 118.5). `cap`: "Agni dev ne kaha" becomes "Agni dev ne Ram se kaha". Key word "nahi" kept. (20 words.)
3. Line 9 `say`: "राम ने कहा, मैं जनक-पुत्री सीता की शुद्धता जानता था, पर तीनों लोकों को विश्वास दिलाना था।" becomes "राम ने कहा, सीता मुझसे अलग नहीं, जैसे सूर्य का प्रकाश सूर्य से अलग नहीं होता। पर तीनों लोकों को विश्वास दिलाना था।" (option B simile, 118.19; "knew her purity" removed). `cap`: "Ram ne kaha, Sita mujhse alag nahi, jaise Surya ka prakash Surya se alag nahi hota. Par teeno lokon ko vishwas dilana tha." Key word "tha" kept. (23 words, under the 24 limit.)
4. Visual notes (English, the picture description only; no words of `say` or `cap` changed; numbers here are JSON indexes, 0 to 9). Replaced by the plan's picture (`visual-plan.json` hero and card text): index 1 ("dawn light"), index 2 ("raised palm"), index 6 ("Agni, a golden figure"), index 7 ("Agni lifts a palm"), index 8 ("Ram steps forward, joins Sita"). Also aligned to the plan, though not in the first list: index 0 (card text is the plaque "Aag ka imtihan", not the question), index 3 (gold glow on Sita dropped, plan W11), index 5 (crowd leans back, not "gasps"), index 9 (no Mitra; plan has no host). Index 4 unchanged (already matches the plan).

**Lines kept as draft-5 (`say` and `cap` unchanged):** 1-based lines 1, 2, 4, 5, 6, 7 and 10 (the hook, and the closing line "रोज़ एक मिनट। कल से बेहतर।" with its cap).

**Checks on the final text:** 10 lines, same order. Each line's key word (`beat_word`) is in its `cap`: kyun, khadi, shak, raha, bulaya, gayi, thi, nahi, tha, behtar. No Devanagari in any `cap`. Each `cap` is the Roman transliteration of its `say`. No line over 24 words (max 23). Sita keeps her dignity; no gore; flames only; no figure of Agni in any picture; told as tradition ("Valmiki ke anusaar").

**Checker** (`python3 channel/tools/script_audit.py --file .../winner.json`, single file): **0 blockers**. Warnings: `length` 160 caption words (normal Shorts band; not counted for a story, rule 18, as in the earlier audits); `line-length` on lines 3 (21 words), 5 (20, unchanged from draft-5), 8 (20) and 9 (23). Accepted: each is one spoken thought, and the 24-word limit holds. Line 9 is the longest line: the editor should check it breathes in the voice.

**Not verified / open:**
- Printed edition: the page is the K.M.K. Murthy English translation; numbers and sarga order may differ in other editions.
- Exact verse numbers for some lines (line 7 garland and line 8 "take back" are cited as "opening verses" and "Agni's speech"; the page's verse headers were not all read).
- Sarga 117 not read (not needed for any line).
- Line 3 says "Ram's refusal" as "how can I accept again" (115.18); the draft's "main unhe vapas nahi le sakta" is a fair summary, not a quote.
- Voice length (only the 14.7 characters-per-second estimate). Owner gets one Gemini build; check the real length after it.
- Pictures: the visual plan itself is not edited here (it already matches the new text). Owner to check the line 9 picture reads with the new sunlight line (no picture change was made for it).
