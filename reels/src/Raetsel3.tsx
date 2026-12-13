import {AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, spring, staticFile} from 'remotion';
import {Brain, ChatCircleDots, PaperPlaneTilt, Question} from '@phosphor-icons/react';
import {C, Fonts} from './lib/brand';
import {Captions, Card, Countdown, Sfx, Sticker, punch, useIn, useT} from './lib/ui';
import {Doors3D} from './lib/Doors3D';
import {r3Words, P2} from './r3Words';

// Zeitplan (Sekunden), an der Stimme ausgerichtet (r3Words)
const T = {
  auto: 1.95, ziegen: 4.2, wahl: 5.05, wahlOut: 16.2, mod: 7.0, oeffnet: 9.3, ziege: 10.64, modOut: 11.75,
  bleib: 13.11, wechsel: 14.53, choiceOut: 16.1, egal: 17.33, fifty: 18.49, wirklich: 20.95, fiftyOut: 21.9,
  entscheide: 22.18, ab: 23.64, count: 25.2, zeitUm: 28.2,
  komm: P2 + 1.2, teil2: P2 + 2.51, folg: P2 + 4.64, schick: P2 + 6.93, ende: P2 + 9.6,
};
export const R3_FRAMES = 1200; // 40 s

const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
const label: React.CSSProperties = {fontFamily: 'JetBrains Mono', fontSize: 30, fontWeight: 700, letterSpacing: 4};

const Choice: React.FC<{at: number; out?: number; left: boolean; color: string; title: string; sub: string}> = ({at, out, left, color, title, sub}) => (
  <Card at={at} out={out} glow={color} style={{top: 330, [left ? 'left' : 'right']: 80, width: 430, textAlign: 'center'} as React.CSSProperties}>
    <div style={{...label, color}}>{sub}</div>
    <div style={{fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 70, marginTop: 4}}>{title}</div>
  </Card>
);

export const Raetsel3: React.FC = () => {
  const {t, f, fps} = useT();
  const titleIn = useIn(0, 11);
  const rise = spring({frame: f, fps, config: {damping: 16, stiffness: 90}});
  const open3 = spring({frame: f - T.oeffnet * fps, fps, config: {damping: 14, stiffness: 60}});
  const g1 = ease(t, T.wahl, T.wahl + 0.3) * (1 - ease(t, T.wahlOut, T.wahlOut + 0.3)) + ease(t, T.bleib, T.bleib + 0.3) * (1 - ease(t, T.choiceOut, T.choiceOut + 0.3));
  const g2 = ease(t, T.wechsel, T.wechsel + 0.3) * (1 - ease(t, T.choiceOut, T.choiceOut + 0.3)) + ease(t, T.ab + 0.4, T.ab + 0.7) * (1 - ease(t, T.zeitUm, T.zeitUm + 0.3));
  const g1b = ease(t, T.ab, T.ab + 0.3) * (1 - ease(t, T.zeitUm, T.zeitUm + 0.3));
  const shift = 1.2 * (ease(t, T.mod - 0.2, T.mod + 0.5) - ease(t, T.modOut, T.modOut + 0.6));
  const modX = interpolate(t, [T.mod, T.mod + 0.5, T.modOut, T.modOut + 0.5], [420, 0, 0, 460], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const bob = Math.sin(t * 5) * 6;
  const fiftyIn = useIn(T.fifty, 10);
  const fiftyOut = 1 - ease(t, T.fiftyOut, T.fiftyOut + 0.25);
  const shake = t > T.wirklich && t < T.wirklich + 0.45 ? Math.sin((t - T.wirklich) * 70) * 14 * (1 - (t - T.wirklich) / 0.45) : 0;
  const qIn = useIn(T.wirklich, 7);
  const zoom = punch(t, [0, T.auto, T.ziegen, T.wahl, T.ziege, T.fifty, T.wirklich, T.count, T.count + 1, T.count + 2], 0.018) * punch(t, [T.zeitUm, T.ende], 0.04);
  const flash = t >= T.zeitUm ? interpolate(t, [T.zeitUm, T.zeitUm + 0.2], [0.45, 0], {extrapolateRight: 'clamp'}) : 0;
  const endIn = useIn(T.ende, 9);
  const dim = ease(t, T.komm - 0.3, T.komm + 0.3) * 0.55;
  const folgClick = t > T.folg + 0.9;
  const clickS = useIn(T.folg + 0.9, 8);

  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, ${C.bg2}, ${C.bg1} 72%)`, fontFamily: 'Inter', color: C.white}}>
      <Fonts />
      <AbsoluteFill style={{transform: `scale(${zoom})`}}>
        {/* Lichtschein hinter den Tueren */}
        <div style={{position: 'absolute', top: 640, left: 0, width: 1080, height: 640, borderRadius: '50%',
          background: `radial-gradient(ellipse, ${C.gold}22, ${C.bg2}44 50%, transparent 72%)`, filter: 'blur(24px)'}} />
        <Doors3D style={{position: 'absolute', top: 520}} rise={rise} shift={shift}
          doors={[{glow: Math.min(1, g1 + g1b), open: 0}, {glow: g2, open: 0}, {glow: 0, open: open3}]} />
        <AbsoluteFill style={{background: `rgba(8,5,20,${dim})`}} />

        {/* Titel */}
        <div style={{position: 'absolute', top: 140, width: '100%', textAlign: 'center', transform: `scale(${titleIn})`,
          fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 104, textShadow: '0 4px 0 rgba(0,0,0,0.5)'}}>
          3 TÜREN <span style={{color: C.gold}}>·</span> <span style={{color: C.gold}}>1 AUTO</span>
        </div>

        {/* Was steckt dahinter */}
        <Card at={T.auto} out={T.wahl - 0.25} glow={C.red} style={{top: 320, left: 80, width: 430, height: 250, padding: '18px 20px', textAlign: 'center'}}>
          <Img src={staticFile('r3/auto-frei.png')} style={{height: 150, objectFit: 'contain'}} />
          <div style={{...label, fontSize: 36, color: C.white, marginTop: 8}}>1× AUTO</div>
        </Card>
        <Card at={T.ziegen} out={T.wahl - 0.25} glow={C.green} style={{top: 320, right: 80, width: 430, height: 250, padding: '18px 20px', textAlign: 'center'}}>
          <div style={{display: 'flex', justifyContent: 'center', gap: 6}}>
            <Img src={staticFile('r3/ziege-frei.png')} style={{height: 150}} />
            <Img src={staticFile('r3/ziege-frei.png')} style={{height: 150, transform: 'scaleX(-1)'}} />
          </div>
          <div style={{...label, fontSize: 36, color: C.white, marginTop: 8}}>2× ZIEGEN</div>
        </Card>

        {/* Deine Wahl */}
        <Sticker at={T.wahl + 0.25} out={T.wahlOut} color={C.gold} text="DEINE WAHL" rot={-6} style={{top: 600, left: 40}} />

        {/* Moderator */}
        {t > T.mod - 0.1 && t < T.modOut + 0.6 && (
          <Img src={staticFile('r3/moderator-frei.png')} style={{position: 'absolute', height: 430, top: 820 + bob, right: -10,
            transform: `translateX(${modX}px)`, filter: 'drop-shadow(0 18px 30px rgba(0,0,0,0.55))'}} />
        )}
        <Card at={T.mod + 0.2} out={T.oeffnet - 0.2} glow={C.gold} style={{top: 340, left: 150, right: 150, textAlign: 'center'}}>
          <div style={{...label, color: C.gold}}>DER MODERATOR</div>
          <div style={{fontWeight: 800, fontSize: 52, marginTop: 6}}>weiß, wo das Auto steht</div>
        </Card>
        <Sticker at={T.ziege} out={T.modOut + 0.2} color={C.red} text="ZIEGE!" rot={6} style={{top: 600, left: 640, color: C.white}} />

        {/* Bleiben oder wechseln */}
        <Choice at={T.bleib} out={T.choiceOut} left color={C.green} sub="BLEIBEN" title="TÜR 1" />
        <Choice at={T.wechsel} out={T.choiceOut} left={false} color={C.gold} sub="WECHSELN" title="TÜR 2" />

        {/* 50 : 50 ? */}
        <Sticker at={T.egal} out={T.fiftyOut} color={C.white} text="„IST DOCH EGAL“" rot={-5} style={{top: 300, left: 250}} />
        {t > T.fifty - 0.05 && t < T.fiftyOut + 0.3 && (
          <div style={{position: 'absolute', top: 380, width: '100%', textAlign: 'center', opacity: fiftyOut,
            transform: `translateX(${shake}px) scale(${fiftyIn})`}}>
            <span style={{fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 190, letterSpacing: -4, textShadow: `0 0 40px ${C.gold}55`}}>
              50 <span style={{color: C.gold}}>:</span> 50
            </span>
            {t > T.wirklich && <div style={{position: 'absolute', top: -40, right: 120, transform: `scale(${qIn}) rotate(12deg)`}}>
              <Question size={170} weight="bold" color={C.red} style={{filter: `drop-shadow(0 0 24px ${C.red})`}} />
            </div>}
          </div>
        )}

        {/* Entscheide dich */}
        {t > T.entscheide && t < T.zeitUm + 0.4 && (
          <div style={{position: 'absolute', top: 560, width: '100%', display: 'flex', justifyContent: 'center', gap: 14,
            opacity: interpolate(t, [T.entscheide, T.entscheide + 0.3, T.zeitUm, T.zeitUm + 0.3], [0, 1, 1, 0], {extrapolateRight: 'clamp'})}}>
            <Brain size={52} weight="duotone" color={C.gold} />
            <span style={{...label, fontSize: 40, color: C.gold}}>ENTSCHEIDE DICH</span>
          </div>
        )}
        <Choice at={T.ab} out={T.zeitUm} left color={C.green} sub="A" title="BLEIBEN" />
        <Choice at={T.ab + 0.4} out={T.zeitUm} left={false} color={C.gold} sub="B" title="WECHSELN" />
        {t < T.zeitUm + 0.25 && <div style={{opacity: 1 - ease(t, T.zeitUm, T.zeitUm + 0.25)}}><Countdown at={T.count} seconds={3} size={210} style={{top: 1215, left: 435}} /></div>}
        <Sticker at={T.zeitUm} out={P2 + 0.9} color={C.red} text="ZEIT UM!" rot={-6} style={{top: 885, left: 330, fontSize: 70, color: C.white}} />

        {/* Teil 2: Kommentare, Aufloesung, Folgen, Teilen */}
        <Card at={T.komm} out={T.folg - 0.25} glow={C.gold} style={{top: 330, left: 110, right: 110, display: 'flex', alignItems: 'center', gap: 26}}>
          <ChatCircleDots size={110} weight="duotone" color={C.gold} />
          <div><div style={{...label, color: C.gold}}>DEINE ANTWORT</div>
            <div style={{fontWeight: 800, fontSize: 54, lineHeight: 1.1}}>in die Kommentare</div></div>
        </Card>
        <Sticker at={T.teil2} out={T.folg - 0.25} color={C.green} text="TEIL 2: AUFLÖSUNG" rot={-4} style={{top: 590, left: 230}} />
        <Card at={T.folg} out={T.ende - 0.25} glow={C.white} style={{top: 330, left: 110, right: 110, display: 'flex', alignItems: 'center', gap: 26}}>
          <Img src={staticFile('r3/logo.png')} style={{width: 130, height: 130, borderRadius: 65, border: `3px solid ${C.gold}`}} />
          <div style={{flex: 1}}>
            <div style={{fontWeight: 800, fontSize: 44}}>@nochmal.nachdenken</div>
            <div style={{marginTop: 12, display: 'inline-block', padding: '10px 34px', borderRadius: 14, fontWeight: 800, fontSize: 38,
              background: folgClick ? 'rgba(255,255,255,0.14)' : '#4a7dff', transform: `scale(${folgClick ? 0.92 + 0.08 * clickS : 1})`}}>
              {folgClick ? 'Gefolgt ✓' : 'Folgen'}
            </div>
          </div>
        </Card>
        <Sticker at={T.schick} out={T.ende - 0.25} color={C.gold} text="SCHICK'S JEMANDEM ➜" rot={-4} style={{top: 600, left: 200}} />
        {t > T.schick && t < T.ende && <div style={{position: 'absolute', top: 640, right: 120,
          transform: `translate(${(t - T.schick) * 60}px, ${-(t - T.schick) * 40}px) rotate(-12deg)`, opacity: 1 - ease(t, T.ende - 0.5, T.ende)}}>
          <PaperPlaneTilt size={96} weight="duotone" color={C.gold} />
        </div>}

        {/* Ende: Marke */}
        {t > T.ende - 0.05 && (
          <div style={{position: 'absolute', top: 360, width: '100%', textAlign: 'center', transform: `scale(${endIn}) rotate(-3deg)`}}>
            <div style={{display: 'inline-block', border: `8px solid ${C.gold}`, borderRadius: 26, padding: '18px 40px',
              fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 92, lineHeight: 1.05, color: C.gold, background: 'rgba(8,5,20,0.75)'}}>
              NOCHMAL<br />NACHDENKEN?
            </div>
          </div>
        )}
      </AbsoluteFill>

      <AbsoluteFill style={{background: '#fff', opacity: flash}} />
      <Captions words={r3Words} per={4} y={1530} sentences />

      {/* Ton */}
      <Audio src={staticFile('r3-teil1-s.mp3')} />
      <Sequence from={Math.round(P2 * 30)} layout="none"><Audio src={staticFile('r3-teil2-s.mp3')} /></Sequence>
      <Audio src={staticFile('sfx/pad-lang.mp3')} volume={(fr) => interpolate(fr / 30, [0, 1.5, 38.5, 40], [0, 0.16, 0.16, 0.04], {extrapolateRight: 'clamp'})} />
      <Sfx at={0} name="whoosh" vol={0.28} />
      <Sfx at={T.auto} name="ding" vol={0.22} />
      <Sfx at={T.ziegen} name="pop-hoch" vol={0.25} />
      <Sfx at={T.ziegen + 0.15} name="pop" vol={0.22} />
      <Sfx at={T.wahl + 0.25} name="stamp" vol={0.35} />
      <Sfx at={T.mod} name="whoosh" vol={0.22} />
      <Sfx at={T.oeffnet} name="tuer" vol={0.45} />
      <Sfx at={T.ziege} name="maeh" vol={0.3} />
      <Sfx at={T.ziege} name="stamp" vol={0.28} />
      <Sfx at={T.modOut} name="whoosh-kurz" vol={0.15} />
      <Sfx at={T.bleib} name="pop" vol={0.26} />
      <Sfx at={T.wechsel} name="pop-hoch" vol={0.26} />
      <Sfx at={T.egal} name="stamp" vol={0.3} />
      <Sfx at={T.fifty} name="whoosh-kurz" vol={0.2} />
      <Sfx at={T.wirklich} name="stamp" vol={0.38} />
      <Sfx at={T.ab} name="pop" vol={0.26} />
      <Sfx at={T.ab + 0.4} name="pop-hoch" vol={0.26} />
      {[0, 1, 2].map((k) => <Sfx key={'t' + k} at={T.count + k} name={k === 2 ? 'tock' : 'tick'} vol={k === 2 ? 0.48 : 0.42} />)}
      {[0, 1, 2].map((k) => <Sfx key={'h' + k} at={T.count + k} name="heartbeat" vol={0.3 + 0.05 * k} />)}
      <Sfx at={T.count} name="riser" vol={0.14} />
      <Sfx at={T.zeitUm} name="impact" vol={0.32} />
      <Sfx at={T.komm} name="whoosh-kurz" vol={0.18} />
      <Sfx at={T.teil2} name="stamp" vol={0.3} />
      <Sfx at={T.folg} name="whoosh-kurz" vol={0.18} />
      <Sfx at={T.folg + 0.9} name="pop-hoch" vol={0.3} />
      <Sfx at={T.schick} name="whoosh" vol={0.2} />
      <Sfx at={T.ende} name="stamp" vol={0.4} />
    </AbsoluteFill>
  );
};
