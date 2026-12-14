import {AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile} from 'remotion';
import {ArrowFatLinesUp, ChatCircleDots, Footprints, Megaphone, PaperPlaneTilt, Snowflake} from '@phosphor-icons/react';
import {C, Fonts} from './lib/brand';
import {Captions, Card, Sfx, Sticker, punch, useIn, useT} from './lib/ui';
import {eisWords} from './eisWords';

export const EIS_FRAMES = 1080; // 36 s
// Zeitplan (s) – an der Stimme ausgerichtet (eisWords)
const T = {krack: 0, wasser: 2.4, kalt: 3.18, luft: 4.29, ufer: 5.7, kraft: 7.03, was: 9.01,
  rot: 10.53, blau: 13.73, gelb: 18.23, nur: 21.32, farbe: 23.34, komm: 25.14, aufl: 27.14, schick: 29.61, folg: 32.03, ende: 33.7};
const RED = '#ff3b5c', BLUE = '#3d8bff', YEL = '#f5c451', ICE = '#cfe9ff';
const HX = 540, HY = 1010; // Loch
const label: React.CSSProperties = {fontFamily: 'JetBrains Mono', fontSize: 30, fontWeight: 700, letterSpacing: 4};
const ease = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
const outExp = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});

// Risse: feste Linien vom Loch nach aussen (deterministisch)
const CRACKS: [number, number][][] = (() => {
  const out: [number, number][][] = []; let s = 7; const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + r() * 0.3; let x = HX, y = HY; const pts: [number, number][] = [[x, y]];
    const L = 420 + r() * 420, n = 7;
    for (let k = 1; k <= n; k++) { const aa = a + (r() - 0.5) * 0.55; x += Math.cos(aa) * L / n; y += Math.sin(aa) * L / n; pts.push([x, y]); }
    out.push(pts);
  }
  return out;
})();
// Spur (Fussabdruecke) vom Ufer zum Loch
const TRAIL: [number, number][] = Array.from({length: 17}, (_, i) => [HX + Math.sin(i * 0.7) * 70 * (1 - i / 17) + (i % 2 ? 16 : -16), 330 + i * 40]);

const Person: React.FC<{x: number; y: number; s?: number; rot?: number; arms?: number; shake?: number}> = ({x, y, s = 1, rot = 0, arms = 0, shake = 0}) => (
  <g transform={`translate(${x + shake} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={70} ry={30} fill="rgba(0,0,0,0.35)" />
    <rect x={-92 - arms * 10} y={-18 - arms * 120} width={34} height={86 + arms * 110} rx={17} fill="#c92848" />
    <rect x={58 + arms * 10} y={-18 - arms * 120} width={34} height={86 + arms * 110} rx={17} fill="#c92848" />
    <ellipse cx={0} cy={0} rx={78} ry={44} fill={RED} />
    <ellipse cx={0} cy={-2} rx={48} ry={26} fill="#e8506b" />
    <circle cx={0} cy={-26} r={30} fill="#1d2b4a" />
    <circle cx={0} cy={-26} r={30} fill="none" stroke="#6aa2ff" strokeWidth={4} />
    <circle cx={0} cy={-44} r={11} fill="#f5c451" />
  </g>
);

const Option: React.FC<{at: number; out: number; color: string; name: string; title: string; sub: string; icon: React.ReactNode}> = ({at, out, color, name, title, sub, icon}) => (
  <Card at={at} out={out} glow={color} style={{top: 1180, left: 70, right: 70, display: 'flex', alignItems: 'center', gap: 28, background: `linear-gradient(160deg, ${color}33, rgba(8,14,34,0.88))`}}>
    <div style={{width: 130, height: 130, borderRadius: 30, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0b1226'}}>{icon}</div>
    <div style={{flex: 1}}>
      <div style={{...label, color}}>{name}</div>
      <div style={{fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 64, lineHeight: 1.02, marginTop: 4}}>{title}</div>
      <div style={{fontWeight: 600, fontSize: 36, color: 'rgba(244,241,255,0.75)', marginTop: 6}}>{sub}</div>
    </div>
  </Card>
);

export const Eis1: React.FC = () => {
  const {t, f} = useT();
  // Einbruch
  const crack = outExp(t, 0, 1.0);
  const hole = outExp(t, 0.42, 0.9);
  const sink = ease(t, 0.42, 0.85);
  const walk = interpolate(t, [0, 0.42], [850, 975], {extrapolateRight: 'clamp'});
  const shake = t < 1.2 ? Math.sin(t * 90) * 16 * Math.exp(-t * 3.2) : 0;
  const flash = t < 0.25 ? interpolate(t, [0, 0.25], [0.7, 0], {extrapolateRight: 'clamp'}) : 0;
  const up = ease(t, 0.9, 1.5); // Kopf kommt hoch
  const shiver = Math.sin(t * 38) * (3 + 2 * ease(t, 3, 8));
  const bob = Math.sin(t * 3.2) * 5;
  const kraft = Math.round(interpolate(t, [T.kraft, 24], [100, 4], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const kraftIn = useIn(T.kraft);
  const zoom = punch(t, [0, T.wasser, T.kalt, T.ufer, T.kraft, T.was, T.rot, T.blau, T.gelb, T.nur, T.komm, T.aufl], 0.016);
  // Option-Overlays
  const oRot = outExp(t, T.rot + 0.6, T.rot + 1.6) * (1 - ease(t, T.blau - 0.3, T.blau));
  const oBlau = ease(t, T.blau + 0.8, T.blau + 1.6) * (1 - ease(t, T.gelb - 0.4, T.gelb));
  const oGelb = ease(t, T.gelb + 0.6, T.gelb + 1.2) * (1 - ease(t, T.nur - 0.1, T.nur + 0.3));
  const trailP = interpolate(t, [T.blau + 0.8, T.blau + 3.2], [0, TRAIL.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const dim = ease(t, T.nur + 1.8, T.nur + 2.4) * 0.5;
  const hookIn = useIn(0, 8);
  const endIn = useIn(T.ende, 9);
  const folgClick = t > T.folg + 0.9; const clickS = useIn(T.folg + 0.9, 8);
  const commentText = 'Rot, Blau oder Gelb?'.slice(0, Math.max(0, Math.floor((t - (T.komm + 0.5)) * 14)));

  return (
    <AbsoluteFill style={{background: '#06102a', fontFamily: 'Inter', color: C.white}}>
      <Fonts />
      <AbsoluteFill style={{transform: `scale(${zoom * (1 + 0.07 * ease(t, T.ufer, T.ufer + 0.8) * (1 - ease(t, T.was, T.was + 0.6)))}) translateX(${shake}px)`, transformOrigin: '50% 60%'}}>
        <Img src={staticFile('eis/eis-bg.png')} style={{position: 'absolute', inset: 0}} />
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <defs>
            <radialGradient id="wasser"><stop offset="0%" stopColor="#02060f" /><stop offset="70%" stopColor="#0a2a52" /><stop offset="100%" stopColor="#1b5a9a" /></radialGradient>
            <filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          </defs>
          {/* Fussspur vom Ufer */}
          {TRAIL.map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={13} ry={22} fill="rgba(15,40,80,0.55)" stroke={i < trailP ? BLUE : 'rgba(255,255,255,0.18)'} strokeWidth={i < trailP ? 5 : 2}
            filter={i < trailP ? 'url(#glow)' : undefined} transform={`rotate(${i % 2 ? 8 : -8} ${x} ${y})`} />)}
          {/* Risse */}
          {CRACKS.map((pts, i) => {
            const n = Math.max(1, Math.round(crack * (pts.length - 1) + (oRot * 2) * (i % 3 === 0 ? 2 : 0)));
            const d = pts.slice(0, Math.min(pts.length, n + 1)).map((p, k) => `${k ? 'L' : 'M'}${p[0].toFixed(0)} ${p[1].toFixed(0)}`).join(' ');
            return <g key={i}><path d={d} stroke="rgba(5,12,30,0.9)" strokeWidth={9} fill="none" strokeLinejoin="round" />
              <path d={d} stroke="rgba(235,248,255,0.95)" strokeWidth={3.5} fill="none" strokeLinejoin="round" /></g>;
          })}
          {/* Loch + Wasser */}
          {hole > 0.01 && <g>
            <ellipse cx={HX} cy={HY} rx={20 + 190 * hole} ry={16 + 135 * hole} fill="url(#wasser)" stroke="#e6f4ff" strokeWidth={9} />
            {[0, 1, 2].map((k) => { const p = ((t * 0.7 + k / 3) % 1); return <ellipse key={k} cx={HX} cy={HY} rx={(80 + 260 * p) * hole} ry={(55 + 180 * p) * hole}
              fill="none" stroke={`rgba(190,230,255,${0.6 * (1 - p)})`} strokeWidth={4} />; })}
          </g>}
          {/* Rot: Hochstemmen -> Eis bricht weiter */}
          {oRot > 0.01 && <g opacity={oRot} transform={`translate(0 ${-(1 - oRot) * -30})`}>
            <ellipse cx={HX} cy={HY} rx={260 + 90 * oRot} ry={190 + 70 * oRot} fill="none" stroke={RED} strokeWidth={8} strokeDasharray="22 16" filter="url(#glow)" />
          </g>}
          {/* Gelb: Schallwellen */}
          {oGelb > 0.01 && [0, 1, 2].map((k) => { const p = ((t * 0.9 + k / 3) % 1); return <circle key={k} cx={HX} cy={HY - 40} r={90 + 330 * p} fill="none" stroke={YEL} strokeOpacity={oGelb * (1 - p) * 0.85} strokeWidth={8} />; })}
          {/* Abstand zum Ufer */}
          {t > T.ufer - 0.1 && <g opacity={ease(t, T.ufer, T.ufer + 0.4) * (1 - ease(t, T.rot - 0.4, T.rot))}>
            <line x1={HX + 240} y1={HY - 120} x2={HX + 240} y2={270} stroke="#ffffff" strokeWidth={4} strokeDasharray="14 12" />
            <polygon points={`${HX + 240},255 ${HX + 226},285 ${HX + 254},285`} fill="#fff" />
          </g>}
          {/* Person */}
          {t < 0.9 && <Person x={HX} y={walk + sink * 90} s={1.4 * (1 - sink * 0.55)} rot={0} />}
          {t >= 0.9 && <Person x={HX} y={HY + 22 + bob} s={1.3} arms={0.0 + oBlau * 0.9 + oRot * 0.2} shake={shiver} />}
        </svg>
        {t > T.ufer - 0.1 && t < T.rot && <div style={{position: 'absolute', left: HX + 262, top: 560, opacity: ease(t, T.ufer + 0.1, T.ufer + 0.5) * (1 - ease(t, T.rot - 0.4, T.rot)),
          ...label, fontSize: 40, whiteSpace: 'nowrap', color: '#fff', textShadow: '0 3px 12px #000'}}>UFER · WEIT WEG</div>}
        <div style={{position: 'absolute', left: 30, top: 1665, fontFamily: 'Inter', fontSize: 22, color: 'rgba(255,255,255,0.45)'}}>Darstellung</div>
      </AbsoluteFill>
      <AbsoluteFill style={{background: `rgba(4,8,22,${dim})`}} />

      {/* Kopfzeile */}
      <div style={{position: 'absolute', top: 70, left: 60, ...label, fontSize: 26, color: ICE, padding: '8px 18px', borderRadius: 30, background: 'rgba(8,16,40,0.7)', border: `1px solid ${C.stroke}`, opacity: ease(t, 0.3, 0.7)}}>
        ❄ ÜBERLEBENS-CHECK #1</div>

      {/* Hook-Titel */}
      {t < T.wasser + 0.3 && <div style={{position: 'absolute', top: 175, width: '100%', textAlign: 'center', opacity: 1 - ease(t, T.wasser - 0.2, T.wasser + 0.3),
        transform: `scale(${0.5 + 0.5 * Math.min(1, hookIn)})`, fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 190, letterSpacing: -4, color: '#fff',
        textShadow: `0 6px 0 rgba(0,0,0,0.5), 0 0 60px ${RED}`}}>KRACK<span style={{color: RED}}>!</span></div>}
      {t > 0.9 && t < T.wasser + 0.3 && <div style={{position: 'absolute', top: 400, width: '100%', textAlign: 'center', opacity: ease(t, 1.0, 1.3) * (1 - ease(t, T.wasser - 0.1, T.wasser + 0.3)),
        fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 80, color: ICE}}>DU BRICHST EIN.</div>}

      <Sticker at={T.wasser + 0.1} out={T.luft - 0.2} color={ICE} text="IM EISWASSER" rot={-5} style={{top: 330, left: 90}} />
      <Sticker at={T.kalt} out={T.luft - 0.2} color={BLUE} text="EISKALT" rot={5} style={{top: 480, left: 580, color: '#fff'}} />
      <Card at={T.luft} out={T.ufer - 0.2} glow={ICE} style={{top: 330, left: 110, right: 110, display: 'flex', alignItems: 'center', gap: 24}}>
        <Snowflake size={96} weight="duotone" color={ICE} />
        <div><div style={{...label, color: ICE}}>KÄLTESCHOCK</div><div style={{fontWeight: 800, fontSize: 56, lineHeight: 1.05}}>du schnappst nach Luft</div></div>
      </Card>
      <Sticker at={T.ufer + 0.1} out={T.kraft + 1.0} color={C.white} text="UFER?" rot={-6} style={{top: 330, left: 80}} />

      {/* Kraft-Anzeige */}
      {t >= T.kraft && t < T.nur + 2.0 && <div style={{position: 'absolute', top: 330, right: 60, width: 330, transform: `scale(${kraftIn})`, transformOrigin: '100% 0',
        opacity: 1 - ease(t, T.nur + 1.7, T.nur + 2.1)}}>
        <div style={{background: 'rgba(8,16,40,0.85)', border: `2px solid ${kraft < 35 ? RED : ICE}`, borderRadius: 26, padding: '16px 24px', boxShadow: `0 0 30px ${kraft < 35 ? RED : ICE}66`}}>
          <div style={{...label, fontSize: 26, color: kraft < 35 ? RED : ICE}}>DEINE KRAFT</div>
          <div style={{fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 96, lineHeight: 1}}>{kraft}<span style={{fontSize: 44}}>%</span></div>
          <div style={{height: 14, borderRadius: 7, background: 'rgba(255,255,255,0.15)', marginTop: 8}}><div style={{height: 14, borderRadius: 7, width: `${kraft}%`, background: kraft < 35 ? RED : ICE}} /></div>
        </div>
      </div>}

      <Sticker at={T.was} out={T.rot - 0.3} color={YEL} text="WAS MACHST DU?" rot={-4} style={{top: 520, left: 120, fontSize: 64}} />

      <Option at={T.rot} out={T.blau - 0.2} color={RED} name="ROT" title="Hochstemmen" sub="Eis aufbrechen, aufstehen" icon={<ArrowFatLinesUp size={84} weight="fill" />} />
      <Option at={T.blau} out={T.gelb - 0.2} color={BLUE} name="BLAU" title="Woher du kamst" sub="zurück, Arme aufs Eis, flach raus" icon={<Footprints size={84} weight="fill" />} />
      <Option at={T.gelb} out={T.nur - 0.1} color={YEL} name="GELB" title="Schreien & festhalten" sub="warten, bis jemand kommt" icon={<Megaphone size={84} weight="fill" />} />

      {/* Nur eine Antwort */}
      {t > T.nur && t < T.farbe + 2.5 && <div style={{position: 'absolute', top: 1160, left: 70, right: 70, display: 'flex', gap: 20, justifyContent: 'center', opacity: ease(t, T.nur, T.nur + 0.3) * (1 - ease(t, T.komm - 0.1, T.komm + 0.3))}}>
        {[['ROT', RED, T.farbe], ['BLAU', BLUE, T.farbe + 0.45], ['GELB', YEL, T.farbe + 0.9]].map(([n, c, at]) => {
          const hit = t > (at as number) && t < (at as number) + 0.5;
          return <div key={n as string} style={{flex: 1, textAlign: 'center', padding: '28px 0', borderRadius: 26, background: c as string, color: n === 'BLAU' ? '#fff' : '#0b1226',
            fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: 64, transform: `scale(${hit ? 1.12 : 1})`, boxShadow: `0 0 ${hit ? 60 : 20}px ${c}aa`}}>{n}</div>;
        })}
      </div>}
      <Sticker at={T.nur} out={T.komm - 0.2} color={C.white} text="NUR EINE RETTET DICH" rot={-4} style={{top: 700, left: 120, fontSize: 52}} />

      {/* Kommentarfeld */}
      <Card at={T.komm} out={T.schick - 0.3} glow={YEL} style={{top: 1120, left: 70, right: 70, padding: '22px 28px'}}>
        <div style={{...label, color: YEL, fontSize: 26}}>DEINE FARBE</div>
        <div style={{marginTop: 14, background: 'rgba(255,255,255,0.95)', borderRadius: 50, padding: '18px 28px', color: '#111', fontWeight: 600, fontSize: 44, display: 'flex', alignItems: 'center', gap: 14}}>
          <ChatCircleDots size={48} weight="fill" color="#3d8bff" /><span>{commentText}<span style={{opacity: Math.floor(t * 2) % 2}}>|</span></span>
        </div>
      </Card>
      <Sticker at={T.aufl} out={T.schick - 0.3} color={C.green} text="AUFLÖSUNG IN 48 H" rot={-4} style={{top: 740, left: 190, fontSize: 56}} />

      <Card at={T.schick} out={T.folg - 0.2} glow={ICE} style={{top: 1150, left: 90, right: 90, display: 'flex', alignItems: 'center', gap: 24}}>
        <PaperPlaneTilt size={96} weight="duotone" color={ICE} />
        <div><div style={{...label, color: ICE}}>SCHICK'S WEITER</div><div style={{fontWeight: 800, fontSize: 46, lineHeight: 1.1}}>an alle, die im Winter aufs Eis gehen</div></div>
      </Card>
      <Card at={T.folg} out={T.ende - 0.25} glow={C.white} style={{top: 1150, left: 90, right: 90, display: 'flex', alignItems: 'center', gap: 26}}>
        <Img src={staticFile('r3/logo.png')} style={{width: 130, height: 130, borderRadius: 65, border: `3px solid ${C.gold}`}} />
        <div style={{flex: 1}}>
          <div style={{fontWeight: 800, fontSize: 44}}>@nochmal.nachdenken</div>
          <div style={{marginTop: 12, display: 'inline-block', padding: '10px 34px', borderRadius: 14, fontWeight: 800, fontSize: 38,
            background: folgClick ? 'rgba(255,255,255,0.14)' : '#4a7dff', transform: `scale(${folgClick ? 0.92 + 0.08 * clickS : 1})`}}>{folgClick ? 'Gefolgt ✓' : 'Folgen'}</div>
        </div>
      </Card>
      {t > T.ende - 0.05 && <div style={{position: 'absolute', top: 760, width: '100%', textAlign: 'center', transform: `scale(${endIn}) rotate(-3deg)`}}>
        <div style={{display: 'inline-block', border: `8px solid ${C.gold}`, borderRadius: 26, padding: '18px 40px', fontFamily: 'Space Grotesk', fontWeight: 700,
          fontSize: 92, lineHeight: 1.05, color: C.gold, background: 'rgba(8,5,20,0.8)'}}>NOCHMAL<br />NACHDENKEN?</div>
      </div>}
      {t > T.schick && <div style={{position: 'absolute', bottom: 40, left: 0, right: 0, textAlign: 'center', fontSize: 26, color: 'rgba(255,255,255,0.6)', opacity: ease(t, T.schick, T.schick + 0.5)}}>
        Nur eine Darstellung. Eis nur betreten, wenn es freigegeben ist.</div>}

      <AbsoluteFill style={{background: '#fff', opacity: flash}} />
      <Captions words={eisWords} per={4} y={1530} sentences />

      {/* Ton */}
      <Audio src={staticFile('eis/stimme.mp3')} />
      <Audio src={staticFile('sfx/pad-lang.mp3')} volume={(fr) => interpolate(fr / 30, [0, 1.5, 34, 36], [0, 0.14, 0.14, 0.04], {extrapolateRight: 'clamp'})} />
      <Audio src={staticFile('sfx/eis-wind.mp3')} volume={0.12} />
      <Sfx at={0} name="eis-kracks" vol={0.7} />
      <Sfx at={0.12} name="impact" vol={0.3} />
      <Sfx at={0.3} name="eis-knirsch" vol={0.18} />
      <Sfx at={0.5} name="eis-platsch" vol={0.75} />
      <Sfx at={0.9} name="eis-blubb" vol={0.4} />
      <Sfx at={T.wasser} name="whoosh-kurz" vol={0.2} />
      <Sfx at={T.kalt} name="stamp" vol={0.3} />
      <Sfx at={T.luft - 0.1} name="eis-keuch" vol={0.55} />
      <Sfx at={T.luft} name="whoosh-kurz" vol={0.2} />
      <Sfx at={T.ufer + 0.1} name="pop-hoch" vol={0.25} />
      <Sfx at={T.kraft} name="heartbeat" vol={0.4} />
      <Sfx at={T.kraft + 1.2} name="heartbeat" vol={0.45} />
      <Sfx at={T.kraft + 2.2} name="heartbeat" vol={0.5} />
      <Sfx at={T.was} name="stamp" vol={0.4} />
      <Sfx at={T.rot} name="pop" vol={0.28} />
      <Sfx at={T.rot + 0.7} name="eis-kracks" vol={0.4} />
      <Sfx at={T.blau} name="pop-hoch" vol={0.28} />
      {[0, 1, 2, 3].map((k) => <Sfx key={'s' + k} at={T.blau + 0.9 + k * 0.5} name="eis-schnee" vol={0.2} />)}
      <Sfx at={T.gelb} name="pop" vol={0.28} />
      <Sfx at={T.gelb + 0.7} name="whoosh" vol={0.18} />
      <Sfx at={T.nur} name="stamp" vol={0.4} />
      <Sfx at={T.nur} name="riser" vol={0.18} />
      {[0, 1, 2].map((k) => <Sfx key={'f' + k} at={T.farbe + k * 0.45} name="pop" vol={0.3} />)}
      <Sfx at={T.komm} name="whoosh-kurz" vol={0.2} />
      <Sfx at={T.aufl} name="stamp" vol={0.35} />
      <Sfx at={T.schick} name="whoosh" vol={0.2} />
      <Sfx at={T.folg} name="whoosh-kurz" vol={0.18} />
      <Sfx at={T.folg + 0.9} name="pop-hoch" vol={0.3} />
      <Sfx at={T.ende} name="stamp" vol={0.42} />
    </AbsoluteFill>
  );
};
