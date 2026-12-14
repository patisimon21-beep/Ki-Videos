import {Composition} from 'remotion';
import {Reel} from './Reel';
import {DemoSpielerfehler, DEMO_FRAMES} from './DemoSpielerfehler';
import {Raetsel3, R3_FRAMES} from './Raetsel3';
import {Eis1, EIS_FRAMES} from './Eis1';

export const Root = () => (
  <>
  <Composition id="DemoSpielerfehler" component={DemoSpielerfehler} durationInFrames={DEMO_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Raetsel3" component={Raetsel3} durationInFrames={R3_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Eis1" component={Eis1} durationInFrames={EIS_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Reel" component={Reel} durationInFrames={150} fps={30} width={1080} height={1920}
    defaultProps={{title: 'KI-Video', subtitle: 'Vorlage'}} />
  </>
);
