#!/usr/bin/env python3
"""Eigene Soundeffekte per Code erzeugen (lizenzfrei, gehoeren uns).
Nutzung: python3 scripts/sfx.py  -> schreibt reels/public/sfx/*.mp3"""
import numpy as np, subprocess, os, tempfile
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile

SR = 48000
rng = np.random.default_rng(7)
OUT = os.path.join(os.path.dirname(__file__), '..', 'reels', 'public', 'sfx')

def t(d): return np.arange(int(SR * d)) / SR
def noise(d): return rng.standard_normal(int(SR * d))
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def lp(x, f, o=2): return sosfilt(butter(o, f, 'lowpass', fs=SR, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'highpass', fs=SR, output='sos'), x)
def env(n, a, d, curve=4.0):
    a_n = max(1, int(SR * a)); e = np.ones(n)
    e[:a_n] = np.linspace(0, 1, a_n)
    e[a_n:] = np.exp(-curve * np.linspace(0, 1, n - a_n) * (n - a_n) / (SR * d))
    return e
def sweep(f0, f1, d, kind='exp'):
    tt = t(d)
    f = f0 * (f1 / f0) ** (tt / d) if kind == 'exp' else np.linspace(f0, f1, len(tt))
    return np.sin(2 * np.pi * np.cumsum(f) / SR)
def verb(x, size=0.35, mix=0.18):
    ir = noise(size) * np.exp(-6 * t(size) / size); ir = lp(ir, 6000); ir /= np.abs(ir).sum() ** 0.5 * 4
    y = fftconvolve(x, ir)[:len(x) + int(SR * size)]
    x = np.pad(x, (0, len(y) - len(x)))
    return x * (1 - mix) + y * mix
def tv_bp(x, f_lo, f_hi, q=1.2, steps=60):
    """zeitlich gleitender Bandpass (fuer Whoosh/Riser)"""
    out = np.zeros_like(x); n = len(x); chunk = n // steps
    for i in range(steps):
        fc = f_lo * (f_hi / f_lo) ** (i / (steps - 1))
        lo, hi = fc / (1 + 1 / q), min(fc * (1 + 1 / q), SR / 2 - 100)
        seg = slice(max(0, i * chunk - chunk), min(n, (i + 2) * chunk))
        y = bp(x[seg], lo, hi)
        c0 = i * chunk
        out[c0:c0 + chunk] = y[(c0 - seg.start):(c0 - seg.start) + chunk][:len(out[c0:c0 + chunk])]
    return out
def norm(x, peak=0.89): return x / (np.abs(x).max() + 1e-9) * peak

def save(name, x, peak=0.89):
    x = norm(x, peak); x = np.concatenate([x, np.zeros(int(SR * 0.02))])
    fd, wav = tempfile.mkstemp(suffix='.wav'); os.close(fd)
    wavfile.write(wav, SR, (x * 32767).astype(np.int16))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-ar', '48000', '-b:a', '256k',
                    os.path.join(OUT, name + '.mp3')], check=True)
    os.remove(wav); print('ok', name, round(len(x) / SR, 2), 's')

# Whoosh: Rauschen mit gleitendem Filter, an- und abschwellend
def whoosh(d=0.55, f0=300, f1=4500):
    x = tv_bp(noise(d), f0, f1, q=1.6)
    tt = t(d); e = np.sin(np.pi * np.clip(tt / d, 0, 1)) ** 1.6
    return verb(x * e, 0.3, 0.15)

# Pop: kurzer Ton mit schnellem Pitch-Fall
def pop(f0=1100, f1=260, d=0.12):
    x = sweep(f0, f1, d) * env(int(SR * d), 0.002, d, 7)
    x += hp(noise(d), 3000) * env(int(SR * d), 0.0005, 0.01, 8) * 0.25
    return verb(x, 0.2, 0.12)

# Tick (Holzblock) – hell / tiefer
def tick(f=1750, d=0.09):
    tt = t(d)
    x = (np.sin(2 * np.pi * f * tt) + 0.5 * np.sin(2 * np.pi * f * 2.76 * tt)) * env(len(tt), 0.0008, 0.035, 6)
    x += bp(noise(d), 2000, 7000) * env(len(tt), 0.0003, 0.006, 8) * 0.6
    return verb(x, 0.25, 0.15)

# Stempel / dumpfer Schlag
def stamp(d=0.35):
    tt = t(d)
    x = sweep(120, 45, d) * env(len(tt), 0.002, 0.16, 5)
    x += lp(noise(d), 1800) * env(len(tt), 0.001, 0.05, 6) * 0.9
    return verb(np.tanh(x * 1.6), 0.25, 0.12)

# Impact: Sub-Boom + Crash-Rauschen + Hall
def impact(d=1.6):
    tt = t(d)
    x = sweep(90, 32, d) * env(len(tt), 0.003, 0.9, 4) * 1.2
    x += lp(noise(d), 3500) * env(len(tt), 0.001, 0.35, 5) * 0.7
    x += hp(noise(d), 5000) * env(len(tt), 0.001, 0.12, 6) * 0.25
    return verb(np.tanh(x * 1.4), 0.9, 0.3)

# Riser: steigendes Rauschen + steigender Ton, wird lauter
def riser(d=3.0):
    tt = t(d); e = (tt / d) ** 2.2
    x = tv_bp(noise(d), 250, 6000, q=2.2) * e
    x += sweep(110, 440, d) * e * 0.35 + sweep(165, 660, d) * e * 0.2
    fade = np.ones(len(tt)); fade[-int(SR * 0.03):] = np.linspace(1, 0, int(SR * 0.03))
    return x * fade

# Herzschlag (doppelter tiefer Puls)
def heartbeat(d=0.7):
    tt = t(d); x = np.zeros(len(tt))
    for off, g in [(0, 1.0), (0.2, 0.7)]:
        n0 = int(SR * off); dd = 0.25; seg = sweep(70, 40, dd) * env(int(SR * dd), 0.004, 0.12, 5) * g
        x[n0:n0 + len(seg)] += seg[:len(x) - n0]
    return np.tanh(lp(x, 400) * 1.5)

# Glocke / Ding (fuer Aufloesung)
def ding(f=880, d=1.8):
    tt = t(d); x = np.zeros(len(tt))
    for r, g, dec in [(1, 1, 1.0), (2.0, 0.5, 0.7), (2.76, 0.35, 0.5), (5.4, 0.15, 0.3)]:
        x += g * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt / dec * 3)
    x *= env(len(tt), 0.002, d, 0.01)
    return verb(x, 0.8, 0.25)

# Roulette-Kugel: Rollgeraeusch + Klicks an den Stegen (dichter -> lockerer)
def roll(d=10.0):
    tt = t(d)
    base = bp(noise(d), 250, 1600) * (0.55 + 0.45 * np.sin(2 * np.pi * 3.1 * tt) ** 2) * 0.25
    base += lp(noise(d), 180) * 0.35
    x = base.copy(); pos = 0.05
    while pos < d - 0.05:
        n0 = int(SR * pos); cl = bp(noise(0.012), 2500, 9000) * env(int(SR * 0.012), 0.0003, 0.004, 6)
        x[n0:n0 + len(cl)] += cl * rng.uniform(0.6, 1.2)
        pos += rng.uniform(0.06, 0.11) * (1 + pos / d * 0.8)
    return verb(x, 0.4, 0.2)

# Ruhige Klangflaeche: warmer Akkord, langsam atmend (beruhigend, leise drunterlegen)
def pad(d=12.0, notes=(146.83, 174.61, 220.0, 329.63, 440.0)):
    tt = t(d); x = np.zeros(len(tt))
    for i, f in enumerate(notes):
        for det in (-0.12, 0.0, 0.13):           # leicht verstimmt = Waerme
            ph = rng.uniform(0, 2 * np.pi)
            x += (np.sin(2 * np.pi * (f + det) * tt + ph) + 0.25 * np.sin(2 * np.pi * 2 * (f + det) * tt + ph)) / (1 + i * 0.35)
    x *= 0.8 + 0.2 * np.sin(2 * np.pi * 0.11 * tt)  # langsames Atmen
    x = lp(x, 1400)
    e = np.minimum(1, np.minimum(tt / 2.0, (d - tt) / 2.5)); x *= np.clip(e, 0, 1)
    return verb(x, 1.2, 0.35)

# Kugel: leises, weiches Rollen auf Holz (ohne Zischen)
def kugel_rollen(d=10.0):
    tt = t(d)
    x = lp(bp(noise(d), 300, 1400), 1600) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.67 * tt) ** 2)
    pos = 0.03
    while pos < d - 0.03:                          # feines Rattern der Kugel
        n0 = int(SR * pos); c = bp(noise(0.008), 1200, 3500) * env(int(SR * 0.008), 0.0005, 0.003, 6)
        x[n0:n0 + len(c)] += c * rng.uniform(0.3, 0.7); pos += rng.uniform(0.035, 0.07)
    e = np.minimum(1, np.minimum(tt / 0.4, (d - tt) / 0.4)); return lp(x * np.clip(e, 0, 1), 3000)

# Kugel-Klack: harte Kugel auf Metallsteg + Holz (Modal-Synthese), Varianten
def klack(seed=0, d=0.25):
    r = np.random.default_rng(100 + seed); tt = t(d); x = np.zeros(len(tt))
    for f, a, dec in [(2900, 1.0, 0.012), (4700, 0.7, 0.009), (6800, 0.45, 0.006), (9300, 0.2, 0.004)]:
        f *= r.uniform(0.92, 1.08); x += a * np.sin(2 * np.pi * f * tt) * np.exp(-tt / dec)
    fb = r.uniform(520, 760); x += 0.9 * np.sin(2 * np.pi * fb * tt) * np.exp(-tt / 0.035)
    x += hp(noise(d), 4000) * np.exp(-tt / 0.0015) * 0.6
    return verb(x, 0.25, 0.12)

# Holztuer: Knarzen (rauer Saegezahn mit zitternder Tonhoehe) + dumpfer Anschlag am Ende
def tuer(d=0.9):
    tt = t(d); f = 170 + 60 * np.sin(2 * np.pi * 1.3 * tt) + 25 * rng.standard_normal(len(tt)).cumsum() / np.sqrt(np.arange(1, len(tt) + 1))
    ph = np.cumsum(f) / SR; saw = 2 * (ph % 1) - 1
    cr = bp(saw * (0.5 + 0.5 * (rng.random(len(tt)) > 0.6)), 400, 2600) * np.clip(np.sin(np.pi * tt / (d * 0.8)), 0, 1)
    th = np.zeros(len(tt)); n0 = int(SR * (d - 0.25)); seg = sweep(90, 50, 0.25) * env(int(SR * 0.25), 0.002, 0.08, 6)
    th[n0:n0 + len(seg)] = seg[:len(th) - n0]
    return verb(cr * 0.6 + th * 0.9 + lp(noise(d), 600) * np.clip(np.sin(np.pi * tt / d), 0, 1) * 0.15, 0.5, 0.25)

# Ziegen-Maeh: obertonreicher Ton mit schnellem Meckern (Amplituden-Zittern) und Formanten
def maeh(d=0.75):
    tt = t(d); f0 = 440 - 70 * (tt / d)
    ph = np.cumsum(f0) / SR; saw = 2 * (ph % 1) - 1
    am = 0.45 + 0.55 * (0.5 + 0.5 * np.sin(2 * np.pi * 21 * tt)) ** 1.5
    x = sum(g * bp(saw, f - f * 0.15, f + f * 0.15) for f, g in [(750, 1.0), (1250, 0.7), (2700, 0.35)])
    e = np.clip(np.minimum(tt / 0.05, (d - tt) / 0.25), 0, 1)
    return verb(np.tanh(x * am * e * 2.5), 0.3, 0.15)

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    save('whoosh', whoosh()); save('whoosh-kurz', whoosh(0.3, 600, 6000))
    save('pop', pop()); save('pop-hoch', pop(1500, 500, 0.1))
    save('tick', tick()); save('tock', tick(1250, 0.1))
    save('stamp', stamp()); save('impact', impact()); save('riser', riser())
    save('heartbeat', heartbeat()); save('ding', ding()); save('roll', roll(), 0.6)
    save('pad', pad(), 0.7); save('kugel-rollen', kugel_rollen(), 0.6)
    for k in range(4): save(f'klack{k + 1}', klack(k))
    save('pad-lang', pad(44.0), 0.7); save('tuer', tuer()); save('maeh', maeh())
