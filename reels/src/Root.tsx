import {Composition} from 'remotion';
import {Unknown8, U8_FRAMES} from './Unknown8';
import {Bruecke17, B17_FRAMES} from './Bruecke17';
import {Schlange, SK_FRAMES} from './Schlange';
import {Preis, PR_FRAMES} from './Preis';
import {Bus, BUS_FRAMES} from './Bus';
import {Reel} from './Reel';
import {DemoSpielerfehler, DEMO_FRAMES} from './DemoSpielerfehler';
import {Raetsel3, R3_FRAMES} from './Raetsel3';
import {Eis1, EIS_FRAMES} from './Eis1';

export const Root = () => (
  <>
  <Composition id="DemoSpielerfehler" component={DemoSpielerfehler} durationInFrames={DEMO_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Raetsel3" component={Raetsel3} durationInFrames={R3_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Schlange" component={Schlange} durationInFrames={SK_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Preis" component={Preis} durationInFrames={PR_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Bus" component={Bus} durationInFrames={BUS_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Bruecke17" component={Bruecke17} durationInFrames={B17_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Unknown8" component={Unknown8} durationInFrames={U8_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Eis1" component={Eis1} durationInFrames={EIS_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Reel" component={Reel} durationInFrames={150} fps={30} width={1080} height={1920}
    defaultProps={{title: 'KI-Video', subtitle: 'Vorlage'}} />
  </>
);
