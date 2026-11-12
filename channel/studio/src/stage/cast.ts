import {C} from './theme';
// Cast for the Karna film (own designs; they differ by silhouette, dress, face and props, not only colour). Kind + look props for <Puppet>.
export const ARJ = {kind: 'warrior' as const, cloth: C.saffron, accent: C.teal, hair: 'bun' as const, stache: true, brow: 1};
export const KAR = {kind: 'warrior' as const, cloth: C.cream, accent: C.velvetLit, hair: 'long' as const, stache: false, brow: 1.6, kundal: true, kavach: true, bowPos: 'shoulder' as const};
export const KARC = {...KAR, crown: true};                       // Karna after the coronation
export const DUR = {kind: 'king' as const, cloth: C.tealDeep, cloth2: C.gold, stache: true, brow: 1.3};
export const DRO = {kind: 'sage' as const};
export const BHI = {kind: 'warrior' as const, cloth: '#7d1418', cloth2: C.gold, accent: C.gold, hair: 'bun' as const, stache: true, brow: 1.7, width: 1.25, mace: true, bowPos: 'none' as const};
export const KRI = {kind: 'sage' as const, cloth: '#c9a050', cloth2: C.saffron, staff: false};
export const VID = {kind: 'sage' as const, cloth: '#8a8a90', cloth2: '#c9c4b8', staff: false};
export const BHS = {kind: 'sage' as const, cloth: '#ece6d6', cloth2: '#8a8a90', staff: false};
export const DUV = {kind: 'sage' as const, cloth: '#c8502a', cloth2: C.gold, staff: false};
export const DHR = {kind: 'king' as const, cloth: '#5a3a7a', cloth2: C.gold, stache: false};
export const GAN = {kind: 'queen' as const, cloth: C.rose, cloth2: '#d9a0a0', blind: true};
export const KUN = {kind: 'queen' as const};
export const YUD = {kind: 'king' as const, cloth: '#6a8ac8', cloth2: C.gold, stache: false};
export const ASH = {kind: 'warrior' as const, cloth: '#7a7a3a', accent: C.teal, hair: 'bun' as const, stache: false, bowPos: 'none' as const};
export const ADH = {kind: 'sage' as const, cloth: '#9a9488', cloth2: '#6a6458'};
export const PRI = {kind: 'sage' as const, cloth: C.saffron, cloth2: C.cream, staff: false};
