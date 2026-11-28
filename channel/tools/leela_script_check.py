#!/usr/bin/env python3
"""Checker for Leela-standard script JSON (films and Shorts), before any voice request. Light job, stdlib only.

Usage: python3 channel/tools/leela_script_check.py channel/scripts/drafts/<id>/script.json
Rules: PRINCIPLES 36, 40-45, 67 (film opening order, owner, 2026-11-28), agents/scripter.md, agents/voice-playbook.md. BLOCKER = must fix; warn = craft.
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
        out.append(("BLOCKER", L[prev_i].get("id"), f"'pichhli katha' line starts at ~{T[prev_i][0]:.0f} s: keep it out of the first {PREV_NOT_BEFORE:.0f} s (later, or one short line folded in after the story has started; 97% of viewers are new) (owner, 2026-11-28; PRINCIPLES 42)"))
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
        if not (l.get("see") or "").strip():
            add("warn", "no `see` picture note", lid)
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
    b = sum(1 for o in out if o[0] == "BLOCKER")
    print(f"{path}: {len(L)} lines, ~{spoken} words, ~{est:.0f} s incl. shloka, pauses and outro, {b} blockers, {len(out) - b} warnings")
    for sev, lid, msg in sorted(out, key=lambda o: o[0] != "BLOCKER"):
        print(f"  {sev:7} {lid or '-':10} {msg}")
    return 1 if b else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1]))
