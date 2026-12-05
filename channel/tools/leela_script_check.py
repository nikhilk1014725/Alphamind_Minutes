#!/usr/bin/env python3
"""Checker for Leela-standard script JSON (films and Shorts), before any voice request. Light job, stdlib only.

Usage: python3 channel/tools/leela_script_check.py channel/scripts/drafts/<id>/script.json
Rules: PRINCIPLES 36, 40-45, 67 (film opening order, owner, 2026-11-28), 72 (Maya 51-video re-study, owner, 2026-11-28),
agents/scripter.md, agents/voice-playbook.md, agents/maya-script-bible.md F, agents/maya-visual-grammar.md v2.
Line fields checked for new drafts: "see" (picture note), "pic" (picture code(s) from creative/maya-study-2026-11-28/
visual-catalogue.md, e.g. "ACT" or "SIL>ACT"), "motif" (home picture / repeated symbol name), optional "sfx".
BLOCKER = must fix; warn = craft; info = picture-mix summary.
"""
import json
import re
import sys

TAGS = {"en-us-knox", "en-us-knox~soft", "en-us-knox~dramatic", "en-us-knox~character", "en-us-knox~chant", "en-us-knox~outro"}
THEMES = {"war", "love", "talk", "divine", "grief", "forest", "night"}
PARTS = {"hook", "prev", "story", "close", "next"}
HYPE = ["शॉकिंग", "धमाका", "जबरदस्त", "कमाल", "अविश्वसनीय", "वायरल"]
WPM = 124  # Knox measured pace (Vibhishana film, 2026-11-18)
CHANT_SEC_PER_WORD = 0.8
OUTRO_SEC = {"film": 15.0, "short": 4.5}


def words(s):
    return len(re.findall(r"\S+", s))


# Film opening (owner, 2026-11-28; PRINCIPLES 29/42/45/67, decision D6, fix-plan A5): from the Ravana's Curses
# film onward: the title's question by 0:10 (mid-action hook first), the shloka AFTER the hook, and no
# "pichhli katha" line in the first minute. Old films were made under the old order and are not changed.
QUESTION_BY = 10.0
SHLOKA_BY = 25.0
PREV_NOT_BEFORE = 60.0
# Recap-hook intro (owner, 2026-11-29; PRINCIPLES 74): the previous film named in one short line inside the hook.
RECAP_HOOK_FROM, RECAP_HOOK_BY, RECAP_HOOK_MAX_WORDS = 3.0, 12.0, 20


def line_times(L):
    """(start, end) per line: real times when the line has them (timeline.json), else an estimate
    from Knox pace (WPM), chant pace and pause_after."""
    out, t = [], 0.0
    for l in L:
        if "start" in l and "end" in l:
            out.append((float(l["start"]), float(l["end"])))
            continue
        n = words(l.get("say", ""))
        dur = n * CHANT_SEC_PER_WORD if l.get("chant") else n / WPM * 60
        out.append((t, t + dur))
        t += dur + float(l.get("pause_after", 0.3))
    return out


def film_opening(L):
    """New film opening order (owner, 2026-11-28). Returns [(severity, line id, message)]; used here and by audit.py."""
    out = []
    if not L:
        return out
    T = line_times(L)
    chant_i = next((i for i, l in enumerate(L) if l.get("chant")), None)
    q_i = next((i for i, l in enumerate(L) if not l.get("chant") and "?" in (l.get("say") or "")), None)
    if L[0].get("chant"):
        out.append(("BLOCKER", L[0].get("id"), "film opens with the shloka: from 2026-11-28 the mid-action hook and the title's question come first, the shloka right after (owner, 2026-11-28; PRINCIPLES 45)"))
    if q_i is None or T[q_i][1] > QUESTION_BY or (chant_i is not None and q_i > chant_i):
        where = "none found" if q_i is None else f"first question line {L[q_i].get('id')} ends at ~{T[q_i][1]:.0f} s" + (" after the shloka" if chant_i is not None and q_i > chant_i else "")
        out.append(("BLOCKER", None, f"the title's question must be asked within the first {QUESTION_BY:.0f} s and before the shloka ({where}) (owner, 2026-11-28; PRINCIPLES 67)"))
    if chant_i is not None and T[chant_i][0] > SHLOKA_BY:
        out.append(("warn", L[chant_i].get("id"), f"first shloka starts at ~{T[chant_i][0]:.0f} s: put it right after the hook (aim 0:10-0:25, fix-plan A5)"))
    prev_i = next((i for i, l in enumerate(L) if l.get("part") == "prev"), None)
    if prev_i is not None and T[prev_i][0] < PREV_NOT_BEFORE:
        # Recap-hook intro (owner, 2026-11-29; PRINCIPLES 74): one short line naming the previous film may sit
        # in 0:03-0:12 as part of the hook. Anywhere else in the first minute is still a blocker.
        s, n = T[prev_i][0], words(L[prev_i].get("say", ""))
        if not (RECAP_HOOK_FROM <= s <= RECAP_HOOK_BY and n <= RECAP_HOOK_MAX_WORDS):
            out.append(("BLOCKER", L[prev_i].get("id"), f"'pichhli katha' line starts at ~{s:.0f} s with {n} words: either the recap hook (start {RECAP_HOOK_FROM:.0f}-{RECAP_HOOK_BY:.0f} s, at most {RECAP_HOOK_MAX_WORDS} words, PRINCIPLES 74) or after {PREV_NOT_BEFORE:.0f} s (PRINCIPLES 42)"))
    return out


# ---- Maya 51-video re-study (owner, 2026-11-28) ----
# Evidence: creative/maya-study-2026-11-28/ (visual-catalogue.md, deep-checks.md); rules: agents/maya-script-bible.md F,
# agents/maya-visual-grammar.md v2, PRINCIPLES 72. Every line carries "pic" (picture code(s), e.g. "ACT" or "SIL>ACT"),
# optional "motif" (name of a home picture / repeated symbol on that line) and optional "sfx" (one sound hit).
PIC_CODES = {"ACT", "TWO", "SYMBOL", "EST", "CU", "SIL", "CROWD", "TEXT", "COSMIC", "MACRO", "ORB-M", "ORB-F", "ORB-D",
             "MEDAL", "COUNT", "SHOCK", "STAGE", "GRIEF", "TIME", "MAP", "SOURCE", "OUTRO", "TRANS", "POV", "SPLIT",
             "HOLD", "MOOD", "CONTRA"}
NON_LITERAL = {"HOLD", "MOOD", "CONTRA"}
QUIET_OK = {"GRIEF", "TEXT"}  # still lines are fine on grief and verse/title cards
# Drafts that existed before this standard (2026-11-28): Maya v2 field checks are warnings for them, blockers for new ones.
LEGACY = frozenset("""18-clear-brief 19-birsa-munda 20-padhne-ki-habit 21-student-ka-pehla-ai-kaam 22-cv-raman 23-diwali-diya
24-ai-quiz-khud-ko 25-gita-6-5-khud-ko-uthao 26-interview-kamra-awaaz 27-birsa-munda-v2 28-roz-ek-english-line
29-surpanakha-panchavati 30-sita-agni-pariksha 31-sita-dharti-mein-samaa 32-ekalavya-guru-dakshina 33-sabha-dice-game
34-chhath-arghya 35-chhath-nahay-khay 36-chhath-kharna 37-chhath-sandhya-arghya 38-chhath-usha-arghya
39-rani-lakshmibai-jhansi 40-padhai-man-nahi-lagta 41-salim-ali-parinde 42-roz-50-bachao 43-guru-nanak-ghaal-khaye
44-ai-seekhne-ke-5-kadam film-m04-karna film-r-indrajit film-r-kumbhakarna film-r-ram-setu film-r-ravana-curses
film-r-ravana-end film-r-ravana-end-s1 film-r-ravana-end-s2 film-r-vibhishana film-r-vibhishana-leela
film-r-vibhishana-leela-s1 film-r-vibhishana-leela-s2 film-r-vibhishana-leela-s3 test-short-jatayu""".split())
def flat_shadow(see):
    s = (see or "").lower()
    if re.search(r"\b(black|flat|solid)\s+(silhouette|shadow)", s):
        return True
    return "silhouette" in s and "dim" not in s
WEAK_OPEN = re.compile(r"प्रस्तुत|presents|भाषा चुन|language", re.I)
TRAILER_END = re.compile(r"यहां क्लिक|यहाँ क्लिक|पूरी कहानी जानने|लिंक पर")


def pic_codes(l):
    return [c.strip().upper() for c in re.split(r"[>+/, ]+", l.get("pic") or "") if c.strip()]


def maya_v2(L, kind, legacy, teaser=False):
    """Maya 51-video rules (owner, 2026-11-28). Returns [(severity, line id, message)]."""
    out = []
    hard = "warn" if legacy else "BLOCKER"
    if not L:
        return out
    T = line_times(L)
    body = [(i, l) for i, l in enumerate(L) if not l.get("chant")]
    # 1. every line has a picture note and a picture code (write for the picture)
    missing_see = [l.get("id") for l in L if not (l.get("see") or "").strip()]
    missing_pic = [l.get("id") for l in L if not pic_codes(l)]
    if missing_see:
        out.append((hard, None, f"{len(missing_see)} lines without a `see` picture note ({', '.join(map(str, missing_see[:6]))}…): every line needs one showable thing (Maya 92% of lines shown literally)"))
    if missing_pic:
        out.append((hard, None, f"{len(missing_pic)} lines without a `pic` code ({', '.join(map(str, missing_pic[:6]))}…): pick from visual-catalogue.md section 2"))
    for l in L:
        bad = [c for c in pic_codes(l) if c not in PIC_CODES]
        if bad:
            out.append(("BLOCKER", l.get("id"), f"unknown pic code {bad}; allowed: {' '.join(sorted(PIC_CODES))}"))
        if flat_shadow(l.get("see")):
            out.append((hard, l.get("id"), "flat/black silhouette in `see`: keep the full puppet visible, dimmed ~70% and cooled (PRINCIPLES 51); write 'dim' in the note"))
    coded = [(i, l, pic_codes(l)) for i, l in body if pic_codes(l)]
    if len(coded) < max(5, len(body) // 2):
        return out
    n = len(coded)
    share = lambda code: sum(1 for _, _, c in coded if code in c) / n
    # 2. literal pictures (Maya 92% films / 89% Shorts); mood/contrast/hold only at twists and quiet moments
    nonlit = sum(1 for _, _, c in coded if set(c) <= NON_LITERAL) / n
    if nonlit > 0.12:
        out.append(("warn", None, f"{nonlit:.0%} of lines are only HOLD/MOOD/CONTRA (Maya 8-11%): give those lines a literal picture"))
    # 3. still stretches: HOLD lines outside grief/verse; > 30% = blocker, 3 in a row = warn
    still = [(i, l, c) for i, l, c in coded if "HOLD" in c and not (set(c) & QUIET_OK) and l.get("theme") != "grief"]
    if len(still) / n > 0.30:
        out.append((hard, None, f"{len(still)/n:.0%} of lines hold the picture (max ~30%; Maya slow explainers at 48-69% sit at or under the channel median)"))
    run, best = 0, 0
    for _, _, c in coded:
        run = run + 1 if "HOLD" in c else 0
        best = max(best, run)
    if best >= 3:
        out.append(("warn", None, f"{best} HOLD lines in a row: change the picture at least every line (Maya: about one change per line)"))
    # 4. long single-picture lines: Maya changes the picture about every 6 s (films 10/min, Shorts 18/min)
    limit = 4.5 if kind == "short" else 7.0
    for i, l, c in coded:
        dur = T[i][1] - T[i][0]
        if dur > limit and len(c) == 1 and c[0] not in QUIET_OK | {"HOLD", "GRIEF"}:
            out.append(("warn", l.get("id"), f"~{dur:.0f} s line with one picture: add a second beat (e.g. 'EST>ACT') or split the sentence"))
    # 5. Shorts: deeds over talk (top third 52% ACT / 24% TWO; bottom third 30% / 41%)
    act, two = share("ACT"), share("TWO")
    if kind == "short" and not teaser and two > act:
        out.append((hard, None, f"talk-heavy Short: TWO {two:.0%} > ACT {act:.0%} of lines (top Maya Shorts 52% ACT / 24% TWO): show the deed, not the talk"))
    if kind == "film" and share("COSMIC") + share("TEXT") > 0.25:
        out.append(("warn", None, f"{share('COSMIC') + share('TEXT'):.0%} diagram/text lines: Maya's top films keep explanation pictures near 0-10%; play scenes instead"))
    if kind == "film" and act + two < 0.45 and n > 30:
        out.append(("warn", None, f"ACT+TWO only {act + two:.0%} of lines (Maya films ~55-60%): more people doing and facing each other"))
    # 6. home picture / repeated symbol and the opening picture returning at the answer
    motifs = {}
    for l in L:
        for m in [x.strip().lower() for x in re.split(r"[,;]", l.get("motif") or "") if x.strip()]:
            motifs.setdefault(m, []).append(l.get("part"))
    rep = {m: p for m, p in motifs.items() if len(p) >= (2 if kind == "short" else 3)}
    if not teaser:
        if not rep:
            out.append((hard if kind == "short" else "warn", None, f"no `motif` repeats ({'≥ 2' if kind == 'short' else '≥ 3'} lines): set one home picture / symbol that returns 2-4 times (door, lake, thrones, kick-shadow)"))
        hook_m = {m for m, p in motifs.items() if "hook" in p}
        if hook_m and not any(("close" in motifs[m]) or (kind == "short" and "story" in motifs[m][1:]) for m in hook_m):
            out.append(("warn", None, f"the hook's motif ({', '.join(sorted(hook_m))}) never returns in the closing lines: bring back the opening picture at the answer"))
        if not hook_m:
            out.append(("warn", None, "no `motif` on the hook lines: name the opening picture so it can return at the answer"))
    # 7. Maya's weak patterns
    if L and WEAK_OPEN.search(L[0].get("say", "") + " " + (L[0].get("see") or "")):
        out.append(("BLOCKER", L[0].get("id"), "ritual/menu/'presents' cold open: Maya's newest uploads with it are their weakest; open on the deed"))
    if kind == "short" and any(TRAILER_END.search(l.get("say", "")) for l in L[-3:]):
        out.append(("BLOCKER", L[-1].get("id"), "trailer ending ('click here for the full story'): end the story on the mirror line; the shared outro points to the film"))
    # 8. pauses and sound hits
    if kind == "short":
        long_p = [l.get("id") for l in L if l.get("pause_after", 0) > 1.0]
        if long_p:
            out.append(("warn", None, f"pauses over 1 s in a Short ({', '.join(map(str, long_p[:5]))}): Maya Shorts have none"))
    hits = [(T[i][0], l) for i, l in enumerate(L) if (l.get("sfx") or "").strip()]
    total = (T[-1][1] if T else 0) or 1
    if len(hits) > total / 20 + 1:
        out.append(("warn", None, f"{len(hits)} sound hits in ~{total:.0f} s (Maya: about one per 20-30 s; Shorts 2.3/min)"))
    for t, l in hits:
        if "HOLD" in pic_codes(l):
            out.append(("warn", l.get("id"), "sound hit on a HOLD line: hits land on a picture change"))
    # summary line (info)
    top = sorted(((c, share(c)) for c in PIC_CODES), key=lambda x: -x[1])[:6]
    out.append(("info", None, "picture mix: " + ", ".join(f"{c} {s:.0%}" for c, s in top if s) + (" | Maya Shorts ACT 38% TWO 34% SYMBOL 20% CU 20% EST 19%" if kind == "short" else " | Maya films ACT 31% TWO 31% SYMBOL 19% EST 18% CU 14%")))
    return out


def main(path):
    d = json.load(open(path))
    kind = d.get("kind", "film")
    teaser = str(d.get("id", "")).startswith("teaser")
    L = d.get("lines", [])
    out = []

    def add(sev, msg, lid=None):
        out.append((sev, lid, msg))

    if not L:
        add("BLOCKER", "no lines")
    # shloka (PRINCIPLES 45)
    ch = [l for l in L if l.get("chant")]
    if not ch and not teaser:
        add("BLOCKER", "no shloka line (\"chant\": true). Every film and Short speaks a verse from its source text.")
    for l in ch:
        if not (l.get("cap") or "").strip():
            add("BLOCKER", "shloka line without its source in cap", l.get("id"))
        if l.get("gv") != "en-us-knox~chant":
            add("BLOCKER", "shloka line must use gv en-us-knox~chant", l.get("id"))
    # per-line checks
    seen_ids = set()
    for i, l in enumerate(L):
        lid = l.get("id")
        if lid in seen_ids:
            add("BLOCKER", "duplicate id", lid)
        seen_ids.add(lid)
        say = (l.get("say") or "").strip()
        if not say:
            add("BLOCKER", "empty say", lid)
        if not (l.get("cap") or "").strip():
            add("BLOCKER", "no English cap", lid)
        if l.get("gv") and l["gv"] not in TAGS:
            add("BLOCKER", f"unknown tone tag {l['gv']}", lid)
        if l.get("theme") not in THEMES:
            add("BLOCKER", f"theme must be one of {sorted(THEMES)}", lid)
        if l.get("part") not in PARTS:
            add("BLOCKER", f"part must be one of {sorted(PARTS)}", lid)
        if not l.get("chant"):
            if re.search(r"[A-Za-z]{3,}", say):
                add("warn", "English word in say (use Hindi)", lid)
            n = words(say)
            if n > 22:
                add("warn", f"long line ({n} words): split into short spoken sentences", lid)
            if len(re.findall(r"[।?!]", say.rstrip("।?!"))) >= 1:
                add("BLOCKER", "two sentences in one line (PRINCIPLES 36: one line = one whole sentence)", lid)
        if any(h in say for h in HYPE):
            add("warn", "hype word", lid)
        if l.get("pause_after", 0) > 1.2:
            add("warn", f"pause {l['pause_after']} s is long", lid)
    # order and parts
    parts = [l.get("part") for l in L]
    if kind == "film" and not teaser:
        if "prev" not in parts:
            add("BLOCKER", "film has no 'pichhli katha' line (part prev)")
        if "next" not in parts:
            add("BLOCKER", "film has no 'agli katha' line (part next)")
        if parts and parts[0] != "hook":  # films: hook first (owner, 2026-11-28: shloka after the hook)
            add("BLOCKER", "film must open with the hook")
        for sev, lid, msg in film_opening(L):  # owner, 2026-11-28
            add(sev, msg, lid)
    if kind == "short":
        if "prev" in parts:
            add("BLOCKER", "Shorts have no 'pichhli katha' line")
        tot = sum(words(l["say"]) for l in L if not l.get("chant"))
        lo, hi = (150, 185) if ch else (175, 205)
        if not 140 <= tot <= 215:
            add("BLOCKER", f"Short has {tot} spoken words (aim {lo}-{hi})")
        elif not lo <= tot <= hi:
            add("warn", f"Short has {tot} spoken words (aim {lo}-{hi})")
    # hook length
    hook = [l for l in L if l.get("part") == "hook" and not l.get("chant")]
    hs = sum(words(l["say"]) for l in hook) / WPM * 60
    if kind == "film" and hs > 45:
        add("warn", f"hook is about {hs:.0f} s of speech (aim 20-40 s)")
    # tone mix
    story = [l for l in L if not l.get("chant") and l.get("part") in ("hook", "story", "close", "prev", "next")]
    if story:
        def share(tag):
            return sum(1 for l in story if (l.get("gv") or "en-us-knox") == tag) / len(story)
        mix = {k: share(t) for k, t in [("calm", "en-us-knox"), ("soft", "en-us-knox~soft"), ("dramatic", "en-us-knox~dramatic"), ("character", "en-us-knox~character")]}
        for k, lo, hi in [("calm", 0.5, 0.78), ("soft", 0.08, 0.22), ("dramatic", 0.1, 0.28), ("character", 0.0, 0.12)]:
            if not lo <= mix[k] <= hi:
                add("warn", f"tone mix: {k} {mix[k]:.0%} (aim {lo:.0%}-{hi:.0%})")
        # peak -> soft drop
        drops = sum(1 for a, b in zip(story, story[1:]) if a.get("gv") == "en-us-knox~dramatic" and b.get("gv") == "en-us-knox~soft")
        if kind == "film" and drops < 3:
            add("warn", f"only {drops} peak→soft drops (aim one per chapter)")
    # ---- Maya bible metrics (agents/maya-script-bible.md) ----
    body = [l for l in L if not l.get("chant")]
    lens = [words(l.get("say", "")) for l in body]
    if lens:
        mean = sum(lens) / len(lens)
        tiny = sum(1 for n in lens if n <= 3) / len(lens)
        big = sum(1 for n in lens if n > 20) / len(lens)
        aur = sum(1 for l in body if l.get("say", "").strip().startswith("और")) / len(body)
        if not 6.5 <= mean <= 10.5:
            add("warn", f"mean sentence {mean:.1f} words (Maya 8-9)")
        if tiny < 0.08 and len(body) > 25:
            add("warn", f"only {tiny:.0%} of sentences are 1-3 words (Maya ≥ 8%: 'रावण गिरा।', 'सन्नाटा।')")
        if big > 0.03:
            add("warn", f"{big:.0%} of sentences are over 20 words (Maya ≤ 3%)")
        if aur > 0.10:
            add("warn", f"{aur:.0%} of sentences start with 'और' (Maya top films 6-7%); use short declaratives and 'पर' as the hinge")
    speech = sum(1 for l in body if re.search(r'[“"]', l.get("say", "")) or l.get("gv") == "en-us-knox~character")
    qs = sum(1 for l in body if l.get("say", "").strip().endswith("?") and l.get("part") != "hook")
    mins = max(0.5, sum(words(l["say"]) for l in body) / WPM)
    if kind == "film":
        if speech / mins < 1.2:
            add("warn", f"{speech} speech lines in ~{mins:.0f} min ({speech/mins:.1f}/min; Maya 1.5-2.3). Put direct speech in “…” quotes")
        if qs > 6:
            add("warn", f"{qs} narrator questions outside the hook (Maya 4-5)")
        scenes = {}
        for l in body:
            scenes.setdefault(l.get("scene"), 0)
            scenes[l.get("scene")] += words(l.get("say", ""))
        longs = [k for k, v in scenes.items() if v > 200]
        if longs:
            add("warn", f"scenes over ~90 s (200+ words): {', '.join(map(str, longs))} — Maya changes scene every 40-55 s")
        if len(scenes) < 11 and mins > 7:
            add("warn", f"only {len(scenes)} scenes (aim 11-14 in 8-10 min)")
        tot = sum(lens)
        if mins > 6 and not 950 <= tot <= 1250:
            add("warn", f"{tot} spoken words (8-10 min film ≈ 1,000-1,200; aim 950-1,250)")
        if "next" in parts and "close" in parts and parts.index("next") < max(i for i, p in enumerate(parts) if p == "close"):
            add("BLOCKER", "'agli katha' line must come after the closing (close the loop first)")
        if L and not L[0].get("chant") and words(L[0].get("say", "")) <= 2:
            add("warn", f"opening line has only {words(L[0].get('say', ''))} word(s): avoid static place/time labels; start with a 3-8 word mid-action confrontation", L[0].get("id"))
        for l in L:
            if l.get("part") == "next" and re.search(r"मिलते हैं|धन्यवाद|आज के लिए इतना ही|सब्सक्राइब", l.get("say", "")):
                add("warn", "outro goodbye/subscribe phrase kills end-screen clicks; use a causal paradox bridge instead", l.get("id"))
    if kind == "short" and body:
        first = body[0]
        if L[0].get("chant"):
            add("BLOCKER", "Short opens with the shloka: put the claim first, the shloka after the hook (Maya: chant-first 0.7x vs 5.2x)")
        n1 = words(first.get("say", ""))
        if n1 > 15:
            add("BLOCKER", f"Short's first sentence has {n1} words (≤ 12 like the 20x Shorts)")
        elif n1 > 12:
            add("warn", f"Short's first sentence has {n1} words (aim ≤ 12)")
        if re.search(r"एपिसोड|भाग \d|Episode|Part", " ".join(l.get("say", "") for l in L)):
            add("BLOCKER", "no series or episode labels in Shorts")
        if "चैनल" in body[-1].get("say", ""):
            add("warn", "the film pointer belongs to the shared Shorts outro; end the story on the mirror line")
        k1 = {w for w in re.findall(r"[\u0900-\u097F]{3,}", first.get("say", ""))}
        kl = {w for w in re.findall(r"[\u0900-\u097F]{3,}", body[-1].get("say", ""))}
        if not (k1 & kl):
            add("warn", "the last line does not reuse a key word of line 1 (mirror close: 15 of 18 good Maya Shorts)")
        if speech > 3:
            add("warn", f"{speech} speech lines (Maya Shorts: 1-2, at the choice)")
        if qs > 2:
            add("warn", f"{qs} questions (top Shorts ask about 1)")
    # talking to the viewer
    viewer = sum(1 for l in L if re.search(r"ध्यान दीजिए|सोचिए|आप भी|आपके साथ", l.get("say", "")))
    if viewer > 2:
        add("warn", f"{viewer} lines talk to the viewer (max 2)")
    spoken = sum(words(l["say"]) for l in L)
    narr = sum(words(l["say"]) for l in L if not l.get("chant"))
    chantw = sum(words(l["say"]) for l in L if l.get("chant"))
    est = narr / WPM * 60 + chantw * CHANT_SEC_PER_WORD + sum(l.get("pause_after", 0.3) for l in L) + (0 if teaser else OUTRO_SEC.get(kind, 0))
    if kind == "short" and not teaser:
        if est > 98:
            add("BLOCKER", f"estimated runtime {est:.0f} s incl. shloka, pauses and the 4.5 s outro (Shorts 85-98 s; Knox 124 wpm). Cut words before any voice request")
        elif est < 85:
            add("warn", f"estimated runtime {est:.0f} s (Shorts 85-98 s)")
    if kind == "film" and not teaser and not 480 <= est <= 630:
        add("warn", f"estimated runtime {est/60:.1f} min (films 8-10 min plus the outro)")
    # Maya 51-video re-study (owner, 2026-11-28; PRINCIPLES 72)
    legacy = str(d.get("id", "")) in LEGACY
    for sev, lid, msg in maya_v2(L, kind, legacy, teaser):
        add(sev, msg, lid)
    b = sum(1 for o in out if o[0] == "BLOCKER")
    w = sum(1 for o in out if o[0] == "warn")
    print(f"{path}: {len(L)} lines, ~{spoken} words, ~{est:.0f} s incl. shloka, pauses and outro, {b} blockers, {w} warnings" + (" (pre-2026-11-28 draft: Maya v2 field checks are warnings)" if legacy else ""))
    order = {"BLOCKER": 0, "warn": 1, "info": 2}
    for sev, lid, msg in sorted(out, key=lambda o: order.get(o[0], 3)):
        print(f"  {sev:7} {lid or '-':10} {msg}")
    return 1 if b else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1]))
