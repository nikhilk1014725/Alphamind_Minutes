// Audit of Figure.tsx pose 'sitThrone' (Ravana). Run: node --experimental-strip-types ravana-sit-audit-run.ts
import {fk, limitCheck, FOOT_PTS, L_THIGH, L_SHANK} from '../../../studio/src/leela/PhysicsSampleVibMath.ts';
const p: any = {pelvis: 0, torso: 2, head: 0, hipL: -96.6, knL: 116.6, footL: -20, hipR: -100, knR: 95, footR: 5, shL: 20, elL: -70, shR: -28, elR: -100, wrL: 0, wrR: 0};
const ox = -40, hipY = -122, S = 0.92, STEP = 716, SEAT_TOP = 626;
const s = fk(p, ox, hipY, 0);
const mid = (a: number[], b: number[], f = 0.5) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
const parts: [number, number[]][] = [[8, s.head], [50, mid(s.O, s.neck)], [2.5, mid(s.SL, s.EL)], [2.5, mid(s.SR, s.ER)], [2, mid(s.EL, s.WL, .8)], [2, mid(s.ER, s.WR, .8)],
  [10, mid(s.HL, s.KL)], [10, mid(s.HR, s.KR)], [6.5, mid(s.KL, s.AL, .55)], [6.5, mid(s.KR, s.AR, .55)]];
let m = 0, cx = 0, cy = 0; for (const [w, q] of parts) { m += w; cx += w * q[0]; cy += w * q[1]; } cx /= m; cy /= m;
const sole = (pts: number[][]) => Math.max(...pts.map((q) => q[1]));
console.log('hip joint rig', s.O, 'world y', (716 + hipY * S).toFixed(1), '; buttock bottom (hip+22) world y', (716 + (hipY + 22) * S).toFixed(1), 'seat top', SEAT_TOP);
console.log('ankle y L/R', s.AL[1].toFixed(1), s.AR[1].toFixed(1), 'sole y L/R', sole(s.footL).toFixed(1), sole(s.footR).toFixed(1), '(ground 3)');
console.log('knees L', s.KL.map((v) => +v.toFixed(1)), 'R', s.KR.map((v) => +v.toFixed(1)));
const fx = [...s.footL, ...s.footR].map((q) => q[0]);
const seat = [ox - 26, s.KR[0]]; // pelvis rear to near knee (thigh supported by the cushion)
console.log('feet x', Math.min(...fx).toFixed(1), Math.max(...fx).toFixed(1), 'seat contact x', seat.map((v) => v.toFixed(1)));
console.log('CoM rig', cx.toFixed(1), cy.toFixed(1), 'world x', (960 - cx * S).toFixed(1), 'y', (716 + cy * S).toFixed(1));
console.log('limits'); for (const r of limitCheck(p)) console.log(r.name.padEnd(24), r.val.toFixed(1).padStart(7), `[${r.lo}, ${r.hi}]`, r.ok ? 'ok' : 'OUT');
