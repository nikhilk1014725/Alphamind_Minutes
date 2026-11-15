import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {SoftShotView} from '../soft/SoftShot';
import {withTimes} from './VibStill';
import type {FilmTimeline} from './Film';

// Debug only (stills): a 3x3 contact sheet of Vibhishana-film shots (1920x1080, cells 640x360). Frame N of the composition = page N.
// ids = ["v01", "v12a@2.5", ...] (id, optional @seconds into the shot; default = `pos` of its length).
// Use: npx remotion still VibSheet out.png --frame=0 --props='{"ids":["v01","v02"],"pos":0.4}'
export type VibSheetProps = {ids: string[]; pos: number; timeline: FilmTimeline | null};
export const VibSheet: React.FC<VibSheetProps> = ({ids, pos, timeline}) => {
  const page = useCurrentFrame();
  if (!timeline) return <AbsoluteFill style={{background: '#000'}} />;
  const shots = withTimes(timeline);
  const cells = ids.slice(page * 9, page * 9 + 9);
  return (
    <AbsoluteFill style={{background: '#222'}}>
      {cells.map((spec, i) => {
        const [id, secs] = spec.split('@');
        const k = shots.findIndex((s) => s.id === id);
        const left = (i % 3) * 640, top = Math.floor(i / 3) * 360;
        if (k < 0) return <div key={spec} style={{position: 'absolute', left, top, width: 640, height: 360, background: '#400', color: '#fff', font: '24px monospace'}}>no {id}</div>;
        const s = shots[k], end = k + 1 < shots.length ? shots[k + 1].t0 : timeline.duration;
        const len = Math.max(1, Math.round((end - s.t0) * 30));
        const at = Math.round((secs !== undefined ? parseFloat(secs) : (len / 30) * pos) * 30);
        return (
          <div key={spec} style={{position: 'absolute', left, top, width: 640, height: 360, overflow: 'hidden', outline: '1px solid #f0f'}}>
            <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: 'scale(0.33333)', transformOrigin: '0 0'}}>
              <Sequence from={-at} durationInFrames={len + at}><SoftShotView shot={s} dur={len} /></Sequence>
            </div>
            <div style={{position: 'absolute', left: 4, top: 4, font: '700 16px monospace', color: '#0f0', background: 'rgba(0,0,0,0.65)', padding: '1px 5px'}}>{s.id} {s.t0.toFixed(1)}s +{(len / 30).toFixed(1)}s @{(at / 30).toFixed(1)}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
