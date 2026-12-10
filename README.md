# Trainingsplan App

Trainingsplan für Außenangreifer im Volleyball mit drei Zielen: härterer Schlag, Jumper's Knee loswerden, höher springen. Dazu Ernährung und Rezepte.
Eine einzelne Datei (`index.html`), keine Installation. Die Daten werden im Browser gespeichert, optional per GitHub-Gist zwischen Geräten synchronisiert.

## Bereiche

- **Heute**: Trainings-Serie, Wochenleiste, Knie-Check am Morgen, die Einheit des Tages zum Abhaken (Satz für Satz, mit Gewicht), Abschluss mit Knieschmerz und Gefühl.
- **Plan**: Wochenplan, Einheiten bearbeiten, Knie-Phasen 1 bis 4 mit Schmerz-Ampel, Übungsbibliothek.
- **Fortschritt**: Trainingskalender, Einheiten pro Woche, Sprunghöhe, Knie-Verlauf, Kraft-Bestwerte, Körpergewicht, Meilensteine.
- **Essen**: Eiweiß-Ziel, Tagesziele für Kalorien, Kohlenhydrate und Fett, Wasser, 7 Gewohnheiten, Grundwissen zur Sporternährung.
- **KI-Kamera**: Essen fotografieren oder ein Foto aus der Galerie wählen. Claude erkennt die einzelnen Zutaten und schätzt die Gramm. Die Nährwerte (kcal, Eiweiß, Kohlenhydrate, Fett, Ballaststoffe, Zucker, Salz) kommen aus einer eingebauten Datenbank mit rund 115 Lebensmitteln, für Unbekanntes schätzt die KI. Zutaten und Mengen lassen sich bearbeiten, dann wird neu gerechnet. Die Mahlzeit landet im Ernährungstagebuch und lässt sich dort später wieder öffnen.
- **Rezepte**: 16 Rezepte, davon 12 mit Nudeln, Portionsrechner, Favoriten, Einkaufsliste.

## KI-Zugang für die Kamera

- **Als Claude-Artefakt**: Die Analyse läuft über dein Claude-Konto, du brauchst keinen Schlüssel. Das Artefakt muss dafür die Fähigkeit `sample` mit Bildern deklarieren (`{"sample": {"images": true}}`).
- **Überall sonst** (zum Beispiel GitHub Pages): In den Einstellungen einen eigenen Anthropic-API-Schlüssel eintragen. Er bleibt nur im Browser dieses Geräts und wird nicht mit dem Gist synchronisiert.

Das Foto wird im Browser auf höchstens 1024 Pixel verkleinert und neu kodiert, dabei fallen Metadaten wie der Standort weg. Gespeichert wird nur das Ergebnis, nicht das Foto.

## Wie die Serie zählt

Jeder geplante Trainingstag (Gym oder Volleyball), an dem mindestens die Hälfte der Sätze erledigt ist, zählt. Pausentage unterbrechen die Serie nicht, ein ausgelassener Trainingstag schon. Heute zählt erst, wenn trainiert wurde.

## Alte Daten

Daten der vorherigen Version (`aussenangreifer.v1`) werden beim ersten Start automatisch übernommen: abgehakte Übungen, Gewichte, Knieschmerz, Sprünge, Körpergewicht, Knie-Phase und der alte Plan (als „Alt: …“-Einheiten). Ein verbundenes GitHub-Token bleibt erhalten.
