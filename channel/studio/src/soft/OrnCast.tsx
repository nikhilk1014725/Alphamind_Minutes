import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {SoftPuppet, Mood, PoseName, Kind} from './SoftPuppet';
import {OrnSpec} from './Ornate';
import {BRA} from '../stage/ramcast';
import {SoftShotView} from './SoftShot';
import {ShotDef} from '../stage/shots';
import {VIB, HAN, JAM, RAV, RAM, LAK, IND, SUGV, ANGV, SHARV, MAINV, COMP1, COMP2, COMP3, COMP4, MINISTER, YOUNG, SITAV} from '../stage/vib-cast';

// Debug only (stills): ORNATE skin lineup of the Vibhishana film cast. Frame N = sheet N (0, 1, 2). Same layout as VibCast.
// Use: npx remotion still OrnCast ../out/vib-stills/ornate-cast-1.png --frame=0
type Spec = {sk: string; sc?: string; kavach?: boolean};
type Fig = {mood: Mood; pose?: PoseName; sil?: boolean; tear?: boolean; head?: number; look?: number};
type Entry = {name: string; note: string; who: Spec; figs: [Fig, Fig]; kavach?: boolean; orn: OrnSpec};

const SHEETS: Entry[][] = [
  [
    {name: 'VIBHISHANA', note: 'White cloth, gold lotus border, maroon shawl, beads.', orn: 'vibhishana', who: VIB, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'sad', pose: 'namaste', tear: true}]},
    {name: 'RAMA', note: 'Blue skin, lotus-border dhoti, jewelled crown, halo, bow.', orn: 'rama', who: RAM, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'wonder', pose: 'open'}]},
    {name: 'LAKSHMANA', note: 'Saffron sash, quiver, jewelled bun.', orn: 'lakshmana', who: LAK, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'angry', pose: 'guard'}]},
    {name: 'HANUMAN', note: 'Red cloth, jewelled mace, armlets, dotted tail.', orn: 'hanuman', who: HAN, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'wonder', pose: 'heart'}]},
    {name: 'RAVANA', note: 'Plum cloth, ten crests, heavy jewels.', orn: 'ravana', who: RAV, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'angry', pose: 'point'}]},
    {name: 'INDRAJIT (ADULT)', note: 'Gold kavach with lotus plates, shoulder plates.', orn: 'indrajit', who: IND, kavach: true, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'angry', pose: 'fists'}]},
  ],
  [
    {name: 'SUGRIVA', note: 'Vanara king. Blue cloth, paisley border, crown.', orn: 'sugriva', who: SUGV, figs: [{mood: 'angry', pose: 'point'}, {mood: 'wonder', pose: 'rest'}]},
    {name: 'ANGADA', note: 'Purple cloth, zigzag border, heavy armlets.', orn: 'angada', who: ANGV, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'angry', pose: 'fists'}]},
    {name: 'JAMBAVAN', note: 'Grey cloth, beads, staff.', orn: 'jambavan', who: JAM, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'sad', pose: 'rest'}]},
    {name: 'SHARABHA', note: 'Green cloth, dotted border.', orn: 'sharabha', who: SHARV, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'sad', pose: 'rest', head: -6}]},
    {name: 'MAINDA', note: 'Brown cloth, paisley border.', orn: 'mainda', who: MAINV, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'angry', pose: 'rest', head: 6}]},
    {name: 'BRAHMA', note: 'Cream cloth, lotus halo, tall crown, beads.', orn: 'brahma', who: BRA, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'smile', pose: 'open'}]},
  ],
  [
    {name: 'COMPANION 1', note: 'Maroon cloth, zigzag border.', orn: 'comp1', who: COMP1, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'smile', pose: 'rest'}]},
    {name: 'COMPANION 2', note: 'Ochre cloth, dotted border.', orn: 'comp2', who: COMP2, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'smile', pose: 'rest'}]},
    {name: 'COMPANION 3', note: 'Teal cloth, lotus border.', orn: 'comp3', who: COMP3, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'smile', pose: 'rest'}]},
    {name: 'COMPANION 4', note: 'Grey cloth, paisley border.', orn: 'comp4', who: COMP4, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'smile', pose: 'rest'}]},
    {name: 'MINISTER / PRIEST', note: 'Purple cloth, shawl.', orn: 'minister', who: MINISTER, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'worry', pose: 'plead'}]},
    {name: 'SITA', note: 'Not in this film (silhouette only). Shown to test the woman rig.', orn: 'sita', who: SITAV, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'sad', pose: 'rest', tear: true}]},
  ],
];

const FW = 270, FH = 382;   // one figure box on screen; the world window is 460 x 650 (waist up)
const Figure: React.FC<{who: Spec; fig: Fig; x: number; y: number; f: number; seed: number; kavach?: boolean; orn: OrnSpec}> = ({who, fig, x, y, f, seed, orn}) => {
  const kind = (who.sk === 'indra' && who.kavach === false ? 'indy' : who.sk) as Kind;   // same rule as SoftShot: young Indrajit = no kavach
  const base = ({laks: 1, ram: 1, sita: 0.9, indra: 1, indy: 1, hanu: 1.05, vib: 0.95, ravan: 1.05, brahma: 0.95, jamb: 0.9} as Record<string, number>)[kind] ?? 1;
  const id = `vc${seed}`;
  return (
    <svg x={x} y={y} width={FW} height={FH} viewBox="-230 -940 460 650">
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24161e" /><stop offset="1" stopColor="#4a2a28" /></linearGradient></defs>
      <rect x={-230} y={-940} width={460} height={650} fill={fig.sil ? '#f2e6d0' : `url(#${id})`} />
      <SoftPuppet kind={kind} x={0} y={0} s={1 / base} dir={1} pose={fig.pose ?? 'rest'} mood={fig.mood} open tear={fig.tear} head={fig.head ?? 0} cloth={who.sc} sil={fig.sil} orn={orn} f={f + 18} seed={seed} />
    </svg>
  );
};

const FULL: {e: Entry; fig: Fig}[] = [0, 1, 2, 3, 4, 5].map((i) => ({e: SHEETS[0][i], fig: {mood: 'calm' as Mood, pose: 'rest' as PoseName}}));
// Frame 4 = real-shot path check: SoftShotView with `orn` on the PSpec (set, camera, scale as in the film).
const SHOT: ShotDef = {
  id: 'ORN', t0: 0, set: 'sab', nite: 0.35, cam: [{x: 960, y: 600, zoom: 1.05}, {x: 960, y: 600, zoom: 1.05}],
  puppets: [
    {id: 'a', ...VIB, x: 560, y: 960, scale: 0.95, pose: 'namaste', mood: 'sad', orn: 'vibhishana'},
    {id: 'b', ...RAM, x: 1000, y: 960, scale: 1, pose: 'rest', mood: 'calm', orn: true},
    {id: 'c', ...LAK, x: 1380, y: 960, scale: 1, pose: 'guard', mood: 'angry', orn: true, flip: true},
    {id: 'd', ...HAN, x: 1740, y: 980, scale: 0.95, pose: 'heart', mood: 'wonder', orn: true, flip: true},
  ],
};
export const OrnCast: React.FC = () => {
  const page = useCurrentFrame();
  if (page >= 4) return <SoftShotView shot={SHOT} dur={90} />;
  if (page === 3) {   // frame 3 = full-body check (cloth border, apron, anklets)
    return (
      <AbsoluteFill style={{background: '#1a1016'}}>
        <div style={{position: 'absolute', left: 40, top: 14, font: '800 34px Georgia, serif', color: '#ffd98a', letterSpacing: 3}}>ORNATE CAST: FULL BODY (cloth border, apron, anklets)</div>
        <svg width={1920} height={1080} viewBox="0 0 1920 1080">
          {FULL.map(({e, fig}, i) => (
            <g key={e.name}>
              <svg x={20 + i * 313} y={70} width={306} height={940} viewBox="-208 -950 416 1280"><rect x={-208} y={-950} width={416} height={1280} fill="#33202a" /><SoftPuppet kind={(e.who.sk === 'indra' && e.who.kavach === false ? 'indy' : e.who.sk) as Kind} x={0} y={0} s={0.8} dir={1} pose="rest" mood={fig.mood} open cloth={e.who.sc} orn={e.orn} f={58} seed={i + 1} /></svg>
              <text x={20 + i * 313 + 153} y={1045} fontSize={26} fontWeight={800} fill="#ffd98a" textAnchor="middle" fontFamily="Georgia, serif">{e.name.split(' ')[0]}</text>
            </g>
          ))}
        </svg>
      </AbsoluteFill>
    );
  }
  const sheet = SHEETS[Math.min(SHEETS.length - 1, page)];
  const f = 40;
  return (
    <AbsoluteFill style={{background: '#1a1016'}}>
      <div style={{position: 'absolute', left: 40, top: 14, font: '800 34px Georgia, serif', color: '#ffd98a', letterSpacing: 3}}>VIBHISHANA FILM: ORNATE CAST, SHEET {page + 1} OF {SHEETS.length}  (opt-in orn skin)</div>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        {sheet.map((e, i) => {
          const bx = 20 + (i % 3) * 630, by = 70 + Math.floor(i / 3) * 500;
          return (
            <g key={e.name}>
              <rect x={bx} y={by} width={610} height={480} rx={22} fill="#2c1a22" />
              <Figure who={e.who} fig={e.figs[0]} orn={e.orn} x={bx + 25} y={by + 12} f={f} seed={i * 2 + 1 + page * 10} />
              <Figure who={e.who} fig={e.figs[1]} orn={e.orn} x={bx + 315} y={by + 12} f={f + 30} seed={i * 2 + 2 + page * 10} />
              <text x={bx + 160} y={by + 408} fontSize={22} fill="#cfc2e8" textAnchor="middle" fontFamily="monospace">{e.figs[0].mood}{e.figs[0].sil ? ' (silhouette)' : ''}</text>
              <text x={bx + 450} y={by + 408} fontSize={22} fill="#cfc2e8" textAnchor="middle" fontFamily="monospace">{e.figs[1].mood}{e.figs[1].sil ? ' (silhouette)' : ''}</text>
              <text x={bx + 305} y={by + 442} fontSize={30} fontWeight={800} fill="#ffd98a" textAnchor="middle" fontFamily="Georgia, serif" letterSpacing={2}>{e.name}</text>
              <text x={bx + 305} y={by + 468} fontSize={16} fill="#b4a6d8" textAnchor="middle" fontFamily="sans-serif">{e.note}</text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
