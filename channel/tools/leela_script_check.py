#!/usr/bin/env python3
"""Checker for Leela-standard script JSON (films and Shorts), before any voice request. Light job, stdlib only.

Usage: python3 channel/tools/leela_script_check.py channel/scripts/drafts/<id>/script.json
Rules: PRINCIPLES 36, 40-45, agents/scripter.md, agents/voice-playbook.md. BLOCKER = must fix; warn = craft.
"""
import json
import re
import sys

TAGS = {"en-us-knox", "en-us-knox~soft", "en-us-knox~dramatic", "en-us-knox~character", "en-us-knox~chant", "en-us-knox~outro"}
THEMES = {"war", "love", "talk", "divine", "grief", "forest", "night"}
PARTS = {"hook", "prev", "story", "close", "next"}
HYPE = ["शॉकिंग", "धमाका", "जबरदस्त", "कमाल", "अविश्वसनीय", "वायरल"]
WPM = 130


def words(s):
    return len(re.findall(r"\S+", s))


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
        if parts and parts[0] != "hook":
            add("BLOCKER", "film must open with the hook")
    if kind == "short":
        if "prev" in parts:
            add("BLOCKER", "Shorts have no 'pichhli katha' line")
        tot = sum(words(l["say"]) for l in L if not l.get("chant"))
        if not 170 <= tot <= 190:
            add("BLOCKER", f"Short has {tot} spoken words (170-190)")
        if L and "चैनल" not in L[-1].get("say", ""):
            add("warn", "last line should point to the full film (पूरी कथा चैनल पर…)")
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
    # talking to the viewer
    viewer = sum(1 for l in L if re.search(r"ध्यान दीजिए|सोचिए|आप भी|आपके साथ", l.get("say", "")))
    if viewer > 2:
        add("warn", f"{viewer} lines talk to the viewer (max 2)")
    spoken = sum(words(l["say"]) for l in L)
    est = spoken / WPM * 60 + sum(l.get("pause_after", 0.3) for l in L)
    b = sum(1 for o in out if o[0] == "BLOCKER")
    print(f"{path}: {len(L)} lines, ~{spoken} words, ~{est/60:.1f} min, {b} blockers, {len(out) - b} warnings")
    for sev, lid, msg in sorted(out, key=lambda o: o[0] != "BLOCKER"):
        print(f"  {sev:7} {lid or '-':10} {msg}")
    return 1 if b else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1]))
