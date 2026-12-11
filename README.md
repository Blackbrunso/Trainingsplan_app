# Trainingsplan App

Trainingsplan für Außenangreifer im Volleyball mit drei Zielen: härterer Schlag, Jumper's Knee loswerden, höher springen. Dazu Ernährung und Rezepte.
Eine einzelne Datei (`index.html`), keine Installation. Die Daten werden im Browser gespeichert, optional per GitHub-Gist zwischen Geräten synchronisiert.

## Bereiche

- **Heute**: Trainings-Serie, Wochenleiste, Knie-Check am Morgen, die Einheit des Tages zum Abhaken (Satz für Satz, mit Gewicht), Abschluss mit Knieschmerz und Gefühl.
- **Plan**: Wochenplan, Einheiten bearbeiten, Knie-Phasen 1 bis 4 mit Schmerz-Ampel, Übungsbibliothek.
- **Fortschritt**: Trainingskalender, Einheiten pro Woche, Sprunghöhe, Knie-Verlauf, Kraft-Bestwerte, Körpergewicht, Meilensteine.
- **Essen**: Eiweiß-Ziel, Tagesziele für Kalorien, Kohlenhydrate und Fett, Wasser, 7 Gewohnheiten, Grundwissen zur Sporternährung.
- **Coach**: Volleyballtraining, Spiele und Turniere als Termine eintragen (mit Dauer, Intensität und Wiederholung). Ein Check-in mit 5 Fragen ergibt zusammen mit Knie, Terminen und Vortag einen Status Grün, Gelb oder Rot, nie aus einem einzelnen Wert. Der Coach passt den Tag an: Volleyball ersetzt das Krafttraining (wird nicht nachgeholt), vor Spielen keine schweren Beine, nach Spielen Recovery, bei Gelb ein Satz weniger und keine Sprünge, bei Rot Regeneration, bei Schmerzen werden Übungen für die Stelle pausiert. Höchstens drei Empfehlungen pro Tag. An Spieltagen steigen Kalorien-, Kohlenhydrat- und Wasserziel. „Trotzdem wie geplant“ hebt die Anpassung für den Tag auf.
- **Home Workout**: Jede Gym-Einheit gibt es auch ohne Geräte. Oben in der Einheit zwischen GYM TRAINING und HOME WORKOUT wechseln. Gleiche Tage, Ziele, Muskeln und Sätze, Übungen mit Geräten werden durch Körpergewichtsübungen ersetzt (auch der Knie-Block). Jede Übung zeigt Ausführung, Sätze, Wiederholungen oder Dauer, Pause, Muskeln, Schwierigkeit, eine Animation und einen Video-Link. Jede Übung hat eine Stufenleiter (z. B. Liegestütze → Füße erhöht → Diamond → Archer): wer zweimal das Maximum schafft, bekommt die nächste Stufe vorgeschlagen. Home-Workouts zählen in Serie, Wochenziel und Kalender. Wurde ein Muskel am Vortag stark belastet, plant der Home-Modus einen Satz weniger ein.
- **KI-Kamera**: Essen fotografieren oder ein Foto aus der Galerie wählen. Die Erkennung läuft direkt auf dem Gerät: YOLO (YOLOS-tiny) findet Teller und Lebensmittel, CLIP erkennt zuerst das ganze Gericht (rund 55 typische Gerichte, jeweils in Zutaten mit typischen Gramm zerlegt) und sonst die einzelnen Tellerbereiche (rund 120 Lebensmittel der Nährwert-Datenbank, Werte pro 100 g). Unter dem Ergebnis stehen die nächstbesten Treffer zum Antippen. Zutaten und Mengen lassen sich bearbeiten, dann wird neu gerechnet. Die Mahlzeit landet im Ernährungstagebuch und lässt sich dort später wieder öffnen.
- **Rezepte**: 65 alltagstaugliche Rezepte (Frühstück, Mittag, Abend, Snacks, davon 42 vegetarisch und 12 vegan). Nährwerte (kcal, Eiweiß, Kohlenhydrate, Fett, Ballaststoffe) und Kosten werden aus einer Zutaten-Datenbank mit Grammangaben berechnet, nicht geschätzt. Preise sind Schätzwerte für Discounter-Eigenmarken (Stand Dezember 2026), umschaltbar auf Supermarkt oder Bio. Mehrfachfilter (High Protein, Budget-Friendly, Meal Prep, Vegan, unter 15 Minuten und mehr), Suche nach Namen, Zutaten und Eigenschaften, Sortierung nach Eiweiß, Kosten, Kalorien und Zeit. Portionen lassen sich anpassen, Rezepte einplanen oder als gegessen eintragen.
- **Meal Prep**: Rezepte für 2 bis 5 Tage mit Portionen, Gesamt- und Arbeitszeit, Lagerdauer, Einfrieren und Aufbewahrungshinweisen.
- **Einkaufsliste**: führt Zutaten mehrerer Rezepte und des Wochenplans zusammen, sortiert nach Regal, zeigt geschätzte Kosten und lässt sich speichern und wieder laden.

## Als App auf dem iPhone

1. `https://blackbrunso.github.io/Trainingsplan_app/` in **Safari** öffnen.
2. Teilen-Symbol › **Zum Home-Bildschirm** › Hinzufügen.
3. Die App startet danach im Vollbild mit eigenem Icon und Startbildschirm, ohne Safari-Leisten.

Wichtig: Auf dem iPhone hat die Home-Bildschirm-App einen **eigenen Speicher**, getrennt von Safari. Daten aus dem Safari-Tab einmalig mitnehmen: in Safari *Einstellungen › Backup › Daten kopieren*, in der App *Backup einfügen › Wiederherstellen*. Oder die GitHub-Synchronisation in beiden einrichten.

**Offline:** Ein Service Worker (`sw.js`) speichert nur die Programmdateien. Trainings- und Ernährungsdaten liegen ausschließlich im Gerätespeicher (localStorage) und werden vom Service Worker nie gelesen oder überschrieben. Ist Internet da, wird immer die neueste App-Version geladen; ändert sich `sw.js`, erscheint „Neue Version verfügbar“.

**Synchronisation ohne Datenverlust:** Jedes Gerät merkt sich, welchen Cloud-Stand es zuletzt gesehen hat. Wurde seitdem nur auf einer Seite etwas geändert, wird still abgeglichen. Wurde auf beiden Seiten geändert (z. B. offline auf dem iPhone und gleichzeitig am Laptop), fragt die App, welcher Stand gelten soll. Der nicht gewählte Stand bleibt unter *Einstellungen › Backup* als automatische Sicherung erhalten.

**Start:** Vom Icon startet die App auf *Heute*. Wird sie innerhalb von 30 Minuten wieder geöffnet, geht es dort weiter, wo du warst (Tab, Filter, Scrollposition).

Dateien: `manifest.json`, `sw.js`, `icons/` (App-Icon als SVG und PNG, Maskable-Icons, `apple-touch-icon.png`, Startbilder in `icons/splash/`). Das Icon wird aus `icons/icon.svg` erzeugt.

## Neue Rezepte hinzufügen

In `index.html` im Abschnitt „Rezepte“ eine Zeile `R('id', 'Titel', 'kategorie', Portionen, Minuten, aktive Minuten, 'zutat gramm, …', 'Gewürze', ['Schritt', …], { d: 'Beschreibung', mp: [Tage, einfrierbar, kalt] })` ergänzen. Die Zutaten-Schlüssel stehen darüber in `ING_ROWS`; fehlt eine Zutat, dort eine Zeile mit Nährwerten pro 100 g und Preis pro kg anlegen. Nährwerte, Kosten und Bild werden automatisch berechnet.

## Essens-Erkennung

- **Auf dem Gerät (Standard)**: kostenlos und ohne Schlüssel. Die Modelle ([Xenova/yolos-tiny](https://huggingface.co/Xenova/yolos-tiny) und [Xenova/clip-vit-base-patch32](https://huggingface.co/Xenova/clip-vit-base-patch32), zusammen ca. 160 MB) werden beim ersten Mal von Hugging Face geladen und danach aus dem Browser-Cache genommen. Sie laufen mit [Transformers.js](https://huggingface.co/docs/transformers.js) in einem Web Worker. Das Foto verlässt das Gerät nicht.
- **Claude (optional)**: in den Einstellungen umschaltbar. Genauer, braucht aber einen Anthropic-API-Schlüssel oder die App als Claude-Artefakt.

Die lokale Erkennung ist gut bei klar sichtbaren Zutaten auf einem Teller, von oben fotografiert. Die Gramm sind grobe Schätzungen und sollten kurz geprüft werden. Gespeichert wird nur das Ergebnis, nicht das Foto.

## Wie die Serie zählt

Jeder geplante Trainingstag (Gym oder Volleyball), an dem mindestens die Hälfte der Sätze erledigt ist, zählt. Pausentage unterbrechen die Serie nicht, ein ausgelassener Trainingstag schon. Heute zählt erst, wenn trainiert wurde.

## Alte Daten

Daten der vorherigen Version (`aussenangreifer.v1`) werden beim ersten Start automatisch übernommen: abgehakte Übungen, Gewichte, Knieschmerz, Sprünge, Körpergewicht, Knie-Phase und der alte Plan (als „Alt: …“-Einheiten). Ein verbundenes GitHub-Token bleibt erhalten.
