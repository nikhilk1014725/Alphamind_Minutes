// Time-of-day grade (GRADE asset). g = 0..6 (float ok): g0 cool morning, g1 day, g2 golden hour, g3 orange, g4 deep orange,
// g5 dusk with first lamps, g6 sunset to night. One value drives the sky, the sun disc and a screen tint.
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (c: number[]) => '#' + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
const mix = (a: string, b: string, k: number) => { const x = hex(a), y = hex(b); return toHex(x.map((v, i) => v + (y[i] - v) * k)); };

type Stop = {top: string; mid: string; bot: string; sunY: number; sun: string; hill: string; tint: [number, number, number, number]};
const STOPS: Stop[] = [
  {top: '#9fb4d8', mid: '#d9d4d0', bot: '#f3dcc0', sunY: 340, sun: '#fff6d8', hill: '#b6a59a', tint: [90, 110, 170, 0.14]},
  {top: '#f2b560', mid: '#f7d79a', bot: '#fbe9c0', sunY: 250, sun: '#fff3c4', hill: '#c9895a', tint: [255, 255, 255, 0]},
  {top: '#e9953f', mid: '#f2b873', bot: '#f7d5a0', sunY: 300, sun: '#ffe9a8', hill: '#c27a4a', tint: [255, 170, 60, 0.08]},
  {top: '#d9702e', mid: '#e99a58', bot: '#f2c486', sunY: 360, sun: '#ffd08a', hill: '#b8663a', tint: [255, 120, 40, 0.14]},
  {top: '#b9502a', mid: '#d97a45', bot: '#eaa56a', sunY: 420, sun: '#ffb870', hill: '#9a4a30', tint: [220, 90, 40, 0.2]},
  {top: '#6a3a5a', mid: '#c0603f', bot: '#e39a62', sunY: 480, sun: '#ff9a55', hill: '#6a3a40', tint: [120, 50, 90, 0.22]},
  {top: '#2a1a3a', mid: '#7a3a4a', bot: '#c8704e', sunY: 540, sun: '#ff8844', hill: '#40222c', tint: [40, 20, 80, 0.32]},
];

export const gradeAt = (g: number) => {
  const c = Math.max(0, Math.min(6, g));
  const i = Math.min(5, Math.floor(c)), k = c - i;
  const a = STOPS[i], b = STOPS[i + 1];
  const tint = a.tint.map((v, j) => v + (b.tint[j] - v) * k);
  return {
    top: mix(a.top, b.top, k), mid: mix(a.mid, b.mid, k), bot: mix(a.bot, b.bot, k),
    sunY: a.sunY + (b.sunY - a.sunY) * k, sun: mix(a.sun, b.sun, k), hill: mix(a.hill, b.hill, k),
    tint: `rgba(${Math.round(tint[0])},${Math.round(tint[1])},${Math.round(tint[2])},${tint[3].toFixed(3)})`,
    lamps: Math.max(0, Math.min(1, c - 4.6)),
  };
};
