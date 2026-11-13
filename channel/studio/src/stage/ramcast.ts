import {C} from './theme';
// Ramayana cast (own designs). Faces differ by skin, brow, kit and silhouette, not only cloth colour.
export const IND = {sk: 'indra' as const, kind: 'warrior' as const, skin: '#7a4a2a', cloth: '#1a1020', cloth2: C.gold, accent: C.gold, hair: 'bun' as const, stache: false, brow: 1.7, kundal: true, kavach: true, bowPos: 'hand' as const};
export const INDY = {...IND, kavach: false, bowPos: 'none' as const};              // young Indrajit
export const LAK = {sk: 'laks' as const, kind: 'warrior' as const, skin: '#c98a4b', cloth: '#2f6a3a', cloth2: C.saffron, accent: C.saffron, hair: 'bun' as const, stache: false, brow: 1.2, kavach: true, bowPos: 'shoulder' as const};
export const RAM = {sk: 'ram' as const, kind: 'warrior' as const, skin: '#5a9a98', cloth: '#f0ead8', cloth2: C.teal, accent: C.teal, hair: 'bun' as const, stache: false, brow: 1.0, bowPos: 'shoulder' as const};
export const VIB = {sk: 'vib' as const, kind: 'sage' as const, cloth: '#dfe6f0', cloth2: C.gold, staff: false};
export const HAN = {sk: 'hanu' as const, kind: 'warrior' as const, vanar: true, tail: true, skin: '#c8864a', cloth: '#b8402a', cloth2: C.gold, accent: C.gold, hair: 'long' as const, stache: false, brow: 1.4, mace: true, bowPos: 'none' as const, width: 1.18};
export const JAM = {sk: 'jamb' as const, kind: 'sage' as const, vanar: true, skin: '#7a6a5a', cloth: '#8a8a90', cloth2: '#c9c4b8'};
export const SUG = {...HAN, cloth: '#2a5a9a', mace: false, width: 1.05};
export const ANG = {...HAN, cloth: '#6a3a8a', width: 1.05};
export const RAV = {sk: 'ravan' as const, kind: 'king' as const, skin: '#6a3a2a', cloth: '#3a1a2a', cloth2: C.gold, crest: true, stache: true, brow: 1.7};
export const MAN = {sk: 'sita' as const, kind: 'queen' as const, cloth: '#6a3a8a', cloth2: C.gold};
export const SIT = {sk: 'sita' as const, kind: 'queen' as const, cloth: '#9a9a9a', cloth2: C.teal};
export const BRA = {sk: 'brahma' as const, kind: 'sage' as const, cloth: '#f4e8c0', cloth2: C.gold, staff: false};
export const INDRA = {sk: 'ram' as const, kind: 'king' as const, cloth: '#2a5a9a', cloth2: C.gold, stache: false};
