# OMATRIS 0.2 – Christmas Edition 2026
Ein eigenständiges Block-Puzzlespiel für Android, ohne externe Bibliotheken, Tracking oder Server-Datenbank.

## GitHub Pages
1. Neues Repository `omatris` erstellen (Public bei GitHub Free).
2. Alle Dateien aus diesem ZIP direkt in das Hauptverzeichnis hochladen, nicht in einen Unterordner.
3. Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save.
4. Die dort angezeigte HTTPS-Adresse in Chrome auf Android öffnen. Im Menü „Zum Startbildschirm hinzufügen“ / „App installieren“ wählen.
5. Nach dem ersten vollständigen Laden kann die App über den Service Worker offline laufen. Test: Flugmodus einschalten und App erneut öffnen.

## Steuerung
Große Touch-Tasten: links/rechts, drehen und Fallen lassen (gedrückt halten für schnelles Absenken). Retro: zwei Richtungstasten und runde Drehtaste. Kein separater Abwärtspfeil. Pull-to-Refresh-Sperre im Spiel. Gesten: horizontal verschieben, tippen zum Drehen, nach unten wischen. Tastatur: Pfeile, Leertaste, P.

## Daten
Spielstände, Einstellungen, 15 Erinnerungsfreischaltungen und Statistik werden in localStorage gespeichert. Browserdaten löschen entfernt auch den Fortschritt. Kein automatischer Cloud-Sync. Keine Familienfotos öffentlich hochladen. Fotos, persönliche Texte und Sprachaufnahmen liegen in IndexedDB lokal auf dem Gerät. Fünf schnelle Klicks auf die Fußzeile öffnen die Geschenk-Werkstatt. Je Erinnerung Bild (JPEG/PNG/WebP, automatisch verkleinert), Text und optional Audio (bis 10 MB, MP3 empfohlen) auswählen und speichern. Geschenkexport enthält nur die 15 Erinnerungen; Backup enthält zusätzlich Rekorde, Einstellungen und Spielstand. JSON-Datei privat übertragen und auf dem Zielgerät in der Werkstatt importieren. Nicht auf GitHub hochladen. Import ersetzt die vorhandenen Medien, Backup zusätzlich den Spielfortschritt. Die Werkstatt ist versteckt, aber nicht passwortgeschützt. Browserdaten können gelöscht werden: Backup aufbewahren.

## Version 0.1
Spiel, zwei Geschwindigkeitsprofile, 40 Auszeichnungen, 15 Platzhalter-Erinnerungen, Top 10, zwei Farbdesigns und saisonale Textgrüße (21.9., 24.–26.12., 31.12.–1.1., Karfreitag bis Ostermontag). Saisonale Animationen und Musik folgen. Rotationssystem mit einfachen Wandkorrekturen, keine exakte Game-Boy-Emulation. Abgebrochene Spiele zählen nicht als abgeschlossen. Statistiken gelten über beide Modi hinweg; Pause zählt nicht zur aktiven Spielzeit.

## Test
`node test-engine.cjs` prüft Kollisionen, vier Reihen, Punkte, Level, Spielstand und Game Over. `node test-rewards.cjs` prüft einmalige Meldungen, Neustart, wartende Meldungen, Migration und Medienvalidierung. Browser-End-to-End-Test war durch eine Umgebungssperre nicht möglich. Import, Audio, Download und Offline-Installation auf Android prüfen. JavaScript-Syntax: `node --check app.js` und `node --check sw.js`.
