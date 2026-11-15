import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {SoftPuppet, Mood, PoseName, Kind} from './SoftPuppet';
import {VIB, HAN, JAM, RAV, RAM, LAK, IND, SUGV, ANGV, SHARV, MAINV, COMP1, COMP2, COMP3, COMP4, MINISTER, YOUNG, SITAV} from '../stage/vib-cast';

// Debug only (stills): character lineup of the Vibhishana film. Frame N of the composition = sheet N (0, 1, 2).
// Use: npx remotion still VibCast ../out/vib-stills/characters.png --frame=0
type Spec = {sk: string; sc?: string; kavach?: boolean};
type Fig = {mood: Mood; pose?: PoseName; sil?: boolean; tear?: boolean; head?: number; look?: number};
type Entry = {name: string; note: string; who: Spec; figs: [Fig, Fig]; kavach?: boolean};

const SHEETS: Entry[][] = [
  [
    {name: 'VIBHISHANA', note: 'Ravana\'s younger brother. White cloth, beard, crown.', who: VIB, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'sad', pose: 'namaste', tear: true}]},
    {name: 'RAMA', note: 'Blue skin, yellow cloth, crown, bow. Calm, steady.', who: RAM, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'wonder', pose: 'open'}]},
    {name: 'LAKSHMANA', note: 'Saffron cloth, hair bun, bow. Rama\'s brother.', who: LAK, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'angry', pose: 'guard'}]},
    {name: 'HANUMAN', note: 'Vanara, red cloth, mace, tail. Voices the honest doubt.', who: HAN, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'wonder', pose: 'heart'}]},
    {name: 'RAVANA', note: 'Plum cloth, crown with crests. Mostly a silhouette.', who: RAV, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'angry', pose: 'point'}]},
    {name: 'INDRAJIT (ADULT)', note: 'Ravana\'s son. Gold kavach and earrings. Ch08 and ch09.', who: IND, kavach: true, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'angry', pose: 'fists'}]},
  ],
  [
    {name: 'SUGRIVA', note: 'Vanara king. Blue cloth, no mace (hanu head).', who: SUGV, figs: [{mood: 'angry', pose: 'point'}, {mood: 'wonder', pose: 'rest'}]},
    {name: 'ANGADA', note: 'Vanara. Purple cloth, arms crossed in the council.', who: ANGV, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'angry', pose: 'fists'}]},
    {name: 'JAMBAVAN', note: 'Old bear king. Grey cloth, white beard, staff.', who: JAM, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'sad', pose: 'rest'}]},
    {name: 'SHARABHA', note: 'Vanara counsellor. Green cloth, same head as Hanuman.', who: SHARV, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'sad', pose: 'rest', head: -6}]},
    {name: 'MAINDA', note: 'Vanara counsellor. Brown cloth, leans toward the others.', who: MAINV, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'angry', pose: 'rest', head: 6}]},
    {name: 'SITA (SILHOUETTE ONLY)', note: 'Only a dark shape in the grove (v16). Lit face for judging.', who: SITAV, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'calm', pose: 'rest', sil: true}]},
  ],
  [
    {name: 'COMPANION 1', note: 'One of the four who rise with him. Maroon cloth.', who: COMP1, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'smile', pose: 'rest'}]},
    {name: 'COMPANION 2', note: 'Ochre cloth.', who: COMP2, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'smile', pose: 'rest'}]},
    {name: 'COMPANION 3', note: 'Teal cloth (Lakshmana head).', who: COMP3, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'smile', pose: 'rest'}]},
    {name: 'COMPANION 4', note: 'Grey cloth (Lakshmana head).', who: COMP4, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'smile', pose: 'rest'}]},
    {name: 'MINISTER / PRIEST / PEOPLE', note: 'Silhouettes in the film (no crown, no weapon). Lit face for judging.', who: MINISTER, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'calm', pose: 'rest', sil: true}]},
    {name: 'YOUNG DINER (MIRROR)', note: 'The viewer\'s double at the family table. Looks at the camera.', who: YOUNG, figs: [{mood: 'calm', pose: 'rest'}, {mood: 'sad', pose: 'rest'}]},
  ],
];

const FW = 270, FH = 382;   // one figure box on screen; the world window is 460 x 650 (waist up)
const Figure: React.FC<{who: Spec; fig: Fig; x: number; y: number; f: number; seed: number; kavach?: boolean}> = ({who, fig, x, y, f, seed}) => {
  const kind = (who.sk === 'indra' && who.kavach === false ? 'indy' : who.sk) as Kind;   // same rule as SoftShot: young Indrajit = no kavach
  const base = ({laks: 1, ram: 1, sita: 0.9, indra: 1, indy: 1, hanu: 1.05, vib: 0.95, ravan: 1.05, brahma: 0.95, jamb: 0.9} as Record<string, number>)[kind] ?? 1;
  const id = `vc${seed}`;
  return (
    <svg x={x} y={y} width={FW} height={FH} viewBox="-230 -940 460 650">
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9b0e0" /><stop offset="1" stopColor="#f6d6c0" /></linearGradient></defs>
      <rect x={-230} y={-940} width={460} height={650} fill={fig.sil ? '#f2e6d0' : `url(#${id})`} />
      <SoftPuppet kind={kind} x={0} y={0} s={1 / base} dir={1} pose={fig.pose ?? 'rest'} mood={fig.mood} open tear={fig.tear} head={fig.head ?? 0} cloth={who.sc} sil={fig.sil} f={f + 18} seed={seed} />
    </svg>
  );
};

export const VibCast: React.FC = () => {
  const page = useCurrentFrame();
  const sheet = SHEETS[Math.min(SHEETS.length - 1, page)];
  const f = 40;
  return (
    <AbsoluteFill style={{background: '#1c1430'}}>
      <div style={{position: 'absolute', left: 40, top: 14, font: '800 34px Georgia, serif', color: '#ffd98a', letterSpacing: 3}}>VIBHISHANA FILM: CAST, SHEET {page + 1} OF {SHEETS.length}  (soft style, calm + one more mood)</div>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        {sheet.map((e, i) => {
          const bx = 20 + (i % 3) * 630, by = 70 + Math.floor(i / 3) * 500;
          return (
            <g key={e.name}>
              <rect x={bx} y={by} width={610} height={480} rx={22} fill="#2e2248" />
              <Figure who={e.who} fig={e.figs[0]} x={bx + 25} y={by + 12} f={f} seed={i * 2 + 1 + page * 10} />
              <Figure who={e.who} fig={e.figs[1]} x={bx + 315} y={by + 12} f={f + 30} seed={i * 2 + 2 + page * 10} />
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
