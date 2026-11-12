// Sound-effect layer. The pack is made by tools/make_sfx.py into public/_sfx/.
// A cue = {n: sound, at: seconds, db?: level}. Levels are relative to the voice file
// (which is already at -16 LUFS); starting values, tune with features.sfxDb.
import React from 'react';
import {Audio, Sequence, staticFile, useVideoConfig} from 'remotion';

export type SfxName = 'whoosh' | 'swish' | 'pop' | 'plop' | 'thud' | 'ding' | 'click' | 'tick' | 'boing' | 'sparkle' | 'riser' | 'boom' | 'coin' | 'chime' | 'buzz';
export type Cue = {n: SfxName; at: number; db?: number};

// Default level per sound, in dB under full scale of the file (peak -1 dBFS).
export const SFX_DB: Record<SfxName, number> = {
  whoosh: -16, swish: -18, pop: -12, plop: -13, thud: -9, ding: -16, click: -18, tick: -20,
  boing: -14, sparkle: -18, riser: -20, boom: -4, coin: -15, chime: -16, buzz: -18,
};
export const dbToGain = (db: number) => Math.pow(10, db / 20);

export const SfxLayer: React.FC<{cues: Cue[]; offsetDb?: number}> = ({cues, offsetDb = 0}) => {
  const {fps} = useVideoConfig();
  return (
    <>
      {cues.filter((c) => c.at >= 0).map((c, i) => (
        <Sequence key={i} from={Math.round(c.at * fps)} layout="none">
          <Audio src={staticFile(`_sfx/${c.n}.wav`)} volume={dbToGain((c.db ?? SFX_DB[c.n]) + offsetDb)} />
        </Sequence>
      ))}
    </>
  );
};

// ---- automatic cues from the timeline --------------------------------------------------
type L = {i: number; scene?: string; show?: {kind?: string}; start: number; next: number; sfx?: Cue[] | false | {n: SfxName; at?: number; db?: number}[]};

// Rules (kept few, so the track never gets busy):
//  - scene change  -> whoosh at the wipe
//  - a card appears -> pop just after it lands
//  - end card       -> sparkle
// A script line can add its own: "sfx": [{"n":"boing","at":0.4}] (at = seconds after the line's card appears),
// or "sfx": false to silence that line.
export const autoCues = (lines: L[]): Cue[] => {
  const out: Cue[] = [];
  lines.forEach((l, i) => {
    const t0 = i === 0 ? 0 : lines[i - 1].next;
    if (l.sfx === false) return;
    if (i > 0 && lines[i - 1].scene !== l.scene) out.push({n: 'whoosh', at: Math.max(0, t0 - 0.05)});
    const kind = l.show?.kind ?? 'none';
    if (kind !== 'none') out.push({n: kind === 'endcard' ? 'sparkle' : 'pop', at: t0 + 0.14});
    for (const c of Array.isArray(l.sfx) ? l.sfx : []) out.push({n: c.n, at: t0 + (c.at ?? 0.2), db: c.db});
  });
  return out;
};
