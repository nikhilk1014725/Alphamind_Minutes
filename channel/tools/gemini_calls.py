#!/usr/bin/env python3
"""How many Gemini voice requests did we spend? (owner, 2026-12-02)

  python3 channel/tools/gemini_calls.py                 today: used / left, per video, per voice, failed tries
  python3 channel/tools/gemini_calls.py history [N]     last N quota days (default 7), one line per day
  python3 channel/tools/gemini_calls.py backfill        add past requests found in cache files (estimate, run once)
  python3 channel/tools/gemini_calls.py plan <script.json> ...   requests a build needs now, one-by-one vs batched

Reads channel/stats/gemini_calls.jsonl, written by every Gemini request (tools/gemini_log.py).
A "quota day" is the Pacific date: Gemini resets the free-tier count at midnight Pacific (1:30 PM IST in winter).
Counts only what our tools sent: requests made from AI Studio or another machine are not in the log.
"""
import collections
import datetime as dt
import json
import pathlib
import sys

TOOLS = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(TOOLS))
import gemini_log as gl  # noqa: E402


def ist(ts):
    return dt.datetime.fromisoformat(ts).astimezone(gl.IST).strftime("%d %b %I:%M %p")


def show_day(day):
    rows = sorted(gl.read(day), key=lambda r: r["ts"])
    ok = [r for r in rows if r.get("status") == "ok"]
    bad = [r for r in rows if r.get("status") != "ok"]
    left = max(0, gl.DAILY_LIMIT - len(ok))
    est = sum(1 for r in ok if r.get("source"))
    print(f"Quota day {day} (Pacific). Used {len(ok)} of {gl.DAILY_LIMIT}, {left} left."
          + (f" ({est} of them estimated from cache files.)" if est else ""))
    if day == gl.today():
        print(f"Resets {gl.next_reset():%d %b %I:%M %p} IST.")
    if ok:
        print("\nRequests that returned audio:")
        for r in ok:
            print(f"  {ist(r['ts'])} IST  {r.get('video', '?'):<34} {r.get('unit', ''):<34} "
                  f"{r.get('voice', '?'):<11} {r.get('chars') or '?':>5} chars  {r.get('tool', '')}")
        by_voice = collections.Counter(r.get("voice", "?") for r in ok)
        print("\nPer voice: " + ", ".join(f"{v} {n}" for v, n in by_voice.most_common()))
    if bad:
        print(f"\nRefused or failed tries (not counted as used): {len(bad)}")
        for r in bad:
            print(f"  {ist(r['ts'])} IST  {r.get('video', '?')}  {r.get('status')} {r.get('code')}  {str(r.get('note', ''))[:80]}")


def history(n):
    days = collections.defaultdict(lambda: [0, 0, 0])
    for r in gl.read():
        d = days[r["day"]]
        if r.get("status") == "ok":
            d[0] += 1
            if r.get("source"):
                d[2] += 1
        else:
            d[1] += 1
    print(f"{'quota day':<12} {'used':>5} {'limit':>6} {'failed':>7}  note")
    for day in sorted(days)[-n:]:
        ok, bad, est = days[day]
        flag = "  OVER" if ok > gl.DAILY_LIMIT else ""
        print(f"{day:<12} {ok:>5} {gl.DAILY_LIMIT:>6} {bad:>7}  {'estimate ' + str(est) if est else ''}{flag}")
    if not days:
        print("(no requests logged yet; run 'backfill' once to add past ones from cache files)")


def backfill():
    """Each cache meta file (gemini_full*.json, shloka_female/group_*.json, _voice_batch/*.json) is written right
    after a request returned audio, so its file time is the time of that request. Older requests whose cache
    was overwritten later are lost, so this is a lower bound."""
    pub = gl.ROOT / "studio" / "public"
    seen = {r.get("file") for r in gl.read() if r.get("file")}
    files = sorted(list(pub.glob("*/gemini_full*.json")) + list(pub.glob("*/shloka_female/group_*.json"))
                   + list(pub.glob("_voice_batch/*.json")))
    added = 0
    rows = []
    for f in files:
        rel = str(f.relative_to(gl.ROOT))
        if rel in seen or "-backup" in rel:
            continue
        try:
            meta = json.loads(f.read_text(encoding="utf-8"))
        except Exception:
            continue
        if meta.get("from_batch"):
            continue                      # written by voice_batch from a batch reply: no request of its own
        ts = dt.datetime.fromtimestamp(f.stat().st_mtime, dt.timezone.utc)
        video = f.parent.parent.name if f.parent.name == "shloka_female" else f.parent.name
        rows.append({"ts": ts.isoformat(timespec="seconds"), "day": gl.quota_day(ts), "video": video,
                     "unit": f.stem, "tool": "backfill", "voice": meta.get("voice"), "chars": meta.get("chars"),
                     "status": "ok", "code": 200, "source": "cache-file", "file": rel})
    if rows:
        gl.LOG.parent.mkdir(parents=True, exist_ok=True)
        with gl.LOG.open("a", encoding="utf-8") as fh:
            for r in sorted(rows, key=lambda r: r["ts"]):
                fh.write(json.dumps(r, ensure_ascii=False) + "\n")
                added += 1
    print(f"backfill: added {added} past request(s) from {len(files)} cache file(s) (estimate, lower bound).")


def main(argv):
    cmd = argv[1] if len(argv) > 1 else "today"
    if cmd == "today":
        show_day(gl.today())
    elif cmd == "day" and len(argv) > 2:
        show_day(argv[2])
    elif cmd == "history":
        history(int(argv[2]) if len(argv) > 2 else 7)
    elif cmd == "backfill":
        backfill()
    elif cmd == "plan" and len(argv) > 2:
        import voice_batch
        units, batches = voice_batch.plan(argv[2:])
        voice_batch.print_plan(units, batches, voice_batch.MAX_CHARS)
    else:
        print(__doc__)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
