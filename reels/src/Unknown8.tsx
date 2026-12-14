// THE UNKNOWN – Pilot "8 Minuten" (22 s). 3D aus THE_UNKNOWN/8-minuten/3d/scene.py (Blender) -> public/u8/welt.mp4 (nicht im Git).
import React from 'react';
import {AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, interpolate, staticFile} from 'remotion';
import {Fonts} from './lib/brand';
import {Captions, Sfx, useT} from './lib/ui';

export const U8_FRAMES = 660;
// Wortzeiten der ElevenLabs-Stimme (Sekunden), ohne "..."
export const u8Words: [number, number, string][] = [[0, 0.24, 'Stell'], [0.36, 0.48, 'dir'], [0.64, 1.04, 'vor,'], [1.12, 1.2, 'die'], [1.28, 1.52, 'Sonne'], [1.6, 2.48, 'verschwindet.'], [2.72, 3.36, 'Jetzt.'],
  [3.707, 3.76, 'Und'], [3.84, 3.92, 'die'], [4, 4.32, 'Erde?'], [4.8, 4.96, 'Sie'], [5.04, 5.28, 'merkt'], [5.36, 5.44, 'es'], [5.52, 5.76, 'nicht.'], [6.16, 6.4, 'Noch'], [6.48, 7.04, 'nicht.'],
  [7.387, 7.44, 'Das'], [7.52, 7.68, 'Licht'], [7.76, 8.08, 'braucht'], [8.16, 8.32, 'acht'], [8.4, 8.8, 'Minuten'], [8.88, 9.04, 'und'], [9.08, 9.36, 'zwanzig'], [9.44, 10.08, 'Sekunden.'],
  [10.4, 10.48, 'Die'], [10.56, 11.28, 'Schwerkraft,'], [11.333, 11.44, 'nach'], [11.52, 12.08, 'Einstein,'], [12.2, 12.72, 'genauso.'],
  [13.253, 13.52, 'Dann'], [13.76, 13.84, 'wird'], [13.92, 14, 'es'], [14.08, 14.68, 'dunkel.'], [14.88, 15.04, 'Und'], [15.12, 15.2, 'die'], [15.28, 15.6, 'Erde'], [15.68, 16, 'fliegt'], [16.12, 16.64, 'geradeaus'], [16.72, 17.12, 'weiter.'],
  [17.653, 17.84, 'Acht'], [17.92, 18.48, 'Minuten.'], [18.88, 19.04, 'Was'], [19.08, 19.36, 'würdest'], [19.44, 19.52, 'du'], [19.56, 20.16, 'tun?']];
const GOLD = '#f5c451';
const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
export const Unknown8: React.FC = () => {
  const {t} = useT();
  const p = interpolate(t, [6, 13], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const secs = 500 * p; // 8 min 20 s = 500 s, Lichtlaufzeit Sonne-Erde (Mittelwert)
  const timerOp = interpolate(t, [2.7, 3.2, 14.2, 14.8], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const loop = t >= 20.6 ? Math.min(1, (t - 20.6) / 0.3) : 0; // Schluss: Timer startet wieder bei 00:00
  const pulse = t > 13 && t < 14.2 ? 1 + 0.12 * Math.exp(-(t - 13) * 6) : 1;
  const fadeOut = interpolate(t, [21.4, 22], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Fonts />
      <OffthreadVideo src={staticFile('u8/welt.mp4')} muted style={{width: 1080, height: 1920, objectFit: 'cover'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)'}} />
      {/* Marke, dezent */}
      <div style={{position: 'absolute', top: 150, left: 0, right: 0, textAlign: 'center', fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 30, letterSpacing: 14, color: 'rgba(255,255,255,0.55)', opacity: Math.min(1, t / 0.6) * (1 - fadeOut)}}>THE UNKNOWN</div>
      {/* Timer */}
      <div style={{position: 'absolute', top: 250, left: 0, right: 0, textAlign: 'center', opacity: Math.max(timerOp, loop) * (1 - fadeOut), transform: `scale(${pulse})`}}>
        <div style={{fontFamily: 'JetBrains Mono', fontWeight: 800, fontSize: 190, color: t > 13 ? GOLD : '#fff', letterSpacing: 4, textShadow: '0 0 40px rgba(245,196,81,0.55)'}}>{mmss(loop && t >= 20.9 ? 0 : secs)}</div>
        <div style={{fontFamily: 'Inter', fontWeight: 600, fontSize: 30, letterSpacing: 8, color: 'rgba(255,255,255,0.7)', marginTop: 4}}>SEIT DEM VERSCHWINDEN</div>
      </div>
      {/* Ehrlichkeit: Gedankenexperiment */}
      <div style={{position: 'absolute', top: 1700, left: 0, right: 0, textAlign: 'center', fontFamily: 'Inter', fontWeight: 600, fontSize: 28, letterSpacing: 6, color: 'rgba(255,255,255,0.6)', opacity: interpolate(t, [3, 3.6, 8, 8.6], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>GEDANKENEXPERIMENT · NICHT REAL</div>
      <Captions words={u8Words} per={4} y={1480} sentences />
      <AbsoluteFill style={{background: '#000', opacity: fadeOut}} />
      <Audio src={staticFile('u8/stimme.mp3')} volume={1} />
      <Audio src={staticFile('sfx/pad-lang.mp3')} volume={0.16} />
      <Sfx at={1.75} name="impact" vol={0.9} /><Sfx at={1.7} name="whoosh" vol={0.25} />
      {[6.6, 7.6, 8.6, 9.6, 10.6, 11.6, 12.6].map((x) => <Sfx key={x} at={x} name="tick" vol={0.28} />)}
      <Sfx at={6} name="whoosh" vol={0.35} /><Sfx at={9.2} name="riser" vol={0.35} />
      <Sfx at={13} name="stamp" vol={0.8} /><Sfx at={13.05} name="impact" vol={0.55} /><Sfx at={14.6} name="whoosh-kurz" vol={0.25} />
      <Sfx at={20.7} name="heartbeat" vol={0.35} />
    </AbsoluteFill>
  );
};
