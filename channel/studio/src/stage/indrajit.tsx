import {ShotDef} from './shots';
import {SHOTS_IA} from './indra-a';
import {SHOTS_IB} from './indra-b';
import {SHOTS_IC} from './indra-c';

export const INDRA_TITLES = [
  {hi: 'निकुंभिला का सन्नाटा', en: 'The Silence at Nikumbhila'}, {hi: 'बादल की गरज', en: 'The Cry Like Thunder'},
  {hi: 'वरदान की शर्त', en: 'The Catch in the Boon'}, {hi: 'नाग-पाश', en: 'The Serpent Net'},
  {hi: 'गरुड़ की चेतावनी', en: "Garuda's Warning"}, {hi: 'बेटे का वचन', en: "A Son's Promise"},
  {hi: 'ब्रह्मास्त्र की रात', en: 'The Night of the Brahma Weapon'}, {hi: 'सीता का झूठा वध', en: 'The Killing That Never Happened'},
  {hi: 'राम गिर पड़े', en: 'Rama Falls'}, {hi: 'विभीषण का भेद', en: "Vibhishana's Secret"},
  {hi: 'लक्ष्मण का वचन', en: "Lakshman's Promise"}, {hi: 'अधूरी आग', en: 'The Unfinished Fire'},
  {hi: 'आख़िरी बाण', en: 'The Last Arrow'}, {hi: 'बेटा, भाई और पिता', en: 'A Son, a Brother, a Father'},
];
export const INDRA_SHOTS: ShotDef[] = [...SHOTS_IA, ...SHOTS_IB, ...SHOTS_IC];
