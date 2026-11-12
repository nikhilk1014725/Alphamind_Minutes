#!/usr/bin/env python3
"""Pipeline state for the AlphaMind Minutes video chain. Light job, standard library only.

One state file (channel/pipeline/state.json) holds, per video, only what the files cannot say:
the owner's gates (topic approved, publish yes), counters, and platform flags. Everything else
(drafts, winner, script, voice, render, audit, thumbnail, ready file) is read from the real files, so
the state cannot drift from reality.

The runner (agents/pipeline-runner.md) asks `next`, does exactly that action, and asks again.

Usage:
  pipeline.py add <id> --week N [--topic T] [--hook question|claim|promise] [--kind film|epicshort] [--film FILM_ID] [--lane L] [--part N]   register a video (not approved yet); story videos need --lane Gen-Z spirituality or Epic stories
  pipeline.py approve <id> --confirm-owner-approved         OWNER GATE 1: topic approved (owner said so in chat)
  pipeline.py auto-approve <id> --owner-standing-order --reason "..."   builder only: topic picked from the idea bank (owner standing order 2026-11-01)
  pipeline.py yes <id> --confirm-owner-said-yes --note "..."  OWNER GATE 2: publish yes for THIS video (owner said so in chat)
  pipeline.py next [<id>]            the next action for one video, or for all videos
  pipeline.py status                 one line per video: kind, lane, stage and what it waits for
  pipeline.py lanes                  lanes of the last 3 videos and the count per lane (for the builder's lane-balance rule)
  pipeline.py set <id> key=value ...  set flags: private_uploaded, yt_public, ig_public, yt_url, ig_url (true/false/text)
  pipeline.py bump-round <id>        count one editor fix round after a FAIL (3rd FAIL marks the video stuck)
  pipeline.py stuck <id> "reason"    mark stuck (the runner stops on it and tells the owner)
  pipeline.py unstuck <id>           clear stuck (owner decision)
  pipeline.py finish <id>            after both platforms are verified live: move ready/ file to uploaded/ and mark done

Env PIPELINE_STATE overrides the state file path (for tests).
The runner must NEVER run `approve` or `yes`: those two are only for the owner's own words in chat.
"""
import argparse
import datetime as dt
import glob
import json
import os
import pathlib
import shutil
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
STATE = pathlib.Path(os.environ.get("PIPELINE_STATE", ROOT / "pipeline" / "state.json"))
MOVIES = pathlib.Path.home() / "Movies" / "AlphaMind - Shorts"
MAX_FIX_ROUNDS = 2
# Lane chips on our videos (research.md "Lanes we make"). Story videos use one of STORY_LANES.
LANES = ["Self-growth", "AI & Tech", "Money & Career", "Indian heroes", "Wisdom", "Creator tips", "Gen-Z spirituality", "Epic stories"]
STORY_LANES = ["Gen-Z spirituality", "Epic stories"]


def load():
    try:
        return json.loads(STATE.read_text())
    except (OSError, ValueError):
        return {"videos": {}}


def save(s):
    STATE.parent.mkdir(parents=True, exist_ok=True)
    STATE.write_text(json.dumps(s, ensure_ascii=False, indent=1))


def now():
    return dt.datetime.now().strftime("%Y-%m-%d %H:%M")


def get(s, vid):
    if vid not in s["videos"]:
        sys.exit(f"Unknown video {vid}. Register it first: pipeline.py add {vid} --week N")
    return s["videos"][vid]


def script_path(vid):
    hits = glob.glob(str(ROOT / "scripts" / "week*" / f"{vid}.json"))
    return pathlib.Path(hits[0]) if hits else None


def render_path(vid):
    num = vid.split("-")[0]
    hits = sorted(glob.glob(str(ROOT / "out" / "week*" / f"{num} - *.mp4")))
    return pathlib.Path(hits[-1]) if hits else None


def audit_of(vid):
    p = ROOT / "audit" / vid / "audit.json"
    try:
        return json.loads(p.read_text())
    except (OSError, ValueError):
        return None


def title_of(vid):
    p = script_path(vid)
    if p:
        try:
            return json.loads(p.read_text()).get("title")
        except ValueError:
            return None
    return None


def facts(vid):
    drafts = glob.glob(str(ROOT / "scripts" / "drafts" / vid / "draft-*.json"))
    sp = script_path(vid)
    r = render_path(vid)
    a = audit_of(vid)
    title = title_of(vid)
    ready = (MOVIES / "ready" / f"{title}.mp4") if title else None
    if title and not ready.exists():
        # titles with "?" etc. are saved without those characters: match on letters and digits only
        import re
        key = lambda x: re.sub(r"[^a-z0-9]", "", x.lower())
        for q in (MOVIES / "ready").glob("*.mp4"):
            if key(q.stem) == key(title):
                ready = q
                break
    return {
        "drafts": len(drafts),
        "winner": (ROOT / "scripts" / "drafts" / vid / "winner.json").exists(),
        "script": sp is not None,
        "voice": (ROOT / "studio" / "public" / vid / "timeline.json").exists(),
        "render": r is not None,
        "audit": a,
        "thumb": (ROOT / "thumbs" / f"{vid}.png").exists(),
        "ready": bool(ready and ready.exists()),
        "title": title,
    }


def next_action(vid, v):
    """Returns dict(stage, action, heavy, gate, detail). gate=True means: waits for the owner, do nothing."""
    f = facts(vid)
    out = lambda stage, action, detail="", heavy=False, gate=False: {
        "id": vid, "stage": stage, "action": action, "heavy": heavy, "gate": gate, "detail": detail}
    if v.get("done"):
        return out("done", "none", "finished")
    if v.get("stuck"):
        return out("stuck", "tell-owner", v["stuck"], gate=True)
    if not v.get("approved"):
        return out("proposed", "wait-owner-topic", "owner has not approved this topic", gate=True)
    if f["drafts"] < 3:
        return out("approved", "scripter", f"{f['drafts']} of 3 drafts exist: run the scripter (agents/scripter.md)")
    if not f["winner"]:
        return out("drafts-ready", "script-auditor", "run the script auditor (agents/script-auditor.md)")
    # Visual brainstorm (owner, 2026-11-02, PRINCIPLES 17): #26 and up get a visual plan before the editor builds.
    try:
        _num = int(str(vid).split("-")[0])
    except ValueError:
        _num = 0
    if not f["script"] and _num >= 26 and not (ROOT / "scripts" / "visuals" / vid / "visual-plan.json").exists():
        return out("script-picked", "visual-director", "run the visual director (agents/visual-director.md): it brainstorms the pictures and writes scripts/visuals/<id>/concepts.md and visual-plan.json")
    if not f["script"]:
        return out("script-picked", "editor:script", "editor writes scripts/weekNN/<id>.json from winner.json: scene, cast, show, mood, cards, visual_tags (agents/editor-handoff.md)", heavy=False)
    if not f["voice"]:
        return out("script-written", "editor:voice", "python3 channel/tools/build_voice.py <script>", heavy=True)
    if not f["render"]:
        return out("voiced", "editor:render", "render one video (agents/editor-playbook.md 1.4 step 6)", heavy=True)
    if not f["thumb"]:
        return out("rendered", "editor:thumbnail", "add the SPEC to tools/make_thumbs.py and run it (PRINCIPLES rule 12)")
    a = f["audit"]
    if not a or a.get("frame_review") != "done":
        return out("rendered", "video-audit", "python3 channel/tools/audit.py <id>, then the frame review (agents/auditor.md)")
    if a.get("verdict") == "FAIL":
        if v.get("rounds", 0) >= MAX_FIX_ROUNDS:
            return out("audit-failed", "tell-owner", f"still FAIL after {MAX_FIX_ROUNDS} fix rounds", gate=True)
        return out("audit-failed", "editor:fix", f"fix only what audit.json names (round {v.get('rounds', 0) + 1} of {MAX_FIX_ROUNDS}), then `bump-round`")
    if a.get("verdict") != "PASS":
        return out("rendered", "video-audit", "audit has no verdict yet")
    if not f["ready"]:
        import ready_guard
        probs = ready_guard.check(f["title"] or vid)
        if probs:
            return out("audit-pass", "editor:write-metadata", "rule 14: " + probs[0] + ". Write it before copying to ready/")
        return out("audit-pass", "editor:copy-to-ready", "copy the render to Movies/AlphaMind - Shorts/ready/<title>.mp4 (rule 5), md5 must match")
    if not v.get("private_uploaded"):
        import ready_guard
        ahead = ready_guard.check_order(f["title"] or vid)
        if ahead:
            return out("ready", "wait-upload-order", "rule 15: " + ahead[0] + ". Upload in #NN order", gate=True)
        return out("ready", "publisher:private-upload", "upload to YouTube as PRIVATE with metadata and thumbnail, then `set private_uploaded=true yt_url=...` (agents/publisher.md 3.1). Never Public.")
    if not v.get("owner_yes_at"):
        return out("private-uploaded", "wait-owner-yes", "private on YouTube; waiting for the owner's yes for THIS video", gate=True)
    if not (v.get("yt_public") and v.get("ig_public")):
        return out("owner-yes", "publisher:publish", "YouTube Public (verified) and the Instagram Reel, same day (agents/publisher.md 3.2, 4.2, 5); `set yt_public=true ig_public=true` only after verifying both pages after a reload")
    return out("published", "finish", "run `pipeline.py finish <id>`")


def cmd_add(a):
    s = load()
    if a.id in s["videos"]:
        sys.exit("Already registered")
    if a.kind == "story" and a.lane not in STORY_LANES:
        sys.exit(f"Story videos need --lane one of: {', '.join(STORY_LANES)}")
    # Restructure 2026-11-12 (owner agreed CP3): the channel makes Indian epic stories only, as a film plus Shorts cut from it.
    if a.lane != "Epic stories" and not a.legacy:
        sys.exit("Epic stories only (owner, 2026-11-12). Use --lane \"Epic stories\" and --kind film or epicshort. (--legacy is for old non-epic ids only.)")
    if a.kind == "epicshort" and not a.film:
        sys.exit("An epicshort needs --film <film id>: the film it is cut from and points to.")
    s["videos"][a.id] = {"week": a.week, "topic": a.topic, "hook_type": a.hook, "kind": a.kind, "lane": a.lane,
                         "part": a.part, "film": a.film, "added": now(), "approved": False, "rounds": 0}
    save(s)
    print(f"added {a.id} (not approved, kind={a.kind}, lane={a.lane or '-'}, part={a.part or '-'})")


def cmd_approve(a):
    if not a.confirm_owner_approved:
        sys.exit("Refused: only the owner's own words approve a topic. Pass --confirm-owner-approved only when the owner said so in chat.")
    s = load()
    v = get(s, a.id)
    v["approved"] = True
    v["approved_at"] = now()
    save(s)
    print(f"{a.id}: topic approved at {v['approved_at']}")


def cmd_auto_approve(a):
    if not a.owner_standing_order:
        sys.exit("Refused: pass --owner-standing-order only when running under the owner's 2026-11-01 standing order (agents/pipeline-runner.md, gate 1).")
    s = load()
    v = get(s, a.id)
    v["approved"] = True
    v["approved_at"] = now()
    v["approved_by"] = "standing order 2026-11-01 (builder picked from the idea bank)"
    v["pick_reason"] = a.reason
    save(s)
    print(f"{a.id}: topic auto-approved at {v['approved_at']} ({a.reason})")


def cmd_yes(a):
    if not a.confirm_owner_said_yes:
        sys.exit("Refused: only the owner's own words give a publish yes. Pass --confirm-owner-said-yes only when the owner said so in chat for this video.")
    s = load()
    v = get(s, a.id)
    v["owner_yes_at"] = now()
    v["owner_yes_note"] = a.note
    save(s)
    print(f"{a.id}: owner yes recorded at {v['owner_yes_at']} ({a.note})")


def cmd_next(a):
    s = load()
    ids = [a.id] if a.id else sorted(s["videos"])
    res = [next_action(i, get(s, i)) for i in ids if not (not a.id and s["videos"][i].get("done"))]
    for r in res:
        print(json.dumps(r, ensure_ascii=False))
    if not a.id:
        todo = [r for r in res if not r["gate"] and r["action"] not in ("none",)]
        heavy = [r for r in todo if r["heavy"]]
        print(json.dumps({"summary": {"videos": len(res), "actionable": len(todo), "heavy": len(heavy),
                                       "note": "Do at most ONE heavy action per run, then continue only with light ones."}}))


def cmd_status(a):
    s = load()
    if not s["videos"]:
        print("no videos registered")
    for vid in sorted(s["videos"]):
        v = s["videos"][vid]
        r = next_action(vid, v)
        mark = "WAITS FOR YOU" if r["gate"] else ("heavy" if r["heavy"] else "ready to run")
        print(f"{vid:28} {v.get('kind', 'short'):6} {v.get('lane') or '-':18} {r['stage']:16} -> {r['action']:26} [{mark}]")


def cmd_lanes(a):
    s = load()
    ids = sorted(s["videos"])
    recent = [s["videos"][vid].get("lane") for vid in ids[-3:]]
    print("last 3 lanes: " + (", ".join(l or "not recorded" for l in recent) if ids else "none"))
    counts = {lane: 0 for lane in LANES}
    for vid in ids:
        lane = s["videos"][vid].get("lane")
        if lane in counts:
            counts[lane] += 1
    for lane in LANES:
        print(f"{lane:20} {counts[lane]}")
    print(f"thinnest: {min(LANES, key=lambda l: counts[l])}")


def parse(val):
    return {"true": True, "false": False}.get(val.lower(), val)


def cmd_set(a):
    s = load()
    v = get(s, a.id)
    for kv in a.pairs:
        k, _, val = kv.partition("=")
        v[k] = parse(val)
    save(s)
    print(f"{a.id}: set {', '.join(a.pairs)}")


def cmd_bump(a):
    s = load()
    v = get(s, a.id)
    v["rounds"] = v.get("rounds", 0) + 1
    save(s)
    print(f"{a.id}: fix round {v['rounds']} of {MAX_FIX_ROUNDS}")


def cmd_stuck(a):
    s = load()
    get(s, a.id)["stuck"] = a.reason
    save(s)
    print(f"{a.id}: stuck: {a.reason}")


def cmd_unstuck(a):
    s = load()
    get(s, a.id).pop("stuck", None)
    save(s)
    print(f"{a.id}: unstuck")


def cmd_finish(a):
    s = load()
    v = get(s, a.id)
    if not (v.get("yt_public") and v.get("ig_public")):
        sys.exit("Refused: both yt_public and ig_public must be true (verified live) before the file moves to uploaded/ (PRINCIPLES rule 5).")
    title = title_of(a.id)
    if not title:
        sys.exit("No title in the script; move the file by hand.")
    src = MOVIES / "ready" / f"{title}.mp4"
    dst = MOVIES / "uploaded" / f"{title}.mp4"
    if not src.exists():
        sys.exit(f"Not in ready/: {src}")
    dst.parent.mkdir(parents=True, exist_ok=True)
    shutil.move(str(src), str(dst))
    v["done"] = True
    v["finished_at"] = now()
    save(s)
    print(f"{a.id}: moved to uploaded/, done")


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sp = p.add_subparsers(dest="cmd", required=True)
    x = sp.add_parser("add"); x.add_argument("id"); x.add_argument("--week", type=int, required=True)
    x.add_argument("--topic"); x.add_argument("--hook", choices=["question", "claim", "promise", "twist"])
    x.add_argument("--kind", choices=["short", "story", "film", "epicshort"], default="epicshort"); x.add_argument("--lane", choices=LANES, default="Epic stories")
    x.add_argument("--film", help="epicshort only: id of the film it is cut from"); x.add_argument("--legacy", action="store_true")
    x.add_argument("--part", type=int, help="part number of a story split into parts (1, 2, ...)"); x.set_defaults(f=cmd_add)
    x = sp.add_parser("approve"); x.add_argument("id"); x.add_argument("--confirm-owner-approved", action="store_true"); x.set_defaults(f=cmd_approve)
    x = sp.add_parser("auto-approve"); x.add_argument("id"); x.add_argument("--owner-standing-order", action="store_true")
    x.add_argument("--reason", required=True); x.set_defaults(f=cmd_auto_approve)
    x = sp.add_parser("yes"); x.add_argument("id"); x.add_argument("--confirm-owner-said-yes", action="store_true")
    x.add_argument("--note", default=""); x.set_defaults(f=cmd_yes)
    x = sp.add_parser("next"); x.add_argument("id", nargs="?"); x.set_defaults(f=cmd_next)
    sp.add_parser("status").set_defaults(f=cmd_status)
    sp.add_parser("lanes").set_defaults(f=cmd_lanes)
    x = sp.add_parser("set"); x.add_argument("id"); x.add_argument("pairs", nargs="+"); x.set_defaults(f=cmd_set)
    x = sp.add_parser("bump-round"); x.add_argument("id"); x.set_defaults(f=cmd_bump)
    x = sp.add_parser("stuck"); x.add_argument("id"); x.add_argument("reason"); x.set_defaults(f=cmd_stuck)
    x = sp.add_parser("unstuck"); x.add_argument("id"); x.set_defaults(f=cmd_unstuck)
    x = sp.add_parser("finish"); x.add_argument("id"); x.set_defaults(f=cmd_finish)
    a = p.parse_args()
    a.f(a)


if __name__ == "__main__":
    main()
