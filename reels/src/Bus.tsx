// Reel "Der Bus kommt nie" (2D). Stimme: ElevenLabs (public/bus/stimme.mp3). Fakt: Wartezeit-Paradox, Luecken 2 und 18 Min (Mittel 10): erwartete Wartezeit 8,2 Min, 90 % Landung in der langen Luecke.
import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {Fonts} from './lib/brand';
import {Captions, Sfx, useT} from './lib/ui';
import {Big, Flash, Person, bk, cl, CREAM, GRN, INK, RED, YEL, BLU} from './Schlange';

export const BUS_FRAMES = 810;
const W: [number, number, string][] = [[0, 0.16, 'Der'], [0.24, 0.4, 'Bus'], [0.48, 0.8, 'kommt'], [0.92, 1.04, 'alle'], [1.2, 1.36, 'zehn'], [1.44, 2.24, 'Minuten.'], [2.32, 2.4, 'Du'], [2.52, 2.8, 'wartest'], [2.84, 2.88, 'im'], [2.96, 3.28, 'Schnitt'], [3.44, 3.92, 'fünf.'], [4.4, 4.96, 'Falsch.'],
  [5.44, 5.52, 'Denn'], [5.68, 5.92, 'alle'], [6.08, 6.24, 'zehn'], [6.32, 6.8, 'Minuten'], [6.88, 7.28, 'heißt:'], [7.52, 7.68, 'im'], [7.84, 8.68, 'Durchschnitt.'], [8.88, 9.12, 'Mal'], [9.2, 9.36, 'kommt'], [9.4, 9.44, 'er'], [9.493, 9.6, 'nach'], [9.68, 9.84, 'zwei'], [9.92, 10.64, 'Minuten,'], [10.72, 10.8, 'mal'], [10.84, 10.96, 'nach'], [11.04, 11.6, 'achtzehn.'],
  [12.053, 12.08, 'Du'], [12.16, 12.48, 'kommst'], [12.56, 13.12, 'irgendwann'], [13.2, 13.44, 'an.'], [13.76, 13.92, 'Und'], [14.04, 14.32, 'landest'], [14.44, 14.56, 'in'], [14.64, 14.8, 'neun'], [14.88, 15.12, 'von'], [15.16, 15.36, 'zehn'], [15.44, 15.76, 'Fällen'], [15.84, 15.92, 'in'], [16, 16.08, 'der'], [16.16, 16.4, 'langen'], [16.48, 17, 'Lücke.'],
  [17.253, 17.6, 'Deshalb'], [17.72, 18, 'wartest'], [18.04, 18.08, 'du'], [18.16, 18.24, 'im'], [18.32, 18.56, 'Schnitt'], [18.64, 18.8, 'gut'], [18.96, 19.2, 'acht'], [19.28, 19.92, 'Minuten,'], [20, 20.24, 'nicht'], [20.32, 20.92, 'fünf.'],
  [21.227, 21.28, 'Das'], [21.36, 21.44, 'ist'], [21.52, 21.68, 'nicht'], [21.76, 22, 'deine'], [22.08, 22.6, 'Schuld.'], [22.72, 22.8, 'Das'], [22.88, 22.96, 'ist'], [23.04, 24.04, 'Statistik.'],
  [24.453, 24.76, 'Und,'], [24.96, 25.04, 'wie'], [25.12, 25.28, 'lange'], [25.4, 25.6, 'wartest'], [25.64, 25.68, 'du'], [25.76, 26, 'gerade'], [26.08, 26.64, 'schon?']];
const STR: React.CSSProperties = {WebkitTextStroke: '6px ' + INK, paintOrder: 'stroke fill', fontFamily: 'Anton'};
// Zeitleiste 20 Min: Luecke 2 (kurz) + Luecke 18 (lang), 48 px pro Minute
const X0 = 60, PX = 48;
const Bar: React.FC<{t: number; a: number; y: number; mark?: number; you?: number}> = ({t, a, y, mark = 0, you}) => {
  const s = cl(t, a, a + 0.4, bk);
  return (<div style={{position: 'absolute', left: 0, top: y, width: 1080, height: 300, opacity: s}}>
    <div style={{position: 'absolute', left: X0, top: 130, width: 2 * PX, height: 70, background: GRN, border: `7px solid ${INK}`, borderRadius: '20px 0 0 20px', boxSizing: 'border-box'}} />
    <div style={{position: 'absolute', left: X0 + 2 * PX, top: 130, width: 18 * PX, height: 70, background: RED, border: `7px solid ${INK}`, borderRadius: '0 20px 20px 0', boxSizing: 'border-box', boxShadow: mark ? `0 0 0 ${mark * 14}px rgba(255,77,94,0.35)` : undefined}} />
    <div style={{position: 'absolute', left: X0 + 2 * PX, width: 18 * PX, top: 134, textAlign: 'center', ...STR, fontSize: 56, color: '#fff', WebkitTextStroke: '5px ' + INK}}>18 MIN</div>
    <div style={{position: 'absolute', left: X0 - 40, top: 10, fontSize: 100}}>🚌</div><div style={{position: 'absolute', left: X0 + 2 * PX - 40, top: 10, fontSize: 100}}>🚌</div><div style={{position: 'absolute', left: X0 + 20 * PX - 40, top: 10, fontSize: 100}}>🚌</div>
    <div style={{position: 'absolute', left: X0 - 10, top: 215, ...STR, fontSize: 56, color: GRN, WebkitTextStroke: '5px ' + INK}}>2 MIN</div>
    {you !== undefined && <div style={{position: 'absolute', left: X0 + you * PX, top: 40, transform: 'translateX(-50%)', textAlign: 'center'}}><div style={{...STR, fontSize: 64, color: YEL, WebkitTextStroke: '6px ' + INK}}>DU</div><div style={{fontSize: 60, lineHeight: '50px'}}>⬇️</div></div>}
  </div>);
};
export const Bus: React.FC = () => {
  const {t} = useT();
  const cuts = [0, 4.4, 5.4, 8.8, 12.0, 17.2, 21.2, 24.3];
  const punch = 1 + cuts.reduce((a, c) => a + (t >= c ? 0.06 * Math.exp(-(t - c) * 10) : 0), 0);
  const sc = (a: number, b: number) => t >= a && t < b;
  // "DU" landet mehrfach zufaellig: 9 von 10 in der langen Luecke (Positionen in Minuten)
  const lands = [5, 12, 3.5, 17, 9, 14, 7.5, 19, 11, 1];
  const li = Math.min(lands.length - 1, Math.max(0, Math.floor((t - 12.1) / 0.45)));
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, #9fd8ff, ${CREAM} 55%, #ffe0a8)`}}>
      <Fonts /><style>{`@font-face {font-family: 'Anton'; src: url('${staticFile('Anton-Regular.ttf')}');}`}</style>
      <AbsoluteFill style={{background: 'repeating-linear-gradient(90deg, rgba(27,18,48,0.05) 0 60px, transparent 60px 120px)'}} />
      <AbsoluteFill style={{transform: `scale(${punch})`}}>
        {/* S1 0-4.4: Haltestelle, "5 Min?" */}
        {sc(0, 4.4) && <>
          <div style={{position: 'absolute', left: 120, top: 330, width: 280, height: 560, background: BLU, border: `10px solid ${INK}`, borderRadius: 30}}><div style={{...STR, fontSize: 90, color: '#fff', textAlign: 'center', marginTop: 40}}>BUS</div><div style={{fontSize: 150, textAlign: 'center'}}>🚏</div></div>
          <Person t={t} x={640} y={720} col="#ffd23f" mood={t > 2.4 ? 'neutral' : 'grumpy'} s={1.6} you />
          <Big text={<>ALLE<br />10 MIN</>} t={t} a={0.3} b={4.4} top={1000} size={190} col="#fff" rot={-3} />
          <Big text="Ø 5 MIN" t={t} a={2.9} b={4.4} top={1330} size={130} col={YEL} rot={2} />
        </>}
        {/* S2 4.4-5.4: Falsch */}
        {sc(4.4, 5.4) && <Big text="FALSCH!" t={t} a={4.4} b={5.4} top={650} size={340} col={RED} rot={-5} />}
        {/* S3 5.4-8.8: Durchschnitt */}
        {sc(5.4, 8.8) && <>
          <Big text="ALLE 10 MIN" t={t} a={5.5} b={8.8} top={420} size={170} col="#fff" rot={-2} />
          <Big text="=" t={t} a={7.0} b={8.8} top={680} size={200} col={YEL} />
          <Big text={<>DURCH-<br />SCHNITT</>} t={t} a={7.7} b={8.8} top={900} size={240} col={YEL} rot={3} />
        </>}
        {/* S4 8.8-12: 2 und 18 */}
        {sc(8.8, 12) && <>
          <Bar t={t} a={8.8} y={480} />
          <Big text="2" t={t} a={9.7} b={12} top={900} size={360} col={GRN} rot={-4} />
          <Big text="18" t={t} a={11.0} b={12} top={1250} size={360} col={RED} rot={4} />
        </>}
        {/* S5 12-17.2: DU landest zufaellig */}
        {sc(12, 17.2) && <>
          <Bar t={t} a={12} y={520} you={t < 15.3 ? lands[li] : 11} mark={t > 14.6 ? 1 : 0} />
          <Big text="9 VON 10" t={t} a={14.6} b={17.2} top={950} size={300} col={RED} rot={-3} />
          <Big text="LANGE LÜCKE" t={t} a={16.0} b={17.2} top={1330} size={140} col="#fff" rot={2} />
        </>}
        {/* S6 17.2-21.2: 8,2 statt 5 */}
        {sc(17.2, 21.2) && <>
          <Big text="Ø 8,2 MIN" t={t} a={17.5} b={21.2} top={430} size={250} col={RED} rot={-3} />
          <div style={{position: 'absolute', top: 820, left: 0, right: 0, textAlign: 'center', ...STR, fontSize: 280, color: '#fff', opacity: cl(t, 20.2, 20.5), transform: 'rotate(3deg)'}}>
            <span style={{textDecoration: 'line-through', textDecorationThickness: 24, textDecorationColor: RED}}>5 MIN</span></div>
        </>}
        {/* S7 21.2-24.3: nicht deine Schuld */}
        {sc(21.2, 24.3) && <>
          <Big text={<>NICHT<br />DEINE SCHULD</>} t={t} a={21.3} b={24.3} top={450} size={190} col="#fff" rot={-3} />
          <Big text="STATISTIK" t={t} a={22.9} b={24.3} top={1000} size={260} col={YEL} rot={3} />
        </>}
        {/* S8 24.3-27: Frage */}
        {sc(24.3, 28) && <>
          <div style={{position: 'absolute', top: 360, left: 0, right: 0, textAlign: 'center', fontSize: 380, transform: `scale(${cl(t, 24.4, 24.8, bk)}) rotate(${Math.sin(t * 8) * 6}deg)`}}>⏱️</div>
          <Big text={<>WIE LANGE<br />SCHON?</>} t={t} a={25.2} b={28} top={950} size={220} col={YEL} rot={-3} />
        </>}
      </AbsoluteFill>
      {cuts.map((c, i) => <Flash key={i} t={t} at={c} />)}
      <Captions words={W} per={4} y={1560} sentences />
      <AbsoluteFill style={{background: '#000', opacity: cl(t, 26.6, 27, (x) => x)}} />
      <Audio src={staticFile('bus/stimme.mp3')} />
      <Audio src={staticFile('sfx/pad-lang.mp3')} volume={0.1} />
      {cuts.map((c, i) => <Sfx key={'c' + i} at={c} name={i % 2 ? 'whoosh-kurz' : 'pop'} vol={0.35} />)}
      <Sfx at={4.4} name="impact" vol={0.7} /><Sfx at={7.7} name="stamp" vol={0.6} /><Sfx at={14.6} name="stamp" vol={0.7} /><Sfx at={18.4} name="impact" vol={0.6} /><Sfx at={22.9} name="stamp" vol={0.6} /><Sfx at={25.2} name="ding" vol={0.4} />
    </AbsoluteFill>
  );
};
