import {ShotDef} from './shots';
import {SHOTS_VA} from './vibhishana-a';
import {SHOTS_VB} from './vibhishana-b';
import {SHOTS_VC} from './vibhishana-c';

// Why Vibhishana Left His Brother: 13 chapters {hi, en} from the script (channel/scripts/film-r-vibhishana-g.json `chapters`).
export const VIB_TITLES = [
  {hi: 'आसमान में रुके पाँच', en: 'Five Shadows in the Sky'},
  {hi: 'वो वाक्य जो पाँच बार कहा', en: 'The Sentence He Said Five Times'},
  {hi: 'भोर में उसके पास संकेत थे', en: 'Signs Only He Dared to Name'},
  {hi: 'वो जवाब जिसने घर तोड़ा', en: 'The Answer That Broke the House'},
  {hi: 'दुश्मन का भाई या अपना?', en: 'Spy or Brother?'},
  {hi: 'चार ने शक किया, एक ने नहीं', en: 'Four Doubted, One Did Not'},
  {hi: 'रावण भी आता, तो?', en: 'Even If Ravana Came'},
  {hi: 'जो भेद उसने खोल दिया', en: 'The Secret He Gave Away'},
  {hi: 'आग के सामने चाचा', en: 'The Uncle Facing the Fire'},
  {hi: 'जिस दिन का डर था', en: 'The Day He Feared'},
  {hi: 'भैया, आप धूल में क्यों?', en: 'Why Do You Lie in the Dust?'},
  {hi: 'जिसने मारा, उसी ने अपना कहा', en: 'The Killer Who Called Him His Own'},
  {hi: 'ग़द्दार कौन?', en: 'Who Is the Traitor?'},
];
export const VIB_SHOTS: ShotDef[] = [...SHOTS_VA, ...SHOTS_VB, ...SHOTS_VC];
