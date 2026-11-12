#!/usr/bin/env python3
"""Owner review inbox for manager output.

Lists manager/creative/research/report files the owner has not reviewed yet.
A file counts as reviewed only when `ack` is run (the session does that only on
the owner's own words in chat). If a file changes after review, it is pending again.

  python3 channel/tools/review_inbox.py            list pending (human text)
  python3 channel/tools/review_inbox.py --hook     SessionStart hook output (JSON)
  python3 channel/tools/review_inbox.py ack --all  mark everything reviewed
  python3 channel/tools/review_inbox.py ack <path> [<path> ...]
"""
import glob
import json
import os
import sys

CH = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
STATE = os.path.join(CH, "reviews", "reviewed.json")
PATTERNS = [
    "creative/ideas-*.md",       # creative manager: daily reach ideas
    "creative/upgrades-*.md",    # creative manager: upgrade plans
    "ideas/research-*.md",       # research: weekly ranked topics
    "stats/report-*.md",         # manager: Sunday growth report
    "metadata/week*-brief.md",   # manager: Monday brief
    "publish-review/*.md",       # upload run: videos or platforms that did not go up (owner decides)
]


def files():
    out = []
    for p in PATTERNS:
        out += glob.glob(os.path.join(CH, p))
    return sorted(set(out))


def load():
    try:
        with open(STATE) as f:
            return json.load(f)
    except (OSError, ValueError):
        return {}


def pending():
    seen = load()
    res = []
    for p in files():
        rel = os.path.relpath(p, CH)
        m = int(os.path.getmtime(p))
        if seen.get(rel) != m:
            res.append((rel, m, rel in seen))
    return res


def ack(targets):
    seen = load()
    for p in files():
        rel = os.path.relpath(p, CH)
        if "--all" in targets or rel in targets or p in targets or os.path.join("channel", rel) in targets:
            seen[rel] = int(os.path.getmtime(p))
    os.makedirs(os.path.dirname(STATE), exist_ok=True)
    with open(STATE, "w") as f:
        json.dump(seen, f, indent=1, sort_keys=True)
    print("acknowledged; pending now:", len(pending()))


def text(items):
    lines = [f"- channel/{rel}" + (" (changed since you last reviewed)" if again else "") for rel, _, again in items]
    return "\n".join(lines)


def main():
    a = sys.argv[1:]
    if a and a[0] == "ack":
        ack(a[1:])
        return
    items = pending()
    if "--hook" in a:
        if not items:
            return
        msg = (
            "OWNER REVIEW INBOX: the manager jobs have written output the owner has NOT reviewed yet:\n"
            + text(items)
            + "\n\nRULE (owner, 2026-10-31): before doing ANY other work in this repo (new videos, scripts, builds, "
            "publishing), tell the owner these files are waiting. Read them and give a short summary of each "
            "(verdict first, what it recommends, what needs the owner's yes). Then ask: review now, or skip for today? "
            "Run `python3 channel/tools/review_inbox.py ack <path>` ONLY after the owner says in chat that they reviewed it. "
            "If the owner asks only a quick question, answer it, but still raise the inbox first in one line."
        )
        banner = f"MANAGER FEEDBACK WAITING FOR YOUR REVIEW ({len(items)}):\n" + text(items)
        print(json.dumps({
            "systemMessage": banner,
            "hookSpecificOutput": {"hookEventName": "SessionStart", "additionalContext": msg},
        }))
        return
    print(f"{len(items)} pending" if items else "inbox empty")
    if items:
        print(text(items))


if __name__ == "__main__":
    main()
