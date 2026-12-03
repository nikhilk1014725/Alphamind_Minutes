#!/usr/bin/env python3
"""Remind the owner when the engagement round (Facebook + YouTube) has not run for a while.

Reads the newest dated heading in channel/engagement/log.md ("## YYYY-MM-DD HH:MM IST ...").
Runs from the SessionStart hook. Prints nothing when the last round is recent enough.

  python3 channel/tools/engagement_reminder.py            # print reminder if due (default: 1 day)
  python3 channel/tools/engagement_reminder.py --days 2   # other gap
"""
import argparse
import datetime as dt
import pathlib
import re

LOG = pathlib.Path(__file__).resolve().parent.parent / "engagement" / "log.md"


def last_run():
    try:
        text = LOG.read_text()
    except OSError:
        return None
    dates = re.findall(r"^## .*?(\d{4}-\d{2}-\d{2})", text, re.M)
    return max(dt.date.fromisoformat(d) for d in dates) if dates else None


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--days", type=int, default=1)
    p.add_argument("--hook", action="store_true")
    a = p.parse_args()
    last = last_run()
    today = dt.date.today()
    gap = (today - last).days if last else None
    if gap is not None and gap < a.days:
        return
    when = "kabhi nahi chala" if last is None else "aakhri baar %s ko chala (%d din pehle)" % (last, gap)
    print("ENGAGEMENT REMINDER: Facebook + YouTube engagement round %s. "
          "Owner ko pehli reply mein yaad dilao (inbox block ke baad, ek line): "
          "'Engagement round baaki hai, chalaun?' Owner ke 'haan/engagement chalao' par channel/agents/engagement.md follow karo." % when)


if __name__ == "__main__":
    main()
