// Epic Miniature kit, part 4: whole backdrops (W6 of the plan). Clearing, arch window, camp, court, map.
// Every layer sits at a parallax depth (W2) and is mixed toward the horizon colour (haze rule).
import React, {useId} from 'react';
import {useCurrentFrame} from 'remotion';
import {darken, lighten, mix, rnd} from '../style';
import {Balustrade, Birds, Chhatri, Dome, Flag, GrassTufts, Glow, HazeBand, LeafTree, Mounds, Par, SkyBg, SunDisc, SwirlCloud, W, H, archPath} from './sky';
import {Boulder, Diya, Fire, HangLamp, Hut, LankaFort, Soldier, SageSil, Tent, Throne, Chhatra, Mat} from './props';
import {Person} from './Person';
import {Ember, MapTag} from './frame';
import {C, TimeCtx, usePal, useTime} from './theme';
import type {MoodName} from '../actor';

const cid = (s: string) => s.replace(/[^a-zA-Z0-9]/g, '');

// ---- Panchavati clearing ---------------------------------------------------------------------------
export const Clearing: React.FC<{hutX?: number; hutY?: number; hutS?: number; showHut?: boolean; lit?: number; sunX?: number; sunY?: number; sunR?: number; low?: boolean}> = ({
  hutX = 290, hutY = 1360, hutS = 1, showHut = true, lit = 1, sunX = 840, sunY = 520, sunR = 100, low = false,
}) => {
  const p = usePal();
  const f = useCurrentFrame();
  const gid = cid(useId());
  const dusk = useTime() === 'dusk';
  return (
    <g>
      <SkyBg to={1100} />
      <Par depth={0.02}>
        {dusk && <Glow x={sunX} y={sunY} r={520} color="#FFD789" o={0.55} />}
        <SunDisc x={sunX} y={sunY} r={sunR} />
      </Par>
      <Par depth={0.05}>
        <SwirlCloud x={150} y={low ? 560 : 470} s={1.1} />
        <SwirlCloud x={930} y={low ? 470 : 360} s={0.9} flip />
        <Birds x={380} y={low ? 600 : 500} n={5} seed={1} color={dusk ? '#4A2B3C' : C.ink} />
      </Par>
      <Par depth={0.12}>
        <Mounds y={1010} color={p.sil1} amp={52} seed={2} n={5} to={1100} />
        <Mounds y={1036} color={p.sil2} amp={36} seed={7} n={7} to={1100} />
      </Par>
      <Par depth={0.2}>
        <path d={`M-40,1032 C200,1012 360,1046 560,1030 C760,1014 900,1044 1120,1026 L1120,1074 C900,1090 760,1060 560,1078 C360,1094 200,1064 -40,1080 Z`} fill={mix('#BAD3C1', p.sil1, dusk ? 0.55 : 0.1)} />
        {Array.from({length: 6}, (_, i) => {
          const rx = 90 + i * 180 + Math.sin(f / 26 + i) * 14;
          return <path key={i} d={`M${rx},${1050 + (i % 2) * 8} q16,-7 32,0`} stroke={dusk ? '#FFD9A8' : '#F1EAD0'} strokeWidth={3.4} fill="none" strokeLinecap="round" />;
        })}
      </Par>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={p.groundTop} /><stop offset="100%" stopColor={p.groundBot} /></linearGradient>
      </defs>
      <rect x={0} y={1074} width={W} height={H - 1074} fill={`url(#${gid})`} />
      <Par depth={0.25}>
        {Array.from({length: 9}, (_, i) => <LeafTree key={i} x={-20 + i * 138} y={1090 + (i % 3) * 8} s={0.3 + rnd(i, 4) * 0.08} seed={i} tone={1} sway={0.6} />)}
      </Par>
      <HazeBand y={1070} h={110} o={0.3} seed={1} />
      <Par depth={0.45}>
        <LeafTree x={60} y={1160} s={0.95} seed={1} tone={2} />
        <LeafTree x={560} y={1120} s={0.8} seed={3} tone={2} roots />
        <LeafTree x={1020} y={1170} s={0.98} seed={5} tone={2} />
        <LeafTree x={330} y={1130} s={0.78} seed={8} tone={2} />
        <LeafTree x={800} y={1140} s={0.82} seed={11} tone={2} />
      </Par>
      <path d="M230,1380 C380,1500 700,1450 900,1700 L1120,1760 L1120,1860 C700,1640 420,1650 340,1395 Z" fill={p.path} opacity={0.9} />
      <path d="M230,1380 C380,1500 700,1450 900,1700" fill="none" stroke={p.groundBot} strokeWidth={3} opacity={0.35} />
      <g opacity={0.9}>
        {Array.from({length: 9}, (_, i) => <ellipse key={i} cx={120 + rnd(i, 21) * 900} cy={1500 + rnd(i, 22) * 320} rx={12 + rnd(i, 23) * 10} ry={6} fill={p.stoneShade} opacity={0.6} />)}
      </g>
      <GrassTufts y0={1400} y1={1700} n={22} seed={3} color={mix(p.tree2, p.groundTop, 0.2)} />
      {showHut && <Par depth={0.7}><Hut x={hutX} y={hutY} s={hutS} lit={lit} /></Par>}
    </g>
  );
};

// Foreground trunks, leaves and grass that pass in front of the actors (depth 1.25 and 1.4).
export const ClearingFront: React.FC<{left?: boolean; right?: boolean; sway?: number}> = ({left = true, right = true, sway = 1}) => {
  const p = usePal();
  const f = useCurrentFrame();
  return (
    <g>
      <Par depth={1.25}>
        {left && (
          <g>
            <path d="M-70,1920 C-52,1500 -40,1100 -30,420 L58,420 C70,1100 84,1500 110,1920 Z" fill={darken(p.trunk, 0.1)} />
            <path d="M30,420 C40,1100 56,1500 84,1920 L110,1920 C84,1500 70,1100 58,420 Z" fill={p.trunkShade} opacity={0.6} />
            {[560, 740].map((ly, i) => <path key={i} d={`M58,${ly} C120,${ly - 50} 170,${ly - 40} 200,${ly - 90}`} stroke={darken(p.trunk, 0.1)} strokeWidth={14} fill="none" strokeLinecap="round" />)}
            {Array.from({length: 7}, (_, i) => <path key={i} d="M-10,0 C-6,-26 10,-26 14,0 C8,8 -6,8 -10,0 Z" transform={`translate(${70 + i * 22 + Math.sin(f / 30 + i) * 4} ${540 + (i % 3) * 70}) rotate(${40 + i * 14})`} fill={p.tree3} />)}
          </g>
        )}
        {right && (
          <g>
            <path d="M1150,1920 C1132,1500 1120,1100 1110,420 L1030,420 C1020,1100 1004,1500 980,1920 Z" fill={darken(p.trunk, 0.1)} />
            <path d="M1110,420 C1120,1100 1132,1500 1150,1920 L1160,1920 C1140,1500 1130,1100 1120,420 Z" fill={p.trunkShade} opacity={0.6} />
            {Array.from({length: 7}, (_, i) => <path key={i} d="M-10,0 C-6,-26 10,-26 14,0 C8,8 -6,8 -10,0 Z" transform={`translate(${1010 - i * 22 + Math.sin(f / 30 + i) * 4} ${600 + (i % 3) * 70}) rotate(${-40 - i * 14})`} fill={p.tree3} />)}
          </g>
        )}
      </Par>
      <Par depth={1.4}>
        <GrassTufts y0={1760} y1={1880} n={18} seed={9} color={p.tree3} s={1.3} sway={sway} />
        {Array.from({length: 6}, (_, i) => {
          const px = 100 + i * 170 + rnd(i, 3) * 40;
          const py = ((f * 0.7 + i * 160) % 1500) + 420;
          return <path key={i} d="M0,0 C4,-8 12,-8 14,0 C8,6 2,6 0,0 Z" transform={`translate(${px + Math.sin(f / 22 + i) * 20} ${py}) rotate(${(f * 2 + i * 50) % 360})`} fill="#F4A21E" opacity={0.85} />;
        })}
      </Par>
    </g>
  );
};

// ---- arch window (portrait frame) ------------------------------------------------------------------
export const ArchWindow: React.FC<{x: number; y: number; w: number; h: number; children: React.ReactNode; bg?: 'day' | 'dusk'; o?: number}> = ({x, y, w, h, children, bg = 'day', o = 1}) => {
  const id = cid(useId());
  const p = usePal();
  const sky = bg === 'day' ? ['#F3D08F', '#FCEBC6'] : ['#7C557A', '#F6B26B'];
  return (
    <g opacity={o}>
      <defs>
        <clipPath id={`${id}c`}><path d={archPath(x, y, w, h)} /></clipPath>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={sky[0]} /><stop offset="100%" stopColor={sky[1]} /></linearGradient>
      </defs>
      <path d={archPath(x - 16, y - 16, w + 32, h + 22)} fill={C.madder} />
      <path d={archPath(x - 9, y - 9, w + 18, h + 14)} fill={C.gold} />
      <g clipPath={`url(#${id}c)`}>
        <rect x={x} y={y} width={w} height={h} fill={`url(#${id}g)`} />
        <Mounds y={y + h * 0.62} color={mix(p.sil1, '#fff', 0.1)} amp={44} seed={3} n={4} to={y + h} />
        <Mounds y={y + h * 0.74} color={p.sil2} amp={30} seed={9} n={5} to={y + h} />
        <rect x={x} y={y + h * 0.8} width={w} height={h * 0.2} fill={p.groundTop} />
        <HazeBand y={y + h * 0.7} h={80} o={0.3} />
        {children}
      </g>
      <rect x={x - 30} y={y + h - 6} width={w + 60} height={26} rx={8} fill="#F2E1B6" stroke={C.madder} strokeWidth={4} />
      <rect x={x - 30} y={y + h - 6} width={w + 60} height={8} rx={4} fill={C.gold} />
    </g>
  );
};

// ---- Janasthan camp (dusk, plum pennants, Khara's boulder) -----------------------------------------
export const Camp: React.FC<{hy?: number; sunX?: number; sunY?: number; children?: React.ReactNode; back?: React.ReactNode}> = ({hy = 980, sunX = 260, sunY = 980, children, back}) => {
  const p = usePal();
  const f = useCurrentFrame();
  const gid = cid(useId());
  return (
    <g>
      <SkyBg to={hy + 140} />
      <Par depth={0.02}>
        <Glow x={sunX} y={sunY} r={620} color="#FFD789" o={0.6} />
        <SunDisc x={sunX} y={sunY} r={150} />
      </Par>
      <Par depth={0.05}>
        <SwirlCloud x={700} y={560} s={1.2} drift={10} />
        <SwirlCloud x={200} y={470} s={0.8} flip />
        <Birds x={760} y={700} n={4} seed={3} color="#4A2B3C" speed={-0.8} />
      </Par>
      <Par depth={0.12}>
        <Mounds y={hy} color={p.sil1} amp={50} seed={4} n={5} to={hy + 160} />
        <Mounds y={hy + 24} color={p.sil2} amp={32} seed={8} n={6} to={hy + 160} />
      </Par>
      <defs><linearGradient id={gid} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={p.groundTop} /><stop offset="100%" stopColor={p.groundBot} /></linearGradient></defs>
      <rect x={0} y={hy + 36} width={W} height={H - hy - 36} fill={`url(#${gid})`} />
      {back}
      <HazeBand y={hy + 70} h={120} o={0.28} seed={2} />
      <Par depth={0.45}>
        <Tent x={160} y={hy + 250} s={0.95} color={C.terracotta} seed={1} />
        <Tent x={840} y={hy + 260} s={1.1} color={C.terracotta} seed={2} />
        <Tent x={560} y={hy + 215} s={0.7} color="#A63F2A" seed={3} />
      </Par>
      <g opacity={0.5}>
        {Array.from({length: 14}, (_, i) => <path key={i} d={`M${60 + i * 78},${hy + 480 + (i % 3) * 40} q30,-8 60,0`} stroke={p.groundBot} strokeWidth={4} fill="none" strokeLinecap="round" />)}
      </g>
      {children}
      <g>
        {Array.from({length: 10}, (_, i) => {
          const dx = -((f * (1.2 + rnd(i, 1)) + i * 120) % 1200) + 1100;
          return <circle key={i} cx={dx} cy={hy + 120 + rnd(i, 2) * 500 + Math.sin(f / 20 + i) * 10} r={3 + rnd(i, 3) * 2} fill="#FFD9A8" opacity={0.5} />;
        })}
      </g>
    </g>
  );
};

// ---- Lanka's court (night, lamps, makara throne) ---------------------------------------------------
export const Court: React.FC<{children?: React.ReactNode; front?: React.ReactNode}> = ({children, front}) => {
  const p = usePal();
  const f = useCurrentFrame();
  const tiles: React.ReactNode[] = [];
  for (let r = 0; r < 9; r++) {
    const y0 = 1330 + r * r * 8 + r * 30;
    const y1 = 1330 + (r + 1) * (r + 1) * 8 + (r + 1) * 30;
    const n = 6 + r * 2;
    for (let c = 0; c < n; c++) {
      const x0 = (c / n) * 1500 - 210;
      const x1 = ((c + 1) / n) * 1500 - 210;
      tiles.push(<path key={`${r}-${c}`} d={`M${x0},${y0} L${x1},${y0} L${x1 + (x1 - 540) * 0.06},${y1} L${x0 + (x0 - 540) * 0.06},${y1} Z`} fill={(r + c) % 2 ? '#6A3B55' : '#8A506B'} />);
    }
  }
  return (
    <g>
      <rect x={0} y={0} width={W} height={H} fill={p.stoneShade} />
      {/* back wall with a frieze */}
      <rect x={0} y={400} width={W} height={940} fill="#4A2B4E" />
      <rect x={0} y={420} width={W} height={50} fill="#6E1F12" />
      {Array.from({length: 20}, (_, i) => <path key={i} d={`M${27 + i * 54},432 C${20 + i * 54},446 ${22 + i * 54},458 ${27 + i * 54},462 C${32 + i * 54},458 ${34 + i * 54},446 ${27 + i * 54},432 Z`} fill="#F6E3B0" />)}
      <rect x={0} y={470} width={W} height={6} fill={C.gold} />
      {/* windows: the big one shows Lanka at night with a moon */}
      <g>
        <path d={archPath(470, 520, 460, 640)} fill={C.gold} />
        <defs>
          <clipPath id="court-win"><path d={archPath(486, 536, 428, 620)} /></clipPath>
          <linearGradient id="court-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1E2250" /><stop offset="100%" stopColor="#8E5C8A" /></linearGradient>
        </defs>
        <g clipPath="url(#court-win)">
          <rect x={486} y={536} width={428} height={620} fill="url(#court-sky)" />
          {Array.from({length: 18}, (_, i) => <circle key={i} cx={500 + rnd(i, 4) * 400} cy={560 + rnd(i, 5) * 300} r={1.8 + rnd(i, 6) * 1.6} fill="#FFE8AE" opacity={0.5 + 0.5 * Math.sin(f / 10 + i)} />)}
          <circle cx={700} cy={640} r={52} fill="#FFF1CC" />
          <circle cx={700} cy={640} r={90} fill="#FFF1CC" opacity={0.18} />
          <Mounds y={1010} color="#3A2C58" amp={40} seed={2} n={5} to={1160} />
          <LankaFort x={690} y={1070} s={1.15} glow={1} night />
          <rect x={486} y={1060} width={428} height={100} fill="#2B2E63" opacity={0.4} />
        </g>
      </g>
      <g>
        <path d={archPath(60, 560, 250, 520)} fill={C.gold} />
        <defs><clipPath id="court-win2"><path d={archPath(74, 574, 222, 492)} /></clipPath></defs>
        <g clipPath="url(#court-win2)">
          <rect x={74} y={574} width={222} height={492} fill="url(#court-sky)" />
          <SwirlCloud x={190} y={740} s={0.8} />
          <Mounds y={1000} color="#3A2C58" amp={30} seed={5} n={3} to={1070} />
        </g>
      </g>
      {/* columns with lotus capitals */}
      {[330, 1010].map((cx) => (
        <g key={cx}>
          <rect x={cx - 34} y={476} width={68} height={870} fill="#D9A94E" />
          <rect x={cx + 6} y={476} width={28} height={870} fill="#8E6A2A" opacity={0.5} />
          {[560, 880, 1220].map((by) => <rect key={by} x={cx - 40} y={by} width={80} height={16} fill="#F1CF7A" />)}
          <path d={`M${cx - 56},476 Q${cx},430 ${cx + 56},476 L${cx + 40},500 L${cx - 40},500 Z`} fill="#F1CF7A" stroke="#8E6A2A" strokeWidth={2} />
          <rect x={cx - 48} y={1330} width={96} height={30} fill="#F1CF7A" />
        </g>
      ))}
      <HangLamp x={200} y0={470} y1={620} seed={0} />
      <HangLamp x={540} y0={470} y1={590} seed={2} />
      <HangLamp x={880} y0={470} y1={620} seed={4} />
      {/* floor, carpet and dais */}
      <rect x={0} y={1330} width={W} height={H - 1330} fill="#6A3B55" />
      {tiles}
      <path d="M470,1440 L930,1440 L1010,1920 L330,1920 Z" fill="#8C2D19" />
      <path d="M470,1440 L930,1440 L1010,1920 L330,1920 Z" fill="none" stroke={C.gold} strokeWidth={8} />
      <path d="M490,1440 L910,1440 L984,1920 L356,1920 Z" fill="none" stroke="#F7D77E" strokeWidth={2} strokeDasharray="4 12" />
      <Chhatra x={700} y={560} s={1.1} />
      <Throne x={700} y={1400} s={1.05} />
      {children}
      {front}
    </g>
  );
};

// ---- the painted map (S0 and S8) ------------------------------------------------------------------
const SEG: [number, number][][] = [
  [[390, 1500], [700, 1460], [780, 1230], [560, 1080]],
  [[560, 1080], [390, 940], [470, 820], [690, 780]],
  [[690, 780], [770, 760], [800, 700], [830, 668]],
];
const bez = (s: [number, number][], t: number): [number, number] => {
  const m = 1 - t;
  return [
    m * m * m * s[0][0] + 3 * m * m * t * s[1][0] + 3 * m * t * t * s[2][0] + t * t * t * s[3][0],
    m * m * m * s[0][1] + 3 * m * m * t * s[1][1] + 3 * m * t * t * s[2][1] + t * t * t * s[3][1],
  ];
};
export const routePoint = (u: number): [number, number] => {
  const k = Math.min(2, Math.floor(Math.max(0, Math.min(0.9999, u)) * 3));
  return bez(SEG[k], Math.max(0, Math.min(1, u * 3 - k)));
};

export const MapScene: React.FC<{u?: number; glow?: number; mood?: MoodName | 'quiet'; mood2?: MoodName | 'quiet'; moodT?: number; hutDim?: number; showEmber?: boolean}> = ({
  u = 0, glow = 0, mood = 'calm', mood2, moodT = 0, hutDim = 0, showEmber = true,
}) => {
  const f = useCurrentFrame();
  const id = cid(useId());
  const dots = Array.from({length: 46}, (_, i) => routePoint(i / 45));
  const e = routePoint(u);
  return (
    <TimeCtx.Provider value="map">
      <g>
        <defs>
          <linearGradient id={`${id}l`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#E9CB85" /><stop offset="100%" stopColor="#D9AE67" /></linearGradient>
          <clipPath id={`${id}left`}><rect x={0} y={560} width={560} height={1360} /></clipPath>
          <clipPath id={`${id}med`}><circle cx={190} cy={700} r={124} /></clipPath>
        </defs>
        <SkyBg to={560} />
        <SunDisc x={840} y={500} r={110} />
        <SwirlCloud x={150} y={470} s={1.1} />
        <SwirlCloud x={930} y={360} s={0.9} flip />
        <Birds x={400} y={470} n={5} seed={2} />
        {/* land */}
        <rect x={0} y={540} width={W} height={H - 540} fill={`url(#${id}l)`} />
        <Mounds y={780} color="#E2B070" amp={40} seed={1} n={4} to={900} />
        <Mounds y={980} color="#D9A85C" amp={46} seed={6} n={5} to={1100} />
        {/* sea */}
        <path d="M470,540 L1080,540 L1080,830 Q900,866 780,806 Q640,764 560,704 Q500,644 470,540 Z" fill="#3F7BA6" />
        <path d="M470,540 L1080,540 L1080,600 Q760,620 470,560 Z" fill="#5A93BC" opacity={0.6} />
        {Array.from({length: 20}, (_, i) => {
          const wx = 520 + ((rnd(i, 1) * 560 + f * 0.4) % 560);
          const wy = 580 + rnd(i, 2) * 220;
          return <path key={i} d={`M${wx},${wy} q12,-9 24,0 q12,9 24,0`} stroke="#F2E6C4" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.85} />;
        })}
        <ellipse cx={830} cy={700} rx={150} ry={30} fill="#F0D9A0" />
        <ellipse cx={830} cy={706} rx={150} ry={26} fill="#D9B87A" opacity={0.5} />
        <LankaFort x={830} y={690} s={1} glow={0.6 + glow * 0.5} />
        {/* groves */}
        {[[90, 1030], [150, 1070], [60, 1120], [880, 1130], [960, 1180], [900, 1250], [230, 880], [330, 930]].map(([gx, gy], i) => <LeafTree key={i} x={gx} y={gy} s={0.24 + rnd(i, 3) * 0.06} seed={i} tone={i % 2 ? 2 : 1} sway={0.4} />)}
        {/* camp */}
        <Tent x={520} y={1110} s={0.2} color={C.terracotta} seed={1} />
        <Tent x={586} y={1118} s={0.24} color={C.terracotta} seed={2} />
        <Tent x={640} y={1106} s={0.18} color="#A63F2A" seed={3} />
        <Fire x={560} y={1150} s={0.3} />
        {/* the road */}
        {dots.map(([dx, dy], i) => {
          const lit = i / 45 <= u + 0.001 || glow > 0;
          const lit2 = glow > 0 ? (i / 45 <= glow) : lit;
          return (
            <g key={i}>
              <circle cx={dx} cy={dy} r={lit2 ? 11 : 9} fill={lit2 ? C.gold : '#F4E2B4'} stroke="#8E5C26" strokeWidth={2.4} />
              {lit2 && <circle cx={dx} cy={dy} r={4} fill="#FFF3CE" />}
            </g>
          );
        })}
        {glow > 0 && <Glow x={routePoint(glow)[0]} y={routePoint(glow)[1]} r={110} color="#FFC46B" o={0.6} />}
        {/* the hut at the start */}
        <Hut x={240} y={1440} s={0.72} lit={1 - hutDim} bowRack={false} />
        <MapTag x={240} y={1560} text="Panchavati" size={52} />
        <MapTag x={560} y={1200} text="Janasthan" size={52} />
        <MapTag x={830} y={806} text="Lanka" size={52} />
        {/* Surpanakha's portrait medallion */}
        <circle cx={190} cy={700} r={134} fill={C.gold} stroke={C.goldS} strokeWidth={4} />
        {Array.from({length: 16}, (_, i) => <circle key={i} cx={190 + Math.cos((i / 16) * Math.PI * 2) * 134} cy={700 + Math.sin((i / 16) * Math.PI * 2) * 134} r={7} fill="#F7D77E" stroke={C.goldS} strokeWidth={1.4} />)}
        <circle cx={190} cy={700} r={126} fill="#F4E2B4" />
        <g clipPath={`url(#${id}med)`}>
          <rect x={64} y={574} width={252} height={252} fill="#E8C99A" />
          <Person who="surp" x={190} y={1432} h={837} mood={mood} mood2={mood2} moodT={moodT} look={1} shadow={false} pose="stand" seed={9} />
        </g>
        {showEmber && <Ember x={e[0]} y={e[1] - 6} s={1} glow={1} />}
      </g>
    </TimeCtx.Provider>
  );
};

// A rangoli painted on the plaza floor (video 30, lower third). Flat, symmetric, squashed to the floor and
// faded (opacity 0.6) so it does not fight the figures. Madder, gold, cream and teal.
const Rangoli: React.FC<{cx: number; cy: number; r?: number}> = ({cx, cy, r = 150}) => {
  const petals = (n: number, len: number, wd: number, rot: number, fill: string, key: string) =>
    Array.from({length: n}, (_, i) => (
      <path key={`${key}${i}`} transform={`rotate(${rot + (i * 360) / n})`} fill={fill}
        d={`M0,0 C${-wd},${-len * 0.3} ${-wd * 0.8},${-len} 0,${-len} C${wd * 0.8},${-len} ${wd},${-len * 0.3} 0,0 Z`} />
    ));
  return (
    <g transform={`translate(${cx} ${cy}) scale(1 0.45)`} opacity={0.6}>
      <circle r={r * 1.1} fill="none" stroke={C.madder} strokeWidth={8} />
      {petals(16, r, 16, 0, C.madder, 'o')}
      {petals(12, r * 0.7, 14, 15, C.gold, 'g')}
      {petals(8, r * 0.42, 11, 0, '#F6E3B0', 'c')}
      <circle r={r * 0.14} fill={C.teal} />
      {Array.from({length: 24}, (_, i) => {
        const a = (i / 24) * Math.PI * 2;
        return <circle key={`d${i}`} cx={Math.cos(a) * r * 1.22} cy={Math.sin(a) * r * 1.22} r={i % 2 ? 4.5 : 7} fill={i % 2 ? C.teal : C.gold} />;
      })}
    </g>
  );
};

// ---- video 30 (Sita, Agni Pariksha): Lanka courtyard. Palace facade with six arch niches, the fort at the
// right edge, a stone plaza with a light path to the pit. Dusk sun (840, sunY) or night moon (260, 560) by TimeCtx.
// art: a rangoli and two diyas in the lower third (the empty plaza). Off by default.
// sunX, sunY, moonX, moonY: where the sun or moon sits (video 30 moves them above the heroes' heads). Defaults = old spot.
// fortGlow: the light round the Lanka fort at the right edge (default: 0.6 by day, 1 by night).
export const Courtyard: React.FC<{sunX?: number; sunY?: number; moonX?: number; moonY?: number; fortGlow?: number; art?: boolean}> = ({
  sunX = 840, sunY = 880, moonX = 260, moonY = 560, fortGlow, art = false,
}) => {
  const p = usePal();
  const f = useCurrentFrame();
  const gid = cid(useId());
  const night = useTime() === 'night';
  const wall = mix(p.stone, p.skyHor, 0.35);
  const niche = mix(p.stoneShade, p.skyHor, 0.1);
  return (
    <g>
      <SkyBg to={1340} />
      {night && Array.from({length: 16}, (_, i) => (
        <circle key={`st${i}`} cx={40 + rnd(i, 7) * 1000} cy={60 + rnd(i, 8) * 480} r={1.6 + rnd(i, 9) * 1.6} fill="#FFE8AE" opacity={0.45 + 0.4 * Math.sin(f / 12 + i)} />
      ))}
      <Par depth={0.02}>
        {night ? (
          <g>
            <Glow x={moonX} y={moonY} r={300} color="#FFE8AE" o={0.3} />
            <circle cx={moonX} cy={moonY} r={58} fill="#FFF1CC" />
          </g>
        ) : (
          <g>
            <Glow x={sunX} y={sunY} r={520} color="#FFD789" o={0.5} />
            <SunDisc x={sunX} y={sunY} r={120} />
          </g>
        )}
      </Par>
      <Par depth={0.05}>
        <SwirlCloud x={150} y={520} s={0.9} />
        <SwirlCloud x={930} y={440} s={0.8} flip />
        <Birds x={400} y={470} n={3} seed={2} color={night ? '#E9DCC0' : '#4A2B3C'} />
      </Par>
      <rect x={0} y={900} width={W} height={440} fill={wall} />
      <rect x={0} y={884} width={W} height={18} fill={darken(wall, 0.12)} />
      {Array.from({length: 6}, (_, i) => {
        const x0 = 40 + i * 130;
        return (
          <g key={i}>
            <path d={archPath(x0, 1000, 92, 190)} fill={niche} />
            <path d={archPath(x0 + 12, 1012, 68, 168)} fill="none" stroke={darken(wall, 0.2)} strokeWidth={3} opacity={0.6} />
          </g>
        );
      })}
      <rect x={0} y={1290} width={W} height={40} fill={darken(wall, 0.1)} />
      <LankaFort x={930} y={1010} s={0.9} glow={fortGlow ?? (night ? 1 : 0.6)} night={night} />
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={p.groundTop} /><stop offset="100%" stopColor={p.groundBot} /></linearGradient>
      </defs>
      <rect x={0} y={1330} width={W} height={H - 1330} fill={`url(#${gid})`} />
      {[1400, 1480, 1580, 1700, 1850].map((y, i) => <path key={i} d={`M0,${y} L${W},${y}`} stroke={p.groundBot} strokeWidth={2 + i * 0.6} opacity={0.35} />)}
      <path d="M440,1920 L650,1520 L735,1520 L830,1920 Z" fill={p.path} opacity={0.7} />
      {art && <Rangoli cx={540} cy={1790} />}
      {art && <Diya x={200} y={1846} s={0.75} lit={1} />}
      {art && <Diya x={880} y={1846} s={0.75} lit={1} />}
    </g>
  );
};

// ---- video 31 (Sita, Dharti Devi): the Sabha, an open assembly pavilion in Haze Gold (morning) -----------
// Canopy edge with saffron and white stripes, two posts, far trees, faceless sages on the far lanes, a stone floor in
// perspective. The gold seam runs up from the bottom edge to x SABHA_SEAM_X, where Sita stands: the persistent object.
// seam: 0 to 1 glow on the seam. open: 0 to 1, the floor parts along the seam and earth shows (line 6).
// gods: 0 to 1 light of the five faceless gods above the heads. sages: the faceless sages on the far lanes.
export const SABHA_SEAM_X = 540;
export const SabhaHall: React.FC<{sunX?: number; sunY?: number; seam?: number; open?: number; gods?: number; sages?: boolean}> = ({
  sunX = 880, sunY = 250, seam = 0, open = 0, gods = 0.6, sages = true,
}) => {
  const p = usePal();
  const gid = cid(useId());
  const wall = mix(p.stone, p.skyHor, 0.35);
  const niche = mix(p.stoneShade, p.skyHor, 0.1);
  const post = mix(p.stoneShade, p.skyHor, 0.2);
  const cloth = '#FFF6E0';
  const SX = SABHA_SEAM_X;
  const sageFill = mix(p.people, p.skyHor, 0.4);
  const sageRim = mix(p.peopleRim, p.skyHor, 0.4);
  return (
    <g>
      <SkyBg to={1340} />
      <Par depth={0.02}>
        <Glow x={sunX} y={sunY} r={520} color="#FFD789" o={0.5} />
        <SunDisc x={sunX} y={sunY} r={120} />
      </Par>
      <Par depth={0.05}>
        <SwirlCloud x={150} y={520} s={0.9} />
        <SwirlCloud x={930} y={440} s={0.8} flip />
        <Birds x={400} y={470} n={3} seed={2} color={p.people} />
      </Par>
      {gods > 0 && [[110, 560], [250, 470], [830, 470], [970, 560]].map(([gx, gy], i) => (
        <Glow key={i} x={gx} y={gy} r={110} color="#FFF3CE" o={0.8 * gods} />
      ))}
      <rect x={0} y={900} width={W} height={440} fill={wall} />
      <rect x={0} y={884} width={W} height={18} fill={darken(wall, 0.12)} />
      {Array.from({length: 6}, (_, i) => {
        const x0 = 150 + i * 130;
        return <path key={i} d={archPath(x0, 1000, 92, 190)} fill={niche} />;
      })}
      <LeafTree x={30} y={1010} s={1.6} seed={4} tone={2} />
      <LeafTree x={1050} y={1010} s={1.6} seed={6} tone={3} />
      {/* canopy edge: saffron and white stripes with a scalloped trim */}
      {Array.from({length: 12}, (_, i) => (
        <rect key={i} x={i * 90} y={690} width={90} height={46} fill={i % 2 ? cloth : C.saffron} />
      ))}
      <path d={`M0,736 ${Array.from({length: 12}, (_, i) => `Q${i * 90 + 45},784 ${(i + 1) * 90},736`).join(' ')} Z`} fill={cloth} stroke={C.madder} strokeWidth={3} />
      <rect x={84} y={736} width={22} height={600} fill={post} />
      <rect x={974} y={736} width={22} height={600} fill={post} />
      {sages && [80, 195, 310, 425, 655, 770, 885, 1000].map((x) => (
        <SageSil key={x} x={x} y={1260} h={440} fill={sageFill} rim={sageRim} />
      ))}
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={p.groundTop} /><stop offset="100%" stopColor={p.groundBot} /></linearGradient>
      </defs>
      <rect x={0} y={1330} width={W} height={H - 1330} fill={`url(#${gid})`} />
      {[1400, 1480, 1580, 1700, 1850].map((y, i) => <path key={i} d={`M0,${y} L${W},${y}`} stroke={p.groundBot} strokeWidth={2 + i * 0.6} opacity={0.35} />)}
      {/* the crack: earth showing along the seam after the floor opens */}
      {open > 0 && (
        <g>
          <path d={`M${SX - 2 - 6 * open},1600 L${SX + 2 + 6 * open},1600 L${SX + 40 + 110 * open},1920 L${SX - 40 - 110 * open},1920 Z`} fill="#4E3420" opacity={Math.min(1, open * 1.5)} />
          <Glow x={SX} y={1700} r={300} color="#A9C27A" o={0.5 * open} />
        </g>
      )}
      {/* the gold seam, bottom edge to Sita's feet */}
      <path d={`M${SX},1920 L${SX},1600`} stroke={C.goldS} strokeWidth={9} strokeLinecap="round" opacity={0.7} />
      <path d={`M${SX},1920 L${SX},1600`} stroke={C.gold} strokeWidth={5} strokeLinecap="round" />
      {seam > 0 && <Glow x={SX} y={1640} r={260} color="#FFE8AE" o={0.9 * seam} />}
    </g>
  );
};

// ---- video 31, line 9: the sabha floor from above (a plan view). Stone slabs, the gold seam down the middle.
export const SabhaPlan: React.FC = () => {
  const p = usePal();
  return (
    <g>
      <rect x={0} y={0} width={W} height={H} fill={p.stone} />
      {Array.from({length: 7}, (_, i) => <path key={`h${i}`} d={`M0,${260 + i * 230} L${W},${260 + i * 230}`} stroke={p.stoneShade} strokeWidth={3} opacity={0.7} />)}
      {Array.from({length: 4}, (_, i) => <path key={`v${i}`} d={`M${i * 300 + 60},0 L${i * 300 + 60},${H}`} stroke={p.stoneShade} strokeWidth={3} opacity={0.5} />)}
      <path d={`M${SABHA_SEAM_X},0 L${SABHA_SEAM_X},${H}`} stroke={C.goldS} strokeWidth={11} opacity={0.7} />
      <path d={`M${SABHA_SEAM_X},0 L${SABHA_SEAM_X},${H}`} stroke={C.gold} strokeWidth={6} />
    </g>
  );
};

export {Balustrade, Chhatri, Dome, Flag, Boulder, Mat, Soldier, lighten};
