#!/usr/bin/env python3
"""Voice overlap and double-voice check (owner, 2026-11-30; PRINCIPLES 79).

  python3 channel/tools/voice_overlap_check.py <id>        (exit 1 if any FAIL)

Reads studio/public/<id>/timeline.json (the voice segments) and scripts/voice-speakers/<id>.json (who speaks).
  FAIL  two voice segments overlap in time (speech [start, end] of one line runs into the next line's start)
  FAIL  a shloka or character line spoken by a female character has no female voice (`"voice"` missing = Knox copy plays too)
  FAIL  a line spoken by a male character, or a shloka spoken by a male character or the narrator, has a female voice
  WARN  a shloka line or character line has no speaker entry (cannot tell which voice it needs)
Rules: a shloka is female ONLY when a female character speaks it, together with the explanation lines right after it.
Male-character and narrator shlokas stay Knox. Each line plays once, in one voice.
audit.py calls check(sid) and shows each issue (FAIL = blocker, WARN = warning).
"""
import json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
TOL = 0.01  # seconds


def _is_chant(l):
    return bool(l.get("chant")) or str(l.get("gv", "")).endswith("~chant")


def _is_character(l):
    return str(l.get("gv", "")).endswith("~character")


def check(sid):
    """Returns (issues, summary). issues = [(severity, message)], severity 'FAIL' or 'WARN'."""
    issues = []
    summary = {"id": sid, "segments": 0, "overlaps": 0, "female_lines": 0}
    tl_p = ROOT / "studio" / "public" / sid / "timeline.json"
    if not tl_p.exists():
        return [("WARN", f"no timeline for {sid}: voice overlap not checked")], summary
    tl = json.loads(tl_p.read_text(encoding="utf-8"))
    L = sorted(tl["lines"], key=lambda l: l["start"])
    summary["segments"] = len(L)

    # 1. time overlap between voice segments (each line's speech is [start, end]; the next line must start after it)
    overlaps = []
    for i in range(len(L)):
        for j in range(i + 1, len(L)):
            a, b = L[i], L[j]
            if b["start"] >= a["end"] - TOL:
                break
            overlaps.append((a["id"], b["id"], round(min(a["end"], b["end"]) - b["start"], 3)))
    summary["overlaps"] = len(overlaps)
    for a, b, d in overlaps:
        issues.append(("FAIL", f"voice overlap: {a} and {b} play together for {d:.2f} s"))

    # 2. who sings or speaks, against the voice tag on the timeline
    sp_p = ROOT / "scripts" / "voice-speakers" / f"{sid}.json"
    speakers = json.loads(sp_p.read_text(encoding="utf-8")).get("speakers", {}) if sp_p.exists() else {}
    for l in L:
        lid = l["id"]
        chant, char = _is_chant(l), _is_character(l)
        if not (chant or char):
            continue
        sp = speakers.get(lid)
        if sp is None:
            issues.append(("WARN", f"{lid}: shloka/character line has no speaker entry in {sp_p.name}"))
            continue
        has_fem = bool(l.get("voice"))  # set by shloka_revoice.py on every re-voiced line
        if sp == "female":
            summary["female_lines"] += 1
            if not has_fem:
                issues.append(("FAIL", f"{lid}: female speaker but no female voice on the timeline (Knox copy plays too)"))
        else:
            if l.get("voice"):
                issues.append(("FAIL", f"{lid}: {sp} speaker has a female voice ({l['voice']}); only female characters get the female voice"))
    return issues, summary


if __name__ == "__main__":
    sid = sys.argv[1]
    issues, s = check(sid)
    print(f"voice_overlap_check {sid}: {s['segments']} segments, {s['overlaps']} overlapping pairs, {s['female_lines']} female lines")
    for sev, msg in issues:
        print(f"  {sev}  {msg}")
    if not issues:
        print("  PASS: no overlap, every female-spoken line plays once in the female voice, no female voice on male lines")
    sys.exit(1 if any(sev == "FAIL" for sev, _ in issues) else 0)
