# Trainingsplan App

Trainingsplan für Außenangreifer im Volleyball mit drei Zielen: härterer Schlag, Jumper's Knee loswerden, höher springen. Dazu Ernährung und Rezepte.
Eine einzelne Datei (`index.html`), keine Installation. Die Daten werden im Browser gespeichert, optional per GitHub-Gist zwischen Geräten synchronisiert.

## Bereiche

- **Heute**: Trainings-Serie, Wochenleiste, Knie-Check am Morgen, die Einheit des Tages zum Abhaken (Satz für Satz, mit Gewicht), Abschluss mit Knieschmerz und Gefühl.
- **Plan**: Wochenplan, Einheiten bearbeiten, Knie-Phasen 1 bis 4 mit Schmerz-Ampel, Übungsbibliothek.
- **Fortschritt**: Trainingskalender, Einheiten pro Woche, Sprunghöhe, Knie-Verlauf, Kraft-Bestwerte, Körpergewicht, Meilensteine.
- **Essen**: Eiweiß-Ziel, Tagesziele für Kalorien, Kohlenhydrate und Fett, Wasser, 7 Gewohnheiten, Grundwissen zur Sporternährung.
- **KI-Kamera**: Essen fotografieren oder ein Foto aus der Galerie wählen. Die Erkennung läuft direkt auf dem Gerät: YOLO (YOLOS-tiny) findet Teller und Lebensmittel, CLIP erkennt zuerst das ganze Gericht (rund 55 typische Gerichte, jeweils in Zutaten mit typischen Gramm zerlegt) und sonst die einzelnen Tellerbereiche (rund 120 Lebensmittel der Nährwert-Datenbank, Werte pro 100 g). Unter dem Ergebnis stehen die nächstbesten Treffer zum Antippen. Zutaten und Mengen lassen sich bearbeiten, dann wird neu gerechnet. Die Mahlzeit landet im Ernährungstagebuch und lässt sich dort später wieder öffnen.
- **Rezepte**: 16 Rezepte, davon 12 mit Nudeln, Portionsrechner, Favoriten, Einkaufsliste.

## Essens-Erkennung

- **Auf dem Gerät (Standard)**: kostenlos und ohne Schlüssel. Die Modelle ([Xenova/yolos-tiny](https://huggingface.co/Xenova/yolos-tiny) und [Xenova/clip-vit-base-patch32](https://huggingface.co/Xenova/clip-vit-base-patch32), zusammen ca. 160 MB) werden beim ersten Mal von Hugging Face geladen und danach aus dem Browser-Cache genommen. Sie laufen mit [Transformers.js](https://huggingface.co/docs/transformers.js) in einem Web Worker. Das Foto verlässt das Gerät nicht.
- **Claude (optional)**: in den Einstellungen umschaltbar. Genauer, braucht aber einen Anthropic-API-Schlüssel oder die App als Claude-Artefakt.

Die lokale Erkennung ist gut bei klar sichtbaren Zutaten auf einem Teller, von oben fotografiert. Die Gramm sind grobe Schätzungen und sollten kurz geprüft werden. Gespeichert wird nur das Ergebnis, nicht das Foto.

## Wie die Serie zählt

Jeder geplante Trainingstag (Gym oder Volleyball), an dem mindestens die Hälfte der Sätze erledigt ist, zählt. Pausentage unterbrechen die Serie nicht, ein ausgelassener Trainingstag schon. Heute zählt erst, wenn trainiert wurde.

## Alte Daten

Daten der vorherigen Version (`aussenangreifer.v1`) werden beim ersten Start automatisch übernommen: abgehakte Übungen, Gewichte, Knieschmerz, Sprünge, Körpergewicht, Knie-Phase und der alte Plan (als „Alt: …“-Einheiten). Ein verbundenes GitHub-Token bleibt erhalten.
