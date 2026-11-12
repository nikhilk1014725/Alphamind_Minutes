import React from 'react';
import {W, H} from './theme';

export type Cam = {x: number; y: number; zoom: number};

// The whole scene is drawn in a 1920x1080 world. The camera picks a window of it:
// 16:9 canvas shows the wide window (film); 9:16 canvas shows a tall slice (Short) of the SAME world.
export const World: React.FC<{width: number; height: number; cam: Cam; children: React.ReactNode}> = ({width, height, cam, children}) => {
  const aspect = width / height;
  const vh = H / cam.zoom;
  const vw = vh * aspect;
  const vx = cam.x - vw / 2;
  const vy = cam.y - vh / 2;
  return (
    <svg width={width} height={height} viewBox={`${vx} ${vy} ${vw} ${vh}`} style={{position: 'absolute', left: 0, top: 0}}>
      <CamCtx.Provider value={cam}>{children}</CamCtx.Provider>
    </svg>
  );
};

export const CamCtx = React.createContext<Cam>({x: W / 2, y: H / 2, zoom: 1});

// depth 0 = far (barely moves with the camera), 1 = the stage plane, above 1 = foreground (moves more).
export const Layer: React.FC<{depth: number; children: React.ReactNode}> = ({depth, children}) => {
  const cam = React.useContext(CamCtx);
  const dx = (cam.x - W / 2) * (1 - depth);
  const dy = (cam.y - H / 2) * (1 - depth) * 0.5;
  return <g transform={`translate(${dx} ${dy})`}>{children}</g>;
};
