import {AbsoluteFill, Audio, interpolate, staticFile} from 'remotion';
import {Brain, Question} from '@phosphor-icons/react';
import {C, Fonts} from './lib/brand';
import {Captions, Card, Countdown, Sticker, useIn, useT} from './lib/ui';
import {Roulette3D} from './lib/Roulette3D';
import {demoWords} from './demoWords';

const Dot: React.FC<{at: number; color: string}> = ({at, color}) => {
  const s = useIn(at, 8);
  return <div style={{width: 74, height: 74, borderRadius: 37, background: color, transform: `scale(${s})`,
    boxShadow: `0 0 26px ${color}aa`, border: '3px solid rgba(255,255,255,0.35)'}} />;
};

export const DemoSpielerfehler: React.FC = () => {
  const {t} = useT();
  const titleIn = useIn(0, 11);
  const vign = interpolate(t, [0, 1], [0.2, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, ${C.bg2}, ${C.bg1} 70%)`, fontFamily: 'Inter', color: C.white}}>
      <Fonts />
      {/* weicher Lichtschein unter dem Rad */}
      <div style={{position: 'absolute', top: 810, left: 40, width: 1000, height: 640, borderRadius: '50%',
        background: `radial-gradient(ellipse, ${C.red}33, ${C.bg2}55 45%, transparent 70%)`, filter: 'blur(20px)'}} />
      <Roulette3D style={{position: 'absolute', top: 610}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 62%, transparent 40%, rgba(5,3,15,${0.85 * vign}) 80%)`}} />

      {/* Titel */}
      <div style={{position: 'absolute', top: 170, width: '100%', textAlign: 'center', transform: `scale(${titleIn})`}}>
        <span style={{fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 150, color: C.red, textShadow: `0 0 40px ${C.red}88`}}>5×</span>
        <span style={{fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 150, marginLeft: 24}}>ROT</span>
      </div>
      {/* Verlauf */}
      <Card at={0.35} out={2.9} glow={C.red} style={{top: 420, left: 120, right: 120, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
        <div style={{fontFamily: 'JetBrains Mono', fontSize: 30, letterSpacing: 4, color: C.grey}}>LETZTE 5 RUNDEN</div>
        <div style={{display: 'flex', gap: 22}}>{[0, 1, 2, 3, 4].map((k) => <Dot key={k} at={0.45 + k * 0.22} color={C.red} />)}</div>
      </Card>

      {/* Jetzt Schwarz? */}
      <Card at={2.95} out={4.5} glow={C.white} style={{top: 430, left: 170, right: 170, textAlign: 'center'}}>
        <div style={{fontFamily: 'JetBrains Mono', fontSize: 30, letterSpacing: 4, color: C.grey}}>NÄCHSTE RUNDE</div>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, marginTop: 10}}>
          <div style={{width: 90, height: 90, borderRadius: 45, background: '#111', border: '3px solid #fff8'}} />
          <span style={{fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 96}}>SCHWARZ</span>
          <Question size={84} weight="bold" color={C.gold} />
        </div>
      </Card>
      <Sticker at={3.75} out={4.45} color={C.gold} text="„MUSS DOCH KOMMEN“" rot={-5} style={{top: 660, left: 220}} />

      {/* Entscheide dich */}
      <Card at={4.55} glow={C.green} style={{top: 400, left: 90, width: 420, textAlign: 'center'}}>
        <div style={{fontFamily: 'JetBrains Mono', fontSize: 34, color: C.green}}>A</div>
        <div style={{fontWeight: 800, fontSize: 44, lineHeight: 1.15, marginTop: 6}}>Schwarz ist jetzt wahrscheinlicher</div>
      </Card>
      <Card at={4.75} glow={C.gold} style={{top: 400, right: 90, width: 420, textAlign: 'center'}}>
        <div style={{fontFamily: 'JetBrains Mono', fontSize: 34, color: C.gold}}>B</div>
        <div style={{fontWeight: 800, fontSize: 44, lineHeight: 1.15, marginTop: 6}}>Beides gleich wahrscheinlich</div>
      </Card>
      <Countdown at={5.2} seconds={3} style={{top: 1025, left: 455}} />
      {t > 4.55 && <div style={{position: 'absolute', top: 660, width: '100%', display: 'flex', justifyContent: 'center', gap: 14,
        opacity: interpolate(t, [4.6, 5], [0, 1], {extrapolateRight: 'clamp'})}}>
        <Brain size={52} weight="duotone" color={C.gold} />
        <span style={{fontFamily: 'JetBrains Mono', fontSize: 38, letterSpacing: 3, color: C.gold}}>ENTSCHEIDE DICH</span>
      </div>}

      <Captions words={demoWords} per={4} y={1530} />
      <Audio src={staticFile('demo-voice.mp3')} />
    </AbsoluteFill>
  );
};
