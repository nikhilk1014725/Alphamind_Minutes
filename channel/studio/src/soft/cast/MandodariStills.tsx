import React from 'react';
import {Mandodari, MANDO_PAL, MandoPal, MandoMood} from './Mandodari.draft';

// Stills only. Sheet (2400x1500): row 1 outline (calm, sad, wonder), row 2 no outline (same moods).

const monoPal = (c: string): Partial<MandoPal> => {
  const o: Partial<MandoPal> = {};
  (Object.keys(MANDO_PAL) as (keyof MandoPal)[]).forEach((k) => { o[k] = c; });
  return o;
};

const Bg: React.FC<{w: number; h: number; top: string; mid: string; bottom: string; id: string}> = ({w, h, top, mid, bottom, id}) => (
  <defs>
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={top} />
      <stop offset="0.6" stopColor={mid} />
      <stop offset="1" stopColor={bottom} />
    </linearGradient>
  </defs>
);

export const MandoFront: React.FC = () => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{display: 'block'}}>
    <Bg w={1920} h={1080} top="#2b1b33" mid="#7a3a2a" bottom="#3a2216" id="mdFront" />
    <rect width={1920} height={1080} fill="url(#mdFront)" />
    <rect x={0} y={1010} width={1920} height={70} fill="#3a2216" />
    <Mandodari x={960} y={1010} s={1} pose="lament" mood="calm" />
  </svg>
);

const MandoSheetBase: React.FC<{outline: boolean}> = ({outline}) => {
  const moods: MandoMood[] = ['calm', 'sad', 'wonder'];
  const xs = [400, 1200, 2000];
  return (
    <svg width={2400} height={1500} viewBox="0 0 2400 1500" style={{display: 'block'}}>
      <Bg w={2400} h={1500} top="#2b1b33" mid="#7a3a2a" bottom="#3a2216" id={outline ? 'mdShOl' : 'mdShNo'} />
      <rect width={2400} height={1500} fill={outline ? 'url(#mdShOl)' : 'url(#mdShNo)'} />
      {[0, 1].map((row) => {
        const ground = row === 0 ? 640 : 1360;
        const label = row === 0 ? 'outline' : 'no outline';
        return (
          <g key={row}>
            <rect x={0} y={ground} width={2400} height={30} fill="#3a2216" />
            {moods.map((m, i) => (
              <g key={`${row}${m}`}>
                <text x={xs[i]} y={row === 0 ? 40 : 760} fill="#f1d49a" fontSize={34} textAnchor="middle" fontFamily="sans-serif">
                  {`${label} - ${m}`}
                </text>
                <Mandodari x={xs[i]} y={ground} s={0.6} pose="lament" mood={m} outline={row === 0} />
              </g>
            ))}
          </g>
        );
      })}
    </svg>
  );
};

export const MandoSheet: React.FC = () => <MandoSheetBase outline={true} />;
export const MandoSheetNoOutline: React.FC = () => <MandoSheetBase outline={false} />;

// About 250 px tall (s = 0.27, figure about 250 px).
export const MandoSmall: React.FC = () => (
  <svg width={400} height={300} viewBox="0 0 400 300" style={{display: 'block'}}>
    <rect width={400} height={300} fill="#3a2a2a" />
    <Mandodari x={200} y={285} s={0.27} pose="lament" mood="calm" />
  </svg>
);

// Solid silhouette, no outline, one colour.
export const MandoSilhouette: React.FC = () => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{display: 'block'}}>
    <rect width={1920} height={1080} fill="#E8DCC4" />
    <Mandodari x={960} y={1010} s={1} pose="lament" outline={false} pal={monoPal('#2E2418')} />
  </svg>
);
