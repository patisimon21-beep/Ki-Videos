// THE UNKNOWN – "Brücke bei Nacht" (Rätsel, 4 Personen, 17 Minuten). 3D: THE_UNKNOWN/bruecke/3d/scene.py -> public/b17/welt.mp4 (nicht im Git).
import React from 'react';
import {AbsoluteFill, Audio, Easing, OffthreadVideo, interpolate, staticFile} from 'remotion';
import {Fonts, C} from './lib/brand';
import {Captions, Sfx, useT} from './lib/ui';
import heads from './b17Heads.json';
import sched from './b17Sched.json';

export const B17_FRAMES = 855;
const W: [number, number, string][] = [[0, 0.24, 'Vier'], [0.32, 1, 'Leute.'], [1.2, 1.44, 'Eine'], [1.52, 2.12, 'Brücke.'], [2.32, 2.56, 'Nur'], [2.72, 3.24, 'siebzehn'], [3.28, 3.92, 'Minuten.'],
  [4.427, 4.48, 'Es'], [4.56, 4.64, 'ist'], [4.72, 5.36, 'dunkel,'], [5.4, 5.44, 'und'], [5.52, 5.6, 'sie'], [5.68, 5.92, 'haben'], [6, 6.24, 'nur'], [6.28, 6.48, 'eine'], [6.56, 7.28, 'Taschenlampe.'],
  [7.68, 7.76, 'Die'], [7.84, 8.16, 'Brücke'], [8.24, 8.48, 'trägt'], [8.56, 9.04, 'höchstens'], [9.12, 9.36, 'zwei'], [9.44, 10.2, 'Personen.'],
  [10.453, 10.48, 'Sie'], [10.56, 10.96, 'brauchen'], [11, 11.68, 'eine,'], [11.72, 12.48, 'zwei,'], [12.56, 12.8, 'fünf'], [12.96, 13.2, 'und'], [13.28, 13.48, 'zehn'], [13.52, 14.4, 'Minuten.'],
  [14.44, 14.56, 'Zu'], [14.64, 15.04, 'zweit'], [15.12, 15.44, 'zählt'], [15.52, 15.76, 'immer'], [15.84, 15.92, 'der'], [16.04, 16.8, 'Langsamere.'],
  [17.067, 17.12, 'Die'], [17.16, 17.52, 'meisten'], [17.6, 17.84, 'lassen'], [17.92, 18, 'den'], [18.08, 18.64, 'Schnellsten'], [18.72, 18.8, 'alle'], [18.88, 19.68, 'begleiten.'],
  [19.76, 19.84, 'Das'], [19.92, 20.24, 'dauert'], [20.32, 20.68, 'neunzehn'], [20.72, 21.52, 'Minuten.'], [21.56, 21.68, 'Zu'], [21.84, 22.6, 'spät!'],
  [22.907, 23.12, 'Aber'], [23.2, 23.28, 'es'], [23.36, 23.44, 'geht'], [23.52, 23.6, 'in'], [23.68, 24.64, 'siebzehn.'], [24.76, 24.96, 'Wie?'],
  [25.413, 25.6, 'Schreib'], [25.68, 25.84, 'deine'], [25.92, 26.48, 'Reihenfolge'], [26.56, 26.64, 'in'], [26.68, 26.72, 'die'], [26.8, 27.76, 'Kommentare.']];
const GOLD = '#ffd23f', RED = '#ff4d4d';
const cl = (t: number, a: number, b: number, e?: (x: number) => number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
const pop = (t: number, a: number) => { const x = cl(t, a, a + 0.25, Easing.out(Easing.back(2.2))); return {transform: `scale(${x})`, opacity: cl(t, a, a + 0.08)}; };
const Chip: React.FC<{x: number; y: number; text: string; t: number; a: number; col?: string}> = ({x, y, text, t, a, col = GOLD}) => (
  <div style={{position: 'absolute', left: x * 1080, top: y * 1920 - 60, transform: 'translate(-50%,-100%)'}}><div style={{...pop(t, a), background: col, color: '#1b1230', fontFamily: 'Space Grotesk', fontWeight: 800, fontSize: 46, padding: '8px 22px', borderRadius: 18, border: '5px solid #fff', whiteSpace: 'nowrap', boxShadow: '0 8px 0 rgba(0,0,0,0.35)'}}>{text}</div></div>);
// Zeit in Spielminuten während der Überfahrt (2+1+5+1+10 = 19)
const MINS = [2, 1, 5, 1, 10];
const gameMin = (t: number) => sched.trips.reduce((a, tr, i) => a + MINS[i] * cl(t, tr.t0, tr.t1, Easing.linear), 0);
export const Bruecke17: React.FC = () => {
  const {t, f} = useT(); const hd: any = (heads as any)[Math.min(f, (heads as any).length - 1)];
  const zs = (t >= 10.4 && t < 17 ? 1.14 : 1) * (1 + [0.05, 4.4, 7.7, 10.4, 17.0, 22.9].reduce((a, c) => a + (t >= c ? 0.05 * Math.exp(-(t - c) * 9) : 0), 0)); const shk = t >= 21.52 && t < 22.4 ? Math.sin(t * 90) * 16 * Math.exp(-(t - 21.52) * 3) : 0; const m = gameMin(t); const over = m > 17;
  const mm = (x: number) => `${String(Math.floor(x)).padStart(2, '0')}:${String(Math.floor((x % 1) * 60)).padStart(2, '0')}`;
  const showTimer = t >= 16.9 && t < 22.85;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Fonts /><style>{`@font-face {font-family: 'Anton'; src: url('${staticFile('Anton-Regular.ttf')}');}`}</style>
      <OffthreadVideo src={staticFile('b17/welt.mp4')} muted style={{width: 1080, height: 1920, objectFit: 'cover', transform: `translateX(${shk}px) scale(${zs})`, transformOrigin: t >= 10.4 && t < 17 ? '50% 0%' : '50% 50%'}} />
      {/* Hook: Limit */}
      {t < 4.3 && <div style={{position: 'absolute', top: 210, left: 0, right: 0, textAlign: 'center', fontFamily: 'Anton', ...pop(t, 0.05)}}>
        <div style={{fontSize: 430, lineHeight: 1, color: GOLD, textShadow: '0 12px 0 rgba(0,0,0,0.4), 0 0 0 #fff', WebkitTextStroke: '10px #fff', paintOrder: 'stroke fill'}}>17</div>
        <div style={{fontSize: 110, color: '#fff', letterSpacing: 8, WebkitTextStroke: '6px #1b1230', paintOrder: 'stroke fill'}}>MINUTEN</div></div>}
      {t >= 6.5 && t < 7.7 && <div style={{position: 'absolute', top: 340, left: 0, right: 0, textAlign: 'center', fontSize: 110, ...pop(t, 6.6)}}>🔦</div>}
      {/* Brücke max 2 */}
      {t >= 9.0 && t < 10.4 && <div style={{position: 'absolute', top: 420, left: 0, right: 0, textAlign: 'center', ...pop(t, 9.05)}}><span style={{background: '#fff', color: '#1b1230', fontFamily: 'Anton', fontSize: 120, padding: '6px 40px', borderRadius: 24, border: `8px solid ${RED}`}}>MAX. 2</span></div>}
      {/* Zeiten pro Person */}
      {t >= 10.4 && t < 17 && <>
        <Chip x={0.5 + (hd.p1[0] - 0.5) * 1.14} y={hd.p1[1] * 1.14} text="1 MIN" t={t} a={11.0} /><Chip x={0.5 + (hd.p2[0] - 0.5) * 1.14} y={hd.p2[1] * 1.14} text="2 MIN" t={t} a={11.72} /><Chip x={0.5 + (hd.p3[0] - 0.5) * 1.14} y={hd.p3[1] * 1.14} text="5 MIN" t={t} a={12.56} /><Chip x={0.5 + (hd.p4[0] - 0.5) * 1.14} y={hd.p4[1] * 1.14} text="10 MIN" t={t} a={13.28} />
        {t >= 14.5 && <div style={{position: 'absolute', top: 200, left: 0, right: 0, textAlign: 'center', fontFamily: 'Anton', fontSize: 84, color: '#fff', WebkitTextStroke: '6px #1b1230', paintOrder: 'stroke fill', lineHeight: 1.1, ...pop(t, 14.5)}}>ZU ZWEIT<br /><span style={{color: GOLD}}>= DER LANGSAME</span></div>}</>}
      {/* Zeit-Anzeige beim Überqueren */}
      {showTimer && <div style={{position: 'absolute', top: 190, left: 0, right: 0, textAlign: 'center'}}>
        <div style={{fontFamily: 'JetBrains Mono', fontWeight: 800, fontSize: 190, color: over ? RED : '#fff', WebkitTextStroke: '8px #1b1230', paintOrder: 'stroke fill'}}>{mm(m)}</div>
        <div style={{display: 'inline-block', marginTop: 6, background: '#1b1230', color: GOLD, fontFamily: 'JetBrains Mono', fontWeight: 800, fontSize: 40, letterSpacing: 4, padding: '6px 22px', borderRadius: 14, border: `3px solid ${C.stroke}`}}>LIMIT 17:00</div></div>}
      {t >= 21.75 && t < 22.85 && <div style={{position: 'absolute', top: 600, left: 0, right: 0, textAlign: 'center', transform: `rotate(-8deg) scale(${1 + 0.15 * Math.exp(-(t - 21.75) * 8)})`}}><span style={{background: RED, color: '#fff', fontFamily: 'Anton', fontSize: 160, padding: '0 40px', border: '10px solid #fff', borderRadius: 18}}>ZU SPÄT!</span></div>}
      {/* Finale */}
      {t >= 22.9 && <div style={{position: 'absolute', top: 260, left: 0, right: 0, textAlign: 'center', fontFamily: 'Anton'}}>
        <div style={{fontSize: 520, lineHeight: 1, color: GOLD, WebkitTextStroke: '12px #fff', paintOrder: 'stroke fill', ...pop(t, 23.7)}}>17?</div>
        {t >= 25.4 && <div style={{marginTop: 40, fontSize: 90, color: '#fff', WebkitTextStroke: '7px #1b1230', paintOrder: 'stroke fill', ...pop(t, 25.45)}}>DEINE REIHENFOLGE?</div>}</div>}
      <Captions words={W} per={4} y={1560} sentences />
      <AbsoluteFill style={{background: '#000', opacity: cl(t, 28.1, 28.5, Easing.linear)}} />
      <Audio src={staticFile('b17/stimme.mp3')} />
      <Audio src={staticFile('sfx/pad-lang.mp3')} volume={0.14} />
      <Sfx at={0.05} name="impact" vol={0.5} /><Sfx at={4.4} name="whoosh-kurz" vol={0.25} /><Sfx at={7.7} name="whoosh-kurz" vol={0.25} /><Sfx at={9.05} name="stamp" vol={0.4} /><Sfx at={10.4} name="whoosh-kurz" vol={0.25} />
      {[11.0, 11.72, 12.56, 13.28].map((x) => <Sfx key={x} at={x} name="pop" vol={0.5} />)}
      {sched.trips.map((tr, i) => <Sfx key={'tt' + i} at={tr.t0} name="tick" vol={0.35} />)}
      <Sfx at={17} name="whoosh" vol={0.25} /><Sfx at={21.52} name="impact" vol={0.9} /><Sfx at={21.75} name="stamp" vol={0.8} /><Sfx at={22.9} name="whoosh" vol={0.35} /><Sfx at={23.7} name="pop-hoch" vol={0.5} /><Sfx at={25.45} name="ding" vol={0.4} />
    </AbsoluteFill>
  );
};
