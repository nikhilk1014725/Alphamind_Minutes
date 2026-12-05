#!/usr/bin/env python3
"""YouTube Data API reader for the channel agents. Light job, standard library only.

Replaces opening one browser tab per video. Reads PUBLIC data only (views, likes,
comments, subscriber counts, search). It cannot read Studio-only numbers (viewed vs
swiped away, average % viewed, subscribers gained); those need the YouTube Analytics
API with an owner login, or Studio.

The key is read from channel/.youtube_api_key (one line). It is never printed.

Usage (run from anywhere):
  python3 channel/tools/yt_api.py channel                    our channel: subscribers, videos, total views
  python3 channel/tools/yt_api.py ours [--md]                every public upload of ours: age, views, likes, comments
  python3 channel/tools/yt_api.py videos ID [ID ...]         the same for given video ids
  python3 channel/tools/yt_api.py search "phrase" [--days 30] [--max 50] [--order viewCount|relevance|date]
                                                             search Shorts-length videos in India/Hindi, with channel size and views per subscriber
  python3 channel/tools/yt_api.py suggest "seed"             search suggestions (no key needed)
  python3 channel/tools/yt_api.py comments [VIDEO_ID] [--days 7] [--max 100] [--json]
                                                             public comments + replies (whole channel if no id), flags ones we have not answered
  python3 channel/tools/yt_api.py quota                    calls made today by this tool (local count)

Quota (Google, read 2026-10-31): 100 search.list calls a day, and 10,000 units a day for
everything else; a read costs 1 unit. Resets at midnight Pacific. This tool counts its own
calls in channel/stats/.yt_api_quota.json and stops a search at 90 a day.
"""
import argparse
import datetime as dt
import json
import pathlib
import re
import sys
import urllib.error
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
KEY_FILE = ROOT / ".youtube_api_key"
QUOTA_FILE = ROOT / "stats" / ".yt_api_quota.json"
CHANNEL_ID = "UCeSdxeWAcDLDxTb9R9ZvO2w"  # @AlphaMindMinutes
API = "https://www.googleapis.com/youtube/v3/"
SEARCH_DAILY_STOP = 90  # Google allows 100 search calls a day
OUTLIER_X = 20  # our own test threshold: views at least 20x the channel's subscribers (not a fact)


def key():
    try:
        k = KEY_FILE.read_text().strip()
    except OSError:
        k = ""
    if not k:
        sys.exit("No key: put the YouTube Data API key on one line in " + str(KEY_FILE))
    return k


def today_pt():
    # Google resets at midnight Pacific Time; PT is UTC-7 or UTC-8, -8 is close enough for a local counter
    return (dt.datetime.utcnow() - dt.timedelta(hours=8)).strftime("%Y-%m-%d")


def quota_load():
    try:
        d = json.loads(QUOTA_FILE.read_text())
    except (OSError, ValueError):
        d = {}
    if d.get("day") != today_pt():
        d = {"day": today_pt(), "search": 0, "other": 0}
    return d


def quota_add(kind, n=1):
    d = quota_load()
    d[kind] += n
    try:
        QUOTA_FILE.write_text(json.dumps(d))
    except OSError:
        pass
    return d


def call(endpoint, **params):
    kind = "search" if endpoint == "search" else "other"
    if kind == "search" and quota_load()["search"] >= SEARCH_DAILY_STOP:
        sys.exit("Stopped: %d search calls used today (Google allows 100). Try after midnight Pacific." % SEARCH_DAILY_STOP)
    params["key"] = key()
    url = API + endpoint + "?" + urllib.parse.urlencode(params)
    try:
        with urllib.request.urlopen(url, timeout=20) as r:
            data = json.loads(r.read().decode("utf-8", "ignore"))
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", "ignore")
        try:
            msg = json.loads(body)["error"]["message"]
        except Exception:
            msg = body[:200]
        sys.exit("YouTube API error %s: %s" % (e.code, msg.replace(params["key"], "<key>")))
    except urllib.error.URLError as e:
        sys.exit("Network error: %s" % e.reason)
    quota_add(kind)
    return data


def iso_seconds(d):
    m = re.fullmatch(r"P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", d or "")
    if not m:
        return 0
    dd, h, mi, s = (int(x or 0) for x in m.groups())
    return dd * 86400 + h * 3600 + mi * 60 + s


def video_rows(ids):
    rows = []
    for i in range(0, len(ids), 50):
        data = call("videos", part="snippet,statistics,contentDetails", id=",".join(ids[i:i + 50]))
        for v in data.get("items", []):
            st = v.get("statistics", {})
            rows.append({
                "id": v["id"],
                "title": v["snippet"]["title"],
                "channelId": v["snippet"]["channelId"],
                "channel": v["snippet"]["channelTitle"],
                "published": v["snippet"]["publishedAt"],
                "seconds": iso_seconds(v["contentDetails"].get("duration")),
                "views": int(st.get("viewCount", 0)),
                "likes": int(st["likeCount"]) if "likeCount" in st else None,
                "comments": int(st["commentCount"]) if "commentCount" in st else None,
            })
    return rows


def channel_rows(ids):
    out = {}
    for i in range(0, len(ids), 50):
        data = call("channels", part="snippet,statistics", id=",".join(ids[i:i + 50]))
        for c in data.get("items", []):
            st = c.get("statistics", {})
            out[c["id"]] = {
                "title": c["snippet"]["title"],
                "subs": None if st.get("hiddenSubscriberCount") else int(st.get("subscriberCount", 0)),
                "videos": int(st.get("videoCount", 0)),
                "views": int(st.get("viewCount", 0)),
            }
    return out


def hours_since(iso):
    t = dt.datetime.strptime(iso, "%Y-%m-%dT%H:%M:%SZ").replace(tzinfo=dt.timezone.utc)
    return (dt.datetime.now(dt.timezone.utc) - t).total_seconds() / 3600


def fmt(n):
    return "n/a" if n is None else str(n)


def cmd_channel(a):
    c = channel_rows([CHANNEL_ID]).get(CHANNEL_ID)
    if not c:
        sys.exit("Channel not found")
    print("%s | subscribers %s | public videos %s | total views %s" % (c["title"], fmt(c["subs"]), c["videos"], c["views"]))


def our_ids():
    uploads = "UU" + CHANNEL_ID[2:]
    ids, token = [], None
    while True:
        p = dict(part="contentDetails", playlistId=uploads, maxResults=50)
        if token:
            p["pageToken"] = token
        data = call("playlistItems", **p)
        ids += [i["contentDetails"]["videoId"] for i in data.get("items", [])]
        token = data.get("nextPageToken")
        if not token:
            return ids


def print_videos(rows, md):
    rows.sort(key=lambda r: r["published"])
    if md:
        print("| Video id | Title | Public since (UTC) | Hours since | Length s | Views | Likes | Comments |")
        print("|---|---|---|---|---|---|---|---|")
    for r in rows:
        h = hours_since(r["published"])
        if md:
            print("| %s | %s | %s | %.1f | %d | %d | %s | %s |" % (r["id"], r["title"], r["published"], h, r["seconds"], r["views"], fmt(r["likes"]), fmt(r["comments"])))
        else:
            print("%s  %5.1f h  %3d s  views %-6d likes %-5s comments %-4s  %s" % (r["id"], h, r["seconds"], r["views"], fmt(r["likes"]), fmt(r["comments"]), r["title"]))
    print("(%d public videos. Private and unlisted videos are not visible to the API. Views are the API's public count, not Studio's Engaged views.)" % len(rows))


def cmd_ours(a):
    ids = our_ids()
    print_videos(video_rows(ids), a.md)


def cmd_videos(a):
    print_videos(video_rows(a.ids), a.md)


def cmd_search(a):
    params = dict(part="snippet", q=a.query, type="video", videoDuration="short", maxResults=min(a.max, 50),
                  regionCode="IN", relevanceLanguage="hi", order=a.order)
    if a.days:
        after = dt.datetime.utcnow() - dt.timedelta(days=a.days)
        params["publishedAfter"] = after.strftime("%Y-%m-%dT%H:%M:%SZ")
    data = call("search", **params)
    ids = [i["id"]["videoId"] for i in data.get("items", [])]
    if not ids:
        print("No results")
        return
    vids = [v for v in video_rows(ids) if v["seconds"] <= a.max_seconds]
    chans = channel_rows(sorted({v["channelId"] for v in vids}))
    out = []
    for v in vids:
        c = chans.get(v["channelId"], {})
        subs = c.get("subs")
        ratio = (v["views"] / subs) if subs else None
        out.append((ratio if ratio is not None else -1, v, subs))
    out.sort(key=lambda t: t[0], reverse=True)
    print("query=%r order=%s days=%s | %d results of length <= %d s | outlier = views >= %dx subscribers and >= %d views (our test rule, not a fact)" % (a.query, a.order, a.days or "any", len(out), a.max_seconds, OUTLIER_X, a.min_views))
    print("views/subs | views | subs | age days | secs | channel | title | url")
    for ratio, v, subs in out:
        flag = "OUTLIER " if ratio >= OUTLIER_X and v["views"] >= a.min_views else ""
        rs = "n/a" if ratio < 0 else "%.1fx" % ratio
        print("%s%s | %d | %s | %.0f | %d | %s | %s | https://www.youtube.com/watch?v=%s" % (flag, rs, v["views"], fmt(subs), hours_since(v["published"]) / 24, v["seconds"], v["channel"], v["title"][:70], v["id"]))


def cmd_suggest(a):
    url = "https://suggestqueries.google.com/complete/search?" + urllib.parse.urlencode({"client": "firefox", "ds": "yt", "hl": "hi", "q": a.seed})
    with urllib.request.urlopen(url, timeout=10) as r:
        d = json.loads(r.read().decode("utf-8", "ignore"))
    print(" | ".join(d[1]))


def cmd_comments(a):
    """Read public comments (and their replies) on one video, or on the whole channel. 1 unit per page."""
    params = dict(part="snippet,replies", maxResults=100, order=a.order, textFormat="plainText")
    if a.video:
        params["videoId"] = a.video
    else:
        params["allThreadsRelatedToChannelId"] = CHANNEL_ID
    threads, token = [], None
    while len(threads) < a.max:
        if token:
            params["pageToken"] = token
        data = call("commentThreads", **params)
        threads += data.get("items", [])
        token = data.get("nextPageToken")
        if not token:
            break
    threads = threads[:a.max]
    if a.days:
        cut = dt.datetime.utcnow() - dt.timedelta(days=a.days)
        threads = [t for t in threads if dt.datetime.strptime(t["snippet"]["topLevelComment"]["snippet"]["publishedAt"][:19], "%Y-%m-%dT%H:%M:%S") >= cut]
    if a.json:
        print(json.dumps(threads, ensure_ascii=False, indent=1))
        return
    if not threads:
        print("No comments")
        return
    titles = {}
    if not a.video:
        vids = sorted({t["snippet"].get("videoId") for t in threads if t["snippet"].get("videoId")})
        for i in range(0, len(vids), 50):
            for v in video_rows(vids[i:i + 50]):
                titles[v["id"]] = v["title"]
    unanswered = 0
    for t in threads:
        s = t["snippet"]
        c = s["topLevelComment"]["snippet"]
        reps = t.get("replies", {}).get("comments", [])
        ours = any(r["snippet"].get("authorChannelId", {}).get("value") == CHANNEL_ID for r in reps)
        if c.get("authorChannelId", {}).get("value") == CHANNEL_ID:
            ours = True  # our own pinned / prompt comment, nothing to answer
        if not ours:
            unanswered += 1
        vid = s.get("videoId", a.video)
        print("— %s | %s | likes %d | replies %d%s | video %s %s" % (
            c["publishedAt"][:16].replace("T", " "), c["authorDisplayName"], c.get("likeCount", 0),
            s.get("totalReplyCount", 0), "" if ours else " | NOT ANSWERED BY US",
            vid, ("(" + titles[vid][:50] + ")") if vid in titles else ""))
        print("  " + c["textDisplay"].replace("\n", "\n  "))
        for r in reps:
            rs = r["snippet"]
            print("    ↳ %s: %s" % (rs["authorDisplayName"], rs["textDisplay"].replace("\n", " ")))
        print("  thread id: %s" % t["id"])
    print("\n%d comment threads, %d not answered by us (UTC times)" % (len(threads), unanswered))


def cmd_quota(a):
    d = quota_load()
    print("Day (PT) %s: search calls %d of 100, other calls %d (units about equal calls; limit 10,000)" % (d["day"], d["search"], d["other"]))


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    s = p.add_subparsers(dest="cmd", required=True)
    s.add_parser("channel").set_defaults(f=cmd_channel)
    o = s.add_parser("ours")
    o.add_argument("--md", action="store_true")
    o.set_defaults(f=cmd_ours)
    v = s.add_parser("videos")
    v.add_argument("ids", nargs="+")
    v.add_argument("--md", action="store_true")
    v.set_defaults(f=cmd_videos)
    q = s.add_parser("search")
    q.add_argument("query")
    q.add_argument("--days", type=int, default=30)
    q.add_argument("--max", type=int, default=50)
    q.add_argument("--max-seconds", type=int, default=180)
    q.add_argument("--min-views", type=int, default=5000, help="an outlier needs at least this many views (our test rule)")
    q.add_argument("--order", default="viewCount", choices=["viewCount", "relevance", "date"])
    q.set_defaults(f=cmd_search)
    g = s.add_parser("suggest")
    g.add_argument("seed")
    g.set_defaults(f=cmd_suggest)
    c = s.add_parser("comments")
    c.add_argument("video", nargs="?", help="video id; leave out for every video on our channel")
    c.add_argument("--max", type=int, default=100, help="most comment threads to read (100 per API unit)")
    c.add_argument("--days", type=int, default=0, help="only comments from the last N days")
    c.add_argument("--order", default="time", choices=["time", "relevance"])
    c.add_argument("--json", action="store_true")
    c.set_defaults(f=cmd_comments)
    s.add_parser("quota").set_defaults(f=cmd_quota)
    a = p.parse_args()
    a.f(a)


if __name__ == "__main__":
    main()
