import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Figure, PoseName, Mood} from './Figure';
import {CAST} from './Cast';
import {Defs} from './Set';
import {ThemeBackdrop, THEMES, ThemeId} from './Theme';

type Actor = {id: string; x: number; flip?: boolean; p?: PoseName; mood?: Mood};
const PANELS: {theme: ThemeId; actors: Actor[]}[] = [
  {theme: 'war', actors: [{id: 'rama', x: 140, p: 'bow', mood: 'angry'}, {id: 'ravana', x: 360, flip: true, p: 'angry', mood: 'angry'}]},
  {theme: 'love', actors: [{id: 'rama', x: 170, p: 'stand', mood: 'smile'}, {id: 'sita', x: 320, flip: true, p: 'stand', mood: 'smile'}]},
  {theme: 'talk', actors: [{id: 'vibhishana', x: 150, p: 'fold'}, {id: 'ravana', x: 350, flip: true, p: 'think'}]},
  {theme: 'divine', actors: [{id: 'vishnu', x: 240, p: 'bless', mood: 'smile'}]},
  {theme: 'grief', actors: [{id: 'mandodari', x: 240, p: 'fold', mood: 'sad'}]},
  {theme: 'forest', actors: [{id: 'lakshmana', x: 160, p: 'walk'}, {id: 'rama', x: 330, p: 'walk'}]},
  {theme: 'night', actors: [{id: 'hanuman', x: 240, p: 'point', mood: 'wonder'}]},
];

export const LeelaThemeSheet: React.FC = () => {
  const f = useCurrentFrame();
  const W = 480, H = 540;
  return (
    <AbsoluteFill style={{background: '#120a05'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <Defs />
        {PANELS.map((pn, i) => {
          const x0 = (i % 4) * W, y0 = Math.floor(i / 4) * H;
          return (
            <svg key={i} x={x0} y={y0} width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
              <ThemeBackdrop theme={pn.theme} t={f} w={W} h={H} groundY={H * 0.84} id={`p${i}`} />
              {pn.actors.map((a, k) => {
                const e = CAST[a.id];
                return <g key={k} filter="url(#lz-back)" transform={`translate(${a.x} ${H * 0.86}) scale(${a.flip ? -0.5 : 0.5} 0.5)`}><Figure c={e.c} p={a.p ?? e.p} t={f + k * 13} mood={a.mood ?? e.mood} strings={false} /></g>;
              })}
              <rect x={0} y={0} width={W} height={46} fill="#000" opacity={0.45} />
              <text x={14} y={31} fontFamily="Baskerville, Georgia, serif" fontSize={24} fill="#f6d68a">{THEMES[pn.theme].label}</text>
              <rect x={1} y={1} width={W - 2} height={H - 2} fill="none" stroke="#120a05" strokeWidth={4} />
            </svg>
          );
        })}
        <g transform="translate(1440 540)">
          <rect width={480} height={540} fill="#24140a" />
          <text x={240} y={200} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={40} fill="#f6d68a">Leela mood themes</text>
          <text x={240} y={260} textAnchor="middle" fontFamily="Shobhika, serif" fontSize={30} fill="#e8d3a0">कहानी के भाव से रंग</text>
          <text x={240} y={330} textAnchor="middle" fontFamily="Baskerville, Georgia, serif" fontSize={22} fill="#c9b48a">scene "theme" in the script picks one</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
