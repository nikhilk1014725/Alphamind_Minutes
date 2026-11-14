import React from 'react';
import {ShotDef, PSpec} from './shots';
export {IND, INDY, LAK, RAM, VIB, HAN, JAM, RAV, SIT, BRA, INDRA} from './ramcast';
import {LAK} from './ramcast';

// Shared helpers for the Indrajit film v3 shot files (soft style).
export const Black: React.FC<{a: number}> = ({a}) => <div style={{position: 'absolute', inset: 0, background: '#000', opacity: a}} />;
export const Flash: React.FC<{a: number}> = ({a}) => <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: a}} />;
export const Over: React.FC<{k: number}> = ({k}) => k <= 0 ? null : (
  <div style={{position: 'absolute', left: 90, bottom: 150, opacity: k}}>
    <div style={{font: '800 78px/1.1 sans-serif', color: '#fff', textShadow: '0 4px 0 rgba(40,20,60,0.7), 0 0 30px rgba(255,190,90,0.6)'}}>अधूरी आहुति</div>
    <div style={{font: '700 34px Georgia, serif', color: '#ffd98a', letterSpacing: 6, textShadow: '0 3px 0 rgba(40,20,60,0.7)'}}>UNFINISHED FIRE</div>
  </div>
);
export const YOUTH = {...LAK, sc: '#f2f0ea'};
export type Cam = {x: number; y: number; zoom: number};
export const CLOSE: [Cam, Cam] = [{x: 960, y: 520, zoom: 3.2}, {x: 960, y: 520, zoom: 3.7}];
export const FRAME_L40: [Cam, Cam] = [{x: 960, y: 520, zoom: 3.3}, {x: 960, y: 520, zoom: 3.8}];
// Close-up shot builder: one face, centred.
export const cu = (id: string, at: string, who: Omit<PSpec, 'id' | 'x' | 'y'>, o: Partial<ShotDef> = {}): ShotDef => ({
  id, at, t0: 0, set: 'akh', g: 6, nite: 2,
  puppets: [{id: 'p', x: 960, y: 1040, scale: 1.2, ...who} as PSpec],
  cam: CLOSE, ...o,
});
export const ext = (fn: ShotDef['extra']) => fn;
