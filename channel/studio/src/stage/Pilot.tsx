import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {World} from './Stage';
import {Defs, Dust, ScreenOverlay} from './fx';
import {SabhaBack, SabhaFront} from './sets';
import {Puppet, idle, talk} from './Puppet';

// Hero scene for step 7a/7f of the visual plan: one court, three own-design puppets, camera push-in, dust, lamps.
// format 'film' = 1920x1080 with theatre curtains; 'short' = 1080x1920, same world, tall camera slice.
export const StagePilot: React.FC<{format: 'film' | 'short'}> = ({format}) => {
  const f = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const film = format === 'film';
  const ease = Easing.bezier(0.45, 0, 0.25, 1);
  const open = interpolate(f, [0, 45], [0, 1], {extrapolateRight: 'clamp', easing: ease});
  // camera: film = slow push-in to the throne; short = start on the king, pan to the queen.
  const cam = film
    ? {x: interpolate(f, [0, 300], [960, 990], {easing: ease}), y: interpolate(f, [0, 300], [560, 540]), zoom: interpolate(f, [0, 300], [0.98, 1.1], {easing: ease})}
    : {x: interpolate(f, [0, 150, 300], [960, 960, 650], {easing: ease}), y: 480, zoom: interpolate(f, [0, 300], [1.15, 1.35])};
  const king = idle(f, 1, {mouth: talk(f, 60, 190), armL: [10, 8], armR: [28 + 14 * Math.sin(f / 18), 40], head: -2});
  const queen = idle(f, 2, {mouth: talk(f, 200, 285), armL: [8, 6], armR: [64 * Math.min(1, Math.max(0, (f - 150) / 40)), 30], head: 3});
  const sage = idle(f, 3, {head: f > 120 && f < 160 ? 7 : 0});
  return (
    <AbsoluteFill style={{background: '#0d0710'}}>
      <World width={width} height={height} cam={cam}>
        <Defs />
        <SabhaBack />
        <Puppet kind="sage" x={1400} y={930} scale={0.86} flip pose={sage} />
        <Puppet kind="queen" x={560} y={960} scale={0.9} pose={queen} />
        <Puppet kind="king" x={960} y={600} scale={0.74} pose={king} />
        <Dust />
        <SabhaFront />
      </World>
      <ScreenOverlay width={width} height={height} curtains={film} open={open} />
    </AbsoluteFill>
  );
};
