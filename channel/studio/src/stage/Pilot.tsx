import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {World} from './Stage';
import {Defs, Dust, ScreenOverlay} from './fx';
import {SabhaBack, SabhaFront, ArenaBack} from './sets';
import {C} from './theme';
import {Puppet, idle, talk, POSES} from './Puppet';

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


// Second pilot scene (Karna film, M04): the arena by day. Karna steps forward, Arjuna turns to him, Drona watches, Duryodhan rises.
export const ArenaPilot: React.FC<{format: 'film' | 'short'}> = ({format}) => {
  const f = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const film = format === 'film';
  const ease = Easing.bezier(0.45, 0, 0.25, 1);
  const open = interpolate(f, [0, 40], [0, 1], {extrapolateRight: 'clamp', easing: ease});
  const walk = interpolate(f, [30, 130], [-120, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const cam = film
    ? {x: interpolate(f, [0, 300], [960, 900], {easing: ease}), y: 560, zoom: interpolate(f, [0, 300], [0.98, 1.12], {easing: ease})}
    : {x: interpolate(f, [0, 140, 300], [1400, 1400, 700], {easing: ease}), y: 560, zoom: 1.3};
  const karna = idle(f, 4, {mouth: talk(f, 150, 250), armL: POSES.guard.armL as unknown as [number, number], armR: [14, 20], head: -3, lean: 2});
  const arjun = idle(f, 5, {armL: POSES.point.armL as unknown as [number, number], armR: [10, 10], head: 4});
  const drona = idle(f, 6, {head: f > 160 ? 6 : 0});
  const duryo = idle(f, 7, {armL: POSES.rest.armL as unknown as [number, number], armR: [50 * Math.min(1, Math.max(0, (f - 190) / 40)), 40], mouth: talk(f, 240, 290)});
  return (
    <AbsoluteFill style={{background: '#f2b560'}}>
      <World width={width} height={height} cam={cam}>
        <Defs />
        <ArenaBack />
        <Puppet kind="sage" x={1010} y={600} scale={0.5} pose={drona} />
        <Puppet kind="king" x={1130} y={606} scale={0.55} pose={duryo} cloth={C.tealDeep} cloth2={C.gold} flip />
        <Puppet kind="warrior" x={1450} y={930} scale={0.9} flip pose={arjun} cloth={C.saffron} accent={C.teal} />
        <Puppet kind="warrior" x={520 + walk + 120} y={950} scale={0.95} pose={karna} cloth={C.cream} accent={C.velvetLit} />
        <Dust n={30} />
      </World>
      <ScreenOverlay width={width} height={height} curtains={film} open={open} />
    </AbsoluteFill>
  );
};
