// Feature flags for a Short. All off by default, so old videos render exactly as before.
// Turn on in the script JSON ("features": {...}, copied into timeline.json by build_voice.py)
// or per render: remotion render Short --props='{"id":"11-mon-generalist","features":{"sfx":true}}'
// One flag per video = one variable per test (see agents/creative-manager.md).
import type {AutoCamStyle} from './autocam';

export type Features = {
  sfx?: boolean;            // sound effects layer (auto cues + per-line "sfx")
  sfxDb?: number;           // shift every effect up/down, in dB
  frame0?: boolean;         // no wipe over the first scene: frame 0 shows the premise
  camera?: AutoCamStyle;    // 'push' | 'punch' | 'drift' automatic camera over the whole scene
  ink?: boolean;            // outline every shape (InkAll)
  cine?: boolean;           // cinema look: dark lit room, god rays, rim light, vignette, grain, glowing caption (kit/cinema.tsx)
  words?: boolean;          // use per-word times from tools/word_times.py for caption highlight
  big?: number;             // scale the example card (1.0 = as before); prototype of the v2 look, creative/visual-upgrade-2026-11-02.md
  bigDy?: number;           // move the scaled card down by this many px (keeps it clear of the topic chip)
  castDy?: number;          // move the cast down this many px (onto the empty foreground)
  castScale?: number;       // scale the cast about its feet (1.0 = as before)
};
