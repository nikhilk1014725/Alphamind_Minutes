#!/usr/bin/env python3
"""Ready-folder guardrail (owner, 2026-10-31, PRINCIPLES.md rule 14).

No video may sit in /Users/nikhilkumar/Movies/AlphaMind - Shorts/ready/ without a metadata entry in
channel/metadata/week*.md. An entry is a `## NN - ... - Title` section that has a Title, a Description,
Hashtags and a Status line, and the section's title (or its `File:` line) matches the video's name.

  python3 channel/tools/ready_guard.py             check every file in ready/ (exit 1 if any fails)
  python3 channel/tools/ready_guard.py <title>     check one title (file name or plain title)
  python3 channel/tools/ready_guard.py --hook      PreToolUse hook for Bash: denies cp/mv/rsync/ffmpeg/...
                                                   into ready/ when the video has no metadata entry

Upload order (owner, 2026-10-31, PRINCIPLES.md rule 15): videos are uploaded in the order they were made,
lowest #NN first. A video in ready/ is "waiting"; the lowest-numbered waiting video goes first.
  python3 channel/tools/ready_guard.py queue       waiting videos in upload order, with what blocks each
  python3 channel/tools/ready_guard.py order <t>   exit 1 if a lower-numbered video is still waiting
  python3 channel/tools/ready_guard.py --upload-hook   PreToolUse hook for the browser file_upload tool

Slot batch (owner, 2026-11-01): one upload run posts the first TWO waiting videos at the same time (6 subagents,
one per video per platform). Order is kept by choosing the batch, not by posting one at a time:
  python3 channel/tools/ready_guard.py batch       write pipeline/upload-batch.json = the NEXT two videos (refuses if
                                                   NEXT is BLOCKED; the second may not be BLOCKED either)
  python3 channel/tools/ready_guard.py batch clear remove the batch file
While a batch exists, the two batch videos do not wait for each other. Nothing else may jump the queue.
"""
import glob
import json
import os
import re
import shlex
import sys

CH = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
READY = "/Users/nikhilkumar/Movies/AlphaMind - Shorts/ready"
REQUIRED = [
    ("Title", r"^- Title:\s*\S"),
    ("Description", r"^- Description:"),
    ("Hashtags", r"^- Hashtags"),
    ("Status", r"^- Status:\s*\S"),
]
BATCH = os.path.join(CH, "pipeline", "upload-batch.json")
WRITERS = {"cp", "mv", "rsync", "ln", "install", "ffmpeg", "ditto", "tee", "curl", "wget", "HandBrakeCLI"}


def norm(name):
    """'06 - 800 Log = 1 Crore v7.mp4' / '800 Log = 1 Crore.mp4' -> '800 log = 1 crore'."""
    name = os.path.basename(name)
    name = re.sub(r"\.mp4$", "", name, flags=re.I)
    name = re.sub(r"^\d+\s*-\s*", "", name)
    name = re.sub(r"\s+v\d+(\s*\(.*\))?$", "", name)
    name = name.replace("?", "")  # titles lose "?" in file names
    return re.sub(r"\s+", " ", name).strip().lower()


def sections():
    """Yield (heading_title, body_lines) for each `## NN ...` section in metadata/week*.md."""
    for path in sorted(glob.glob(os.path.join(CH, "metadata", "week[0-9]*.md"))):
        if path.endswith("-brief.md"):
            continue
        head, body = None, []
        for line in open(path, encoding="utf-8").read().splitlines() + ["## END"]:
            if line.startswith("## "):
                if head is not None:
                    yield os.path.basename(path), head, body
                m = re.match(r"##\s+\d+\s*[—–-]\s*(?:\w{3}\s*[—–-]\s*)?(.+)$", line)
                head, body = (m.group(1).strip() if m else None), []
            else:
                body.append(line)


def check(title):
    """Return a list of problems (empty = ok) for one video title or file name."""
    want = norm(title)
    matches = []
    for fname, head, body in sections():
        names = {norm(head)}
        for line in body:
            m = re.match(r"^- File:\s*(.+?\.mp4)", line)
            if m:
                names.add(norm(m.group(1)))
        if want in names:
            matches.append((fname, head, body))
    if not matches:
        return [f"no metadata entry for '{title}' in channel/metadata/week*.md"]
    problems = []
    for fname, head, body in matches[-1:]:
        for label, pat in REQUIRED:
            if not any(re.match(pat, l) for l in body):
                problems.append(f"{fname} entry '{head}' has no {label} line")
    return problems


def ready_files():
    return sorted(f for f in os.listdir(READY) if f.lower().endswith(".mp4")) if os.path.isdir(READY) else []


def number_of(title):
    """The #NN of a video: from its render name in out/weekNN ('17 - Akele Mat Seekhiye v2.mp4'), else its metadata heading."""
    want = norm(title)
    best = None
    for path in glob.glob(os.path.join(CH, "out", "week*", "*.mp4")):
        m = re.match(r"^(\d+)\s*-\s*", os.path.basename(path))
        if m and norm(path) == want:
            best = int(m.group(1))
    if best is not None:
        return best
    for path in sorted(glob.glob(os.path.join(CH, "metadata", "week[0-9]*.md"))):
        cur = None
        for line in open(path, encoding="utf-8"):
            m = re.match(r"##\s+(\d+)\s*[—–-]\s*(?:\w{3}\s*[—–-]\s*)?(.+)$", line)
            if m:
                cur = int(m.group(1))
                if norm(m.group(2)) == want:
                    return cur
            # owner's file rename (2026-11-19): a section's "- File: ready/<name>" line also names the video
            f = re.match(r"-\s*File:\s*ready/(.+?\.mp4)(?=\s|$)", line)
            if f and cur is not None and norm(f.group(1)) == want:
                return cur
    return None


def holds():
    """Numbers the owner said to skip until a date (pipeline/holds.json: {"23": "2026-11-06"}). Still held today = left out of the queue."""
    import datetime
    try:
        with open(os.path.join(CH, "pipeline", "holds.json"), encoding="utf-8") as fh:
            h = json.load(fh)
    except (OSError, ValueError):
        return set()
    today = datetime.date.today().isoformat()
    return {str(k) for k, v in h.items() if today < v}


def kind_of(name):
    """'short' for a Short (file name ends -s1, -s2, -s3 ...), else 'long' (a film). Owner, 2026-11-19: separate sequences."""
    return "short" if re.search(r"-s\d+\.mp4$", os.path.basename(name), re.I) else "long"


def queue(kind=None):
    """[(number, file_name)] for every file waiting in ready/, lowest number first. Unnumbered files go last.
    kind='long' or 'short' gives only that sequence (owner, 2026-11-19: long films and Shorts each keep their own order)."""
    q = [(number_of(f), f) for f in ready_files()]
    q = [x for x in q if str(x[0]) not in holds()]
    if kind:
        q = [x for x in q if kind_of(x[1]) == kind]
    return sorted(q, key=lambda x: (x[0] is None, x[0] or 0, x[1]))


def batch_titles():
    """Normalised titles of the current upload batch (empty set when no batch file)."""
    try:
        with open(BATCH, encoding="utf-8") as f:
            return {norm(t) for t in json.load(f).get("titles", [])}
    except (OSError, ValueError):
        return set()


def write_batch():
    """Write the batch file = the NEXT waiting video (owner 2026-11-02: one video per slot; 2026-11-12: also
    works with a single waiting video). Return a list of problems (empty = written)."""
    q = queue()[:1]
    if len(q) < 1:
        return ["no video is waiting in ready/ (stock empty)"]
    probs = []
    for k, f in q:
        probs += [f"#{k:02d} {f}: {p}" for p in check(f)]
    if probs:
        return probs
    os.makedirs(os.path.dirname(BATCH), exist_ok=True)
    with open(BATCH, "w", encoding="utf-8") as fh:
        json.dump({"titles": [f for _, f in q], "numbers": [k for k, _ in q]}, fh, indent=1)
    return []


def check_order(title):
    """Return a list of problems: the lower-numbered videos still waiting ahead of this one."""
    n = number_of(title)
    if n is None:
        return [f"cannot find the #NN of '{title}' (no render in out/weekNN and no metadata heading)"]
    batch = batch_titles()
    ahead = [(k, f) for k, f in queue(kind_of(title)) if k is not None and k < n and norm(f) != norm(title)
             and not (norm(title) in batch and norm(f) in batch)]
    return [f"#{k:02d} '{norm(f)}' is still waiting in ready/ and goes first" for k, f in ahead]


def hook():
    try:
        data = json.load(sys.stdin)
    except ValueError:
        return 0
    cmd = (data.get("tool_input") or {}).get("command", "")
    if "AlphaMind - Shorts/ready" not in cmd:
        return 0
    deny = []
    # Split on shell separators; look at each simple command on its own.
    for part in re.split(r"&&|\|\||;|\n|\|", cmd):
        try:
            toks = shlex.split(part)
        except ValueError:
            toks = part.split()
        if not toks or os.path.basename(toks[0]) not in WRITERS:
            continue
        args = [t for t in toks[1:] if not t.startswith("-")]
        if not args:
            continue
        dest = args[-1]
        if "AlphaMind - Shorts/ready" not in dest:
            continue  # reading from ready/ or moving it out is fine
        if dest.lower().endswith(".mp4"):
            titles = [dest]
        else:  # destination is the folder: titles come from the .mp4 sources
            non_mp4 = [a for a in args[:-1] if a.lower().endswith(".png")]
            if non_mp4:
                deny.append(f"PNG files are never allowed in ready/ ({', '.join(os.path.basename(x) for x in non_mp4)}); keep thumbnails in channel/thumbs/")
            titles = [a for a in args[:-1] if a.lower().endswith(".mp4")] or [dest]
        for t in titles:
            for p in check(t):
                deny.append(f"{os.path.basename(t)}: {p}")
    if not deny:
        return 0
    reason = ("BLOCKED by the ready-folder guardrail (PRINCIPLES rule 14): no video goes into ready/ without a "
              "metadata entry (Title, Description, Hashtags, Status). Write the entry in channel/metadata/weekNN.md "
              "first, then copy. " + " | ".join(deny))
    print(json.dumps({"hookSpecificOutput": {"hookEventName": "PreToolUse", "permissionDecision": "deny",
                                             "permissionDecisionReason": reason}}))
    return 0


def upload_hook():
    try:
        data = json.load(sys.stdin)
    except ValueError:
        return 0

    def strings(x):
        if isinstance(x, str):
            yield x
        elif isinstance(x, dict):
            for v in x.values():
                yield from strings(v)
        elif isinstance(x, list):
            for v in x:
                yield from strings(v)

    deny = []
    for t in strings(data.get("tool_input") or {}):
        if t.lower().endswith(".mp4"):
            for p in check_order(t):
                deny.append(f"{os.path.basename(t)}: {p}")
            for p in check(t):
                deny.append(f"{os.path.basename(t)}: {p}")
    if not deny:
        return 0
    reason = ("BLOCKED by the upload-order guardrail (PRINCIPLES rule 15): videos are uploaded in the order they "
              "were made, lowest #NN first, and each needs a metadata entry. " + " | ".join(deny) +
              " Run `python3 channel/tools/ready_guard.py queue` to see the order.")
    print(json.dumps({"hookSpecificOutput": {"hookEventName": "PreToolUse", "permissionDecision": "deny",
                                             "permissionDecisionReason": reason}}))
    return 0


def main():
    args = sys.argv[1:]
    if args == ["--hook"]:
        return hook()
    if args == ["--upload-hook"]:
        return upload_hook()
    if args and args[0] == "batch":
        if args[1:] == ["clear"]:
            if os.path.exists(BATCH):
                os.remove(BATCH)
            print("batch cleared")
            return 0
        probs = write_batch()
        for p in probs:
            print("NO BATCH", p)
        if not probs:
            print("batch written:", ", ".join(sorted(batch_titles())))
        return 1 if probs else 0
    if args == ["queue"]:
        for kind in ("long", "short"):
            print("-- " + ("long films (YouTube + Facebook)" if kind == "long" else "Shorts (YouTube + Instagram + Facebook)") + ": own sequence (owner, 2026-11-19)")
            for i, (k, f) in enumerate(queue(kind)):
                probs = check(f)
                tag = "NEXT" if i == 0 else f"then {i}"
                print(f"{tag:7} #{k:02d} {f}" if k is not None else f"{tag:7} #?? {f}", "   BLOCKED: " + probs[0] if probs else "")
        return 0
    if len(args) == 2 and args[0] == "order":
        probs = check_order(args[1])
        for p in probs:
            print("WAIT", p)
        print("ok, it is next in order" if not probs else "")
        return 1 if probs else 0
    files = args if args else ready_files()
    bad = 0
    if not args and os.path.isdir(READY):
        pngs = sorted(f for f in os.listdir(READY) if f.lower().endswith(".png"))
        for p in pngs:
            bad += 1
            print(f"FAIL {p}\n     PNG files are not allowed in ready/ (keep thumbnails in channel/thumbs/)")
    for f in files:
        probs = check(f)
        if probs:
            bad += 1
            print(f"FAIL {f}")
            for p in probs:
                print(f"     {p}")
        else:
            print(f"ok   {f}")
    print(f"\n{len(files) - bad} of {len(files)} have a metadata entry" + ("" if not bad else f", {bad} MISSING"))
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
