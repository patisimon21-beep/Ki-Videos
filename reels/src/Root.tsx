import {Composition} from 'remotion';
import {Reel} from './Reel';
import {DemoSpielerfehler} from './DemoSpielerfehler';

export const Root = () => (
  <>
  <Composition id="DemoSpielerfehler" component={DemoSpielerfehler} durationInFrames={255} fps={30} width={1080} height={1920} />
  <Composition id="Reel" component={Reel} durationInFrames={150} fps={30} width={1080} height={1920}
    defaultProps={{title: 'KI-Video', subtitle: 'Vorlage'}} />
  </>
);
