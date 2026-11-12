// Camera tools. Two levels:
//  - <Cam2D>      flat camera over a finished scene (push-in, punch-in, drift, shake).
//                 Works on every existing Short with no redrawing.
//  - <CameraRig> + <Layer>  real 2.5D depth: each layer sits at a depth Z, the camera
//                 dollies, near things grow faster than far things, far layers blur.
// Camera keys are in SECONDS. x / y = camera centre offset in world px from the frame
// centre (540, 960); zoom 1 = frame as drawn; ease = how to move TO this key.
import React, {createContext, useContext} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {EASE, EaseName, lerp, logLerp} from './motion';
import {shake as shakeAt} from './motion';

export type CamKey = {t: number; x?: number; y?: number; zoom?: number; ease?: EaseName};
export type Shake = {t: number; dur: number; amp: number};   // amp in screen px, decays over dur
export type CamState = {x: number; y: number; zoom: number; sx: number; sy: number};

const F = 1000;  // focal length: at zoom 1 a layer at Z=1000 shows 1 world px as 1 screen px

export const camAt = (keys: CamKey[], t: number, shakes: Shake[] = []): CamState => {
  const ks = [...keys].sort((a, b) => a.t - b.t);
  const v = (k: CamKey) => ({x: k.x ?? 0, y: k.y ?? 0, zoom: Math.max(0.2, k.zoom ?? 1)});
  let s = {x: 0, y: 0, zoom: 1};
  if (ks.length) {
    if (t <= ks[0].t) s = v(ks[0]);
    else if (t >= ks[ks.length - 1].t) s = v(ks[ks.length - 1]);
    else {
      const i = ks.findIndex((k) => k.t > t) - 1;
      const a = v(ks[i]), b = v(ks[i + 1]);
      const e = EASE[ks[i + 1].ease ?? 'inout']((t - ks[i].t) / (ks[i + 1].t - ks[i].t));
      s = {x: lerp(a.x, b.x, e), y: lerp(a.y, b.y, e), zoom: logLerp(a.zoom, b.zoom, e)};
    }
  }
  let sx = 0, sy = 0;
  for (const sh of shakes) {
    if (t < sh.t || t > sh.t + sh.dur) continue;
    const env = sh.amp * Math.exp((-3 * (t - sh.t)) / sh.dur);
    const o = shakeAt(t, env);
    sx += o.x; sy += o.y;
  }
  return {...s, sx, sy};
};

export const useCam = (keys: CamKey[], shakes: Shake[] = []) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return camAt(keys, f / fps, shakes);
};

// ---- flat camera over an existing scene -------------------------------------------------
export const Cam2D: React.FC<{keys: CamKey[]; shakes?: Shake[]; children: React.ReactNode}> = ({keys, shakes, children}) => {
  const c = useCam(keys, shakes);
  return (
    <AbsoluteFill style={{transformOrigin: '540px 960px', transform: `translate(${c.sx - c.x * c.zoom}px, ${c.sy - c.y * c.zoom}px) scale(${c.zoom})`}}>
      {children}
    </AbsoluteFill>
  );
};

// ---- 2.5D multiplane camera ------------------------------------------------------------
const Ctx = createContext<CamState>({x: 0, y: 0, zoom: 1, sx: 0, sy: 0});

export const CameraRig: React.FC<{keys: CamKey[]; shakes?: Shake[]; children: React.ReactNode}> = ({keys, shakes, children}) => {
  const c = useCam(keys, shakes);
  return <Ctx.Provider value={c}><AbsoluteFill style={{transform: `translate(${c.sx}px, ${c.sy}px)`}}>{children}</AbsoluteFill></Ctx.Provider>;
};

// A flat layer at depth z. Draw its children in world px (1080 x 1920 frame).
// dof: blur far layers a little while the camera is close on the subject.
export const Layer: React.FC<{z: number; blur?: number; dof?: boolean; minDepth?: number; children: React.ReactNode}> = ({z, blur = 0, dof = false, minDepth = 300, children}) => {
  const c = useContext(Ctx);
  const camZ = F - F / c.zoom;
  const d = z - camZ;
  if (d < minDepth) return null;          // layer is (almost) behind the camera
  const k = F / d;
  const b = blur || (dof && z > 1500 && c.zoom > 1.2 ? Math.min(3.6, (c.zoom - 1.2) * 4) : 0);
  return (
    <AbsoluteFill style={{filter: b ? `blur(${b}px)` : undefined}}>
      <div style={{position: 'absolute', transformOrigin: '0 0', transform: `translate(540px, 960px) scale(${k}) translate(${-(540 + c.x)}px, ${-(960 + c.y)}px)`}}>{children}</div>
    </AbsoluteFill>
  );
};

// ---- shot presets: build a camera move in one line --------------------------------------
export const shots = {
  hold: (t0: number, t1: number, zoom = 1, x = 0, y = 0): CamKey[] => [{t: t0, zoom, x, y}, {t: t1, zoom, x, y, ease: 'linear'}],
  push: (t0: number, t1: number, from = 1, to = 1.12, x = 0, y = 0): CamKey[] => [{t: t0, zoom: from, x, y}, {t: t1, zoom: to, x, y, ease: 'inout'}],
  pull: (t0: number, t1: number, from = 1.4, to = 1, x = 0, y = 0): CamKey[] => [{t: t0, zoom: from, x, y}, {t: t1, zoom: to, x: 0, y: 0, ease: 'out'}],
  pan: (t0: number, t1: number, x0: number, x1: number, zoom = 1.12, y = 0): CamKey[] => [{t: t0, zoom, x: x0, y}, {t: t1, zoom, x: x1, y, ease: 'inout'}],
  // Hard punch-in on a beat, settling back over 0.45 s.
  punch: (t: number, base = 1.03, peak = 1.1, x = 0, y = 0): CamKey[] => [
    {t: t - 0.01, zoom: base, x, y}, {t, zoom: peak, x, y, ease: 'out'}, {t: t + 0.45, zoom: base + (peak - base) * 0.3, x, y, ease: 'out'}],
  // Hard cut to a new framing.
  cut: (t: number, zoom = 1, x = 0, y = 0): CamKey[] => [{t, zoom, x, y, ease: 'hold'}],
  chain: (...parts: CamKey[][]): CamKey[] => parts.flat().sort((a, b) => a.t - b.t),
};
