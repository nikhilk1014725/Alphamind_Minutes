import {ShotDef} from './shots';
import {SHOTS_3A} from './indra3-a';
import {SHOTS_3B} from './indra3-b';
import {SHOTS_3C} from './indra3-c';

export const INDRA3_TITLES = [
  {hi: 'जिसे देवता न मार सके, वह यहाँ क्यों पड़ा है?', en: 'Why Is the Man No God Could Kill Lying Here?'},
  {hi: 'देवताओं के राजा को किसने बाँधा?', en: 'Who Bound the King of the Gods?'},
  {hi: 'अमरता नहीं मिली, तो क्या मिला?', en: 'No Immortality, So What Did He Get?'},
  {hi: 'उस रात राम पहले क्यों गिरे?', en: 'Why Did Rama Fall First That Night?'},
  {hi: 'जिस चेतावनी की क़ीमत किसी को चुकानी थी', en: 'The Warning Someone Would Pay For'},
  {hi: 'बाप टूटा था, बेटे ने क्या वादा किया?', en: 'His Father Was Broken. What Did the Son Promise?'},
  {hi: 'वह दिखा नहीं, फिर भी सब गिर गए', en: 'He Was Never Seen, Yet Everyone Fell'},
  {hi: 'सीता को मारा, पर सीता मरी नहीं', en: 'Sita Was Struck Down, Yet Sita Did Not Die'},
  {hi: 'जब राम भी टूट गए', en: 'When Even Rama Broke'},
  {hi: 'विभीषण को वह राज़ कैसे पता था?', en: 'How Did Vibhishana Know the Secret?'},
  {hi: 'लक्ष्मण का वादा, और एक जलती आग', en: "Lakshman's Promise, and a Burning Fire"},
  {hi: 'आग या सिपाही, उसने क्या चुना?', en: 'The Fire or the Soldiers: What Did He Choose?'},
  {hi: 'लक्ष्मण ने बाण पर क्या रखा?', en: 'What Did Lakshman Place on the Arrow?'},
  {hi: 'रावण ने बेटे से आख़िर क्या कहा?', en: 'What Did Ravana Finally Say to His Son?'},
];
export const INDRA3_SHOTS: ShotDef[] = [...SHOTS_3A, ...SHOTS_3B, ...SHOTS_3C];
