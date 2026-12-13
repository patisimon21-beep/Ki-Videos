# KI-Videos – Anleitung für Claude

Eigenes Projekt, getrennt vom Fitness-Kanal (`fitness-reels`). Thema: KI-Videos.
Sprache mit der Person: Deutsch, locker mit "du". Die Person ist kein Entwickler: kurz und einfach erklären.

## Gedächtnis: immer zuerst lesen
- `stil/voice.md` – Stil, Zielgruppe, Format, No-Gos dieses Projekts.
- `stil/analysen/` – eine Datei pro analysiertem Vorbild-Video.
- `stil/log.md` – was schon gemacht wurde.
Regeln aus `fitness-reels` NICHT automatisch übernehmen – nur was hier steht.

## MacBook + Gedächtnis
Auf macOS ohne `~/.claude/mac-setup-done`: zuerst `mac-setup/MAC-SETUP.md` aus dem privaten Repo Fitness-Reels
(`~/Projekte/fitness-reels` oder /home/user/fitness-reels) ausführen. Kompletter Chat-Verlauf liegt dort in `gespraeche/`.
DIESES Repo ist ÖFFENTLICH: keine privaten Inhalte, Chats oder Schlüssel hier ablegen.

## Alles Neue sofort speichern
Nach jeder Analyse, jedem Feedback, jedem Skript: in `stil/` bzw. `skripte/` schreiben,
committen und direkt auf `main` pushen (ausdrücklich so gewünscht). Danach kurz "Gespeichert ✅".
Videodateien nicht committen, nur Text-Analysen.

## Video-Analyse
Pro Video `stil/analysen/JJJJ-MM-TT-kurzname.md`: Quelle, Länge/Format, Transkript (Whisper:
`scripts/untertitel.py`), Hook in den ersten 2 s, Aufbau, Schnitt-Tempo, Grafiken/Effekte,
Text-Stil, Ton/Stimme/Musik, Call-to-Action, was übernommen werden soll.
Fremde Videos nur zur Analyse, kein Material daraus übernehmen.

## Werkzeuge
Remotion (`reels/`, offizielle Skills in `.claude/skills/`, rendern mit `--browser-executable=/opt/pw-browsers/chromium --image-format=png --crf=12`),
FFmpeg, Whisper, Gemini-Bilder (`scripts/bild.py`, Billing aktiv), rembg (`scripts/freistellen.py`), Klon (`scripts/klon.py`), ElevenLabs-Stimme
(API-Key liegt in der Umgebung, Header xi-api-key). Text muss gestochen scharf sein.
Keine unlizenzierte Musik einbauen – Musik fügt die Person in Instagram hinzu.

## 3D (Blender)
Blender + Blender-MCP + FFmpeg-MCP sind eingerichtet, Details und Tipps: `stil/setup-3d.md`.

## Instagram API (verbunden 2026-12-13)
- Konto **@nochmal.nachdenken**, Instagram-Konto-ID `17841451255756474` (Business-Portfolio 178399919888334).
- Gleicher Zugang wie Fitness: graph.facebook.com + rupload.facebook.com, System-User-Token „Claude“ (Network secrets,
  nie selbst einfügen). Statistiken (`.../<media-id>/insights?...`) und Vorbild-Analyse (business_discovery, `curl -g`) gehen.
- Posten: `python3 scripts/posten.py video.mp4 caption.txt` (Standard-Konto = @nochmal.nachdenken) lädt nur hoch;
  `--veroeffentlichen` NUR nach ausdrücklichem OK der Person. Vorher immer nennen, auf WELCHES Konto gepostet wird
  (@schaubep = Fitness, 17841421648524379 – nie verwechseln).
