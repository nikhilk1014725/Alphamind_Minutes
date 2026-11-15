import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {mixHex} from './Fx';
import {CornerOrnament} from './Decor';

// Shloka card (owner, 2026-11-15): a chanted verse shown in a clean band at the TOP of the frame, above the video (never over a puppet or face).
// Band: reference line, the Devanagari words in gold with a small English gloss under each, the current word lit while it is chanted,
// a dotted ornament border with lotus corners. The English meaning is a subtitle line at the bottom (same place as the film subtitle).
// While a shot has `shloka`, SoftShotView scales the scene to SHLOKA_SCALE and anchors it at the bottom so the band is empty.
// Opt-in: a shot with no `shloka` field draws exactly as before.
export type ShlokaWord = {w: string; gloss: string};
export type ShlokaCfg = {
  ref: string;                 // e.g. 'RUDRASHTAKAM 1 - RAMCHARITMANAS, UTTARA KANDA'
  words: ShlokaWord[];         // the line, one entry per word, with its English gloss
  meaning: string;             // the whole line in English (subtitle line at the bottom)
  start?: number;              // local seconds (inside the shot) when the first word is chanted (default 0.9)
  end?: number;                // local seconds when the last word ends (default: shot length - 0.9)
  times?: number[];            // optional start second of each word; overrides start/end spacing
  size?: number;               // multiplier for the Devanagari size (default 1)
  rows?: number;               // number of word rows (default: 1 on 16:9, 2 on 9:16); words are split evenly
  ornament?: boolean;          // dotted border and lotus corners (default true)
};

// Scene scale while a shloka is shown: film 16:9 leaves the top 24 percent free, Short 9:16 the top 22 percent (the top 120 px is app UI).
export const SHLOKA_SCALE = {film: 0.76, short: 0.78};
export const shlokaScale = (width: number, height: number) => (height > width ? SHLOKA_SCALE.short : SHLOKA_SCALE.film);

const DEVA = "'Kohinoor Devanagari', 'Devanagari MT', 'Devanagari Sangam MN', 'Noto Serif Devanagari', serif";
const GOLD = '#f2c23a', GOLD_DIM = '#a8802a', HOT = '#fff1c4', TEAL = '#5fe0d0', CREAM = '#f4e6c8';
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

export const ShlokaCard: React.FC<{cfg: ShlokaCfg; t: number; T: number}> = ({cfg, t, T}) => {
  const {width, height} = useVideoConfig();
  const short = height > width;
  const n = cfg.words.length;
  const band = height * (1 - shlokaScale(width, height));
  const start = cfg.start ?? 0.9, end = cfg.end ?? Math.max(start + 1, T - 0.9);
  // word windows: explicit times, or time shared by word length (a long word is chanted longer)
  const ws: number[] = [], we: number[] = [];
  if (cfg.times && cfg.times.length === n) {
    cfg.times.forEach((s, i) => { ws.push(s); we.push(i + 1 < n ? cfg.times![i + 1] : end); });
  } else {
    const wt = cfg.words.map((x) => x.w.length + 2), tot = wt.reduce((a, b) => a + b, 0);
    let acc = 0;
    wt.forEach((x) => { ws.push(start + ((end - start) * acc) / tot); acc += x; we.push(start + ((end - start) * acc) / tot); });
  }
  // split the words into balanced rows (by letter count)
  const total = cfg.words.reduce((a, x) => a + x.w.length, 0);
  const R = Math.max(1, Math.min(n, cfg.rows ?? (short ? Math.ceil(total / 26) : Math.ceil(total / 56))));
  const rowOf: number[] = [];
  { let acc = 0; cfg.words.forEach((x) => { rowOf.push(Math.min(R - 1, Math.floor(((acc + x.w.length / 2) / total) * R))); acc += x.w.length; }); }
  const fade = clamp(t / 0.55) * clamp((T - t) / 0.5);
  const dev = (short ? 50 : 54) * (cfg.size ?? 1), gl = short ? 24 : 24;
  const top = short ? 120 : 24, bottom = 18;          // the card lives between these inside the band
  const orn = cfg.ornament !== false;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity: fade}}>
      {/* band backdrop: dark at the top, fading out where the scene begins */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: band + 30, background: 'linear-gradient(to bottom, rgba(12,6,26,0.96) 0%, rgba(14,8,30,0.9) 70%, rgba(14,8,30,0) 100%)'}} />
      <div style={{position: 'absolute', left: short ? '4%' : '6%', right: short ? '4%' : '6%', top, height: band - top - bottom, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderRadius: 26, transform: `translateY(${(1 - fade) * -14}px)`}}>
        {orn && <>
          <div style={{position: 'absolute', inset: 0, borderRadius: 26, border: '3px dotted rgba(242,194,58,0.42)'}} />
          <div style={{position: 'absolute', inset: 9, borderRadius: 18, border: '1.5px solid rgba(242,194,58,0.2)'}} />
          <CornerOrnament size={42} alpha={0.65} style={{position: 'absolute', left: -4, top: -4}} />
          <CornerOrnament size={42} alpha={0.65} style={{position: 'absolute', right: -4, top: -4, transform: 'scaleX(-1)'}} />
          <CornerOrnament size={42} alpha={0.65} style={{position: 'absolute', left: -4, bottom: -4, transform: 'scaleY(-1)'}} />
          <CornerOrnament size={42} alpha={0.65} style={{position: 'absolute', right: -4, bottom: -4, transform: 'scale(-1, -1)'}} />
        </>}
        <div style={{font: `700 ${short ? 19 : 21}px/1.2 Georgia, serif`, letterSpacing: short ? 2.5 : 4.5, color: '#ffd98a', textTransform: 'uppercase', textAlign: 'center', marginBottom: short ? 6 : 8}}>{cfg.ref}</div>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: short ? 8 : 10}}>
          {Array.from({length: R}).map((_, r) => (
            <div key={r} style={{display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap: short ? 34 : 34}}>
              {cfg.words.map((x, i) => {
                if (rowOf[i] !== r) return null;
                const on = clamp((t - ws[i]) / 0.16);                      // 0 = not yet chanted, 1 = chanted
                const hot = on * (1 - clamp((t - we[i]) / 0.35));          // 1 while this word is being chanted
                const col = mixHex(mixHex(GOLD_DIM, GOLD, on), HOT, hot);
                const gcol = mixHex(mixHex('#9a8c78', CREAM, on), TEAL, hot);
                return (
                  <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `translateY(${-3 * hot}px) scale(${1 + 0.05 * hot})`}}>
                    <div style={{font: `600 ${dev}px/1.2 ${DEVA}`, color: col, textShadow: `0 0 ${(24 * hot).toFixed(1)}px rgba(255,200,90,${(0.75 * hot).toFixed(2)}), 0 2px 0 rgba(20,8,30,0.35)`, whiteSpace: 'nowrap'}}>{x.w}</div>
                    <div style={{font: `600 ${gl}px/1.15 Georgia, serif`, color: gcol, marginTop: 2, whiteSpace: 'nowrap', letterSpacing: 0.3}}>{x.gloss}</div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      {/* English meaning: a subtitle line at the bottom (same place and look as the film subtitle; bottom 260 px stays clear on a Short) */}
      {cfg.meaning ? <div style={{position: 'absolute', left: '8%', right: '8%', bottom: short ? 260 : 54, textAlign: 'center'}}>
        <span style={{font: `600 ${short ? 42 : 38}px/1.25 Georgia, serif`, color: '#fff', background: 'rgba(40,20,60,0.42)', padding: '8px 24px', borderRadius: 20}}>{cfg.meaning}</span>
      </div> : null}
    </AbsoluteFill>
  );
};
