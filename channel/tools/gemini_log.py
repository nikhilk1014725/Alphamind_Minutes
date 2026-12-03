#!/usr/bin/env python3
"""Shared log of every Gemini voice request (owner, 2026-12-02: "track rakho kitni baar Knox call kiya").

Every HTTP attempt made by tools/build_voice.py:speak_gemini (used by build_voice, shloka_revoice and
voice_batch) appends one JSON line to channel/stats/gemini_calls.jsonl:
  {"ts": "<UTC ISO>", "day": "<quota day>", "video": ..., "unit": ..., "tool": ..., "voice": ..., "model": ...,
   "chars": N, "status": "ok" | "rate_limit" | "daily_cap" | "error", "code": 200|429|..., "note": "..."}

Quota day: Gemini's free tier resets its requests-per-day count at midnight Pacific time
(= 1:30 PM IST in winter, 12:30 PM IST in summer). So "today" here is the Pacific date, not the IST date.

"ok" = a request that returned audio = one request spent. "daily_cap" / "rate_limit" = refused by Google
(logged so failed tries are visible, not counted as spent).

guard(): refuses a new request when today's "ok" count already reaches GEMINI_DAILY_LIMIT (default 10).
Override once with GEMINI_FORCE=1 (for a paid key or when the count is known wrong).

Read it with: python3 channel/tools/gemini_calls.py
"""
import datetime as dt
import json
import os
import pathlib
import sys

try:
    from zoneinfo import ZoneInfo
    PT = ZoneInfo("America/Los_Angeles")
    IST = ZoneInfo("Asia/Kolkata")
except Exception:                      # very old Python: fixed offsets (no daylight saving)
    PT = dt.timezone(dt.timedelta(hours=-8))
    IST = dt.timezone(dt.timedelta(hours=5, minutes=30))

ROOT = pathlib.Path(__file__).resolve().parent.parent
LOG = pathlib.Path(os.environ.get("GEMINI_CALL_LOG", ROOT / "stats" / "gemini_calls.jsonl"))
DAILY_LIMIT = int(os.environ.get("GEMINI_DAILY_LIMIT", "10"))


def now_utc():
    return dt.datetime.now(dt.timezone.utc)


def quota_day(ts):
    """Pacific date of a UTC datetime (the day Gemini counts the request on)."""
    return ts.astimezone(PT).date().isoformat()


def today():
    return quota_day(now_utc())


def next_reset():
    """When the current quota day ends, as an IST datetime."""
    p = now_utc().astimezone(PT)
    nxt = dt.datetime.combine(p.date() + dt.timedelta(days=1), dt.time(0, 0), tzinfo=PT)
    return nxt.astimezone(IST)


def record(event):
    ts = now_utc()
    row = {"ts": ts.isoformat(timespec="seconds"), "day": quota_day(ts), **event}
    LOG.parent.mkdir(parents=True, exist_ok=True)
    with LOG.open("a", encoding="utf-8") as f:
        f.write(json.dumps(row, ensure_ascii=False) + "\n")


def read(day=None):
    if not LOG.exists():
        return []
    rows = []
    for ln in LOG.read_text(encoding="utf-8").splitlines():
        ln = ln.strip()
        if not ln:
            continue
        try:
            r = json.loads(ln)
        except json.JSONDecodeError:
            continue
        if day is None or r.get("day") == day:
            rows.append(r)
    return rows


def spent(day=None):
    """Requests that returned audio on that quota day (default: today)."""
    return sum(1 for r in read(day or today()) if r.get("status") == "ok")


def guard(n=1, what="?"):
    """Stop before a request that would go over today's budget."""
    used = spent()
    if used + n > DAILY_LIMIT and not os.environ.get("GEMINI_FORCE"):
        sys.exit(f"Gemini daily budget: {used} of {DAILY_LIMIT} requests already used today "
                 f"(quota day {today()} Pacific, resets {next_reset():%d %b %I:%M %p} IST). "
                 f"Not spending another for {what}. Check: python3 channel/tools/gemini_calls.py "
                 f"(GEMINI_FORCE=1 overrides if the count is wrong).")
    return used
