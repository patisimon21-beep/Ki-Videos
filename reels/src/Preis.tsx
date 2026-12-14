// Reel "19,99 vs 20 Euro" (2D). Stimme: ElevenLabs (public/pr/stimme.mp3). Fakt: Linksziffern-Effekt (left-digit bias).
import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {Fonts} from './lib/brand';
import {Captions, Sfx, useT} from './lib/ui';
import {Big, Flash, bk, cl, CREAM, GRN, INK, OUTL, RED, YEL} from './Schlange';

export const PR_FRAMES = 870;
const W: [number, number, string][] = [[0, 0.52, 'Neunzehn'], [0.64, 1.84, 'neunundneunzig.'], [1.92, 2.24, 'Oder'], [2.48, 2.88, 'zwanzig'], [2.96, 3.44, 'Euro.'], [3.84, 4, 'Ein'], [4.24, 4.72, 'einziger'], [4.8, 5.04, 'Cent'], [5.12, 5.92, 'Unterschied.'],
  [6.267, 6.32, 'Und'], [6.4, 6.88, 'trotzdem'], [6.96, 7.12, 'fühlt'], [7.16, 7.28, 'sich'], [7.4, 7.52, 'der'], [7.56, 7.76, 'eine'], [7.84, 8.16, 'Preis'], [8.32, 8.56, 'viel'], [8.72, 9.04, 'billiger'], [9.12, 9.36, 'an.'],
  [9.867, 9.92, 'Das'], [10, 10.08, 'ist'], [10.12, 10.24, 'kein'], [10.32, 10.8, 'Zufall.'], [11.2, 11.28, 'Wir'], [11.4, 11.52, 'lesen'], [11.6, 12, 'Preise'], [12.08, 12.24, 'von'], [12.4, 12.64, 'links'], [12.68, 12.8, 'nach'], [12.88, 13.28, 'rechts'],
  [13.6, 13.68, 'und'], [13.76, 14, 'bleiben'], [14.08, 14.16, 'an'], [14.24, 14.32, 'der'], [14.4, 14.72, 'ersten'], [14.8, 15.12, 'Ziffer'], [15.2, 15.52, 'hängen.'],
  [16.08, 16.16, 'Eine'], [16.24, 16.48, 'Eins'], [16.52, 16.88, 'vorne:'], [17.2, 17.48, 'klingt'], [17.52, 17.6, 'nach'], [17.76, 18.24, 'wenig.'], [18.64, 18.88, 'Eine'], [18.96, 19.2, 'Zwei'], [19.36, 19.76, 'vorne:'], [20.08, 20.32, 'klingt'], [20.373, 20.48, 'nach'], [20.56, 21.16, 'teuer.'],
  [21.413, 21.68, 'Händler'], [21.76, 22.08, 'wissen'], [22.24, 22.56, 'das.'], [22.72, 23.12, 'Darum'], [23.28, 23.44, 'enden'], [23.52, 23.68, 'so'], [23.76, 24, 'viele'], [24.08, 24.4, 'Preise'], [24.48, 24.64, 'auf'], [24.72, 25.68, 'neunundneunzig.'],
  [26.293, 26.6, 'Und?'], [26.8, 26.88, 'Wie'], [26.96, 27.12, 'oft'], [27.2, 27.28, 'hat'], [27.32, 27.52, 'dich'], [27.6, 27.68, 'das'], [27.72, 27.84, 'schon'], [27.92, 28.64, 'erwischt?']];
const STR: React.CSSProperties = {WebkitTextStroke: '6px ' + INK, paintOrder: 'stroke fill', fontFamily: 'Anton'};
const Tag: React.FC<{t: number; a: number; x: number; y: number; text: string; col: string; size?: number; rot?: number; scale?: number}> = ({t, a, x, y, text, col, size = 150, rot = 0, scale = 1}) => {
  const s = cl(t, a, a + 0.3, bk);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s * scale}) rotate(${rot}deg)`, background: col, border: `10px solid ${INK}`, borderRadius: 36, padding: '10px 40px', fontFamily: 'Anton', fontSize: size, color: INK, boxShadow: '0 14px 0 rgba(0,0,0,0.25)', whiteSpace: 'nowrap'}}>
    <div style={{position: 'absolute', left: -34, top: '50%', width: 36, height: 36, borderRadius: 18, background: CREAM, border: `8px solid ${INK}`, transform: 'translateY(-50%)'}} />{text}</div>;
};
export const Preis: React.FC = () => {
  const {t} = useT();
  const cuts = [0, 3.6, 6.2, 9.8, 16.0, 21.4, 26.2];
  const punch = 1 + cuts.reduce((a, c) => a + (t >= c ? 0.06 * Math.exp(-(t - c) * 10) : 0), 0);
  const sc = (a: number, b: number) => t >= a && t < b;
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, #b9f3d6, ${CREAM} 55%, #ffe0a8)`}}>
      <Fonts /><style>{`@font-face {font-family: 'Anton'; src: url('${staticFile('Anton-Regular.ttf')}');}`}</style>
      <AbsoluteFill style={{background: 'repeating-linear-gradient(90deg, rgba(27,18,48,0.05) 0 60px, transparent 60px 120px)'}} />
      <AbsoluteFill style={{transform: `scale(${punch})`}}>
        {/* S1 0-3.6: zwei Schilder */}
        {sc(0, 3.6) && <>
          <Tag t={t} a={0.1} x={540} y={470} text="19,99 €" col={GRN} size={190} rot={-3} />
          <Tag t={t} a={2.3} x={540} y={820} text="20,00 €" col={YEL} size={190} rot={3} />
          <Big text="WAS IST BILLIGER?" t={t} a={3.0} b={3.6} top={1150} size={120} col="#fff" />
        </>}
        {/* S2 3.6-6.2: 1 Cent */}
        {sc(3.6, 6.2) && <>
          <Big text="1" t={t} a={4.0} b={6.2} top={380} size={640} col={YEL} rot={-4} />
          <Big text="CENT" t={t} a={4.7} b={6.2} top={1000} size={260} col="#fff" rot={3} />
        </>}
        {/* S3 6.2-9.8: fühlt sich billiger an */}
        {sc(6.2, 9.8) && <>
          <Tag t={t} a={6.2} x={540} y={520} text="19,99 €" col={GRN} size={190} rot={-3} scale={1 + 0.08 * Math.sin(t * 6)} />
          <Tag t={t} a={6.4} x={540} y={900} text="20,00 €" col={YEL} size={190} rot={3} scale={0.8} />
          <Big text="BILLIGER?!" t={t} a={8.4} b={9.8} top={1180} size={190} col={RED} rot={-4} />
        </>}
        {/* S4 9.8-16: von links nach rechts, erste Ziffer */}
        {sc(9.8, 16) && <>
          <div style={{position: 'absolute', top: 430, left: 0, right: 0, textAlign: 'center', ...STR, fontSize: 300, color: '#fff'}}>
            <span style={{color: t > 14.4 ? RED : '#fff', display: 'inline-block', transform: `scale(${t > 14.4 ? 1.25 + 0.08 * Math.sin(t * 12) : 1})`}}>1</span>9,99</div>
          <div style={{position: 'absolute', top: 850, left: 0, right: 0, textAlign: 'center', fontSize: 200, opacity: cl(t, 12.0, 12.4), transform: `translateX(${(cl(t, 12.0, 13.3) - 0.5) * 700}px)`}}>👁️➡️</div>
          <Big text="ERSTE ZIFFER" t={t} a={14.4} b={16} top={1150} size={150} col={YEL} rot={-3} />
        </>}
        {/* S5 16-21.4: 1 = wenig, 2 = teuer */}
        {sc(16, 21.4) && <>
          <div style={{position: 'absolute', left: 60, top: 420, width: 450, textAlign: 'center', transform: `scale(${cl(t, 16.1, 16.4, bk) * (1 - 0.0)})`}}>
            <div style={{...STR, fontSize: 420, color: GRN, lineHeight: 1}}>1</div><div style={{...STR, fontSize: 90, color: '#fff'}}>WENIG</div></div>
          <div style={{position: 'absolute', right: 60, top: 420, width: 450, textAlign: 'center', transform: `scale(${cl(t, 18.7, 19.0, bk)})`}}>
            <div style={{...STR, fontSize: 420, color: RED, lineHeight: 1}}>2</div><div style={{...STR, fontSize: 90, color: '#fff'}}>TEUER</div></div>
          <Big text="1 CENT MEHR" t={t} a={20.4} b={21.4} top={1150} size={130} col={YEL} rot={-2} />
        </>}
        {/* S6 21.4-26.2: Händler / 99 */}
        {sc(21.4, 26.2) && <>
          {['4,99 €', '9,99 €', '19,99 €', '49,99 €'].map((p, i) => <Tag key={p} t={t} a={22.2 + i * 0.35} x={i % 2 ? 640 : 440} y={380 + i * 250} text={p} col={i % 2 ? GRN : YEL} size={120} rot={(i - 1.5) * 4} />)}
          <Big text="99" t={t} a={24.7} b={26.2} top={1380} size={300} col={RED} rot={-4} />
        </>}
        {/* S7 26.2-29: Frage */}
        {sc(26.2, 30) && <>
          <Tag t={t} a={26.3} x={540} y={520} text="19,99 €" col={GRN} size={190} rot={-3} />
          <Big text={<>WIE OFT<br />ERWISCHT?</>} t={t} a={27.3} b={30} top={880} size={200} col={YEL} rot={-3} />
        </>}
      </AbsoluteFill>
      {cuts.map((c, i) => <Flash key={i} t={t} at={c} />)}
      <Captions words={W} per={4} y={1560} sentences />
      <AbsoluteFill style={{background: '#000', opacity: cl(t, 28.6, 29, (x) => x)}} />
      <Audio src={staticFile('pr/stimme.mp3')} />
      <Audio src={staticFile('sfx/pad-lang.mp3')} volume={0.1} />
      {cuts.map((c, i) => <Sfx key={'c' + i} at={c} name={i % 2 ? 'whoosh-kurz' : 'pop'} vol={0.35} />)}
      <Sfx at={4.0} name="impact" vol={0.6} /><Sfx at={8.4} name="stamp" vol={0.6} /><Sfx at={14.4} name="stamp" vol={0.6} /><Sfx at={24.7} name="impact" vol={0.7} /><Sfx at={27.3} name="ding" vol={0.4} />
    </AbsoluteFill>
  );
};
