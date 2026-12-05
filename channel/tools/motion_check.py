#!/usr/bin/env python3
"""motion_check: body physics of every pose a Leela video uses (owner, 2026-11-21, PRINCIPLES 58-61).

Usage:
    python3 channel/tools/motion_check.py <video-id> [--json out.json]

What it reads:
    - every .tsx under channel/studio/src that mentions the video id (the film / Short composition)
    - channel/scripts/drafts/<id>/shots.json if it exists (the visual plan's cast strings)
What it checks, per pose name found:
    - floor: drawn as authored by <Figure>, does the lowest body point float above or sink below the floor?
      More than 15 rig px (visible) = BLOCKER, 5-15 px = WARN (owner could not see a 12 px gap, 2026-11-21).
      <Actor> and grounded() fix this.
    - joints: angles past the active body-physics limits (WARN only: kneeling and floor sitting go further under body weight).
    - tool use: a NEW film / Short that draws people with <Figure> and never uses <Actor>/grounded() gets a WARN.
Exit code 1 when there is a blocker. audit.py calls check() for every film and epic Short.
"""
import json
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
STUDIO = ROOT / "studio"
BUNDLE = STUDIO / "out" / "motion" / "check.cjs"
VISIBLE_PX = 15   # rig px (~2.5 % of body height): below this the owner could not see the gap on a film frame
SRC = STUDIO / "src" / "leela" / "motion" / "check.ts"


def _bundle():
    deps = list((STUDIO / "src" / "leela" / "motion").glob("*.ts*")) + list((STUDIO / "src" / "leela" / "anatomy").glob("*.ts*")) + [STUDIO / "src" / "leela" / "Figure.tsx"]
    if BUNDLE.exists() and BUNDLE.stat().st_mtime > max(p.stat().st_mtime for p in deps):
        return
    BUNDLE.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run([str(STUDIO / "node_modules" / ".bin" / "esbuild"), str(SRC), "--bundle", "--platform=node", "--format=cjs",
                    "--jsx=automatic", "--log-level=error", f"--outfile={BUNDLE}"], cwd=STUDIO, check=True)


def _node(*args):
    return json.loads(subprocess.run(["node", str(BUNDLE), *args], cwd=STUDIO, check=True, capture_output=True, text=True).stdout)


def sources(sid):
    # the id must stand alone: "film-r-ravana-end" must not match "film-r-ravana-end-s1"
    pat = re.compile(re.escape(sid) + r"(?![\w-])")
    files = [p for p in (STUDIO / "src").rglob("*.tsx") if p.name != "Root.tsx" and pat.search(p.read_text(errors="ignore"))]
    shots = ROOT / "scripts" / "drafts" / sid / "shots.json"
    return files, (shots if shots.exists() else None)


def check(sid):
    """Returns (issues, summary). issues = [(severity, message)]."""
    _bundle()
    names = _node("--list")
    files, shots = sources(sid)
    text = "\n".join(p.read_text(errors="ignore") for p in files)
    plan = shots.read_text(errors="ignore") if shots else ""
    rig = set(_node("--rig"))
    # code: any quoted pose name; visual plan: only rig pose names (plain words like "cobra" or "tree" in a plan mean the thing, not the yoga pose)
    found = sorted({n for n in names if re.search(r"['\"`]" + re.escape(n) + r"['\"`]", text) or (n in rig and re.search(r"\b" + re.escape(n) + r"\b", plan))})
    raw_figure = "<Figure" in text
    uses_tool = "<Actor" in text or "grounded(" in text
    female = bool(re.search(r"body:\s*'female'|CAST\.(sita|mandodari|kaikeyi|kausalya|draupadi|lakshmi|durga)", text))
    issues, rows = [], []
    if not files:
        issues.append(("warn", f"no .tsx under studio/src mentions {sid}; nothing to check"))
        return issues, {"files": [], "poses": []}
    for sex_flag in ([[], ["--female"]] if female else [[]]):
        for r in _node("--poses", ",".join(found), *sex_flag) if found else []:
            who = "female rig" if sex_flag else "male rig"
            rows.append({**r, "rig": who})
            # the composition swaps this name for another pose before drawing (e.g. `if (want === 'sitFloor') pose = sitCross(...)`): not drawn raw
            remapped = re.search(r"===\s*['\"]" + re.escape(r["name"]) + r"['\"]", text) is not None
            if not r["rawOk"] and raw_figure and remapped:
                issues.append(("warn", f"pose '{r['name']}' ({who}) {r['raw']} as a raw pose, but the code swaps it for another pose before drawing: check the still."))
            elif not r["rawOk"] and raw_figure:
                # owner, 2026-11-21: a 12 px sink was invisible to him ("difference nahi dikh raha"). Block only what the eye sees.
                gap = int(re.search(r"(\d+) px", r["raw"]).group(1))
                sev = "blocker" if gap > VISIBLE_PX else "warn"
                issues.append((sev, f"pose '{r['name']}' ({who}) {r['raw']} when drawn with a raw <Figure>. Draw it with <Actor pose='{r['name']}'> or p={{grounded('{r['name']}')}}."))
            if r["rom"]:
                # the skill's limits are for active movement; kneeling / floor sitting take the joint further under body weight. Report, never block.
                issues.append(("warn", f"pose '{r['name']}' ({who}) joint past the active body-physics limit: {'; '.join(r['rom'])}. Fine for a passive floor pose; check the still."))
    if raw_figure and not uses_tool:
        issues.append(("warn", "people are drawn with <Figure> only. New films and Shorts draw people with <Actor> (motion tool): grounded poses, eased moves, no sliding feet."))
    # one message per pose/rig is enough
    seen, uniq = set(), []
    for sev, msg in issues:
        if msg not in seen:
            seen.add(msg)
            uniq.append((sev, msg))
    return uniq, {"files": [str(p.relative_to(ROOT)) for p in files], "shots": str(shots.relative_to(ROOT)) if shots else None,
                  "poses": rows, "raw_figure": raw_figure, "uses_tool": uses_tool}


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(2)
    sid = sys.argv[1]
    issues, summary = check(sid)
    if "--json" in sys.argv:
        pathlib.Path(sys.argv[sys.argv.index("--json") + 1]).write_text(json.dumps({"issues": issues, **summary}, indent=1))
    blockers = [m for s, m in issues if s == "blocker"]
    print(f"motion_check {sid}: {'FAIL' if blockers else 'PASS'}  ({len(summary.get('poses', []))} pose checks, {len(blockers)} blockers, {len(issues) - len(blockers)} warnings)")
    print("  files: " + ", ".join(summary.get("files", [])))
    for s, m in issues:
        print(f"  {s.upper():7} {m}")
    sys.exit(1 if blockers else 0)


if __name__ == "__main__":
    main()
