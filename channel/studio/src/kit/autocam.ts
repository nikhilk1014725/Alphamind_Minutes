// Automatic camera for any finished Short: pick a style, get keys from the timeline.
//   push  - one slow push-in across the whole video (calm, safe)
//   punch - a quick punch-in on every line start that settles (energetic)
//   drift - constant gentle sway (handheld feel)
// All styles stay at zoom >= 1.02 so the frame edge never shows.
import type {CamKey} from './camera';

export type AutoCamStyle = 'push' | 'punch' | 'drift';
type L = {start: number; end: number; next: number};

export const autoCamera = (lines: L[], total: number, style: AutoCamStyle): CamKey[] => {
  if (style === 'push') return [{t: 0, zoom: 1.02}, {t: total, zoom: 1.1, ease: 'inout'}];
  if (style === 'drift') {
    const keys: CamKey[] = [];
    for (let t = 0, i = 0; t <= total + 2.5; t += 2.5, i++) {
      keys.push({t, zoom: 1.045, x: i % 2 ? 12 : -12, y: i % 2 ? -5 : 5, ease: 'inout'});
    }
    return keys;
  }
  // punch
  const keys: CamKey[] = [{t: 0, zoom: 1.02}];
  lines.forEach((l, i) => {
    const base = i % 2 ? 1.04 : 1.02;
    const t = Math.max(l.start - 0.05, (keys[keys.length - 1]?.t ?? 0) + 0.05);
    const nextT = i + 1 < lines.length ? lines[i + 1].start - 0.1 : total;
    keys.push({t, zoom: base + 0.05, ease: 'out'});
    if (t + 0.5 < nextT - 0.05) keys.push({t: t + 0.5, zoom: base + 0.02, ease: 'out'});
    if (nextT - 0.05 > (keys[keys.length - 1].t + 0.05)) keys.push({t: nextT - 0.05, zoom: base + 0.035, ease: 'linear'});
  });
  return keys;
};
