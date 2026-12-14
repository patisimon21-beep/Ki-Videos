# Log

- 2026-12-13: Projekt angelegt.
- 2026-12-13: 2 Vorbilder analysiert (beide @hintergedanke1).

## 2026-12-13 – Demo „Spielerfehler“ (Grafik-Test)
- 8,5 s Demo: 3D-Roulette (Three.js über @remotion/three), Glas-Karten, Phosphor-Icons, Countdown-Ring, Wort-für-Wort-Untertitel.
- Stimme: ElevenLabs George (JBFqnCBsd6RMkjVDRZzb), eleven_multilingual_v2 – deutsch sauber (Brian verhört sich bei „muss“).
- Bausteine wiederverwendbar: `reels/src/lib/` (brand.tsx = Farben/Fonts, ui.tsx = Card/Sticker/Captions/Countdown, Roulette3D.tsx).
- Lottie installiert, aber LottieFiles-Seite ist im Netzwerk gesperrt → noch keine Lottie-Animationen.
- Nächster Schritt: Google-Gemini-Key für KI-Figuren/Hintergründe.
- Rendern 3D: zusätzlich `--gl=angle`.

## 2026-12-13 – Rätsel 3 (Ziegenproblem) Skript
- Skript in `skripte/2026-12-13-raetsel-3-tueren.md`. Bau startet, sobald der Gemini-Key in den Umgebungs-Einstellungen hinterlegt ist
  (Network secret: Host generativelanguage.googleapis.com, Header x-goog-api-key).
- Hinweis: Key wurde einmal im Chat gezeigt → in Google AI Studio löschen und neuen anlegen.

## 2026-12-13 – Gemini-Key eingerichtet
- Network secret gespeichert (Host generativelanguage.googleapis.com, Header x-goog-api-key), Test: 200, 70 Modelle.
- Bildmodelle vorhanden (gemini-2.5-flash-image, gemini-3.1-flash-image, gemini-3-pro-image …),
  Gratis-Kontingent für Bilder = 0 → Billing wurde aktiviert, Bilder funktionieren (Test 200).
- Werkzeug: `scripts/bild.py "Beschreibung" out.png --format 9:16` (Standardmodell gemini-2.5-flash-image).

## 2026-12-13 – Roulette-Demo v2 (Feedback: Flackern, schärfer, mehr Sound)
- Flackern = kaputte Render-Frames (Chrome-Kachelmuster), bei angle UND swangle. Lösung: `scripts/render_sauber.sh`
  (Einzelbilder → `scripts/bildcheck.py` findet kaputte → neu rendern → MP4 + Ton, Loudnorm −14 LUFS). IMMER damit rendern.
- Glas-Unschärfe (backdrop-filter) entfernt (überlastet den Renderer), Schriften werden vorgeladen, 3D mit dpr=2 (schärfer).
- Eigene Soundeffekte: `scripts/sfx.py` → `reels/public/sfx/` (whoosh, pop, tick/tock, stamp, impact, riser, heartbeat, ding, roll).
  Einbau mit `<Sfx at={sek} name="..." vol={..} />` aus lib/ui.tsx.
- Neu: Zoom-Stöße auf Schlüsselwörtern (`punch`), Wackler bei „oder?“, Countdown pulsiert + letzte Sekunde rot, Ende „ZEIT UM!“ + Blitz + Impact.

## 2026-12-13 – Account-Name
- @nochmal.nachdenken gesichert (@falschgedacht war vergeben).

## 2026-12-13 – Profilbild-Entwürfe
- `profil/`: v1 Gold-Gehirn mit Ring, v2 Gold-Fragezeichen mit Kreispfeil, v3 Glühbirnen-Maskottchen, v4 scharfe Grafik
  (Fragezeichen im Kreispfeil = „nochmal nachdenken“, Quelle `profil/logo-grafik.html`). Gemini-Bilder als 1:1, Originale + nah-Zooms.
- Entscheidung der Person steht noch aus.

## 2026-12-13 – Roulette-Demo v3 (Feedback: Sounds zu laut, Rauschen nervt, Text flackert)
- Text-Flackern = Untertitel fehlten in einzelnen Frames, wenn mit 2 parallelen Prozessen gerendert wurde.
  Mit `--concurrency=1`: 0 Fehler (und sogar schneller). render_sauber.sh nutzt jetzt immer concurrency 1.
- Rauschen (roll.mp3) raus. Neu: ruhige Klangfläche `pad.mp3` (warmer Akkord, leise ~0.16),
  Kugel: `kugel-rollen.mp3` (weich, ~0.13) + `klack1-4.mp3` beim Hüpfen ins Fach.
- Kugel fällt am Ende sichtbar ins Fach (Roulette3D `dropAt`, Sprünge bei ballBounces()).
- Alle Effekte ca. halb so laut, Stimme klar vorne, Endmix ≈ −14/−15 LUFS.

## 2026-12-13 – Instagram verbunden
- @nochmal.nachdenken per API verbunden, Upload-Test ok (nichts veröffentlicht). Anzeigename steht noch auf „falschgedacht“.
- 2026-12-13: ERSTES REEL GEPOSTET auf @nochmal.nachdenken: Roulette/Spielerfehler v3, Media-ID 18133497950474315, https://www.instagram.com/reel/Dg6AwLyB9DX/ – Caption in skripte/2026-12-13-roulette-caption.txt. Versprochen: Auflösung (Teil 2) im nächsten Video.

## 2026-12-13 – Rätsel 3 (Ziegenproblem) gebaut
- 40 s, 3D-Türen (Doors3D), Glühbirnen-Maskottchen als Moderator, Ziege und Auto als Gemini-Bilder (freigestellt).
- George-Stimme 1.1x schneller, eigene Sounds: Türknarzen, Ziegen-Meckern, Ticks, Herzschlag.
- Countdown sitzt unter den Türen (auf Tür 2 sah die "2" doppelt aus).
- render_sauber.sh repariert (brach bei vielen Bildern still ab, `head -1` + pipefail).
- Video: raetsel3-v2.mp4, 0 kaputte Bilder, −14 LUFS. Caption: skripte/2026-12-13-raetsel-3-caption.txt. Gepostet 2026-12-13: https://www.instagram.com/reel/Dg6GJgwRZq4/ (Media-ID 18353459914269240, Cover 11 s).

## 2026-12-13 – 3D-Setup
- Blender, Blender-MCP, FFmpeg-MCP (ffmpeg-mcp-lite), Remotion-Skills eingerichtet und getestet, Details stil/setup-3d.md.

## 2026-12-13 – Chatterbox (gratis Stimme)
- Installiert + getestet (Deutsch, Klon nach George). Übersicht der 9 Apps: stil/tools-9-apps.md

## 2026-12-14 Vorbild @umgedacht.tv "Fahrertest #1"
Analysiert (stil/analysen/2026-12-14-vorbild-umgedacht-fahrertest.md), Idee "Bremsweg-Test" in ideen.md. Nicht gepostet (fremdes Video).

## 2026-12-14 Eis-Reel (Überlebens-Check #1) gebaut
Komposition reels/src/Eis1.tsx (36 s), Stimme George (reels/public/eis/stimme.mp3 + eisWords.ts), Eis-Hintergrund (eis-bg.png), Sounds mit earshot (sfx/eis-*.mp3).
Skript + Auflösung: skripte/2026-12-14-eis-einbruch.md. Fakten: Samariterbund/t-online/Travelbook (DLRG-Seiten nicht abrufbar). NICHT gepostet, wartet auf OK der Person.

## 2026-12-14 THE UNKNOWN Pilot "8 Minuten" v1
Blender (Cycles CPU, 720p, 48 Samples, ~2 h Render) + Remotion Unknown8 + ElevenLabs-Stimme Rainer Dubois (294 Credits, Gratis-Kontingent). Datei THE_UNKNOWN/8-minuten/unknown8-v1.mp4 (nicht im Git). NICHT gepostet. Fakt-Check online steht noch aus.
