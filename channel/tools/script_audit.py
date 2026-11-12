#!/usr/bin/env python3
"""Script checker for draft scripts, before any voice or render. Light job, standard library only.

The scripter writes 3 drafts (was 5 until 2026-11-04) for one topic in channel/scripts/drafts/<id>/draft-1.json ... draft-3.json.
This tool runs the checkable rules on each draft (the script auditor then judges what a program
cannot: hook strength, flow, payoff) and writes channel/scripts/drafts/<id>/auto-check.json.

Usage:
  python3 channel/tools/script_audit.py <id>          all draft-*.json of that id
  python3 channel/tools/script_audit.py --file F.json one file (also works on a finished script in scripts/week*/)

Draft format (text only; the editor adds scene, cast, show, mood later):
  {"id","draft":1,"angle","hook_type","title","topic","idea","facts",
   "lines":[{"say":"<Devanagari or Roman, for the voice>","cap":"<Roman Hinglish, what the viewer reads>",
             "visual":"<what the picture shows, in words>","beat_word":"<word in cap where the beat lands>"}]}

Severity: BLOCKER (owner rules in PRINCIPLES.md) stops a draft from being picked.
          warn  (rules proposed in agents/manager.md M2 to M4, or craft) lowers its rank.
Exit code is 0 always; read the output.
"""
import glob
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
CLOSING = "Roz 1 minute. Kal se behtar."
HYPE = ["kamaal", "zabardast", "shocking", "mind-blowing", "mind blowing", "unbelievable", "insane", "incredible",
        "jaadui", "dhamaka", "blast", "viral ho jayega"]
GENERIC_HOOKS = ["kya aap jaante hain", "yeh sunke aap hairaan", "yakeen nahi hoga", "hairaan ho jaayenge",
                 "ab yahan dilchasp", "lekin asli baat yeh hai", "aaj hum baat karenge"]
GOALS = {"none", "follow", "comment", "save", "share"}
CTA_WORDS = ["follow", "subscribe", "save kar", "share kar", "comment", "bhejiye", "like kar"]
CTA_ACTIONS = {"follow": ["follow", "subscribe"], "comment": ["comment", "likhiye", "batao", "bataiye"],
               "save": ["save"], "share": ["bhejiye", "share"]}
ABSOLUTES = ["hamesha", "kabhi nahi", "guarantee", "pakka", "100%", "har koi", "sabke sab"]
DEVANAGARI = re.compile(r"[ऀ-ॿ]")
STOP = set("hai hain ka ki ke ko se me mein aur ya to toh ek jo kya aap hum ye wo yeh woh par pe bhi nahi na ho hota hoti hote kar karo kijiye karte karta karna liye hi".split())


def words(s):
    return re.findall(r"[A-Za-z0-9ऀ-ॿ']+", s.lower())


def content(s):
    return {w for w in words(s) if w not in STOP and len(w) > 2}


def jaccard(a, b):
    return len(a & b) / len(a | b) if a and b else 0.0


def existing_scripts(skip_id):
    out = {}
    for f in glob.glob(str(ROOT / "scripts" / "week*" / "*.json")):
        try:
            d = json.load(open(f))
        except (OSError, ValueError):
            continue
        if d.get("id") != skip_id:
            out[d.get("id", pathlib.Path(f).stem)] = d
    return out


def check(d, others):
    """Returns (findings, stats). findings = [(severity, check, message)]."""
    f = []
    add = lambda sev, name, msg: f.append((sev, name, msg))
    lines = d.get("lines")
    if not isinstance(lines, list) or not lines:
        add("BLOCKER", "structure", "No `lines` list.")
        return f, {"words": 0, "lines": 0}
    for i, l in enumerate(lines, 1):
        for k in ("say", "cap"):
            if not isinstance(l.get(k), str) or not l[k].strip():
                add("BLOCKER", "structure", f"Line {i} has no `{k}`.")
    caps = [str(l.get("cap", "")) for l in lines]
    says = [str(l.get("say", "")) for l in lines]
    text = " ".join(caps)
    nwords = sum(len(c.split()) for c in caps)
    stats = {"words": nwords, "lines": len(lines)}

    if not str(d.get("facts", "")).strip():
        add("BLOCKER", "facts", "No `facts` field: PRINCIPLES 4 and 6 need every number and claim sourced there, or a note that there are none.")
    if caps and caps[-1].strip() != CLOSING:
        add("BLOCKER", "closing", f"Last line must be exactly '{CLOSING}' (PRINCIPLES 3).")
    for i, l in enumerate(lines, 1):
        for k in ("cap", "visual", "beat_word"):
            if DEVANAGARI.search(str(l.get(k, ""))):
                add("BLOCKER", "roman", f"Line {i} `{k}` has Devanagari. Only `say` may (PRINCIPLES 2).")
    for k in ("title", "idea"):
        if DEVANAGARI.search(str(d.get(k, ""))):
            add("BLOCKER", "roman", f"`{k}` has Devanagari (PRINCIPLES 2).")

    if not 55 <= nwords <= 80:
        add("warn", "length", f"{nwords} caption words (band 55 to 80, aim 60 to 75; closing line included).")
    elif not 60 <= nwords <= 75:
        add("warn", "length", f"{nwords} caption words (aim 60 to 75).")
    if not 7 <= len(lines) <= 10:
        add("warn", "lines", f"{len(lines)} lines (band 7 to 10).")
    if caps and len(caps[0].split()) > 12:
        add("warn", "hook", f"First line has {len(caps[0].split())} words; the hook should be short (12 or fewer).")
    for i, c in enumerate(caps, 1):
        if len(c.split()) > 16:
            add("warn", "line-length", f"Line {i} has {len(c.split())} words (more than 16 is hard to say in one breath).")
    low = text.lower()
    for w in HYPE:
        if w in low:
            add("warn", "hype", f"Hype word '{w}' (manager M3, proposed).")
    if caps and any(g in caps[0].lower() for g in GENERIC_HOOKS):
        add("warn", "generic-hook", "First line is a generic opener the manager checklist bans.")
    for i, (c, s) in enumerate(zip(caps, says), 1):
        if "!" in c or "!" in s:
            add("warn", "exclamation", f"Line {i} has '!' (manager M2, proposed: it makes the voice over-act).")
    for w in ABSOLUTES:
        if w in low:
            add("warn", "absolute", f"Absolute claim '{w}': word it as an opinion unless `facts` backs it (PRINCIPLES 6).")
    facts = str(d.get("facts", "")).lower()
    for i, c in enumerate(caps[:-1], 1):
        for num in re.findall(r"\d[\d,\.]*", c):
            n = num.strip(",.")
            if n and n not in facts:
                add("warn", "number", f"Line {i} has the number '{n}' that `facts` does not mention (PRINCIPLES 4).")
    no_visual, no_beat = [], []
    for i, l in enumerate(lines, 1):
        if i == len(lines):
            break
        if not str(l.get("visual", "")).strip():
            no_visual.append(i)
        bw = str(l.get("beat_word", "")).strip()
        if not bw:
            no_beat.append(i)
        elif bw.lower() not in l.get("cap", "").lower():
            add("warn", "beat", f"Line {i} beat_word '{bw}' is not in its caption.")
    if no_visual:
        add("warn", "visual", f"Lines {no_visual} have no `visual` note (what the picture shows).")
    if no_beat:
        add("warn", "beat", f"Lines {no_beat} have no `beat_word`.")

    # CTA goal (growth-playbook section 10): optional, kept out of the script lines
    goal = str(d.get("goal", "none")).strip().lower() or "none"
    cta = str(d.get("cta", "")).strip()
    if goal not in GOALS:
        add("warn", "cta-goal", f"`goal` is '{goal}'; use one of {sorted(GOALS)}.")
    elif goal == "none" and cta:
        add("warn", "cta-goal", "`cta` is set but `goal` is none: set the goal or empty the cta.")
    elif goal != "none":
        if not cta:
            add("warn", "cta-goal", f"`goal` is {goal} but `cta` is empty: write one line.")
        else:
            if DEVANAGARI.search(cta):
                add("BLOCKER", "roman", "`cta` has Devanagari (PRINCIPLES 2).")
            if "!" in cta:
                add("warn", "cta-goal", "`cta` has '!': keep it calm.")
            others_goals = [g for g, ws in CTA_ACTIONS.items() if g != goal and any(w in cta.lower() for w in ws)]
            if others_goals:
                add("warn", "cta-goal", f"`cta` asks for {others_goals} as well as {goal}: one action only.")
            if not any(w in cta.lower() for w in CTA_ACTIONS[goal]):
                add("warn", "cta-goal", f"`cta` does not ask for the goal action ({goal}).")
    for i, c in enumerate(caps[:-1], 1):
        for w in CTA_WORDS:
            if re.search(r"\b" + re.escape(w) + r"\b", c.lower()):
                add("warn", "cta-in-body", f"Line {i} has '{w}': no call to action in the video body; it belongs in the caption (manager rule 8).")
                break

    # templating: close to an existing script?
    mine = content(text)
    first = content(caps[0]) if caps else set()
    for sid, od in others.items():
        ocaps = [str(x.get("cap", "")) for x in od.get("lines", [])]
        if not ocaps:
            continue
        j = jaccard(mine, content(" ".join(ocaps)))
        if j >= 0.45:
            add("warn", "repeat", f"Close to the existing script {sid} (word overlap {j:.0%}).")
        jf = jaccard(first, content(ocaps[0]))
        if jf >= 0.5:
            add("warn", "repeat-hook", f"First line is close to {sid}'s first line (overlap {jf:.0%}).")
    return f, stats


def run_file(path, others):
    d = json.load(open(path))
    f, stats = check(d, others)
    b = sum(1 for s, _, _ in f if s == "BLOCKER")
    w = sum(1 for s, _, _ in f if s == "warn")
    return d, {"file": str(path), "draft": d.get("draft"), "angle": d.get("angle"), "hook_type": d.get("hook_type"),
               **stats, "blockers": b, "warns": w, "findings": [{"severity": s, "check": c, "message": m} for s, c, m in f]}


def main():
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    if a[0] == "--file":
        files, sid, out = [a[1]], None, None
        try:
            sid = json.load(open(a[1])).get("id")
        except (OSError, ValueError):
            pass
    else:
        sid = a[0]
        folder = ROOT / "scripts" / "drafts" / sid
        files = sorted(glob.glob(str(folder / "draft-*.json")))
        out = folder / "auto-check.json"
        if not files:
            sys.exit(f"No drafts in {folder}")
    others = existing_scripts(sid)
    results, texts = [], {}
    for p in files:
        try:
            d, r = run_file(p, others)
        except (OSError, ValueError) as e:
            results.append({"file": p, "blockers": 1, "warns": 0, "findings": [{"severity": "BLOCKER", "check": "json", "message": str(e)}]})
            continue
        results.append(r)
        texts[p] = content(" ".join(str(l.get("cap", "")) for l in d.get("lines", [])))
    # drafts must differ from each other
    keys = list(texts)
    for i in range(len(keys)):
        for j in range(i + 1, len(keys)):
            jc = jaccard(texts[keys[i]], texts[keys[j]])
            if jc >= 0.7:
                for k in (keys[i], keys[j]):
                    r = next(x for x in results if x["file"] == k)
                    r["findings"].append({"severity": "warn", "check": "near-copy", "message": f"Nearly the same as {pathlib.Path(keys[j] if k == keys[i] else keys[i]).name} (overlap {jc:.0%}). Five drafts should be five angles."})
                    r["warns"] += 1
    for r in results:
        r["auto_ok"] = r["blockers"] == 0
    for r in results:
        print(f"{pathlib.Path(r['file']).name}: {r.get('words', '?')} words, {r.get('lines', '?')} lines | BLOCKERS {r['blockers']} | warns {r['warns']} | angle: {r.get('angle')}")
        for x in r["findings"]:
            print(f"   [{x['severity']}] {x['check']}: {x['message']}")
    if out:
        pathlib.Path(out).write_text(json.dumps(results, ensure_ascii=False, indent=1))
        print(f"\nwritten {out}")
    ok = sum(1 for r in results if r["auto_ok"])
    print(f"\n{ok} of {len(results)} drafts have no blocker. Warnings lower a draft's rank; blockers rule it out.")


if __name__ == "__main__":
    main()
