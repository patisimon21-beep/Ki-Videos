import {Audio, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {C} from './brand';

export const useT = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); return {t: f / fps, f, fps}; };

// Federnder Auftritt ab Sekunde `at`
export const useIn = (at: number, damping = 13) => {
  const {f, fps} = useT();
  return spring({frame: f - at * fps, fps, config: {damping, stiffness: 170}});
};

// Glas-Karte mit Glow-Rahmen
export const Card: React.FC<{at: number; out?: number; glow?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({at, out, glow = C.gold, style, children}) => {
  const {t} = useT();
  const s = useIn(at);
  const o = out !== undefined ? interpolate(t, [out, out + 0.25], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
  if (s <= 0.001) return null;
  return (
    <div style={{
      position: 'absolute', background: `linear-gradient(160deg, rgba(255,255,255,0.10), ${C.glass})`,
      border: `2px solid ${glow}`, borderRadius: 34, boxShadow: `0 0 40px ${glow}55, inset 0 0 30px ${glow}22`,
      padding: '28px 36px', color: C.white,
      opacity: s * o, transform: `translateY(${(1 - s) * 60}px) scale(${0.9 + 0.1 * s})`, ...style,
    }}>{children}</div>
  );
};

// Schräger Sticker (Mono, Großbuchstaben)
export const Sticker: React.FC<{at: number; out?: number; color: string; text: string; rot?: number; style?: React.CSSProperties}> = ({at, out, color, text, rot = -4, style}) => {
  const sIn = useIn(at, 9);
  const {t} = useT();
  const s = out !== undefined ? sIn * interpolate(t, [out, out + 0.2], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : sIn;
  if (s <= 0.001) return null;
  return <div style={{position: 'absolute', background: color, color: '#120d24', fontFamily: 'JetBrains Mono', fontWeight: 800,
    fontSize: 46, letterSpacing: 2, padding: '10px 26px', borderRadius: 10, boxShadow: '0 8px 0 rgba(0,0,0,0.35)',
    transform: `rotate(${rot}deg) scale(${s})`, ...style}}>{text}</div>;
};

// Untertitel unten: gesprochenes Wort hell, Rest grau; Zeilen à max. N Wörter
export const Captions: React.FC<{words: [number, number, string][]; per?: number; y?: number; sentences?: boolean}> = ({words, per = 4, y = 1330, sentences = false}) => {
  const {t} = useT();
  const groups: [number, number, string][][] = [];
  words.forEach((w, i) => {
    const prev = words[i - 1]; const cur = groups[groups.length - 1];
    const neu = sentences ? (!cur || cur.length >= per || /[.?!:]$/.test(prev?.[2] ?? '')) : i % per === 0;
    if (neu) groups.push([]); groups[groups.length - 1].push(w);
  });
  const g = groups.find((gr, i) => t < (groups[i + 1]?.[0][0] ?? 1e9)) ?? groups[groups.length - 1];
  if (!g || t < g[0][0] - 0.1) return null;
  return (
    <div style={{position: 'absolute', top: y, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: 'rgba(8,6,20,0.78)', borderRadius: 22, padding: '16px 30px', fontFamily: 'Inter', fontWeight: 800,
        fontSize: 58, letterSpacing: -1, border: `1px solid ${C.stroke}`}}>
        {g.map(([s, , w], i) => <span key={i} style={{color: t >= s ? C.white : C.grey, marginRight: i < g.length - 1 ? 16 : 0}}>{w}</span>)}
      </div>
    </div>
  );
};

// Countdown-Ring
export const Countdown: React.FC<{at: number; seconds?: number; size?: number; style?: React.CSSProperties}> = ({at, seconds = 3, size = 170, style}) => {
  const {t} = useT();
  const s = useIn(at);
  if (t < at) return null;
  const el = Math.min(seconds, t - at);
  const n = Math.max(1, seconds - Math.floor(el));
  const prog = interpolate(el, [0, seconds], [0, 1], {easing: Easing.linear});
  const r = size / 2 - 10, c = 2 * Math.PI * r;
  const frac = el - Math.floor(el);
  const pulse = el >= seconds ? 0 : 0.16 * Math.exp(-frac * 9);
  const col = n === 1 ? C.red : C.gold;
  return (
    <div style={{position: 'absolute', width: size, height: size, transform: `scale(${s * (1 + pulse)})`,
      filter: `drop-shadow(0 0 ${18 + 60 * pulse}px ${col}aa)`, ...style}}>
      <svg width={size} height={size} style={{position: 'absolute'}}>
        <circle cx={size / 2} cy={size / 2} r={r} stroke={C.stroke} strokeWidth={10} fill="rgba(8,6,20,0.6)" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={col} strokeWidth={12} fill="none" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * prog} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      </svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: size * 0.52, color: col}}>{n}</div>
    </div>
  );
};

// Soundeffekt ab Sekunde `at` (Dateien aus public/sfx, selbst erzeugt mit scripts/sfx.py)
export const Sfx: React.FC<{at: number; name: string; vol?: number}> = ({at, name, vol = 0.6}) => {
  const {fps} = useVideoConfig();
  return <Sequence from={Math.round(at * fps)} layout="none"><Audio src={staticFile(`sfx/${name}.mp3`)} volume={vol} /></Sequence>;
};

// kurzer Zoom-Stoss auf wichtigen Woertern: Summe abklingender Impulse
export const punch = (t: number, beats: number[], amp = 0.03) =>
  1 + beats.reduce((a, b) => a + (t >= b ? amp * Math.exp(-(t - b) * 7) * Math.min(1, (t - b) * 25) : 0), 0);
