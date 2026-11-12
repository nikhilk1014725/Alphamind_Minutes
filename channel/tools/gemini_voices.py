#!/usr/bin/env python3
"""Look up a Gemini TTS library voice (name, id, accent, gender, pitch). Light job, standard library only.

Usage: python3 channel/tools/gemini_voices.py Knox          search the Extended Voice Library by name
       python3 channel/tools/gemini_voices.py --gender male --language hi-IN
The key is read from channel/.gemini_api_key (never printed). Use the printed id in a script's
"voice": {"engine": "gemini", "name": "<id or name>"} if the plain name is not accepted.
"""
import json
import pathlib
import sys
import urllib.error
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
try:
    KEY = (ROOT / ".gemini_api_key").read_text().strip()
except OSError:
    KEY = ""
if not KEY:
    sys.exit("No Gemini key in channel/.gemini_api_key")

args = sys.argv[1:]
q = {"page_size": "50"}
i = 0
while i < len(args):
    if args[i] == "--gender":
        q["gender"] = args[i + 1]; i += 2
    elif args[i] == "--language":
        q["language_code"] = args[i + 1]; i += 2
    else:
        q["search"] = args[i]; i += 1
url = "https://generativelanguage.googleapis.com/v1beta/voices?" + urllib.parse.urlencode(q)
try:
    with urllib.request.urlopen(urllib.request.Request(url, headers={"x-goog-api-key": KEY}), timeout=30) as r:
        data = json.load(r)
except urllib.error.HTTPError as e:
    sys.exit(f"Gemini API error {e.code}: " + e.read().decode("utf-8", "ignore")[:300].replace(KEY, "<key>"))
for v in data.get("voices", []):
    print(" | ".join(str(v.get(k, "")) for k in ("id", "displayName", "display_name", "languageCode", "accent", "gender", "pitch", "description")))
print(f"({len(data.get('voices', []))} voices)")
