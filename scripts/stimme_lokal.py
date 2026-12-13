"""Kostenlose deutsche Stimme mit Chatterbox (lokal, CPU ~30 s pro Satz).
Nutzung: /root/chatterbox-venv/bin/python scripts/stimme_lokal.py "Text" ausgabe.wav [--vorlage stimme.wav]
--vorlage: 5-10 s saubere Sprachaufnahme, deren Klang nachgemacht wird (nur eigene/erlaubte Stimmen!).
Installation (falls venv fehlt): uv venv --python 3.11 /root/chatterbox-venv &&
  VIRTUAL_ENV=/root/chatterbox-venv uv pip install chatterbox-tts   (download.pytorch.org ist gesperrt, PyPI geht)"""
import argparse, torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
p = argparse.ArgumentParser(); p.add_argument("text"); p.add_argument("out"); p.add_argument("--vorlage")
a = p.parse_args()
m = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
ta.save(a.out, m.generate(a.text, language_id="de", audio_prompt_path=a.vorlage), m.sr)
print("Fertig:", a.out)
