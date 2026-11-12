import React from 'react';
import {C} from './theme';
import {ShotDef} from './shots';

// Karna film (M04): shot data from channel/scripts/drafts/film-m04-karna/visual-plan.md. Times = voice seconds (timeline.json).
// Built so far: chapter 4 (S14 to S19). Fallback recipes only (plain shapes) until CAST, FACE, PROPS, BOW assets exist.
export const TITLES = [
  {hi: 'दरवाज़े पर गूँज', en: 'The Roar at the Gate'}, {hi: 'जन्म के साथ कवच', en: 'Born in Armour'},
  {hi: 'रंगभूमि की तैयारी', en: 'Building the Arena'}, {hi: 'शिष्य और होड़', en: 'Pupils and Rivals'},
  {hi: 'राजकुमार मैदान में', en: 'The Princes Take the Field'}, {hi: 'अर्जुन की बारी', en: "Arjuna's Turn"},
  {hi: 'द्वार से आया पर्वत', en: 'A Mountain Walks In'}, {hi: 'अर्जुन के बराबर', en: 'Matching Arjuna'},
  {hi: 'दो भाई, आमने-सामने', en: 'Two Brothers Face to Face'}, {hi: 'वह सवाल', en: 'The Question'},
  {hi: 'दुर्योधन का फ़ैसला', en: "Duryodhan's Decision"}, {hi: 'मित्रता का वचन', en: 'A Promise of Friendship'},
  {hi: 'ताना और जवाब', en: 'The Taunt and the Answer'}, {hi: 'सूरज ढला, सवाल रह गया', en: 'The Sun Sets, the Question Stays'},
];

// Cast (fallback: colour and scale only). Karna is the tallest, cream, no beard; Arjuna shorter, saffron, teal band.
const ARJ = {kind: 'warrior' as const, cloth: C.saffron, accent: C.teal, hair: 'bun' as const, stache: true, brow: 1};
const KAR = {kind: 'warrior' as const, cloth: C.cream, accent: C.velvetLit, hair: 'long' as const, stache: false, brow: 1.6, kundal: true, kavach: true, bowPos: 'shoulder' as const};
const DUR = {kind: 'king' as const, cloth: C.tealDeep, cloth2: C.gold, stache: true, brow: 1.3};
const DRO = {kind: 'sage' as const};

// Tree with the bird target on a high branch (PROPS fallback: plain shapes). (x, y) = foot of the trunk.
const Tree: React.FC<{x: number; y: number; birdGone?: number}> = ({x, y, birdGone = 0}) => (
  <g>
    <ellipse cx={x + 6} cy={y + 6} rx={150} ry={16} fill="#000" opacity={0.25} />
    <path d={`M${x - 58} ${y + 4} C${x - 30} ${y - 40} ${x - 30} ${y - 130} ${x - 26} ${y - 250} C${x - 24} ${y - 360} ${x - 16} ${y - 470} ${x - 10} ${y - 540} L${x + 18} ${y - 540} C${x + 24} ${y - 470} ${x + 34} ${y - 360} ${x + 38} ${y - 250} C${x + 40} ${y - 130} ${x + 44} ${y - 40} ${x + 70} ${y + 4} Z`} fill="#6a4630" stroke={C.ink} strokeWidth={3} />
    <path d={`M${x - 26} ${y - 60} C${x - 20} ${y - 200} ${x - 20} ${y - 330} ${x - 8} ${y - 520} M${x + 8} ${y - 40} C${x + 14} ${y - 200} ${x + 20} ${y - 330} ${x + 12} ${y - 520}`} fill="none" stroke="#3a2416" strokeWidth={2.5} opacity={0.55} />
    <path d={`M${x + 4} ${y - 430} C${x + 120} ${y - 460} ${x + 200} ${y - 500} ${x + 270} ${y - 556}`} fill="none" stroke="#6a4630" strokeWidth={18} strokeLinecap="round" />
    <path d={`M${x + 4} ${y - 430} C${x + 120} ${y - 460} ${x + 200} ${y - 500} ${x + 270} ${y - 556}`} fill="none" stroke={C.ink} strokeWidth={2} />
    <path d={`M${x - 6} ${y - 470} C${x - 90} ${y - 500} ${x - 150} ${y - 520} ${x - 200} ${y - 500}`} fill="none" stroke="#6a4630" strokeWidth={12} strokeLinecap="round" />
    {[[-70, -580, 120, '#3f6a38'], [30, -640, 140, '#4a7a40'], [150, -590, 108, '#3f6a38'], [-150, -520, 96, '#4a7a40'], [250, -540, 86, '#3a5e32'], [-10, -560, 100, '#52863f']].map(([dx, dy, r, col], i) => (
      <g key={i}><circle cx={x + (dx as number)} cy={y + (dy as number)} r={r as number} fill={col as string} stroke={C.ink} strokeWidth={3} /><circle cx={x + (dx as number) - 22} cy={y + (dy as number) - 26} r={(r as number) * 0.5} fill="#7aa850" opacity={0.35} /></g>
    ))}
    {[[-40, -500], [60, -520], [160, -480], [-110, -470], [210, -500]].map(([dx, dy], i) => <path key={i} d={`M${x + dx} ${y + dy} q8 -14 16 0 q-8 10 -16 0 Z`} fill="#8ab860" opacity={0.7} />)}
    {birdGone < 1 && (
      <g transform={`translate(${x + 270} ${y - 592})`}>
        <path d="M-30 6 L-52 22 L-34 18 L-46 34 L-22 20 Z" fill="#a8781f" stroke={C.ink} strokeWidth={2.5} />
        <ellipse cx={0} cy={0} rx={30} ry={19} fill="#d9b04e" stroke={C.ink} strokeWidth={3} />
        <path d="M-12 -2 Q-2 -22 18 -8 Q6 6 -12 -2 Z" fill="#b8892f" stroke={C.ink} strokeWidth={2.5} />
        <circle cx={26} cy={-20} r={13} fill="#d9b04e" stroke={C.ink} strokeWidth={3} />
        <path d="M36 -20 L52 -15 L36 -11 Z" fill={C.velvetLit} stroke={C.ink} strokeWidth={2} /><circle cx={29} cy={-23} r={3} fill={C.ink} />
        <path d="M-6 16 L-6 30 M8 16 L8 30" stroke={C.ink} strokeWidth={3} />
      </g>
    )}
  </g>
);

const ease = (a: number, b: number, t: number) => Math.max(0, Math.min(1, (t - a) / (b - a)));

import {SHOTS_A} from './karna-a';
import {SHOTS_B} from './karna-b';
import {SHOTS_C} from './karna-c';
export const KARNA_SHOTS: ShotDef[] = [
  ...SHOTS_A,
  ...SHOTS_B,
  ...SHOTS_C,
  // ---- chapter 4: Pupils and Rivals ----
  {
    id: 'S14', t0: 106.0, set: 'akh', g: 1,
    puppets: [
      {id: 'arj', ...ARJ, x: 880, y: 950, scale: 0.95, pose: 'guard', poseTo: 'rest', poseWin: [4, 6], mood: 'smile', watch: 'dro'},
      {id: 'kar', ...KAR, x: 1330, y: 905, scale: 1.1, flip: true, pose: 'folded', head: -4, mood: 'angry', watch: 'arj', beats: [3.5]},
      {id: 'dur', ...DUR, x: 1560, y: 870, scale: 0.86, flip: true, pose: 'rest', lean: 5, head: -5, mood: 'smirk', watch: 'arj', beats: [4.2, 8]},
      {id: 'dro', ...DRO, x: 520, y: 880, scale: 0.9, pose: 'point'},
    ],
    cam: [{x: 760, y: 560, zoom: 1.0}, {x: 1300, y: 560, zoom: 1.12}],
  },
  {
    noPole: true, id: 'S15', t0: 118.5, set: 'akh', g: 1,
    puppets: [{id: 'dro', ...DRO, x: 560, y: 940, scale: 0.98, pose: 'up', poseTo: 'point', poseWin: [5.5, 7], talk: [6.2, 9], mood: 'neutral', look: 0.6}],
    cam: [{x: 900, y: 760, zoom: 1.0}, {x: 1000, y: 470, zoom: 1.1}],
    extra: ({t}) => {
      const r = 150 * ease(10, 11, t);
      return (
        <g>
          <Tree x={1330} y={900} />
          {r > 4 && (
            <g transform="translate(900 470)">
              <circle r={r} fill="#f7e8c0" stroke={C.goldDeep} strokeWidth={8} opacity={0.96} />
              <g opacity={ease(10.4, 11.2, t)}>
                <circle cx={-50} cy={-30} r={22} fill="#3a5a30" stroke={C.ink} strokeWidth={3} /><rect x={-56} y={-10} width={12} height={36} fill="#5a3a24" />
                <rect x={8} y={-46} width={26} height={60} rx={10} fill="#d8c8a0" stroke={C.ink} strokeWidth={3} />
                {[-10, 4].map((dx) => <circle key={dx} cx={dx + 44} cy={30} r={11} fill={C.skin} stroke={C.ink} strokeWidth={3} />)}
                <ellipse cx={-4} cy={46} rx={16} ry={10} fill="#c9a24a" stroke={C.ink} strokeWidth={3} />
              </g>
            </g>
          )}
        </g>
      );
    },
  },
  {
    noPole: true, id: 'S16', t0: 132.7, set: 'akh', g: 1,
    puppets: [{id: 'arj', ...ARJ, x: 960, y: 1000, scale: 1.0, pose: 'draw', head: 2, mood: 'angry', look: 1, brow: 1.2}],
    cam: [{x: 960, y: 560, zoom: 3.4}, {x: 960, y: 520, zoom: 4.2}],
    extra: () => <Tree x={1330} y={900} />,
    overlay: ({t, T}) => {
      const r = 360 - 300 * ease(0.4, T - 0.2, t);
      return <path fillRule="evenodd" d={`M-400 -200 H2400 V1400 H-400 Z M${960 + r} 505 A${r} ${r} 0 1 0 ${960 - r} 505 A${r} ${r} 0 1 0 ${960 + r} 505 Z`} fill="#0d0710" opacity={0.78} />;
    },
  },
  {
    id: 'S17', t0: 136.8, set: 'akh', g: 1,
    puppets: [{id: 'dro', ...DRO, x: 960, y: 1010, scale: 1.05, pose: 'stiff', head: -3, mood: 'wonder', sweat: true}],
    cam: [{x: 960, y: 610, zoom: 1.9}, {x: 960, y: 600, zoom: 2.15}],
    extra: ({f}) => (
      <g stroke={C.goldPale} strokeWidth={4} strokeLinecap="round">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const a = (i / 8) * Math.PI * 2, rr = 70 + (f % 8) * 2;
          return <line key={i} x1={960 + Math.cos(a) * rr} y1={640 + Math.sin(a) * rr} x2={960 + Math.cos(a) * (rr + 22)} y2={640 + Math.sin(a) * (rr + 22)} opacity={0.8} />;
        })}
      </g>
    ),
  },
  {
    noPole: true, id: 'S18', t0: 139.0, set: 'akh', g: 1, ease: 'whip',
    puppets: [{id: 'arj', ...ARJ, x: 520, y: 940, scale: 0.95, flip: true, pose: 'draw', poseTo: 'rest', poseWin: [0.9, 1.3], mood: 'neutral', look: -1}],
    cam: [{x: 700, y: 640, zoom: 1.1}, {x: 1450, y: 600, zoom: 1.25}],
    extra: ({t}) => {
      const k = ease(0.9, 1.5, t), hit = ease(1.5, 2.2, t);
      return (
        <g>
          <Tree x={1650} y={900} birdGone={hit > 0 ? 1 : 0} />
          {k > 0 && k < 1 && <rect x={620 + k * 900} y={604} width={170} height={4} fill="#fff" opacity={0.9} />}
          {hit > 0 && [0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={1920 + Math.cos(i * 1.3) * hit * 90} cy={320 + Math.sin(i * 1.7) * hit * 60 - hit * 30} rx={6} ry={3} fill="#c9a24a" opacity={1 - hit} />)}
        </g>
      );
    },
  },
  {
    id: 'S19', t0: 142.4, set: 'akh', g: [1.4, 2],
    puppets: [
      {id: 'dro', ...DRO, x: 620, y: 930, scale: 0.95, pose: 'heart', mood: 'smile', watch: 'arj'},
      {id: 'arj', ...ARJ, x: 950, y: 965, scale: 0.95, pose: 'rest', head: -3, mood: 'smile', watch: 'dro', beats: [1.2]},
      {id: 'kar', ...KAR, x: 1480, y: 700, scale: 0.7, flip: true, pose: 'folded', glow: false, mood: 'sad', watch: 'arj'},
    ],
    cam: [{x: 900, y: 560, zoom: 1.0}, {x: 1250, y: 600, zoom: 1.22}],
  },
];
