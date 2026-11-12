#!/usr/bin/env python3
"""Turn a Hindi script into a finished AlphaMind Minutes Short.

Script file: plain UTF-8 text, one caption line per line. Lines starting with
'#' are notes (sources, hook idea) and are not spoken.

Usage: make_original.py <script.txt> <out.mp4> --voice hi-IN-MadhurNeural
         [--rate +5%] [--bg brand/bg/wisdom.png] [--music brand/music/calm.wav]
"""
import argparse
import pathlib
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
STING = ROOT / "brand" / "sting.mp4"
BG = "0x0B1020"
MUSIC_GAIN = 0.22          # music level before ducking
AUDIO_FMT = "aformat=sample_rates=48000:channel_layouts=stereo"
# Captions are written as ASS with a real 1080x1920 canvas, so sizes are in
# pixels and Alignment=5 is the numpad centre (SRT force_style uses the old
# SSA numbering and landed captions top-left).
ASS_HEADER = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Kohinoor Devanagari,104,&H00FFFFFF,&H00FFFFFF,&H00101010,&H80000000,1,0,0,0,100,100,0,0,1,5,3,5,90,90,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
POP = r"{\fad(120,60)\fscx88\fscy88\t(0,140,\fscx100\fscy100)}"


def srt_to_ass(srt_text):
    """Convert edge-tts SRT cues to centred, pop-in ASS events."""
    def ts(s):  # 00:00:01,234 -> 0:00:01.23
        h, m, rest = s.strip().split(":")
        sec, ms = rest.split(",")
        return f"{int(h)}:{m}:{sec}.{ms[:2]}"
    events = []
    for block in srt_text.strip().split("\n\n"):
        rows = [r for r in block.strip().splitlines() if r.strip()]
        timing = next((r for r in rows if "-->" in r), None)
        if not timing:
            continue
        start, end = timing.split("-->")
        text = " ".join(rows[rows.index(timing) + 1:]).replace("\n", " ")
        events.append(f"Dialogue: 0,{ts(start)},{ts(end)},Cap,,0,0,0,,{POP}{text}")
    return ASS_HEADER + "\n".join(events) + "\n"


def run(cmd):
    print("+", " ".join(str(c) for c in cmd[:3]), "...", flush=True)
    subprocess.run(cmd, check=True)


def spoken_lines(script):
    lines = [l.strip() for l in script.read_text(encoding="utf-8").splitlines()]
    return [l for l in lines if l and not l.startswith("#")]


def main():
    p = argparse.ArgumentParser()
    p.add_argument("script", type=pathlib.Path)
    p.add_argument("out", type=pathlib.Path)
    p.add_argument("--voice", required=True)
    p.add_argument("--rate", default="+0%")
    p.add_argument("--bg", type=pathlib.Path, help="1080x1920 PNG; default plain navy")
    p.add_argument("--music", type=pathlib.Path, help="royalty-free track, looped and ducked")
    a = p.parse_args()
    for f in (a.bg, a.music):
        if f and not f.exists():
            sys.exit(f"missing {f}")

    lines = spoken_lines(a.script)
    if not lines:
        sys.exit("script has no spoken lines")
    if not STING.exists():
        sys.exit(f"missing {STING} - run tools/make_sting.sh first")
    a.out.parent.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory() as tmp:
        tmp = pathlib.Path(tmp)
        text = tmp / "text.txt"
        # One line per sentence so edge-tts emits one subtitle cue per line.
        text.write_text("\n".join(lines), encoding="utf-8")
        voice, srt, body = tmp / "voice.mp3", tmp / "voice.srt", tmp / "body.mp4"

        run(["edge-tts", "--voice", a.voice, f"--rate={a.rate}", "-f", str(text),
             "--write-media", str(voice), "--write-subtitles", str(srt)])

        ass = tmp / "voice.ass"
        ass.write_text(srt_to_ass(srt.read_text(encoding="utf-8")), encoding="utf-8")
        # The subtitles filter needs ':' and '\' escaped in its path.
        ass_arg = str(ass).replace("\\", "\\\\").replace(":", "\\:")
        if a.bg:
            bg_in = ["-loop", "1", "-framerate", "30", "-i", str(a.bg)]
        else:
            bg_in = ["-f", "lavfi", "-i", f"color=c={BG}:s=1080x1920:r=30"]
        graph = [f"[0:v]scale=1080:1920,subtitles='{ass_arg}'[v]"]
        inputs = bg_in + ["-i", str(voice)]
        if a.music:
            # Loop the track, keep it quiet, and push it down further whenever
            # the voice is speaking (sidechain ducking). Output length = voice.
            inputs += ["-stream_loop", "-1", "-i", str(a.music)]
            graph += [
                f"[1:a]{AUDIO_FMT},asplit=2[vo][key]",
                f"[2:a]{AUDIO_FMT},volume={MUSIC_GAIN}[m]",
                "[m][key]sidechaincompress=threshold=0.02:ratio=6:attack=15:release=350[md]",
                "[vo][md]amix=inputs=2:duration=first:normalize=0[a]",
            ]
        else:
            graph += [f"[1:a]{AUDIO_FMT}[a]"]
        run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", *inputs,
             "-filter_complex", ";".join(graph), "-map", "[v]", "-map", "[a]",
             "-shortest", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20",
             "-c:a", "aac", "-ar", "48000", "-ac", "2", str(body)])

        run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
             "-i", str(STING), "-i", str(body), "-i", str(STING),
             "-filter_complex",
             "[0:v][0:a][1:v][1:a][2:v][2:a]concat=n=3:v=1:a=1[v][a]",
             "-map", "[v]", "-map", "[a]",
             "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20",
             "-c:a", "aac", "-ar", "48000", "-ac", "2",
             "-movflags", "+faststart", str(a.out)])
    print(f"wrote {a.out}")


if __name__ == "__main__":
    main()
