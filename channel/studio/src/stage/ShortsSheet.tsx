import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {SoftShotView} from '../soft/SoftShot';
import {ShotDef} from './shots';
import {SHORT1_SHOTS, SHORT2_SHOTS, SHORT3_SHOTS} from './indra3-shorts';
import type {FilmTimeline} from './Film';

// Debug only (studio / stills): a 3x3 contact sheet of the Short shots, one still of each shot at `pos` (0..1) of its length. Frame N of the composition = page N.
// Use: npx remotion still ShortsSheet out.png --frame=PAGE --props='{"short":1,"pos":0.45}'
const SHOTS: Record<number, ShotDef[]> = {1: SHORT1_SHOTS, 2: SHORT2_SHOTS, 3: SHORT3_SHOTS};
export type SheetProps = {short: number; pos: number; timeline: FilmTimeline | null};

export const ShortsSheet: React.FC<SheetProps> = ({short, pos, timeline}) => {
  const page = useCurrentFrame();
  if (!timeline) return <AbsoluteFill style={{background: '#000'}} />;
  const lines = timeline.lines as unknown as {id: string; start: number}[];
  const startOf: Record<string, number> = {};
  lines.forEach((l) => { startOf[l.id] = l.start; });
  const shots = SHOTS[short].map((s) => (s.at && startOf[s.at] !== undefined ? {...s, t0: s.at === lines[0].id ? 0 : startOf[s.at]} : s)).sort((a, b) => a.t0 - b.t0);
  const cells = shots.slice(page * 9, page * 9 + 9);
  return (
    <AbsoluteFill style={{background: '#222'}}>
      {cells.map((s, i) => {
        const idx = page * 9 + i, end = idx + 1 < shots.length ? shots[idx + 1].t0 : timeline.duration;
        const len = Math.max(1, Math.round(end * 30) - Math.round(s.t0 * 30));
        const left = (i % 3) * 360, top = Math.floor(i / 3) * 640;
        return (
          <div key={s.id} style={{position: 'absolute', left, top, width: 360, height: 640, overflow: 'hidden', outline: '1px solid #f0f'}}>
            <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: 'scale(0.33333)', transformOrigin: '0 0'}}>
              <Sequence from={-Math.round(len * pos)} durationInFrames={len + Math.round(len * pos)}><SoftShotView shot={s} dur={len} /></Sequence>
            </div>
            <div style={{position: 'absolute', left: 4, top: 4, font: '700 20px monospace', color: '#0f0', background: 'rgba(0,0,0,0.6)', padding: '1px 5px'}}>{s.id} {s.t0.toFixed(1)}s {(len / 30).toFixed(1)}s</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
