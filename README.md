# OMATRIS 0.4.3 – Christmas Edition 2026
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

## Version 0.3 – Einheitliches Belohnungssystem

Die 40 Auszeichnungen sind jetzt die einzigen Freischaltziele. In der Werkstatt (zehnmal innerhalb von drei Sekunden auf die Fußzeile tippen) kann jede Auszeichnung optional einen Titel, Text, ein Foto und/oder Audio erhalten. Das Geschenksymbol kennzeichnet konfigurierte Ziele. Im Album erscheinen nur konfigurierte Ziele; bereits erreichte Ziele sind sofort zugänglich. Neue gewöhnliche Auszeichnungen erscheinen als kurze Meldung, persönliche Belohnungen als Dialog. Entfernen einer Belohnung erfordert anschließend Speichern.

Die 15 früheren Erinnerungen werden anhand ihrer Zielbedingungen automatisch zugeordnet. Spielstände, Rekorde und bereits angezeigte Freischaltungen werden übernommen. Alte Geschenk- und Backup-Dateien (Format 1) bleiben importierbar; neue Exporte nutzen Format 2. Vor dem Update empfiehlt sich ein vollständiges Backup aus Version 0.2. Keine privaten Dateien in GitHub hochladen.

Tests: `node test-engine.cjs` und `node test-rewards.cjs`. Echte Android-Installation, Medienimport und Dialogbedienung sind noch praktisch zu prüfen. Saisonale Animationen und Musik sind nicht Teil dieses Updates.

## v0.4 – Musik und saisonale Atmosphäre
- Eigenständige Web-Audio-Chiptune-Bearbeitung der traditionellen Melodie Korobeiniki (kein Original-ROM oder Original-Audio). Musik startet mit dem Spiel und stoppt bei Pause, Dialogen und App-Wechsel. Lautstärke und Soundeffekte getrennt einstellbar.
- Saisonale Hintergrundeffekte, Geschenk-Einblendung und Unterstützung für reduzierte Bewegung. Offline-Cache aktualisiert. Gemeinsame Rekorde und Spielsteuerung unverändert.

## v0.4.1
Sanfte, abwechslungsreiche Hintergrundmusik mit gelegentlichem Korobeiniki-Motiv, Ruhepausen und weicheren Klangfarben. Haptik bei Bewegung, Drehung, Setzen und Reihen; separater Vibrationstest (auch bei ausgeschalteter Spielvibration). Browser und Android können Vibration unterdrücken.

## v0.4.2
Sanfte Musik unverändert; optional dynamische Variante mit moderatem rhythmischem Aufbau ab Level 6, ohne Änderung der Gesamtlautstärke. Vibration entfernt. Das bisherige 30-Minuten-Ziel wird zu 15 Minuten, das bestehende 20-Minuten-Ziel bleibt erhalten. Interne IDs bleiben stabil, damit Fotos, Audio und Fortschritt nicht vertauscht werden. Geschenkexport enthält Medien, nicht den Fortschritt; Import in der installierten App auf dem Zielgerät.

## v0.4.3
Pause/Weiter und Neu linksbündig mit zusätzlichem Abstand; Textauswahl im Spielbereich deaktiviert. Musik und Spiellogik unverändert.

## v0.4.5
- Klassisch: 800 ms Start, Faktor 0,90 pro Level, Untergrenze 150 ms. Entspannt bleibt mindestens 35 % langsamer in der Fallzeit.
- 300 ms Aufliegephase bei natürlichem Fall; Falltaste setzt beim nächsten blockierten Abwärtsschritt. Sichtbare Aufliege- und Setzbestätigung, kurzer Ton bei aktivierten Soundeffekten. Gehaltene Taste endet beim Setzen.
- Enthält v0.4.4.

## v0.4.6
- Tasten: links, drehen, rechts; Falltaste unverändert.
- Dezente Spielfeldpalette und Level-Leuchte bei Level 5, 10, 15 usw.
- Werkstatt: 10 schnelle Berührungen in 3 Sekunden, maximal 600 ms zwischen Berührungen.

## v0.4.7
- Werkstatt: 10 schnelle Footer-Tipps, dann Spielfortschritt zurücksetzen (Bestätigung erforderlich). Vorher vollständiges Backup empfohlen. Fotos, Stimmen, Texte und Einstellungen bleiben bestehen. Andere offene OMATRIS-Tabs vorher schließen.
- Belohnungsvorschau auch vor dem Freischalten; ungespeicherte Eingaben werden nur angezeigt, nicht gespeichert.
- Vier musikalische Arrangements im Wechsel, dynamischer Modus weiterhin ab Level 6 rhythmischer. Original erzeugter humorvoller Game-Over-Sound, bei neuem Rekord kurze Fanfare.
- Spielmechanik, Steuerung und Geschwindigkeit unverändert.

## v0.4.8
Punkte-Auszeichnungen: 10.000, 40.000, 80.000 und 175.000 Punkte in einer Runde (persönlicher Rekord). Alte Punkte-Auszeichnungen werden am neuen Ziel gemessen; nicht mehr ausreichende Freischaltungen werden zurückgesetzt. Medien-Zuordnungen und übrige Statistiken bleiben unverändert.

## v0.5
- Persönliche Weihnachtsbegrüßung in der Geschenk-Werkstatt speichern und ansehen. Beim ersten Öffnen nach Update bzw. Geschenkimport erscheint die Begrüßung einmal. Geschenkexport enthält den Text, Backup zusätzlich den Anzeigestatus. Alte Pakete bleiben importierbar (Standardbegrüßung). Fortschrittsreset erhält die Begrüßung.
- Vier eigenständige saisonale Arrangements: Weihnachten, Geburtstag, Silvester/Neujahr und Ostern. Automatische Datumswahl; saisonale Grüße und Musik gemeinsam abschaltbar. Normale Playlist bleibt unverändert.
- Kein Familienfinale.

## v0.5.1 – Saison-Test
Werkstatt: zehn schnelle Footer-Tipps, dann Saison- und Musiktest. Anhören spielt das gewählte Arrangement auch bei deaktivierter Spielmusik; Stop beendet die Vorschau. Simulation aktiviert die saisonale Gestaltung und bei eingeschalteter Spielmusik das Arrangement. Gespielte Runden zählen normal; keine Änderung des Systemdatums. Tatsächliches Datum verwenden oder App neu laden beendet die Simulation. Testmodus wird nicht gespeichert/exportiert.

## v0.5.2 – Expertenmodus
In Einstellungen optional zusätzlich zu Klassisch/Entspannt aktivieren. Erst ab neuer Runde. Alle 180 Sekunden aktiver Spielzeit 1–2 neue Reihen mit je 1–3 zufälligen Lücken. Countdown mit Warnung in den letzten 10 Sekunden. Pausen zählen nicht. Der aktive Stein wird mit dem Stapel angehoben; wenn belegte Reihen oben herausgeschoben würden, endet das Spiel. Keine Gratispunkte für hinzugefügte Reihen. Gemeinsame Erfolge und Highscores, Expert-Kennzeichnung in neuen Rekorden. Timer wird mit dem Spielstand gespeichert.

## v0.5.3 – Geschenkimport
Vor Dateiauswahl Importmodus wählen (Standard: Zusammenführen). Nichtleere importierte Felder ersetzen bei Zusammenführen entsprechende lokale Felder; Nur ergänzen behält vorhandene Felder; Alles ersetzen übernimmt das Paket exakt. Leere Felder löschen nur bei Alles ersetzen. Individuelle Begrüßungen werden entsprechend bevorzugt; Standardbegrüßungen überschreiben beim Zusammenführen keinen persönlichen Gruß. Vollständige Backups ersetzen weiterhin nach gesonderter Bestätigung auch Fortschritt und Einstellungen. Vor Import ungespeicherte Änderungen speichern. Geschenkimport verändert keine Spielstatistik.
