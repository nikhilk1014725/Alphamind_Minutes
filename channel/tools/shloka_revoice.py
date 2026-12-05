#!/usr/bin/env python3
"""Re-voice ONLY the lines spoken by a female character with a female Gemini voice (shlokas included).

Owner rule, 2026-11-30 (PRINCIPLES 76-77, corrected the same day): a shloka is female-voiced ONLY when a female
character speaks it (e.g. Sita's shloka), together with the explanation lines right after it. A shloka spoken by
a male character or the narrator stays Knox. Each line plays once: the Knox original of a re-voiced line is
removed by the splice. The tone follows the line's tag (chant or character), not the speaker. Narration (Knox)
is NOT touched: its audio bytes are copied as they are. Speaker per line: scripts/voice-speakers/<id>.json.

  python3 channel/tools/shloka_revoice.py <id> [--script <script.json>] [--voice achernar] [--no-character] [--dry]

What it does (one step at a time, one Gemini request per tag group, never per line):
  1. Backs up voice.wav + timeline.json to studio/public/<id>-voice-pre-shloka-backup/ (only the first time).
  2. Sends the chant lines as ONE request and the character lines as ONE request (cached by text+voice+style).
  3. Splits each reply at its silences (one clip per line), trims the clip edges.
  4. Splices a new studio/public/<id>/voice.wav: original Knox audio everywhere else, new female clip in each target
     slot (pause after = the original pause, at least 0.45 s).
  5. Re-maps every timeline start/end/next (and duration) to the new voice, so shots, captions and the
     shloka card follow. Target lines get "voice": "<female id>" and "clip_s".
Gemini key: channel/.gemini_api_key (never printed). The free tier is small: stop if the API says daily limit.
After this run: rebuild audio cues with tools/make_film_audio.py (cues are per line id, so they re-time),
then re-run shloka_check.py <id>.
"""
import argparse, bisect, hashlib, json, pathlib, re, shutil, subprocess, sys

TOOLS = pathlib.Path(__file__).resolve().parent
ROOT = TOOLS.parent
sys.path.insert(0, str(TOOLS))

FEMALE_VOICE = "achernar"  # Gemini library voice: female, soft, calm, higher pitch ("quiet or personal storytelling")
CHANT_STYLE = (
    "Recite this Sanskrit verse very slowly, in a soft, resonant devotional chant, like a woman reciting a prayer "
    "in a temple at dawn. Hold each syllable clearly and a little longer than speech, one steady note per phrase, "
    "with a gentle rise and fall at the end of each line. Classical Sanskrit pronunciation, not Hindi. "
    "Pause briefly between the two halves of the verse."
)
BOUNDARY = "<long pause> <long pause>"  # same tag build_voice.py uses between lines; cut points come from silences
MIN_PAUSE_S = 0.45
HEAD_S = 0.08  # keep this much air before and after each clip


def ff(*a, capture=False):
    cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", *a]
    if capture:
        return subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-y", *a], capture_output=True, text=True).stderr
    subprocess.run(cmd, check=True)
    return ""


def dur_of(path):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)]).decode().strip())


def silences(path, noise="-35dB", d=0.25):
    err = ff("-i", str(path), "-af", f"silencedetect=noise={noise}:d={d}", "-f", "null", "-", capture=True)
    starts = [float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", err)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", err)]
    out = []
    for i, s in enumerate(starts):
        e = ends[i] if i < len(ends) else dur_of(path)
        out.append((max(0.0, s), e))
    return out


def gemini_group(text, voice, style, out_wav, meta_p, sid="?"):
    """One request for a whole tag group. Cached: an existing reply with the same hash is never re-requested."""
    from build_voice import speak_gemini  # reuses the same request code as the Knox builds (logs every call)
    h = hashlib.sha256(json.dumps([text, voice, style], ensure_ascii=False).encode()).hexdigest()[:16]
    if out_wav.exists() and meta_p.exists() and json.loads(meta_p.read_text()).get("hash") == h:
        print(f"  cache hit: {out_wav.name} (no request spent)", flush=True)
        return
    print(f"  Gemini request: {out_wav.name}, voice {voice}, {len(text)} chars", flush=True)
    speak_gemini(text, voice, style, out_wav, ctx={"video": sid, "unit": out_wav.stem, "tool": "shloka_revoice"})
    meta_p.write_text(json.dumps({"hash": h, "voice": voice, "style": style}, ensure_ascii=False))


def split_group(wav, n):
    """Cut a group reply into n clips at its n-1 longest internal silences."""
    total = dur_of(wav)
    sil = [(s, e) for s, e in silences(wav) if s > 0.2 and e < total - 0.2]
    if len(sil) < n - 1:
        raise SystemExit(f"split failed: found {len(sil)} internal pauses, need {n - 1}. Listen to {wav}")
    chosen = sorted(sorted(sil, key=lambda x: x[1] - x[0], reverse=True)[: n - 1])
    bounds = [0.0] + [(s + e) / 2 for s, e in chosen] + [total]
    return [(bounds[i], bounds[i + 1]) for i in range(n)]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("sid")
    ap.add_argument("--script", type=pathlib.Path)
    ap.add_argument("--voice", default=FEMALE_VOICE)
    ap.add_argument("--no-character", action="store_true", help="only chant lines (character lines keep Knox)")
    ap.add_argument("--dry", action="store_true", help="list the target lines and stop")
    a = ap.parse_args()

    sid = a.sid
    script_p = a.script or next((p for p in [ROOT / "scripts" / "drafts" / sid / "script.json", ROOT / "scripts" / f"{sid}.json"] if p.exists()), None)
    if not script_p:
        sys.exit(f"no script for {sid}")
    script = json.loads(script_p.read_text(encoding="utf-8"))
    say = {l["id"]: l["say"] for l in script["lines"]}
    gstyles = script.get("gstyles", {})

    pub = ROOT / "studio" / "public" / sid
    tl_p, voice_p = pub / "timeline.json", pub / "voice.wav"
    # Base for splicing: the pre-shloka backup (created on the first real run; a dry run only reads).
    B = ROOT / "studio" / "public" / f"{sid}-voice-pre-shloka-backup"
    if not a.dry and not B.exists():
        B.mkdir(parents=True)
        shutil.copy2(voice_p, B / "voice.wav")
        shutil.copy2(tl_p, B / "timeline.json")
        print(f"backup -> {B}")
    tl = json.loads(((B if B.exists() else pub) / "timeline.json").read_text(encoding="utf-8"))
    L = sorted(tl["lines"], key=lambda l: l["start"])

    # Speakers (PRINCIPLES 77): chant lines are always female; a character line is female only if the speaker map says so.
    sp_p = ROOT / "scripts" / "voice-speakers" / f"{sid}.json"
    speakers = json.loads(sp_p.read_text(encoding="utf-8"))["speakers"] if sp_p.exists() else {}

    chants = [l for l in L if l.get("chant") or str(l.get("gv", "")).endswith("~chant")]
    chars_all = [l for l in L if str(l.get("gv", "")).endswith("~character") and not a.no_character]
    missing = [l["id"] for l in chars_all if l["id"] not in speakers]
    if missing:
        sys.exit(f"no speaker entry for character lines {missing}: add them to {sp_p} (female or male)")
    # Owner correction (2026-11-30): a shloka is female-voiced ONLY when a female character speaks it (e.g. Sita).
    # A shloka spoken by a male character or the narrator stays Knox. So every chant line needs a speaker entry.
    missing_c = [l["id"] for l in chants if l["id"] not in speakers]
    if missing_c:
        sys.exit(f"no speaker entry for chant lines {missing_c}: add them to {sp_p} (female or male)")
    chant_fem = [l for l in chants if speakers[l["id"]] == "female"]
    chars_fem = [l for l in chars_all if speakers[l["id"]] == "female"]
    targets = chant_fem + chars_fem
    target_ids = {l["id"] for l in targets}
    print(f"{sid}: {len(chant_fem)} of {len(chants)} shloka lines (female speaker) + {len(chars_fem)} female-character lines -> '{a.voice}'; "
          f"{len(chants) - len(chant_fem)} male/narrator shloka lines and {len(chars_all) - len(chars_fem)} male character lines stay Knox")
    for l in targets:
        print(f"  {l['id']:>8} {l.get('gv',''):24} {l['end']-l['start']:6.2f} s  {say[l['id']][:60]}")
    if a.dry or not targets:
        return 0

    work = pub / "shloka_female"
    work.mkdir(exist_ok=True)

    # 2-3. requests and splitting
    clips = {}  # line id -> wav path
    # The chant request text is ALL chant lines of the film (same text as before, so the cache is reused);
    # only the female-spoken ones are spliced in, the rest keep their Knox audio.
    for name, group, style in [
        ("chant", chants if chant_fem else [], CHANT_STYLE),
        # no female character line in this id -> no character request at all (saves a free-tier request)
        ("character", chars_all if chars_fem else [], gstyles.get("en-us-knox~character", "")),
    ]:
        if not group:
            continue
        text = f" {BOUNDARY}\n".join(say[l["id"]].strip() for l in group)
        raw = work / f"group_{name}.wav"
        gemini_group(text, a.voice, style, raw, work / f"group_{name}.json", sid)
        # Gemini returns 24 kHz; resample to the film's 48 kHz mono before splitting
        r48 = work / f"group_{name}_48k.wav"
        ff("-i", str(raw), "-ar", "48000", "-ac", "1", str(r48))
        # cut points from a Whisper alignment of the reply to the script text (tools/align_cuts.py, one process);
        # silence-based cutting mis-splits: the model does not always pause between lines
        cuts_p, lines_p = work / f"cuts_{name}.json", work / f"lines_{name}.json"
        lines_p.write_text(json.dumps([say[l["id"]] for l in group], ensure_ascii=False), encoding="utf-8")
        if not cuts_p.exists():
            subprocess.check_call([sys.executable, str(TOOLS / "align_cuts.py"), str(r48), str(lines_p), str(cuts_p)])
        cuts = json.loads(cuts_p.read_text(encoding="utf-8"))["cuts"]
        if len(cuts) != len(group) - 1:
            raise SystemExit(f"align gave {len(cuts)} cuts, need {len(group) - 1}: check {cuts_p}")
        total = dur_of(r48)
        bounds = [0.0] + cuts + [total]
        spans = [(bounds[i], bounds[i + 1]) for i in range(len(group))]
        for l, (s, e) in zip(group, spans):
            if l["id"] not in target_ids:
                continue  # male character line: stays Knox
            out = work / f"{l['id']}.wav"
            ff("-i", str(r48), "-ss", f"{s:.3f}", "-to", f"{e:.3f}", "-af",
               f"silenceremove=start_periods=1:start_threshold=-42dB:start_silence={HEAD_S},areverse,"
               f"silenceremove=start_periods=1:start_threshold=-42dB:start_silence={HEAD_S},areverse",
               "-ar", "48000", "-ac", "1", str(out))
            clips[l["id"]] = out
            print(f"  clip {l['id']}: {dur_of(out):.2f} s, {len(say[l['id']].split())} words", flush=True)

    # 4. splice: original Knox audio kept, female clips inserted
    orig_total = dur_of(B / "voice.wav")
    cur_o, cur_n = 0.0, 0.0
    pieces = []  # (kind, a, b, clip, post)
    bp_o, bp_n = [0.0], [0.0]
    new_times = {}
    for l in L:
        if l["id"] not in clips:
            continue
        ks = max(cur_o, l["start"])
        if ks > cur_o:
            pieces.append(("keep", cur_o, ks, None, 0.0))
            cur_n += ks - cur_o
            cur_o = ks
        clip_len = dur_of(clips[l["id"]])
        post = max(MIN_PAUSE_S, l["next"] - l["end"])
        ns = cur_n
        new_times[l["id"]] = (ns, ns + clip_len, ns + clip_len + post, clip_len)
        pieces.append(("clip", l["start"], l["next"], clips[l["id"]], post))
        bp_o += [l["start"], l["end"], l["next"]]
        bp_n += [ns, ns + clip_len, ns + clip_len + post]
        cur_n = ns + clip_len + post
        cur_o = l["next"]
    if cur_o < orig_total:
        pieces.append(("keep", cur_o, orig_total, None, 0.0))
        cur_n += orig_total - cur_o
    # the end of the old voice must map to the end of the new voice; without this pair the tail
    # after the last chant would be extrapolated with the chant's slope (wrong timeline, fixed 2026-11-30)
    bp_o.append(orig_total)
    bp_n.append(cur_n)
    bp_pairs = sorted(set(zip(bp_o, bp_n)))
    bp_o = [p[0] for p in bp_pairs]
    bp_n = [p[1] for p in bp_pairs]

    def tmap(t):
        i = bisect.bisect_right(bp_o, t) - 1
        i = max(0, min(i, len(bp_o) - 2))
        o0, o1, n0, n1 = bp_o[i], bp_o[i + 1], bp_n[i], bp_n[i + 1]
        if o1 == o0:
            return round(n0, 3)
        return round(n0 + (t - o0) * (n1 - n0) / (o1 - o0), 3)

    inputs, parts, labels = ["-i", str(B / "voice.wav")], [], []  # input 0 = pre-shloka voice (backup)
    for k, (kind, s, e, clip, post) in enumerate(pieces):
        if kind == "keep":
            parts.append(f"[0:a]atrim=start={s:.4f}:end={e:.4f},asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=mono[p{k}]")
        else:
            inputs += ["-i", str(clip)]
            idx = sum(1 for x in inputs if x == "-i") - 1  # index of this clip input
            parts.append(f"[{idx}:a]apad=pad_dur={post:.3f},aformat=sample_rates=48000:channel_layouts=mono[p{k}]")
        labels.append(f"[p{k}]")
    fc = ";".join(parts) + ";" + "".join(labels) + f"concat=n={len(labels)}:v=0:a=1[o]"
    tmp_out = work / "voice_new.wav"
    ff(*inputs, "-filter_complex", fc, "-map", "[o]", "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le", str(tmp_out))

    # 5. timeline remap
    for l in tl["lines"]:
        for k in ("start", "end", "next"):
            if k in l:
                l[k] = tmap(l[k])
        if l["id"] in clips:
            ns, ne, nx, clip_len = new_times[l["id"]]
            l["start"], l["end"], l["next"] = round(ns, 3), round(ne, 3), round(nx, 3)
            l["voice"] = a.voice
            l["clip_s"] = round(clip_len, 3)
    if isinstance(tl.get("duration"), (int, float)):
        tl["duration"] = tmap(tl["duration"])
    if tl.get("pops"):
        tl["pops"] = [tmap(p) if isinstance(p, (int, float)) else p for p in tl["pops"]]
    tl["voice_female"] = {"voice": a.voice, "style_chant": CHANT_STYLE, "lines": sorted(clips)}

    shutil.move(str(tmp_out), str(voice_p))
    tl_p.write_text(json.dumps(tl, ensure_ascii=False, indent=1), encoding="utf-8")

    # report
    print(f"voice.wav: {orig_total:.2f} s -> {dur_of(voice_p):.2f} s")
    for l in L:
        if l["id"] in clips:
            words = len(say[l["id"]].split())
            old = l["end"] - l["start"]
            ns, ne, _, cl = new_times[l["id"]]
            print(f"  {l['id']}: {words} words, {old:.2f} s -> {cl:.2f} s ({cl / max(1, words):.2f} s per word)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
