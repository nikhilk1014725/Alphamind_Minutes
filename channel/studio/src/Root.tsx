import React from 'react';
import {Composition, staticFile} from 'remotion';
import {Short, Timeline} from './Short';
import {Thumb, ThumbProps} from './Thumb';
import {Features} from './kit';
import {KitDemo} from './KitDemo';
import {EpicCompare, EpicVideo} from './epic/Epic';
import type {StyleId} from './epic/style';
import {Lineup} from './epic/mini/Lineup';
import {MiniVideo} from './epic/mini/MiniVideo';
import {StagePilot, ArenaPilot} from './stage/Pilot';
import {FilmVideo, FilmThumb, FilmTimeline} from './stage/Film';
import {ShortsSheet} from './stage/ShortsSheet';
import {SoftScene} from './soft/SoftScene';
import {RigTest} from './soft/RigTest';
import {SoftThumb} from './soft/Thumb';
import {FxTest} from './soft/FxTest';
import {VibCast} from './soft/VibCast';
import {OrnCast} from './soft/OrnCast';
import {VanaraTest} from './soft/VanaraTest';
import {GarudaTest} from './soft/GarudaTest';
import {HanumanTest, HanumanSheet} from './soft/HanumanTest';
import {RavanaTest, RavanaSheet, RavanaSmall} from './soft/RavanaTest';
import {SitaTest} from './soft/cast/SitaTest';
import {VibStill} from './stage/VibStill';
import {VibSheet} from './stage/VibSheet';

import {LeelaCastSheet} from './leela/CastSheet';
import {LeelaTeaser} from './leela/Teaser';
import {LeelaCreatureSheet} from './leela/Creatures';
import {LeelaCastSheets} from './leela/CastSheets';
import {LeelaThemeSheet} from './leela/ThemeSheet';
import {LeelaTeaserV2} from './leela/TeaserV2';
import {LeelaIntro, LeelaOutro, LeelaShortOutro} from './leela/Bookends';
import {LeelaTeaserV3, teaserFrames} from './leela/TeaserV3';
import {LeelaPlace, LeelaPlacesSheet} from './leela/PlacesSheet';
import {LeelaProp, LeelaPropsSheet} from './leela/PropsSheet';
import {LeelaCastRegress} from './leela/CastRegress';
import {LeelaVibPoses, LeelaVibCrowd, LeelaVibCreature} from './leela/VibCastSheets';
import {PoseLungeMace} from './leela/PoseLungeMace';
import {PhysicsSampleVib, PHYS_SAMPLE_FRAMES} from './leela/PhysicsSampleVib';
import {VibLeelaThumbA, VibLeelaThumbB} from './leela/VibLeelaThumb';
import {PhysicsSampleRama, PHYS_RAMA_FRAMES} from './leela/PhysicsSampleRama';
import {VibhishanaFilm, VIB_FRAMES} from './leela/films/VibhishanaFilm';
import {RavanaFilm, RAV_FRAMES} from './leela/films/RavanaFilm';
import {RavanaCursesFilm, RAV_CURSES_FRAMES} from './leela/films/RavanaCursesFilm';
import {RavanaCursesThumb} from './leela/RavanaCursesThumb';
import {SitaAgniParikshaFilm, SITA_AGNI_FRAMES} from './leela/films/SitaAgniParikshaFilm';
import {SitaAgniParikshaThumb} from './leela/SitaAgniParikshaThumb';
import {SitaAgniS1, SITA_S1_FRAMES} from './leela/shorts/SitaAgniS1';
import {SitaAgniS2, SITA_S2_FRAMES} from './leela/shorts/SitaAgniS2';
import {SitaAgniS3, SITA_S3_FRAMES} from './leela/shorts/SitaAgniS3';
import {SitaAgniS4, SITA_S4_FRAMES} from './leela/shorts/SitaAgniS4';
import {RavanaCursesShort, shortFrames} from './leela/shorts/RavanaCursesShort';
import {VibS1Short, VIB_S1_FRAMES} from './leela/shorts/VibS1';
import {VibS2Short, VIB_S2_FRAMES} from './leela/shorts/VibS2';
import {VibS3Short, VIB_S3_FRAMES} from './leela/shorts/VibS3';
import {KumbhakarnaFilm, KUMBH_FRAMES} from './leela/films/KumbhakarnaFilm';
import {RamSetuFilm, RAM_SETU_FRAMES} from './leela/films/RamSetuFilm';
import {RavS1Short, RAV_S1_FRAMES} from './leela/shorts/RavS1';
import {RavS2Short, RAV_S2_FRAMES} from './leela/shorts/RavS2';
import {LavKushFilm, LAV_KUSH_FRAMES} from './leela/films/LavKushFilm';
import {LavKushThumb} from './leela/LavKushThumb';
import {LavKushS1, LK_S1_FRAMES} from './leela/shorts/LavKushS1';
import {LavKushS2, LK_S2_FRAMES} from './leela/shorts/LavKushS2';
import {LavKushS3, LK_S3_FRAMES} from './leela/shorts/LavKushS3';
import {LavKushS4, LK_S4_FRAMES} from './leela/shorts/LavKushS4';
import {SitaDhartiFilm, SITA_DHARTI_FRAMES} from './leela/films/SitaDhartiFilm';
import {SitaDhartiThumb} from './leela/SitaDhartiThumb';
import {SitaDhartiS1, SD_S1_FRAMES} from './leela/shorts/SitaDhartiS1';
import {SitaDhartiS2, SD_S2_FRAMES} from './leela/shorts/SitaDhartiS2';
import {SitaDhartiS3, SD_S3_FRAMES} from './leela/shorts/SitaDhartiS3';
import {SitaDhartiS4, SD_S4_FRAMES} from './leela/shorts/SitaDhartiS4';
import {SarayuFilm, SARAYU_FILM_FRAMES} from './leela/films/SarayuFilm';
import {SarayuThumb} from './leela/SarayuThumb';

export const FPS = 30;

// Which Short to render: set SHORT_ID env var, e.g. SHORT_ID=06-sat-money.
const SHORT_ID = process.env.REMOTION_SHORT_ID ?? '06-sat-money';

export const RemotionRoot: React.FC = () => (
  <>
  <Composition id="LeelaCast" component={LeelaCastSheet} width={1920} height={1080} fps={FPS} durationInFrames={60} />
  <Composition id="LeelaCreatures" component={LeelaCreatureSheet} width={1920} height={1080} fps={FPS} durationInFrames={60} defaultProps={{sheet: 1}} />
  <Composition id="LeelaCastSheets" component={LeelaCastSheets} width={1920} height={1080} fps={FPS} durationInFrames={60} defaultProps={{sheet: 1}} />
  <Composition id="LeelaPlace" component={LeelaPlace} width={1920} height={1080} fps={FPS} durationInFrames={240} defaultProps={{place: 'sabha' as const, theme: 'talk' as const}} />
  <Composition id="LeelaPlacesSheet" component={LeelaPlacesSheet} width={1280} height={1440} fps={FPS} durationInFrames={240} />
  <Composition id="LeelaPlacesSheet2" component={LeelaPlacesSheet} width={1280} height={1800} fps={FPS} durationInFrames={240} defaultProps={{second: true}} />
  <Composition id="LeelaCastRegress" component={LeelaCastRegress} width={1920} height={1080} fps={FPS} durationInFrames={120} />
  <Composition id="PoseLungeMace" component={PoseLungeMace} width={1920} height={1080} fps={FPS} durationInFrames={1} defaultProps={{debug: false}} />
  <Composition id="PhysicsSampleVib" component={PhysicsSampleVib} width={1920} height={1080} fps={FPS} durationInFrames={PHYS_SAMPLE_FRAMES} />
  <Composition id="VibLeelaThumbA" component={VibLeelaThumbA} width={1280} height={720} fps={FPS} durationInFrames={1} />
  <Composition id="VibLeelaThumbB" component={VibLeelaThumbB} width={1280} height={720} fps={FPS} durationInFrames={1} />
  <Composition id="PhysicsSampleRama" component={PhysicsSampleRama} width={1920} height={1080} fps={FPS} durationInFrames={PHYS_RAMA_FRAMES} defaultProps={{debug: false}} />
  <Composition id="PoseLungeMaceDebug" component={PoseLungeMace} width={1920} height={1080} fps={FPS} durationInFrames={1} defaultProps={{debug: true}} />
  <Composition id="LeelaProp" component={LeelaProp} width={1920} height={1080} fps={FPS} durationInFrames={150} defaultProps={{name: 'handsThread'}} />
  <Composition id="LeelaPropsSheet" component={LeelaPropsSheet} width={1920} height={1350} fps={FPS} durationInFrames={150} />
  <Composition id="LeelaVibPoses" component={LeelaVibPoses} width={1920} height={1080} fps={FPS} durationInFrames={120} />
  <Composition id="LeelaVibCrowd" component={LeelaVibCrowd} width={1920} height={1080} fps={FPS} durationInFrames={120} />
  <Composition id="LeelaVibCreature" component={LeelaVibCreature} width={1920} height={1080} fps={FPS} durationInFrames={120} />
  <Composition id="LeelaThemes" component={LeelaThemeSheet} width={1920} height={1080} fps={FPS} durationInFrames={60} />
  <Composition id="LeelaIntro" component={LeelaIntro} width={1920} height={1080} fps={FPS} durationInFrames={120} defaultProps={{theme: 'talk' as const, audio: true}} />
  <Composition id="LeelaOutro" component={LeelaOutro} width={1920} height={1080} fps={FPS} durationInFrames={450} defaultProps={{theme: 'talk' as const, nextEn: "Ravana's Last Lesson", nextHi: 'रावण की आख़िरी सीख', audio: true, platform: 'yt' as const}} />
  <Composition id="LeelaShortOutro" component={LeelaShortOutro} width={1080} height={1920} fps={FPS} durationInFrames={135} defaultProps={{audio: true, platform: 'yt' as const}} />
  <Composition id="LeelaTeaserV3" component={LeelaTeaserV3} width={1920} height={1080} fps={FPS} durationInFrames={teaserFrames('film')} defaultProps={{format: 'film' as const}} />
  <Composition id="LeelaTeaserV3Short" component={LeelaTeaserV3} width={1080} height={1920} fps={FPS} durationInFrames={teaserFrames('short')} defaultProps={{format: 'short' as const}} />
  <Composition id="FilmVibhishanaLeela" component={VibhishanaFilm} width={1920} height={1080} fps={FPS} durationInFrames={VIB_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="film-r-ravana-end" component={RavanaFilm} width={1920} height={1080} fps={FPS} durationInFrames={RAV_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="FilmRavanaEnd" component={RavanaFilm} width={1920} height={1080} fps={FPS} durationInFrames={RAV_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="film-r-ravana-curses" component={RavanaCursesFilm} width={1920} height={1080} fps={FPS} durationInFrames={RAV_CURSES_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="RavanaCursesThumb" component={RavanaCursesThumb} width={1280} height={720} fps={FPS} durationInFrames={1} />
  <Composition id="film-r-sita-agni-pariksha" component={SitaAgniParikshaFilm} width={1920} height={1080} fps={FPS} durationInFrames={SITA_AGNI_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="film-r-sita-agni-pariksha-thumb" component={SitaAgniParikshaThumb} width={1280} height={720} fps={FPS} durationInFrames={1} />
  <Composition id="film-r-sita-agni-pariksha-s1" component={SitaAgniS1} width={1080} height={1920} fps={FPS} durationInFrames={SITA_S1_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="film-r-sita-agni-pariksha-s2" component={SitaAgniS2} width={1080} height={1920} fps={FPS} durationInFrames={SITA_S2_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="film-r-sita-agni-pariksha-s3" component={SitaAgniS3} width={1080} height={1920} fps={FPS} durationInFrames={SITA_S3_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="film-r-sita-agni-pariksha-s4" component={SitaAgniS4} width={1080} height={1920} fps={FPS} durationInFrames={SITA_S4_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="film-r-ravana-curses-s1" component={RavanaCursesShort} width={1080} height={1920} fps={FPS} durationInFrames={shortFrames('film-r-ravana-curses-s1')} defaultProps={{sid: 'film-r-ravana-curses-s1' as const, platform: 'yt' as const}} />
  <Composition id="film-r-ravana-curses-s2" component={RavanaCursesShort} width={1080} height={1920} fps={FPS} durationInFrames={shortFrames('film-r-ravana-curses-s2')} defaultProps={{sid: 'film-r-ravana-curses-s2' as const, platform: 'yt' as const}} />
  <Composition id="film-r-ravana-curses-s3" component={RavanaCursesShort} width={1080} height={1920} fps={FPS} durationInFrames={shortFrames('film-r-ravana-curses-s3')} defaultProps={{sid: 'film-r-ravana-curses-s3' as const, platform: 'yt' as const}} />
  <Composition id="film-r-ravana-curses-s4" component={RavanaCursesShort} width={1080} height={1920} fps={FPS} durationInFrames={shortFrames('film-r-ravana-curses-s4')} defaultProps={{sid: 'film-r-ravana-curses-s4' as const, platform: 'yt' as const}} />
  <Composition id="VibS1Short" component={VibS1Short} width={1080} height={1920} fps={FPS} durationInFrames={VIB_S1_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="VibS2Short" component={VibS2Short} width={1080} height={1920} fps={FPS} durationInFrames={VIB_S2_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="VibS3Short" component={VibS3Short} width={1080} height={1920} fps={FPS} durationInFrames={VIB_S3_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="film-r-kumbhakarna" component={KumbhakarnaFilm} width={1920} height={1080} fps={FPS} durationInFrames={KUMBH_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="film-r-ram-setu" component={RamSetuFilm} width={1920} height={1080} fps={FPS} durationInFrames={RAM_SETU_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="film-r-ravana-end-s1" component={RavS1Short} width={1080} height={1920} fps={FPS} durationInFrames={RAV_S1_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="film-r-ravana-end-s2" component={RavS2Short} width={1080} height={1920} fps={FPS} durationInFrames={RAV_S2_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="film-r-lav-kush" component={LavKushFilm} width={1920} height={1080} fps={FPS} durationInFrames={LAV_KUSH_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="film-r-lav-kush-thumb" component={LavKushThumb} width={1280} height={720} fps={FPS} durationInFrames={1} />
  <Composition id="film-r-lav-kush-s1" component={LavKushS1} width={1080} height={1920} fps={FPS} durationInFrames={LK_S1_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="film-r-lav-kush-s2" component={LavKushS2} width={1080} height={1920} fps={FPS} durationInFrames={LK_S2_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="film-r-lav-kush-s3" component={LavKushS3} width={1080} height={1920} fps={FPS} durationInFrames={LK_S3_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="film-r-lav-kush-s4" component={LavKushS4} width={1080} height={1920} fps={FPS} durationInFrames={LK_S4_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="film-r-sita-dharti-mein-samaa" component={SitaDhartiFilm} width={1920} height={1080} fps={FPS} durationInFrames={SITA_DHARTI_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="film-r-sita-dharti-mein-samaa-thumb" component={SitaDhartiThumb} width={1280} height={720} fps={FPS} durationInFrames={1} />
  <Composition id="film-r-sita-dharti-mein-samaa-s1" component={SitaDhartiS1} width={1080} height={1920} fps={FPS} durationInFrames={SD_S1_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="film-r-sita-dharti-mein-samaa-s2" component={SitaDhartiS2} width={1080} height={1920} fps={FPS} durationInFrames={SD_S2_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="film-r-sita-dharti-mein-samaa-s3" component={SitaDhartiS3} width={1080} height={1920} fps={FPS} durationInFrames={SD_S3_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="film-r-sita-dharti-mein-samaa-s4" component={SitaDhartiS4} width={1080} height={1920} fps={FPS} durationInFrames={SD_S4_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="film-r-ram-sarayu-jal-samadhi" component={SarayuFilm} width={1920} height={1080} fps={FPS} durationInFrames={SARAYU_FILM_FRAMES} defaultProps={{platform: 'yt' as const}} />
  <Composition id="film-r-ram-sarayu-jal-samadhi-thumb" component={SarayuThumb} width={1280} height={720} fps={FPS} durationInFrames={1} />
  <Composition id="LeelaTeaserV2" component={LeelaTeaserV2} width={1920} height={1080} fps={FPS} durationInFrames={1068} />
  <Composition id="LeelaTeaser" component={LeelaTeaser} width={1920} height={1080} fps={FPS} durationInFrames={1068} />
  <Composition
    id="Short"
    component={Short}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={300}
    defaultProps={{id: SHORT_ID, timeline: null as Timeline | null, features: undefined as Features | undefined}}
    calculateMetadata={async ({props}) => {
      const res = await fetch(staticFile(`${props.id}/timeline.json`));
      const timeline: Timeline = await res.json();
      return {
        durationInFrames: Math.ceil(timeline.duration * FPS),
        props: {...props, timeline},
      };
    }}
  />
  {/* Epic variants of video 29 in five graphic styles (experiment, not published). */}
  <Composition
    id="Epic"
    component={EpicVideo}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={300}
    defaultProps={{id: '29-surpanakha-panchavati', timeline: null as Timeline | null, styleId: 'miniature' as StyleId, mute: false}}
    calculateMetadata={async ({props}) => {
      const res = await fetch(staticFile(`${props.id}/timeline.json`));
      const timeline: Timeline = await res.json();
      return {durationInFrames: Math.ceil(timeline.duration * FPS), props: {...props, timeline}};
    }}
  />
  <Composition
    id="EpicCompare"
    component={EpicCompare}
    width={2700}
    height={960}
    fps={FPS}
    durationInFrames={300}
    defaultProps={{id: '29-surpanakha-panchavati', timeline: null as Timeline | null}}
    calculateMetadata={async ({props}) => {
      const res = await fetch(staticFile(`${props.id}/timeline.json`));
      const timeline: Timeline = await res.json();
      return {durationInFrames: Math.ceil(timeline.duration * FPS), props: {...props, timeline}};
    }}
  />
  {/* Epic Miniature: the standard look for epic-story videos (PRINCIPLES rule 19). */}
  <Composition
    id="EpicMini"
    component={MiniVideo}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={300}
    defaultProps={{id: '29-surpanakha-panchavati', timeline: null as Timeline | null, mute: false}}
    calculateMetadata={async ({props}) => {
      const res = await fetch(staticFile(`${props.id}/timeline.json`));
      const timeline: Timeline = await res.json();
      return {durationInFrames: Math.ceil(timeline.duration * FPS), props: {...props, timeline}};
    }}
  />
  {/* Chhaya Mandap stage look: pilot scene in both shapes (restructure step 7a/7f). */}
  <Composition id="StagePilot" component={StagePilot} width={1920} height={1080} fps={FPS} durationInFrames={300} defaultProps={{format: 'film' as const}} />
  <Composition id="ArenaPilot" component={ArenaPilot} width={1920} height={1080} fps={FPS} durationInFrames={300} defaultProps={{format: 'film' as const}} />
  <Composition id="StagePilotShort" component={StagePilot} width={1080} height={1920} fps={FPS} durationInFrames={300} defaultProps={{format: 'short' as const}} />
  {/* EpicFilm: long film (format film, 1920x1080) and its Shorts (format short, 1080x1920) from one timeline (restructure CP4). */}
  <Composition id="EpicFilm" component={FilmVideo} width={1920} height={1080} fps={FPS} durationInFrames={300}
    defaultProps={{id: '', format: 'film' as const, timeline: null as FilmTimeline | null, mute: false}}
    calculateMetadata={async ({props}) => {
      if (!props.id) return {durationInFrames: 300, props};
      try {
        const res = await fetch(staticFile(`${props.id}/timeline.json`));
        const timeline: FilmTimeline = await res.json();
        return {durationInFrames: Math.ceil((timeline?.duration ?? 10) * FPS), props: {...props, timeline}};
      } catch {
        return {durationInFrames: 300, props};
      }
    }} />
  <Composition id="EpicFilmShort" component={FilmVideo} width={1080} height={1920} fps={FPS} durationInFrames={300}
    defaultProps={{id: '', format: 'short' as const, timeline: null as FilmTimeline | null, mute: false}}
    calculateMetadata={async ({props}) => {
      if (!props.id) return {durationInFrames: 300, props};
      try {
        const res = await fetch(staticFile(`${props.id}/timeline.json`));
        const timeline: FilmTimeline = await res.json();
        return {durationInFrames: Math.ceil((timeline?.duration ?? 10) * FPS), props: {...props, timeline}};
      } catch {
        return {durationInFrames: 300, props};
      }
    }} />
  {/* Debug contact sheet of the Indrajit Shorts shots (stills only; frame = page). */}
  <Composition id="ShortsSheet" component={ShortsSheet} width={1080} height={1920} fps={FPS} durationInFrames={5}
    defaultProps={{short: 1, pos: 0.45, timeline: null as FilmTimeline | null}}
    calculateMetadata={async ({props}) => {
      const res = await fetch(staticFile(`film-r-indrajit-s${props.short}/timeline.json`));
      const timeline: FilmTimeline = await res.json();
      return {props: {...props, timeline}};
    }} />
  {/* Effects layer test frames (stills only; soft/Fx.tsx, soft/ShlokaCard.tsx). Not used by any film. */}
  <Composition id="FxTestFilm" component={FxTest} width={1920} height={1080} fps={FPS} durationInFrames={420} defaultProps={{what: 'fx' as const, format: 'film' as const, shot: 'S38', hl: ['quiet'] as string[]}} />
  <Composition id="FxTestShort" component={FxTest} width={1080} height={1920} fps={FPS} durationInFrames={420} defaultProps={{what: 'fx' as const, format: 'short' as const, shot: 'a12', hl: ['quiet'] as string[]}} />
  {/* Vibhishana film: cast lineup sheets (stills only; frame = sheet). */}
  <Composition id="VibCast" component={VibCast} width={1920} height={1080} fps={FPS} durationInFrames={3} />
  <Composition id="OrnCast" component={OrnCast} width={1920} height={1080} fps={FPS} durationInFrames={5} />
  {/* Vanara sample (stills only; soft/Vanara.tsx). Not used by any film. */}
  <Composition id="VanaraTest" component={VanaraTest} width={1920} height={1080} fps={FPS} durationInFrames={13} />
  {/* Garuda sample (stills only; soft/Garuda.tsx). Not used by any film. */}
  <Composition id="GarudaTest" component={GarudaTest} width={1920} height={1080} fps={FPS} durationInFrames={1} defaultProps={{pose: 'fan' as const, glow: true}} />
  <Composition id="HanumanTest" component={HanumanTest} width={1920} height={1080} fps={FPS} durationInFrames={15} defaultProps={{outline: true}} />
  <Composition id="HanumanSheet" component={HanumanSheet} width={2400} height={1400} fps={FPS} durationInFrames={1} defaultProps={{outline: true}} />
  {/* Ravana sample (stills only; soft/Ravana.tsx). Not used by any film. */}
  <Composition id="RavanaTest" component={RavanaTest} width={1920} height={1080} fps={FPS} durationInFrames={11} defaultProps={{outline: true}} />
  <Composition id="RavanaSheet" component={RavanaSheet} width={2400} height={1400} fps={FPS} durationInFrames={1} defaultProps={{outline: true}} />
  <Composition id="RavanaSmall" component={RavanaSmall} width={400} height={300} fps={FPS} durationInFrames={1} />
  {/* Sita sample (stills only; soft/cast/Sita.tsx). Not used by any film. */}
  <Composition id="CastSita" component={SitaTest} width={1920} height={1080} fps={FPS} durationInFrames={4} defaultProps={{outline: true}} />
  <Composition id="VibStill" component={VibStill} width={1920} height={1080} fps={FPS} durationInFrames={1}
    defaultProps={{shot: 'v01', pos: 0.4, sec: -1, dur: 0, sub: true, timeline: null as FilmTimeline | null}}
    calculateMetadata={async ({props}) => {
      const res = await fetch(staticFile('film-r-vibhishana-g/timeline.json'));
      const timeline: FilmTimeline = await res.json();
      return {props: {...props, timeline}};
    }} />
  <Composition id="VibSheet" component={VibSheet} width={1920} height={1080} fps={FPS} durationInFrames={30}
    defaultProps={{ids: ['v01'] as string[], pos: 0.4, timeline: null as FilmTimeline | null}}
    calculateMetadata={async ({props}) => {
      const res = await fetch(staticFile('film-r-vibhishana-g/timeline.json'));
      const timeline: FilmTimeline = await res.json();
      return {props: {...props, timeline}};
    }} />
  <Composition id="RigTest" component={RigTest} width={1920} height={1080} fps={FPS} durationInFrames={30} />
  <Composition id="SoftThumb" component={SoftThumb} width={1280} height={720} fps={FPS} durationInFrames={1} />
  <Composition id="SoftSample" component={SoftScene} width={1080} height={1920} fps={FPS} durationInFrames={300} />
  <Composition id="FilmThumb" component={FilmThumb} width={1280} height={720} fps={FPS} durationInFrames={1} defaultProps={{title: 'TITLE', hindi: 'शीर्षक'}} />
  {/* Epic Miniature cast sheet (studio only). */}
  <Composition id="MiniLineup" component={Lineup} width={1080} height={1920} fps={FPS} durationInFrames={60} defaultProps={{mode: 0}} />
  {/* Preview of every toolkit piece (camera, faces, physics, effects, sound). Studio only. */}
  <Composition id="KitDemo" component={KitDemo} width={1080} height={1920} fps={FPS} durationInFrames={300} />
  <Composition id="Thumb" component={Thumb} width={1080} height={1920} fps={FPS} durationInFrames={100}
    defaultProps={{headline: ['TEST'], kicker: 'TEST', show: {kind: 'none'}, accent: '#FFD400'} as ThumbProps} />
  </>
);
