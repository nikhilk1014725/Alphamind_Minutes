# Verdict: film-r-vibhishana-leela (cold read, Maya bar)

**PASS with mandatory fixes, 17/20.** Craft is at the bar (hook, loop, plants, ending). But the source check found 4 factual slips and 1 subtitle bug. Fix these before the voice is built. One revision, then one re-check.

Checker: 0 blockers, 1 warning (mean sentence 6.5 vs 8-9). About 1,267 words, about 732 s (12:12 with outro).

## Score
| Item | Pts | Note |
|---|---|---|
| Hook | 2 | Shloka, hand picture, "stain" paradox, 2 questions by 0:45, no promo. |
| Rhythm | 1 | See ruling below: runs of flat 3-5 word calm lines. |
| Scenes | 2 | 16 scenes, none over 90 s, place/time opener each. |
| Hand-offs | 2 | Mixed types. Only 16.01 is a question, and it comes after the loop closes. |
| Characters | 2 | 34 speech turns (2.8/min, a bit high but fine). Vow and curse drive it. |
| Plant and pay | 2 | Joined hands (3 payoffs), "three times", omens to flame, "even Ravana". |
| Narrator restraint | 2 | Viewer address 1 (04.10). Morals mostly by characters. |
| Emotion | 1 | Peaks are right, but the tone mix is 70% calm. |
| Ending | 2 | Contrast truth, hands callback, lamp image with no moral. |
| Truth and mood | 1 | Slips below. |

## Rhythm ruling (the checker warning)
The mean of 6.5 alone does not hurt. Maya's climaxes are fragments too. What hurts is the long unbroken runs of short calm lines with no longer sentence:
- 03.05 to 03.09
- 07.03 to 07.06
- 13.08 to 13.10
- the middle of ch02

Fix: merge pairs into 9-14 word sentences in ch02, ch03, ch07 and ch14. Keep the 1-3 word fragments in ch12 and ch13. Aim for mean 7.5-8, with fragments around 15%. Move about 6 calm lines to soft or dramatic. A few lines should rise after the soft drops (for example 07.07, 09.11, 14.03).

## Source settlements (Valmiki, Yuddha Kanda, read on sa.wikisource this run)
1. **Shloka spelling.** The correct form is **आनयैनं** (6.18.34). 6.18.33 सकृदेव... is correct. 6.109.25 मरणान्तानि... is correct. The numbering matches the `cap` lines, so no change is needed. Only note "other editions shift by one".
2. **6.109 order.** In this text Vibhishana laments (109.1-12). Then **Rama consoles him** (13-19: a kshatriya who falls in battle is not mourned, think of the next duty). Only then does Vibhishana ask to do the rites (20-23). Rama answers with the verse (24-25). So he does not refuse here. From memory, other editions (Gita Press, 6.112) have him refuse first. I did not check that. Line 13.13 needs one beat: add a short Rama line before it ("जो रण में गिरा, उसका शोक नहीं करते। अब आगे का काम सोचो।"). That is also Valmiki and gives Rama a lift.
3. **"तीन बार" is defensible** (6.9, 6.10, 6.16). But 02.12-13 say "**पाँच बार**" (five times). That contradicts "three times" and is not in Valmiki, which says "पुनः पुनः" (6.17.14). A listener hears five, then three. Fix: "बार-बार उसने यही कहा।"
4. **The Angada/Jambavan/Sharabha lines are wrong** (6.17.38-49). Jambavan and Sharabha were **not silent**.
   - Angada: do not trust at once.
   - Sharabha: send a spy first.
   - Jambavan: he came at the wrong time and place, doubt him.
   - Mainda: ask him gently.
   - Hanuman's line about the throne (17.66-67) is **not a doubt**. It is his reason to accept him: he wants a kingdom, so the alliance fits.
5. **Ravana's insults (6.16) are faithful.** The enemy/snake line is 16.2. Kinsmen teaching how to catch him is 16.8. Lotus drop and cloud are 16.11-12. "धिक् कुलपांसन" (disgrace) is 16.16. Two small notes:
   - Valmiki's cloud "thunders and rains but nothing stays". The draft's "गरजता है, बरसता नहीं" bends it a little.
   - "Stain" in the hook comes from the last line of the speech, so the hook is out of order. That is fine for a hook.

## Fix rows (worst first)
| Line | Problem | Rewrite shape |
|---|---|---|
| 12.08 to 12.12 (script.json `cap`) | **Subtitle bug.** The English caps are shifted. 12.08 and 12.09 both read "Chariots lay broken, horses cold, ash in the air". 12.10 reads "Chariots lay broken". 12.11 reads "The horses were cold". 12.12 reads "There was ash". | One cap per line: "Chariots lay broken." / "Horses were cold." / "Ash in the air." / "Then that day came." / "Ravana lay on the battlefield." |
| 06.06 to 06.09 | Jambavan and Sharabha are shown "silent" (false, see above). | 06.06: "सलाहकारों ने एक-एक करके शंका जताई।" 06.07: "अंगद बोले, भरोसा मत करो।" 06.08: "शरभ बोले, पहले गुप्तचर भेजो।" 06.09: "जामवंत बोले, यह बुरे समय आया है।" Merge into 2 sentences of 8-10 words. |
| 06.11 | Reads the throne line as Hanuman's doubt. | "फिर हनुमान ने साफ़ कहा, वह राज्य चाहता है, इसलिए हमारे साथ ठहरेगा।" |
| 02.12 to 02.13 | "Five times" contradicts "three times". The chapter title also says "Five Pleas". | "बार-बार उसने यही कहा।" / "एक ही बात।" Rename ch02 to "रात की विनती". |
| 07.09 | The lead-in says the chanted verse is Kandu's. 6.18.33 is **Rama's own vow**. Kandu's verse comes before it (18.32 says "I will follow Kandu's words"). | "फिर राम ने अपना व्रत सुनाया।" |
| 13.07 to 13.10 | Valmiki's list (109.22-23) is giving to the poor, feeding his servants, the fire-rites, tapas, Vedanta. "शिवभक्ति" and "प्रजा का प्रेम" are not in it. | "दान। तप। वेद।" Or the 3rd line: "जो पास आया, उसे दिया।" |
| 13.12 to 13.13 | Rama's consolation is missing, and the rites come out of nowhere. | Add a Rama line (see 2 above). Then 13.13: "तब विभीषण ने कहा, इनका अंतिम संस्कार मैं करूँगा।" He should say it, not narrate it. |
| 01.11 and 01.12 | "कुछ दिन पहले" clashes with ch02 "एक रात पहले". The "Nikumbhila fire was left unfinished" line is confusing after the Indrajit film. | 01.11: "इसका जवाब एक रात पहले शुरू होता है।" 01.12: "पिछली कथा में इंद्रजित गिरा। उसका रास्ता किसने दिखाया था?" Keep 01.13. |
| 04.10 | The viewer address "याद रखना" is a weak narrator aside and the only one in the film. | Cut it. Hold on the lamp flicker and go straight to 04.11. |
| 11.13 | A narrator moral that tells what the picture already shows (the lamp lit beside him). | Cut the line. Keep the lamp image under 11.12. |
| 07.14 | Rama's "heart recognised him" sits between the two halves of the vow chant. In Valmiki it comes after Sugriva replies (18.36). | Move it after 08.04, or fold it into 08.05. |
| 02.17 to 02.18 | "घर नहीं गया" (cap says "did not rest"). "सीधा सोचने बैठ गया" is weak. | "पर विभीषण सोया नहीं। वह दीये के पास बैठा सोचता रहा।" |
| Pivot note | The draft says the pivot is at 43-50%, but its own table puts the coronation at 61-68%. | Fix the note. The irreversible act is the flight (about 36%). The coronation is a second step. Ch10 (the bridge pointer) is thin, so keep it under 35 s. |

## Three best lines (keep)
- 08.05 "यह वचन रावण के कान तक कभी नहीं पहुँचा।"
- 14.06 to 14.08 "वही हाथ... तब सच के लिए जुड़े थे। आज प्रेम के लिए।"
- 15.01 to 15.05, the closing truth in contrast form, ending on "जिसने सच सुना नहीं।"

## Decisions
1. **Facts (Jambavan/Sharabha, five vs three, Kandu lead-in, Ravana's qualities, Rama's consolation):** Fix all / Fix some / Later. Suggestion: ____
2. **Subtitle bug in ch12 caps:** Fix / Later. Suggestion: ____
3. **Rhythm (merge flat runs, vary tones):** Approve / Change / Later. Suggestion: ____
4. **Bridge pointer (ch10):** Keep short / Cut. Suggestion: ____
5. **Next step:** Scripter revises once, then I re-check / Skip the re-check. Suggestion: ____

Nobody can predict views. This judges craft against the Maya bar and our rules.
