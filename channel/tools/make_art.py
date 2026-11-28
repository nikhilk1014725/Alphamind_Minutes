#!/usr/bin/env python3
"""Painted Plate & Character Ref Generator for AlphaMind Minutes (Cinema 2.5D).

Reads channel/scripts/drafts/<id>/storyboard.json and generates images via Gemini API
using channel/.gemini_api_key (or GEMINI_API_KEY).

Modes:
  --mode cast-refs  Generate missing canonical character sheets in studio/public/cast_refs/
  --mode lookdev    Generate ONLY the 5 Look-Dev gate plates into out/<id>/lookdev-vN/ + lookdev-sheet.jpg
  --mode plates     Generate all storyboard plates into studio/public/<id>/plates/
  --mode all        Run cast-refs -> lookdev -> plates

Usage:
  python3 channel/tools/make_art.py <id> --mode lookdev [--version 1] [--force]
"""
import argparse
import base64
import json
import os
import pathlib
import subprocess
import sys
import urllib.error
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent


def gemini_key() -> str:
    key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not key:
        try:
            key = (ROOT / ".gemini_api_key").read_text(encoding="utf-8").strip()
        except OSError:
            key = ""
    if not key:
        sys.exit("No Gemini key: put it in channel/.gemini_api_key or set GEMINI_API_KEY")
    return key


def generate_image(prompt: str, negative: str, aspect: str, out_path: pathlib.Path, force: bool = False):
    if out_path.exists() and not force:
        print(f"  [cache] {out_path}")
        return
    out_path.parent.mkdir(parents=True, exist_ok=True)
    key = gemini_key()
    model = os.environ.get("GEMINI_IMAGE_MODEL", "imagen-3.0-generate-002")
    full_prompt = f"{prompt}\n\nAvoid: {negative}" if negative else prompt

    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:predict"
    body = json.dumps({
        "instances": [{"prompt": full_prompt}],
        "parameters": {"sampleCount": 1, "aspectRatio": aspect},
    }).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=body,
        headers={"x-goog-api-key": key, "Content-Type": "application/json"},
    )
    try:
        with urllib.request.urlopen(req, timeout=120) as resp:
            data = json.load(resp)
    except urllib.error.HTTPError as e:
        msg = e.read().decode("utf-8", "ignore")[:400].replace(key, "<key>")
        sys.exit(f"Image API error {e.code} ({model}): {msg}")

    preds = data.get("predictions", [])
    if not preds or "bytesBase64Encoded" not in preds[0]:
        sys.exit(f"Image API returned no image for {out_path.name}: {str(data)[:300]}")
    out_path.write_bytes(base64.b64decode(preds[0]["bytesBase64Encoded"]))
    print(f"  [wrote] {out_path}")


def make_contact_sheet(images: list[pathlib.Path], out_jpg: pathlib.Path):
    existing = [p for p in images if p.exists()]
    if not existing:
        return
    args = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error"]
    for p in existing:
        args += ["-i", str(p)]
    n = len(existing)
    cols = min(3, n)
    rows = (n + cols - 1) // cols
    inputs = "".join(f"[{i}:v]scale=640:-1[v{i}];" for i in range(n))
    stack = "".join(f"[v{i}]" for i in range(n))
    args += [
        "-filter_complex", f"{inputs}{stack}xstack=inputs={n}:layout=grid={cols}x{rows}:fill=black[out]",
        "-map", "[out]", str(out_jpg),
    ]
    subprocess.run(args, check=True)
    print(f"  [sheet] {out_jpg}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("id", help="Video ID (e.g. film-r-ravana-curses)")
    ap.add_argument("--mode", choices=["cast-refs", "lookdev", "plates", "all"], default="lookdev")
    ap.add_argument("--version", type=int, default=1)
    ap.add_argument("--force", action="store_true")
    args = ap.parse_args()

    sb_path = ROOT / "scripts" / "drafts" / args.id / "storyboard.json"
    if not sb_path.exists():
        sys.exit(f"Missing {sb_path}. Run visual-director first.")
    sb = json.loads(sb_path.read_text(encoding="utf-8"))

    aspect = sb.get("aspect", "16:9")
    style = sb.get("style_prefix", "")
    neg = sb.get("negative_prompt", "")
    plates_by_id = {p["plate_id"]: p for p in sb.get("plates", [])}

    if args.mode in ("cast-refs", "all"):
        cast_dir = ROOT / "studio" / "public" / "cast_refs"
        for c in sb.get("new_cast_refs", []):
            cid = c["id"]
            prompt = f"{style}. Canonical character portrait reference sheet, neutral dark studio backdrop, consistent face and crown design: {c['prompt']}"
            generate_image(prompt, neg, "1:1", cast_dir / f"{cid}.png", force=args.force)

    if args.mode in ("lookdev", "all"):
        ld_dir = ROOT / "out" / args.id / f"lookdev-v{args.version}"
        gate = sb.get("lookdev_gate", {})
        rendered = []
        for key, spec in gate.items():
            pid = spec.get("plate_id", key)
            p_obj = plates_by_id.get(pid, {})
            raw_prompt = spec.get("prompt") or p_obj.get("prompt", "")
            if not raw_prompt:
                continue
            out_png = ld_dir / f"{key}_{pid}.png"
            generate_image(f"{style}. {raw_prompt}", neg, aspect, out_png, force=args.force)
            rendered.append(out_png)
        make_contact_sheet(rendered, ld_dir / "lookdev-sheet.jpg")

    if args.mode in ("plates", "all"):
        p_dir = ROOT / "studio" / "public" / args.id / "plates"
        for p in sb.get("plates", []):
            pid = p["plate_id"]
            prompt = f"{style}. {p['prompt']}"
            generate_image(prompt, neg, aspect, p_dir / f"{pid}.png", force=args.force)


if __name__ == "__main__":
    main()
