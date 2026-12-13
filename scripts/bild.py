#!/usr/bin/env python3
"""KI-Bild mit Google Gemini erzeugen.
Nutzung: python3 scripts/bild.py "Beschreibung" ausgabe.png [--modell gemini-2.5-flash-image] [--format 9:16]
Der API-Key wird vom Netzwerk-Proxy automatisch angehängt (Network secret, Header x-goog-api-key)."""
import argparse, base64, json, os, sys, urllib.request

ap = argparse.ArgumentParser()
ap.add_argument('prompt'); ap.add_argument('out')
ap.add_argument('--modell', default='gemini-2.5-flash-image')
ap.add_argument('--format', default=None, help='z.B. 1:1, 9:16, 16:9')
ap.add_argument('--ref', action='append', default=[], help='Referenzbild(er) fuer gleichen Stil/gleiche Figur')
a = ap.parse_args()

parts = []
for r in a.ref:
    mime = 'image/png' if r.lower().endswith('.png') else 'image/jpeg'
    parts.append({'inline_data': {'mime_type': mime, 'data': base64.b64encode(open(r, 'rb').read()).decode()}})
parts.append({'text': a.prompt})
body = {'contents': [{'parts': parts}]}
if a.format:
    body['generationConfig'] = {'imageConfig': {'aspectRatio': a.format}}
req = urllib.request.Request(
    f'https://generativelanguage.googleapis.com/v1beta/models/{a.modell}:generateContent',
    data=json.dumps(body).encode(), headers={'Content-Type': 'application/json',
             **({'x-goog-api-key': os.environ['GEMINI_API_KEY']} if os.environ.get('GEMINI_API_KEY') else {})})
try:
    d = json.load(urllib.request.urlopen(req, timeout=180))
except urllib.error.HTTPError as e:
    sys.exit(f'Fehler {e.code}: {e.read().decode()[:500]}')
for p in d['candidates'][0]['content']['parts']:
    if 'inlineData' in p:
        open(a.out, 'wb').write(base64.b64decode(p['inlineData']['data']))
        print('gespeichert:', a.out); break
else:
    sys.exit('Kein Bild in der Antwort: ' + json.dumps(d)[:500])
