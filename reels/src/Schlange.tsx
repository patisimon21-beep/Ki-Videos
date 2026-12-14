// Reel "Die andere Schlange ist immer schneller" (2D, Remotion). Stimme: ElevenLabs (public/sk/stimme.mp3). Fakt: bei 3 gleich schnellen Kassen ist deine nur mit 1/3 die schnellste.
import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, staticFile} from 'remotion';
import {Fonts} from './lib/brand';
import {Captions, Sfx, useT} from './lib/ui';

export const SK_FRAMES = 780;
const W: [number, number, string][] = [[0, 0.16, 'Die'], [0.24, 0.56, 'andere'], [0.64, 0.88, 'Schlange'], [0.96, 1.2, 'ist'], [1.28, 1.52, 'immer'], [1.68, 2.24, 'schneller.'], [2.64, 2.88, 'Kennst'], [2.92, 2.96, 'du'], [3.04, 3.413, 'das?'],
  [3.72, 3.92, 'Drei'], [4, 4.56, 'Kassen.'], [4.72, 4.96, 'Gleich'], [5.04, 5.36, 'lang.'], [5.68, 5.76, 'Du'], [5.84, 6, 'suchst'], [6.08, 6.16, 'dir'], [6.2, 6.4, 'eine'], [6.48, 7, 'aus.'],
  [7.253, 7.28, 'Die'], [7.44, 7.8, 'Chance,'], [7.84, 8, 'dass'], [8.08, 8.4, 'deine'], [8.48, 8.56, 'die'], [8.6, 9.04, 'schnellste'], [9.2, 9.56, 'ist?'], [9.76, 9.92, 'Nur'], [10, 10.24, 'eins'], [10.32, 10.48, 'zu'], [10.52, 10.88, 'drei.'],
  [11.387, 11.44, 'Das'], [11.52, 11.84, 'heißt:'], [12.16, 12.32, 'In'], [12.48, 12.72, 'zwei'], [12.88, 13.04, 'von'], [13.12, 13.36, 'drei'], [13.44, 13.84, 'Fällen'], [13.92, 14.08, 'zieht'], [14.16, 14.32, 'eine'], [14.48, 14.8, 'andere'], [14.88, 14.96, 'an'], [15.04, 15.12, 'dir'], [15.2, 15.6, 'vorbei.'],
  [16.16, 16.24, 'Und'], [16.32, 16.56, 'das'], [16.64, 16.88, 'merkst'], [16.96, 17.04, 'du'], [17.12, 17.36, 'dir.'], [17.68, 17.76, 'Wenn'], [17.84, 17.92, 'du'], [17.973, 18.24, 'schneller'], [18.32, 18.72, 'bist,'], [18.8, 19.04, 'vergisst'], [19.08, 19.12, 'du'], [19.2, 19.28, 'es'], [19.36, 19.96, 'sofort.'],
  [20.267, 20.32, 'Das'], [20.4, 20.48, 'ist'], [20.52, 20.72, 'nicht'], [20.8, 20.96, 'dein'], [21.04, 21.48, 'Pech.'], [21.6, 21.68, 'Das'], [21.76, 21.84, 'ist'], [21.92, 22.32, 'Mathe.'],
  [22.933, 23.36, 'Und,'], [23.44, 23.68, 'in'], [23.76, 24, 'welcher'], [24.08, 24.32, 'Schlange'], [24.4, 24.64, 'stehst'], [24.72, 24.8, 'du'], [24.88, 25.6, 'gerade?']];
export const YEL = '#ffd23f', INK = '#1b1230', RED = '#ff4d5e', GRN = '#2ee59d', BLU = '#3b82f6', CREAM = '#fff6e0';
export const cl = (t: number, a: number, b: number, e?: (x: number) => number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
export const bk = Easing.out(Easing.back(2));
export const OUTL: React.CSSProperties = {WebkitTextStroke: '10px ' + INK, paintOrder: 'stroke fill', fontFamily: 'Anton', textShadow: '0 10px 0 rgba(0,0,0,0.25)'};
// --- Figur
export const Person: React.FC<{x: number; y: number; col: string; mood: 'grumpy' | 'happy' | 'neutral' | 'shock'; s?: number; you?: boolean; t: number; op?: number}> = ({x, y, col, mood, s = 1, you, t, op = 1}) => {
  const bob = Math.sin(t * 5 + x) * 3;
  return (
    <div style={{position: 'absolute', left: x, top: y + bob, transform: `translate(-50%,-50%) scale(${s})`, opacity: op}}>
      <div style={{width: 130, height: 120, margin: '0 auto', background: col, borderRadius: '60px 60px 30px 30px', border: `6px solid ${INK}`}} />
      <div style={{position: 'absolute', top: -78, left: 20, width: 90, height: 90, borderRadius: 45, background: '#ffcf9f', border: `6px solid ${INK}`}}>
        <div style={{position: 'absolute', top: 34, left: 18, width: 14, height: 14, borderRadius: 7, background: INK}} /><div style={{position: 'absolute', top: 34, right: 18, width: 14, height: 14, borderRadius: 7, background: INK}} />
        {mood === 'grumpy' && <><div style={{position: 'absolute', top: 22, left: 10, width: 30, height: 6, background: INK, transform: 'rotate(18deg)'}} /><div style={{position: 'absolute', top: 22, right: 10, width: 30, height: 6, background: INK, transform: 'rotate(-18deg)'}} /><div style={{position: 'absolute', top: 62, left: 28, width: 34, height: 16, borderRadius: '16px 16px 0 0', border: `5px solid ${INK}`, borderBottom: 'none'}} /></>}
        {mood === 'happy' && <div style={{position: 'absolute', top: 54, left: 24, width: 42, height: 20, borderRadius: '0 0 24px 24px', background: INK}} />}
        {mood === 'neutral' && <div style={{position: 'absolute', top: 66, left: 28, width: 34, height: 6, background: INK}} />}
        {mood === 'shock' && <div style={{position: 'absolute', top: 58, left: 33, width: 24, height: 26, borderRadius: 13, background: INK}} />}
      </div>
      {you && <div style={{position: 'absolute', top: -170, left: '50%', transform: 'translateX(-50%)', background: YEL, color: INK, fontFamily: 'Anton', fontSize: 52, padding: '2px 22px', borderRadius: 16, border: `5px solid ${INK}`}}>DU</div>}
    </div>
  );
};
// --- Spur mit Warteschlange
const COLS = ['#7c5cff', '#ff8a3d', '#2fbf71', '#e84fa0', '#3bb4ff', '#f5c451'];
const Lane: React.FC<{x: number; n: number; t: number; dep?: number[]; youIdx?: number; label: string; glow?: boolean; hl?: string; seed?: number; moodYou?: any; top?: number; bigFront?: boolean}> = ({x, n, t, dep = [], youIdx = -1, label, glow, hl, seed = 0, moodYou = 'grumpy', top = 520, bigFront}) => {
  const done = dep.reduce((a, d) => a + cl(t, d, d + 0.28, Easing.out(Easing.cubic)), 0);
  return (
    <>
      <div style={{position: 'absolute', left: x - 150, top: top - 250, width: 300, height: 1250, background: glow ? 'rgba(255,210,63,0.25)' : 'rgba(255,255,255,0.35)', border: glow ? `6px solid ${YEL}` : '6px solid rgba(27,18,48,0.25)', borderRadius: 40}} />
      <div style={{position: 'absolute', left: x - 120, top: top - 235, width: 240, height: 110, background: hl ?? '#fff', border: `6px solid ${INK}`, borderRadius: 24, textAlign: 'center', fontFamily: 'Anton', fontSize: 66, lineHeight: '98px', color: INK}}>{label}</div>
      {Array.from({length: n}).map((_, i) => {
        const slot = i - done; const gone = slot < -0.02; const y = top + 40 + slot * 215;
        const flying = slot < 0 ? Math.abs(slot) : 0;
        const you = i === youIdx;
        return <Person key={i} t={t} x={x + flying * 220 * (seed % 2 ? 1 : -1)} y={y - flying * 120} col={you ? '#ffd23f' : COLS[(i + seed * 2) % COLS.length]} mood={you ? moodYou : (i % 3 === 0 ? 'happy' : 'neutral')} you={you && slot > -0.5} op={slot < 0 ? Math.max(0, 1 + slot * 1.6) : 1} s={bigFront && i === 0 ? 1.1 : 0.95} />;
      })}
    </>
  );
};
const Beep: React.FC<{t: number; at: number; x: number; y: number}> = ({t, at, x, y}) => t > at && t < at + 0.35 ? <div style={{position: 'absolute', left: x, top: y - (t - at) * 120, transform: 'translate(-50%,-50%)', fontFamily: 'Anton', fontSize: 52, color: GRN, opacity: 1 - (t - at) / 0.35, ...{WebkitTextStroke: '6px ' + INK, paintOrder: 'stroke fill'}}}>PIEP</div> : null;
export const Big: React.FC<{text: React.ReactNode; t: number; a: number; b: number; top: number; size: number; col?: string; rot?: number}> = ({text, t, a, b, top, size, col = '#fff', rot = 0}) => {
  const x = cl(t, a, a + 0.28, bk); const o = Math.min(cl(t, a, a + 0.06), 1 - cl(t, b - 0.12, b));
  return <div style={{position: 'absolute', top, left: 0, right: 0, textAlign: 'center', fontSize: size, lineHeight: 1, color: col, transform: `scale(${x}) rotate(${rot}deg)`, opacity: o, ...OUTL}}>{text}</div>;
};
const Pie: React.FC<{p: number; size: number; yours?: number}> = ({p, size, yours = 0}) => {
  const r = size / 2, c = 2 * Math.PI * (r / 2);
  return (<svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}><circle cx={r} cy={r} r={r - 6} fill="#fff" stroke={INK} strokeWidth={10} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${r},${r} L${r + (r - 6) * Math.cos((i * 120 - 90) * Math.PI / 180)},${r + (r - 6) * Math.sin((i * 120 - 90) * Math.PI / 180)} A${r - 6},${r - 6} 0 0 1 ${r + (r - 6) * Math.cos(((i + 1) * 120 - 90) * Math.PI / 180)},${r + (r - 6) * Math.sin(((i + 1) * 120 - 90) * Math.PI / 180)} Z`}
      fill={i === yours ? YEL : i === 1 ? '#ff9ab0' : '#9ad1ff'} opacity={Math.min(1, p * 3 - i)} stroke={INK} strokeWidth={8} />)}</svg>);
};
export const Flash: React.FC<{t: number; at: number}> = ({t, at}) => <AbsoluteFill style={{background: '#fff', opacity: t < at ? 0 : 0.7 * Math.max(0, 1 - (t - at) / 0.12), pointerEvents: 'none'}} />;

export const Schlange: React.FC = () => {
  const {t} = useT();
  const cuts = [0, 3.7, 7.3, 11.4, 16.1, 20.2, 22.6];
  const punch = 1 + cuts.reduce((a, c) => a + (t >= c ? 0.06 * Math.exp(-(t - c) * 10) : 0), 0) + (t > 1.6 && t < 2.4 ? 0.05 * Math.exp(-(t - 1.68) * 8) : 0);
  const sc = (a: number, b: number) => t >= a && t < b;
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, #ffe9a8, ${CREAM} 55%, #ffd0a0)`}}>
      <Fonts /><style>{`@font-face {font-family: 'Anton'; src: url('${staticFile('Anton-Regular.ttf')}');}`}</style>
      <AbsoluteFill style={{background: 'repeating-linear-gradient(90deg, rgba(27,18,48,0.05) 0 60px, transparent 60px 120px)'}} />
      <AbsoluteFill style={{transform: `scale(${punch})`}}>
        {/* S1 Hook 0-3.7: drei Spuren, deine steht */}
        {sc(0, 3.7) && <>
          <Lane x={200} n={4} t={t} dep={[0.5, 1.0, 1.5, 2.0]} label="1" seed={1} />
          <Lane x={540} n={4} t={t} dep={[3.2]} youIdx={2} label="2" seed={0} moodYou={t > 1.6 ? 'shock' : 'grumpy'} bigFront />
          <Lane x={880} n={4} t={t} dep={[0.8, 1.4, 2.0, 2.6]} label="3" seed={2} />
          <Beep t={t} at={0.5} x={200} y={330} /><Beep t={t} at={1.0} x={200} y={330} /><Beep t={t} at={0.8} x={880} y={330} /><Beep t={t} at={1.4} x={880} y={330} /><Beep t={t} at={2.0} x={880} y={330} />
          <Big text={<>IMMER<br />SCHNELLER?</>} t={t} a={1.6} b={3.7} top={1250} size={170} col={YEL} rot={-4} />
          {t < 1.6 && <div style={{position: 'absolute', top: 70, left: 0, right: 0, textAlign: 'center', fontFamily: 'Anton', fontSize: 120, color: RED, transform: `rotate(${Math.sin(t * 40) * 1.5}deg)`, ...{WebkitTextStroke: '9px ' + INK, paintOrder: 'stroke fill'}}}>KENNST DU DAS?</div>}
        </>}
        {/* S2 3.7-7.3: gleich lang, du suchst aus */}
        {sc(3.7, 7.3) && <>
          {[200, 540, 880].map((x, i) => <Lane key={i} x={x} n={4} t={t - 3.7} label={String(i + 1)} seed={i} youIdx={i === 1 && t > 6 ? 3 : -1} glow={i === 1 && t > 6} />)}
          <Big text="GLEICH LANG" t={t} a={4.7} b={7.3} top={1300} size={150} col="#fff" rot={3} />
        </>}
        {/* S3 7.3-11.4: 1/3 */}
        {sc(7.3, 11.4) && <>
          <div style={{position: 'absolute', top: 320, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `scale(${cl(t, 7.3, 7.7, bk)}) rotate(${(1 - cl(t, 7.3, 8.2)) * 90}deg)`}}><Pie p={cl(t, 7.3, 8.6)} size={620} yours={1} /></div>
          <Big text="1 : 3" t={t} a={9.7} b={11.4} top={1010} size={300} col={YEL} rot={-3} />
          <Big text="DEINE = SCHNELLSTE" t={t} a={8.4} b={9.7} top={1070} size={96} col="#fff" />
        </>}
        {/* S4 11.4-16.1: drei Durchgänge */}
        {sc(11.4, 16.1) && <>
          {[{w: 2, a: 12.0}, {w: 0, a: 13.1}, {w: 1, a: 14.2}].map((r, i) => {
            const on = t >= r.a; const show = cl(t, r.a, r.a + 0.3, bk);
            return <div key={i} style={{position: 'absolute', top: 330 + i * 290, left: 90, right: 90, height: 240, background: '#fff', border: `8px solid ${INK}`, borderRadius: 36, opacity: show, transform: `scale(${0.7 + 0.3 * show})`, display: 'flex', alignItems: 'center', justifyContent: 'space-around'}}>
              <div style={{fontFamily: 'Anton', fontSize: 70, color: INK}}>TAG {i + 1}</div>
              {[0, 1, 2].map((k) => <div key={k} style={{width: 150, height: 150, borderRadius: 30, border: `6px solid ${INK}`, background: on && k === r.w ? (k === 1 ? GRN : RED) : '#eee', fontFamily: 'Anton', fontSize: 90, color: '#fff', textAlign: 'center', lineHeight: '140px', ...{WebkitTextStroke: '5px ' + INK, paintOrder: 'stroke fill'}}}>{on && k === r.w ? '🏁' : k + 1}</div>)}</div>;
          })}
          <Big text="2 VON 3 ÜBERHOLT" t={t} a={14.5} b={16.1} top={1230} size={110} col={RED} rot={-3} />
        </>}
        {/* S5 16.1-20.2: Ärger bleibt, Glück verschwindet */}
        {sc(16.1, 20.2) && <>
          <div style={{position: 'absolute', top: 300, left: 60, width: 460, textAlign: 'center', fontFamily: 'Anton', fontSize: 70, color: RED, ...{WebkitTextStroke: '6px ' + INK, paintOrder: 'stroke fill'}}}>ÜBERHOLT</div>
          <div style={{position: 'absolute', top: 300, right: 60, width: 460, textAlign: 'center', fontFamily: 'Anton', fontSize: 70, color: GRN, ...{WebkitTextStroke: '6px ' + INK, paintOrder: 'stroke fill'}}}>SCHNELLER</div>
          {[0, 1, 2, 3].map((i) => <div key={i} style={{position: 'absolute', left: 60 + (i % 2) * 230, top: 420 + Math.floor(i / 2) * 260, fontSize: 200, transform: `scale(${cl(t, 16.4 + i * 0.3, 16.7 + i * 0.3, bk)}) rotate(${(i - 1.5) * 8}deg)`}}>😤</div>)}
          <div style={{position: 'absolute', right: 130, top: 470, fontSize: 200, opacity: Math.max(0, 1 - cl(t, 18.8, 19.9)), transform: `scale(${0.5 + 0.5 * cl(t, 17.7, 18.1, bk)})`, filter: `blur(${cl(t, 19, 19.9) * 14}px)`}}>🙂</div>
          <Big text="ÄRGER BLEIBT" t={t} a={17.0} b={20.2} top={1180} size={130} col="#fff" rot={-2} />
        </>}
        {/* S6 20.2-22.6: nicht Pech, Mathe */}
        {sc(20.2, 22.6) && <>
          <Big text={<span style={{textDecoration: t > 21.6 ? 'line-through' : 'none', textDecorationThickness: 14}}>PECH</span>} t={t} a={20.3} b={22.6} top={420} size={330} col={RED} rot={-4} />
          <Big text="MATHE" t={t} a={21.6} b={22.6} top={850} size={360} col={YEL} rot={3} />
          <Big text="1/3" t={t} a={22.0} b={22.6} top={1290} size={200} col="#fff" />
        </>}
        {/* S7 22.6-26: Frage / Schleife */}
        {sc(22.6, 26) && <>
          {[200, 540, 880].map((x, i) => <Lane key={i} x={x} n={4} t={t} label={String(i + 1)} seed={i} dep={i === 0 ? [23.4, 24.2] : i === 2 ? [23.0, 23.9, 24.8] : []} youIdx={-1} glow={false} />)}
          <Big text={<>1, 2 ODER 3?</>} t={t} a={24.3} b={26} top={1300} size={190} col={YEL} rot={-3} />
        </>}
      </AbsoluteFill>
      {cuts.map((c, i) => <Flash key={i} t={t} at={c} />)}
      <Captions words={W} per={4} y={1560} sentences />
      <AbsoluteFill style={{background: '#000', opacity: cl(t, 25.6, 26, Easing.linear)}} />
      <Audio src={staticFile('sk/stimme.mp3')} />
      <Audio src={staticFile('sfx/pad-lang.mp3')} volume={0.1} />
      {cuts.map((c, i) => <Sfx key={'c' + i} at={c} name={i % 2 ? 'whoosh-kurz' : 'pop'} vol={0.35} />)}
      {[0.5, 1.0, 0.8, 1.4, 2.0].map((x, i) => <Sfx key={'d' + i} at={x} name="ding" vol={0.25} />)}
      <Sfx at={1.68} name="impact" vol={0.6} /><Sfx at={9.7} name="stamp" vol={0.7} /><Sfx at={7.3} name="riser" vol={0.3} />
      {[12.0, 13.1, 14.2].map((x) => <Sfx key={x} at={x} name="pop-hoch" vol={0.45} />)}
      <Sfx at={14.5} name="stamp" vol={0.6} /><Sfx at={21.6} name="impact" vol={0.7} /><Sfx at={22.0} name="stamp" vol={0.6} /><Sfx at={24.3} name="ding" vol={0.4} />
    </AbsoluteFill>
  );
};
