import {VIB, HAN, JAM, RAV, RAM, LAK, IND, INDY, SIT} from './ramcast';

// Cast of the Vibhishana film (film-r-vibhishana-g), soft style. Recolours use `sc` (cloth colour), the only recolour the soft puppet reads.
// The four vanara counsellors share the hanu head: they differ by cloth, scale and head tilt only (visual-plan section 14, risk 3).
export {VIB, HAN, JAM, RAV, RAM, LAK, IND, INDY, SIT};
export const SUGV = {...HAN, sc: '#2a5a9a', mace: false};                    // Sugriva: blue cloth
export const ANGV = {...HAN, sc: '#7a3aa0'};                                  // Angada: purple cloth
export const SHARV = {...HAN, sc: '#3a7a4a'};                                 // Sharabha: green cloth
export const MAINV = {...HAN, sc: '#8a6a3a'};                                 // Mainda: brown cloth
export const COMP1 = {...INDY, sc: '#8a2a3a'};                                // companions: 2 x indy, 2 x laks, four cloths
export const COMP2 = {...INDY, sc: '#c8982a'};
export const COMP3 = {...LAK, sc: '#2a8a8a'};
export const COMP4 = {...LAK, sc: '#8a8a92'};
export const COMPS = [COMP1, COMP2, COMP3, COMP4];
export const MINISTER = {...INDY, sc: '#5a3a6a'};                             // ministers, priests, people: silhouettes in the film
export const YOUNG = {...LAK, sc: '#f2f0ea'};                                 // the young diner of the mirror shot (same as Indrajit S74)
export const SITAV = {...SIT};
