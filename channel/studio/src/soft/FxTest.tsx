import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {SoftShotView} from './SoftShot';
import {ShotDef} from '../stage/shots';
import {INDRA3_SHOTS} from '../stage/indrajit3';
import {SHORT1_SHOTS} from '../stage/indra3-shorts';
import {Subtitle} from '../stage/Film';
import type {FxConfig, DecorName} from './Fx';
import type {ShlokaCfg} from './ShlokaCard';

// Debug only (studio / stills): effects test frames. Not used by any film. Frame N of the composition = N frames into the shot.
// Use: npx remotion still FxTestFilm out.png --frame=100 --props='{"what":"fx"}'   (what = fx | shloka | plain)
// Rudrashtakam 1, split into 8 chanting words so each gets one of the 8 glosses (namami + isham + ishana are joined by sandhi in print).
export const RUDRASHTAKAM_1: ShlokaCfg = {
  ref: 'Rudrashtakam 1 - Ramcharitmanas, Uttara Kanda',
  words: [
    {w: 'नमामी', gloss: 'I bow'}, {w: 'ईशम्', gloss: 'to the Lord'}, {w: 'ईशान', gloss: 'the Ruler'}, {w: 'निर्वाणरूपं', gloss: 'whose form is freedom'},
    {w: 'विभुं', gloss: 'all-pervading'}, {w: 'व्यापकं', gloss: 'in everything'}, {w: 'ब्रह्म', gloss: 'Brahman'}, {w: 'वेदस्वरूपं', gloss: 'the Veda itself'},
  ],
  meaning: 'I bow to the Lord, the Ruler, whose form is freedom, all-pervading, in everything, Brahman, the Veda itself.',
  start: 0.5, end: 6.5,
};

const ALL: DecorName[] = ['arches', 'pillars', 'toran', 'diyas', 'rangoli', 'bells', 'smoke', 'frame', 'lotus', 'feather'];
const FILM_FX: FxConfig = {glow: true, clouds: true, embers: true, vignette: 0.55, grain: 0.5, decor: ['arches', 'pillars', 'toran', 'diyas', 'rangoli', 'smoke', 'frame']};
const SHORT_FX: FxConfig = {glow: true, clouds: {layers: 2}, embers: {n: 26}, vignette: 0.55, grain: 0.5, decor: ['pillars', 'toran', 'bells', 'diyas', 'rangoli', 'smoke', 'frame', 'feather']};

const find = (list: ShotDef[], id: string) => list.find((s) => s.id === id) as ShotDef;

export const FxTest: React.FC<{what: 'fx' | 'all' | 'shloka' | 'plain'; format: 'film' | 'short'; shot: string; hl?: string[]}> = ({what, format, shot, hl}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const base = find(format === 'film' ? INDRA3_SHOTS : SHORT1_SHOTS, shot);
  const fx0 = format === 'film' ? FILM_FX : SHORT_FX;
  const fx: FxConfig = what === 'all' ? {...fx0, stars: true, decor: ALL} : fx0;
  const s: ShotDef = what === 'plain' ? base : what === 'shloka' ? {...base, fx, shloka: RUDRASHTAKAM_1} : {...base, fx};
  void fps;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <SoftShotView shot={s} dur={420} />
      {what !== 'shloka' && <Subtitle text="Lakshman looked at him, and the ground itself went quiet." format={format} soft hl={hl} />}
      <div style={{position: 'absolute', left: 6, top: 6, font: '700 18px monospace', color: '#0f0', background: 'rgba(0,0,0,0.5)', padding: '1px 5px'}}>{shot} f{f}</div>
    </AbsoluteFill>
  );
};
