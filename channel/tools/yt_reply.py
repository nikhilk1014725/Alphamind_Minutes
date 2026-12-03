#!/usr/bin/env python3
"""YouTube comment replies with the owner's OAuth login. Standard library only.

One-time setup (owner):
  1. Google Cloud console, same project as the API key: APIs & Services > OAuth consent screen
     (External, add your own Google account as a Test user), then Credentials > Create
     credentials > OAuth client ID > type "Desktop app". Download the JSON.
  2. Save it as channel/.youtube_oauth_client.json (git-ignored).
  3. Run:  python3 channel/tools/yt_reply.py login
     A browser opens; sign in with the account that owns @AlphaMindMinutes, pick the channel,
     click Allow. The token is saved to channel/.youtube_oauth_token.json (git-ignored).

Usage:
  python3 channel/tools/yt_reply.py login                       one-time sign-in (owner does it)
  python3 channel/tools/yt_reply.py whoami                      which channel the token acts as
  python3 channel/tools/yt_reply.py reply THREAD_ID "text"      reply to a comment thread (50 units)
  python3 channel/tools/yt_reply.py reply-file replies.json      many replies: [{"thread": "...", "text": "..."}]
                                                                 skips threads already in channel/engagement/yt_replied.json

Thread ids come from:  python3 channel/tools/yt_api.py comments
Every reply goes out only after the owner's yes in chat. Tokens are never printed.
"""
import argparse
import datetime as dt
import http.server
import json
import pathlib
import secrets
import sys
import threading
import urllib.error
import urllib.parse
import urllib.request
import webbrowser

ROOT = pathlib.Path(__file__).resolve().parent.parent
CLIENT_FILE = ROOT / ".youtube_oauth_client.json"
TOKEN_FILE = ROOT / ".youtube_oauth_token.json"
LOG_FILE = ROOT / "engagement" / "yt_replied.json"
CHANNEL_ID = "UCeSdxeWAcDLDxTb9R9ZvO2w"  # @AlphaMindMinutes
SCOPE = "https://www.googleapis.com/auth/youtube.force-ssl"
AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth"
TOKEN_URL = "https://oauth2.googleapis.com/token"
API = "https://www.googleapis.com/youtube/v3/"


def client():
    try:
        d = json.loads(CLIENT_FILE.read_text())
    except (OSError, ValueError):
        sys.exit("No OAuth client: save the Desktop-app client JSON as " + str(CLIENT_FILE))
    d = d.get("installed") or d.get("web") or d
    return d["client_id"], d["client_secret"]


def post_form(url, data):
    req = urllib.request.Request(url, data=urllib.parse.urlencode(data).encode(), method="POST")
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        sys.exit("Token error %s: %s" % (e.code, e.read().decode("utf-8", "ignore")[:200]))


def save_token(tok):
    tok["expires_at"] = (dt.datetime.utcnow() + dt.timedelta(seconds=int(tok.get("expires_in", 3600)) - 60)).isoformat()
    old = {}
    if TOKEN_FILE.exists():
        old = json.loads(TOKEN_FILE.read_text())
    if "refresh_token" not in tok and "refresh_token" in old:
        tok["refresh_token"] = old["refresh_token"]
    TOKEN_FILE.write_text(json.dumps(tok))
    TOKEN_FILE.chmod(0o600)


def access_token():
    if not TOKEN_FILE.exists():
        sys.exit("Not signed in. Owner runs: python3 channel/tools/yt_reply.py login")
    tok = json.loads(TOKEN_FILE.read_text())
    if dt.datetime.utcnow().isoformat() < tok.get("expires_at", ""):
        return tok["access_token"]
    if "refresh_token" not in tok:
        sys.exit("Token expired and no refresh token. Owner runs login again.")
    cid, sec = client()
    new = post_form(TOKEN_URL, dict(client_id=cid, client_secret=sec, refresh_token=tok["refresh_token"], grant_type="refresh_token"))
    save_token(new)
    return new["access_token"]


def api(method, endpoint, params, body=None):
    url = API + endpoint + "?" + urllib.parse.urlencode(params)
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(url, data=data, method=method, headers={
        "Authorization": "Bearer " + access_token(), "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        try:
            msg = json.loads(e.read().decode())["error"]["message"]
        except Exception:
            msg = "unknown"
        raise RuntimeError("YouTube API error %s: %s" % (e.code, msg))


def cmd_login(a):
    cid, sec = client()
    state = secrets.token_urlsafe(16)
    got = {}

    class H(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            q = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
            got.update({k: v[0] for k, v in q.items()})
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.end_headers()
            self.wfile.write("Login ho gaya. Yeh tab band kar sakte ho.".encode())

        def log_message(self, *x):
            pass

    srv = http.server.HTTPServer(("127.0.0.1", 0), H)
    redirect = "http://127.0.0.1:%d" % srv.server_port
    url = AUTH_URL + "?" + urllib.parse.urlencode(dict(
        client_id=cid, redirect_uri=redirect, response_type="code", scope=SCOPE,
        access_type="offline", prompt="consent", state=state))
    print("Browser mein sign-in karo (agar nahi khula to yeh link kholo):\n" + url)
    webbrowser.open(url)
    t = threading.Thread(target=srv.handle_request)
    t.start()
    t.join(timeout=300)
    srv.server_close()
    if got.get("state") != state or "code" not in got:
        sys.exit("Login failed or timed out: " + got.get("error", "no code received"))
    tok = post_form(TOKEN_URL, dict(code=got["code"], client_id=cid, client_secret=sec, redirect_uri=redirect, grant_type="authorization_code"))
    save_token(tok)
    cmd_whoami(a)


def cmd_whoami(a):
    d = api("GET", "channels", dict(part="snippet", mine="true"))
    for c in d.get("items", []):
        ok = "OK" if c["id"] == CHANNEL_ID else "WRONG CHANNEL (expected @AlphaMindMinutes)"
        print("Signed in as: %s (%s) %s" % (c["snippet"]["title"], c["id"], ok))
    if not d.get("items"):
        print("This login has no YouTube channel.")


def load_log():
    try:
        return json.loads(LOG_FILE.read_text())
    except (OSError, ValueError):
        return {}


def do_reply(thread, text, log):
    if thread in log:
        print("SKIP %s: already replied %s" % (thread, log[thread]["at"]))
        return
    r = api("POST", "comments", dict(part="snippet"), {"snippet": {"parentId": thread, "textOriginal": text}})
    log[thread] = {"at": dt.datetime.utcnow().isoformat(timespec="seconds") + "Z", "text": text, "reply_id": r.get("id")}
    LOG_FILE.parent.mkdir(parents=True, exist_ok=True)
    LOG_FILE.write_text(json.dumps(log, ensure_ascii=False, indent=1))
    print("REPLIED %s" % thread)


def cmd_reply(a):
    log = load_log()
    try:
        do_reply(a.thread, a.text, log)
    except RuntimeError as e:
        sys.exit(str(e))


def cmd_reply_file(a):
    items = json.loads(pathlib.Path(a.file).read_text())
    log, ok, fail = load_log(), 0, 0
    for it in items:
        try:
            do_reply(it["thread"], it["text"], log)
            ok += 1
        except RuntimeError as e:
            fail += 1
            print("FAIL %s: %s" % (it["thread"], e))
    print("%d done, %d failed (each reply costs 50 quota units)" % (ok, fail))


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    s = p.add_subparsers(dest="cmd", required=True)
    s.add_parser("login").set_defaults(f=cmd_login)
    s.add_parser("whoami").set_defaults(f=cmd_whoami)
    r = s.add_parser("reply")
    r.add_argument("thread")
    r.add_argument("text")
    r.set_defaults(f=cmd_reply)
    f = s.add_parser("reply-file")
    f.add_argument("file")
    f.set_defaults(f=cmd_reply_file)
    a = p.parse_args()
    a.f(a)


if __name__ == "__main__":
    main()
