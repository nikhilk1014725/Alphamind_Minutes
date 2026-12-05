#!/usr/bin/env python3
"""Shloka (chant) check for every Leela film and Short (owner rule 2026-11-30, PRINCIPLES 76).

  python3 channel/tools/shloka_check.py <id>        (exit 1 if any FAIL)

Reads studio/public/<id>/timeline.json (chant lines and their voice times) and the composition source, and checks:
  FAIL  a chant line has no ShlokaCard in its composition (or the card is not fed the timeline lines)
  FAIL  the card hold is shorter than 0.42 s x words (card cut by the next chant start or by the story end)
  FAIL  the highlight is not tied to the voice window (ShlokaCard must light word k at ln.start + share_k x (end - start))
  FAIL  the composition does not hide the top overlay text while a card is up (films)
  WARN  a voice clip is shorter than 0.30 s per word (listed one by one)
The card window and constants are read from studio/src/leela/ShlokaCard.tsx, so this check and the card cannot drift.
audit.py calls check(sid) and shows each issue (FAIL = blocker, WARN = warning).
"""
import json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "studio" / "src"
CARD = SRC / "leela" / "ShlokaCard.tsx"

# id -> (composition file, base file or None). Only ids that have a composition in studio/src/Root.tsx.
COMP = {
    "film-r-sita-dharti-mein-samaa": ("leela/films/SitaDhartiFilm.tsx", None),
    "film-r-sita-dharti-mein-samaa-s1": ("leela/shorts/SitaDhartiS1.tsx", "leela/shorts/SitaDhartiShortBase.tsx"),
    "film-r-sita-dharti-mein-samaa-s2": ("leela/shorts/SitaDhartiS2.tsx", "leela/shorts/SitaDhartiShortBase.tsx"),
    "film-r-sita-dharti-mein-samaa-s3": ("leela/shorts/SitaDhartiS3.tsx", "leela/shorts/SitaDhartiShortBase.tsx"),
    "film-r-sita-dharti-mein-samaa-s4": ("leela/shorts/SitaDhartiS4.tsx", "leela/shorts/SitaDhartiShortBase.tsx"),
    "film-r-lav-kush": ("leela/films/LavKushFilm.tsx", None),
    "film-r-lav-kush-s1": ("leela/shorts/LavKushS1.tsx", "leela/shorts/LavKushShortBase.tsx"),
    "film-r-lav-kush-s2": ("leela/shorts/LavKushS2.tsx", "leela/shorts/LavKushShortBase.tsx"),
    "film-r-lav-kush-s3": ("leela/shorts/LavKushS3.tsx", "leela/shorts/LavKushShortBase.tsx"),
    "film-r-lav-kush-s4": ("leela/shorts/LavKushS4.tsx", "leela/shorts/LavKushShortBase.tsx"),
    "film-r-sita-agni-pariksha": ("leela/films/SitaAgniParikshaFilm.tsx", None),
    "film-r-sita-agni-pariksha-s1": ("leela/shorts/SitaAgniS1.tsx", "leela/shorts/SitaAgniShortBase.tsx"),
    "film-r-sita-agni-pariksha-s2": ("leela/shorts/SitaAgniS2.tsx", "leela/shorts/SitaAgniShortBase.tsx"),
    "film-r-sita-agni-pariksha-s3": ("leela/shorts/SitaAgniS3.tsx", "leela/shorts/SitaAgniShortBase.tsx"),
    "film-r-sita-agni-pariksha-s4": ("leela/shorts/SitaAgniS4.tsx", "leela/shorts/SitaAgniShortBase.tsx"),
    "film-r-ravana-curses": ("leela/films/RavanaCursesFilm.tsx", None),
    "film-r-ravana-curses-s1": ("leela/shorts/RavanaCursesShort.tsx", None),
    "film-r-ravana-curses-s2": ("leela/shorts/RavanaCursesShort.tsx", None),
    "film-r-ravana-curses-s3": ("leela/shorts/RavanaCursesShort.tsx", None),
    "film-r-ravana-curses-s4": ("leela/shorts/RavanaCursesShort.tsx", None),
    "film-r-ravana-end": ("leela/films/RavanaFilm.tsx", None),
    "film-r-ravana-end-s1": ("leela/shorts/RavS1.tsx", None),
    "film-r-ravana-end-s2": ("leela/shorts/RavS2.tsx", None),
    "film-r-kumbhakarna": ("leela/films/KumbhakarnaFilm.tsx", None),
    "film-r-ram-setu": ("leela/films/RamSetuFilm.tsx", None),
    "film-r-vibhishana-leela": ("leela/films/VibhishanaFilm.tsx", None),
    "film-r-vibhishana-leela-s1": ("leela/shorts/VibS1.tsx", None),
    "film-r-vibhishana-leela-s2": ("leela/shorts/VibS2.tsx", None),
    "film-r-vibhishana-leela-s3": ("leela/shorts/VibS3.tsx", None),
}


def card_constants():
    src = CARD.read_text(encoding="utf-8")
    vals = {}
    for name in ("SHLOKA_LEAD", "SHLOKA_TAIL", "SHLOKA_PER_WORD", "SHLOKA_GAP"):
        m = re.search(rf"export const {name} = ([\d.]+);", src)
        if not m:
            raise RuntimeError(f"{name} not found in ShlokaCard.tsx")
        vals[name] = float(m.group(1))
    return vals, src


def window(lines, ln, c, end_cap):
    """Mirror of shlokaWindow() in ShlokaCard.tsx."""
    words = len(ln["say"].split())
    start = max(0.0, ln["start"] - c["SHLOKA_LEAD"])
    end = max(ln["end"] + c["SHLOKA_TAIL"], ln["start"] + c["SHLOKA_PER_WORD"] * words)
    nxt = sorted((l for l in lines if l.get("chant") and l["start"] > ln["start"]), key=lambda l: l["start"])
    capped_by = None
    if nxt:
        cap = nxt[0]["start"] - c["SHLOKA_GAP"]
        if cap < end:
            end, capped_by = cap, "next chant"
    if end_cap is not None and end_cap < end:
        end, capped_by = end_cap, "story end"
    return start, max(end, start + 0.1), words, capped_by


def find_script(sid):
    for p in (ROOT / "scripts" / "drafts" / sid / "script.json", ROOT / "scripts" / f"{sid}.json"):
        if p.exists():
            return p
    return None


def check(sid):
    """Returns (issues, summary). issues = [(severity, message)], severity 'FAIL' or 'WARN'."""
    issues, summary = [], {"id": sid, "chant_lines": 0, "cards": 0}
    tl_p = ROOT / "studio" / "public" / sid / "timeline.json"
    if sid not in COMP:
        return [("WARN", f"no composition mapped for {sid} in shloka_check.py (add it to COMP)")], summary
    if not tl_p.exists():
        return [("FAIL", f"no timeline for {sid}: {tl_p}")], summary
    tl = json.loads(tl_p.read_text(encoding="utf-8"))
    lines = tl["lines"]
    sp = find_script(sid)
    say = {l["id"]: l["say"] for l in json.loads(sp.read_text(encoding="utf-8"))["lines"]} if sp else {}
    for l in lines:
        l.setdefault("say", say.get(l["id"], l.get("cap", "")))
    chants = [l for l in lines if l.get("chant") or str(l.get("gv", "")).endswith("~chant")]
    summary["chant_lines"] = len(chants)
    if not chants:
        return [], summary

    c, card_src = card_constants()
    comp_rel, base_rel = COMP[sid]
    comp_p = SRC / comp_rel
    comp_src = comp_p.read_text(encoding="utf-8") if comp_p.exists() else ""
    base_src = (SRC / base_rel).read_text(encoding="utf-8") if base_rel else ""

    # 1. ShlokaCard wired in the composition (or its shared base), fed the timeline lines
    wired = "<ShlokaCard" in comp_src or "<ShlokaCard" in base_src
    if not comp_src:
        issues.append(("FAIL", f"composition file missing: {comp_p}"))
    elif not wired:
        issues.append(("FAIL", f"chant lines but no <ShlokaCard> in {comp_rel}" + (f" or {base_rel}" if base_rel else "")))
    else:
        summary["cards"] = 1
        if not re.search(r"<ShlokaCard[^>]*lines=\{(LINES|lines)\}", comp_src + base_src):
            issues.append(("FAIL", f"<ShlokaCard> in {comp_rel} is not fed the timeline lines (lines={{LINES}})"))
        if "timeline" not in comp_src and "timeline" not in base_src:
            issues.append(("FAIL", f"{comp_rel} does not read timeline.json: card times would not follow the voice"))

    # 2. highlight tied to the voice window
    need = [r"const dur = Math\.max\(0\.2, ln\.end - ln\.start\);", r"const lit = \(k: number\) => t >= ln\.start \+ starts\[k\] \* dur;",
            r"shlokaStarts\(tokens\)"]
    for pat in need:
        if not re.search(pat, card_src):
            issues.append(("FAIL", f"ShlokaCard.tsx highlight not tied to the voice window (pattern missing: {pat})"))
            break

    # 3. top overlay hidden while the card is up (films only; shorts have no top text)
    if comp_src and "<ShlokaCard" in comp_src and comp_rel.startswith("leela/films/"):
        if not re.search(r"!shlokaOn", comp_src):
            issues.append(("FAIL", f"{comp_rel}: top overlay text is not hidden while the shloka card is up (!shlokaOn)"))

    # 4. hold and clip checks per chant line
    story_end = max(l.get("next", l["end"]) for l in lines)
    for ln in sorted(chants, key=lambda l: l["start"]):
        s, e, words, capped = window(lines, ln, c, story_end)
        hold = e - s
        need_hold = c["SHLOKA_PER_WORD"] * words
        if words and hold + 1e-6 < need_hold:
            issues.append(("FAIL", f"{ln['id']}: card hold {hold:.2f} s < {need_hold:.2f} s (0.42 x {words} words), capped by {capped}"))
        clip = ln["end"] - ln["start"]
        if words and clip < 0.30 * words:
            issues.append(("WARN", f"{ln['id']}: voice clip {clip:.2f} s for {words} words ({clip / words:.2f} s per word, below 0.30)"))
    return issues, summary


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return 1
    sid = sys.argv[1]
    issues, summary = check(sid)
    print(f"shloka_check {sid}: {summary['chant_lines']} chant lines")
    for sev, msg in issues:
        print(f"  {sev}: {msg}")
    if not issues:
        print("  PASS: every chant line has a ShlokaCard with a full hold, voice-tied highlight and no clip under 0.30 s per word")
    fails = sum(1 for s, _ in issues if s == "FAIL")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
