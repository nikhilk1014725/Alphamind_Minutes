#!/usr/bin/env python3
"""Speak a list of lines with Kokoro (local, free). Run with the venv Python, not the system one:
   ~/.venvs/mlx-tts/bin/python channel/tools/kokoro_worker.py <jobs.json>
jobs.json: {"voice": "hm_omega", "lang": "h", "speed": 1.0, "lines": [{"text": "...", "out": "/path/a.wav"}, ...]}
Loads the model once, writes one wav per line. Called by build_voice.py (engine "kokoro").
"""
import json
import sys

import numpy as np
from mlx_audio.audio_io import write as audio_write
from mlx_audio.tts.utils import load_model

MODEL = "mlx-community/Kokoro-82M-bf16"


def main():
    job = json.load(open(sys.argv[1], encoding="utf-8"))
    model = load_model(model_path=MODEL)
    for ln in job["lines"]:
        chunks, sr = [], model.sample_rate
        for r in model.generate(text=ln["text"], voice=job["voice"], speed=ln.get("speed", job.get("speed", 1.0)),
                                lang_code=job["lang"]):
            chunks.append(np.array(r.audio).reshape(-1))
            sr = r.sample_rate
        if not chunks:
            sys.exit(f"kokoro made no audio for: {ln['text'][:40]}")
        audio_write(ln["out"], np.concatenate(chunks), sr, format="wav")
        print("ok", ln["out"], flush=True)


if __name__ == "__main__":
    main()
