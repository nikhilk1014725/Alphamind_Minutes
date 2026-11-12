// Dispatcher for all topic-specific example cards. New topics add a visuals_<topic>.tsx file,
// register its kinds in visual_registry.json (with tags), and list the map here.
import React from 'react';
import {Show} from './visuals';
import {AI_CARDS} from './visuals_ai';
import {CAREER_CARDS} from './visuals_career';
import {CREATOR_CARDS} from './visuals_creator';
import {SHOP_CARDS} from './visuals_shop';
import {HABIT_CARDS} from './visuals_habit';
import {HERO_CARDS} from './visuals_hero';
import {MONEY_CARDS} from './visuals_money';
import {GENERALIST_CARDS} from './visuals_generalist';
import {ORIGINAL_CARDS} from './visuals_original';
import {TENBIZ_CARDS} from './visuals_tenbiz';
import {KICKSTART_CARDS} from './visuals_kickstart';
import {LEVELS_CARDS} from './visuals_levels';
import {MICRONICHE_CARDS} from './visuals_microniche';
import {PEERGROUP_CARDS} from './visuals_peergroup';
import {BRIEF_CARDS} from './visuals_brief';
import {BIRSA_CARDS} from './visuals_birsa';
import {BIRSA_V2_CARDS} from './visuals_birsa2';
import {READING_CARDS} from './visuals_reading';
import {FIRSTTASK_CARDS} from './visuals_firsttask';
import {FIRSTTASK_V2_CARDS} from './visuals_firsttask_v2';
import {RAMAN_CARDS} from './visuals_raman';
import {RAMAN_V2_CARDS} from './visuals_raman_v2';
import {DIWALI_CARDS} from './visuals_diwali';
import {QUIZ_CARDS} from './visuals_quiz';
import {UTHAO_CARDS} from './visuals_uthao';
import {INTERVIEW_CARDS} from './visuals_interview';
import {PADHAI_CARDS} from './visuals_padhai';
import {QZ_V2_CARDS} from './visuals_quiz_v2';
import {UTHAO_V2_CARDS} from './visuals_uthao_v2';
import {ENGLISH_CARDS} from './visuals_english';
import {CHHATH_CARDS} from './visuals_chhath';
import {SANDHYA_CARDS} from './visuals_sandhya';
import {SURPANAKHA_CARDS} from './visuals_surpanakha';
import {USHA_CARDS} from './visuals_usha';
import {NAHAY_CARDS} from './visuals_nahay';
import {KHARNA_CARDS} from './visuals_kharna';
import {JHANSI_CARDS} from './visuals_jhansi';
import {START5_CARDS} from './visuals_start5';
import {SALIMALI_CARDS} from './visuals_salimali';
import {BACHAT_CARDS} from './visuals_bachat';
import {SKIP_CARDS} from './visuals_skip';
import {GURU_CARDS} from './visuals_guru';

const ALL: Record<string, React.FC<{dur: number; show: Show}>> = {...AI_CARDS, ...CAREER_CARDS, ...CREATOR_CARDS, ...SHOP_CARDS, ...HABIT_CARDS, ...HERO_CARDS, ...MONEY_CARDS, ...GENERALIST_CARDS, ...ORIGINAL_CARDS, ...TENBIZ_CARDS, ...KICKSTART_CARDS, ...LEVELS_CARDS, ...MICRONICHE_CARDS, ...PEERGROUP_CARDS, ...BRIEF_CARDS, ...BIRSA_CARDS, ...BIRSA_V2_CARDS, ...READING_CARDS, ...FIRSTTASK_CARDS, ...FIRSTTASK_V2_CARDS, ...RAMAN_CARDS, ...RAMAN_V2_CARDS, ...DIWALI_CARDS, ...QUIZ_CARDS, ...UTHAO_CARDS, ...INTERVIEW_CARDS, ...PADHAI_CARDS, ...QZ_V2_CARDS, ...UTHAO_V2_CARDS, ...ENGLISH_CARDS, ...CHHATH_CARDS, ...SANDHYA_CARDS, ...SURPANAKHA_CARDS, ...USHA_CARDS, ...NAHAY_CARDS, ...KHARNA_CARDS, ...JHANSI_CARDS, ...START5_CARDS, ...SALIMALI_CARDS, ...BACHAT_CARDS, ...GURU_CARDS, ...SKIP_CARDS};

export const TopicExample: React.FC<{show: Show; dur: number}> = ({show, dur}) => {
  const C = ALL[show.kind];
  return C ? <C dur={dur} show={show} /> : null;
};
