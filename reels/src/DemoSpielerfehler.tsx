import {AbsoluteFill, Audio, interpolate, staticFile} from 'remotion';
import {Brain, Question} from '@phosphor-icons/react';
import {C, Fonts} from './lib/brand';
import {Captions, Card, Countdown, Sfx, Sticker, punch, useIn, useT} from './lib/ui';
import {Roulette3D, ballBounces} from './lib/Roulette3D';
import {demoWords} from './demoWords';

const Dot: React.FC<{at: number; color: string}> = ({at, color}) => {
  const s = useIn(at, 8);
  return <div style={{width: 74, height: 74, borderRadius: 37, background: color, transform: `scale(${s})`,
    boxShadow: `0 0 26px ${color}aa`, border: '3px solid rgba(255,255,255,0.35)'}} />;
};

// Zeitplan (Sekunden) – an der Stimme ausgerichtet (demoWords)
const T = {dots: 0.45, card1Out: 2.35, card2: 2.6, schwarz: 2.74, sticker: 3.1, oder: 3.54, card2Out: 4.0,
  choiceA: 4.3, choiceB: 4.5, count: 5.6, end: 8.6};
export const DEMO_FRAMES = 288; // 9,6 s

export const DemoSpielerfehler: React.FC = () => {
  const {t} = useT();
  const titleIn = useIn(0, 11);
  const vign = interpolate(t, [0, 1], [0.2, 1], {extrapolateRight: 'clamp'});
  // Zoom-Stoesse auf den Schluesselmomenten + Countdown-Ticks
  const zoom = punch(t, [0, T.schwarz, T.sticker, T.choiceA, T.count, T.count + 1, T.count + 2], 0.022) * punch(t, [T.end], 0.05);
  // kurzes Wackeln bei "oder?"
  const sh = t > T.oder && t < T.oder + 0.3 ? Math.sin((t - T.oder) * 90) * 9 * (1 - (t - T.oder) / 0.3) : 0;
  const flash = interpolate(t, [T.end, T.end + 0.2], [0.55, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) * (t >= T.end ? 1 : 0);
  const qWiggle = t > T.oder ? Math.sin((t - T.oder) * 20) * 14 * Math.exp(-(t - T.oder) * 4) : 0;
  const zeitUm = useIn(T.end, 8);

  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, ${C.bg2}, ${C.bg1} 70%)`, fontFamily: 'Inter', color: C.white}}>
      <Fonts />
      <AbsoluteFill style={{transform: `scale(${zoom}) translateX(${sh}px)`}}>
        {/* weicher Lichtschein unter dem Rad */}
        <div style={{position: 'absolute', top: 810, left: 40, width: 1000, height: 640, borderRadius: '50%',
          background: `radial-gradient(ellipse, ${C.red}33, ${C.bg2}55 45%, transparent 70%)`, filter: 'blur(20px)'}} />
        <Roulette3D style={{position: 'absolute', top: 610}} dropAt={T.end} />
        <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 62%, transparent 40%, rgba(5,3,15,${0.85 * vign}) 80%)`}} />

        {/* Titel */}
        <div style={{position: 'absolute', top: 170, width: '100%', textAlign: 'center', transform: `scale(${titleIn})`}}>
          <span style={{fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 150, color: C.red,
            textShadow: `0 0 30px ${C.red}66, 0 4px 0 rgba(0,0,0,0.5)`}}>5×</span>
          <span style={{fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 150, marginLeft: 24, textShadow: '0 4px 0 rgba(0,0,0,0.5)'}}>ROT</span>
        </div>

        {/* Verlauf */}
        <Card at={0.35} out={T.card1Out} glow={C.red} style={{top: 420, left: 120, right: 120, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18}}>
          <div style={{fontFamily: 'JetBrains Mono', fontSize: 32, fontWeight: 600, letterSpacing: 4, color: 'rgba(244,241,255,0.7)'}}>LETZTE 5 RUNDEN</div>
          <div style={{display: 'flex', gap: 22}}>{[0, 1, 2, 3, 4].map((k) => <Dot key={k} at={T.dots + k * 0.22} color={C.red} />)}</div>
        </Card>

        {/* Jetzt Schwarz? */}
        <Card at={T.card2} out={T.card2Out} glow={C.white} style={{top: 430, left: 150, right: 150, textAlign: 'center'}}>
          <div style={{fontFamily: 'JetBrains Mono', fontSize: 32, fontWeight: 600, letterSpacing: 4, color: 'rgba(244,241,255,0.7)'}}>NÄCHSTE RUNDE</div>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, marginTop: 10}}>
            <div style={{width: 90, height: 90, borderRadius: 45, background: '#111', border: '3px solid #fff8'}} />
            <span style={{fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 96}}>SCHWARZ</span>
            <div style={{transform: `rotate(${qWiggle}deg) scale(${1 + Math.abs(qWiggle) / 60})`}}><Question size={84} weight="bold" color={C.gold} /></div>
          </div>
        </Card>
        <Sticker at={T.sticker} out={T.card2Out} color={C.gold} text="„MUSS DOCH KOMMEN“" rot={-5} style={{top: 660, left: 220}} />

        {/* Entscheide dich */}
        <Card at={T.choiceA} glow={C.green} style={{top: 400, left: 90, width: 420, textAlign: 'center'}}>
          <div style={{fontFamily: 'JetBrains Mono', fontSize: 34, fontWeight: 700, color: C.green}}>A</div>
          <div style={{fontWeight: 800, fontSize: 44, lineHeight: 1.15, marginTop: 6}}>Schwarz ist jetzt wahrscheinlicher</div>
        </Card>
        <Card at={T.choiceB} glow={C.gold} style={{top: 400, right: 90, width: 420, textAlign: 'center'}}>
          <div style={{fontFamily: 'JetBrains Mono', fontSize: 34, fontWeight: 700, color: C.gold}}>B</div>
          <div style={{fontWeight: 800, fontSize: 44, lineHeight: 1.15, marginTop: 6}}>Beides gleich wahrscheinlich</div>
        </Card>
        {t > T.choiceA && <div style={{position: 'absolute', top: 690, width: '100%', display: 'flex', justifyContent: 'center', gap: 14,
          opacity: interpolate(t, [T.choiceA, T.choiceA + 0.3], [0, 1], {extrapolateRight: 'clamp'})}}>
          <Brain size={52} weight="duotone" color={C.gold} />
          <span style={{fontFamily: 'JetBrains Mono', fontSize: 38, fontWeight: 600, letterSpacing: 3, color: C.gold}}>ENTSCHEIDE DICH</span>
        </div>}
        <Countdown at={T.count} seconds={3} size={210} style={{top: 1005, left: 435}} />
        <Sticker at={T.end} color={C.red} text="ZEIT UM!" rot={-6} style={{top: 1060, left: 330, fontSize: 70, color: C.white,
          transform: `rotate(-6deg) scale(${zeitUm * 1})`}} />
      </AbsoluteFill>

      {/* Blitz am Ende */}
      <AbsoluteFill style={{background: '#fff', opacity: flash, pointerEvents: 'none'}} />
      <Captions words={demoWords} per={4} y={1530} />

      {/* Ton: Stimme + eigene Soundeffekte */}
      <Audio src={staticFile('demo-voice.mp3')} volume={1} />
      {/* ruhige Klangflaeche, ganz leise */}
      <Audio src={staticFile('sfx/pad.mp3')} volume={(f) => interpolate(f / 30, [0, 1, 9, 9.6], [0, 0.16, 0.16, 0.05], {extrapolateRight: 'clamp'})} />
      {/* Kugel: weiches Rollen bis zum Absprung, dann Klacken bis sie im Fach liegt */}
      <Audio src={staticFile('sfx/kugel-rollen.mp3')} volume={(f) => interpolate(f / 30, [0, 0.5, ballBounces(T.end)[0], ballBounces(T.end)[1]], [0, 0.13, 0.13, 0], {extrapolateRight: 'clamp'})} />
      {ballBounces(T.end).map((b, i) => <Sfx key={'k' + i} at={b} name={`klack${(i % 4) + 1}`} vol={[0.32, 0.42, 0.34, 0.26, 0.2, 0.3][i]} />)}
      {/* Effekte – bewusst dezent */}
      <Sfx at={0} name="whoosh" vol={0.28} />
      <Sfx at={0.35} name="whoosh-kurz" vol={0.15} />
      {[0, 1, 2, 3, 4].map((k) => <Sfx key={k} at={T.dots + k * 0.22} name="pop-hoch" vol={0.22} />)}
      <Sfx at={T.card2} name="whoosh" vol={0.2} />
      <Sfx at={T.sticker} name="stamp" vol={0.38} />
      <Sfx at={T.oder} name="pop" vol={0.25} />
      <Sfx at={T.choiceA} name="pop" vol={0.28} />
      <Sfx at={T.choiceB} name="pop-hoch" vol={0.28} />
      <Sfx at={T.count} name="tick" vol={0.42} />
      <Sfx at={T.count + 1} name="tick" vol={0.42} />
      <Sfx at={T.count + 2} name="tock" vol={0.48} />
      <Sfx at={T.count} name="heartbeat" vol={0.3} />
      <Sfx at={T.count + 1} name="heartbeat" vol={0.35} />
      <Sfx at={T.count + 2} name="heartbeat" vol={0.4} />
      <Sfx at={T.count} name="riser" vol={0.14} />
      <Sfx at={T.end} name="impact" vol={0.32} />
    </AbsoluteFill>
  );
};
