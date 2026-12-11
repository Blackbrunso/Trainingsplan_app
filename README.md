# Trainingsplan App

Trainingsplan für Außenangreifer im Volleyball mit drei Zielen: härterer Schlag, Jumper's Knee loswerden, höher springen. Dazu Ernährung und Rezepte.
Eine Seite (`index.html`) ohne Installation, auf Deutsch, Italienisch und Englisch. Ohne Konto bleiben die Daten im Browser (optional per GitHub-Gist zwischen Geräten). Mit eingerichtetem Supabase gibt es Benutzerkonten mit streng getrennten Daten und einen KI-Trainingsassistenten.

## Bereiche

- **Heute**: Trainings-Serie, Wochenleiste, Knie-Check am Morgen, die Einheit des Tages zum Abhaken (Satz für Satz, mit Gewicht), Abschluss mit Knieschmerz und Gefühl.
- **Plan**: Wochenplan, Einheiten bearbeiten (Übungen, Sätze, Dauer, Schwierigkeit), Trainingsassistent, Standardplan als Vorlage, Knie-Programm ein- und ausschaltbar mit Phasen 1 bis 4 und Schmerz-Ampel, Übungsbibliothek.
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

## Trainingsplan anpassen

- Jede Person hat ihren eigenen Plan. Der Volleyball-Plan ist nur die **Vorlage**: Änderungen landen im eigenen Plan, nie in der Vorlage oder bei anderen.
- Neue Profile wählen beim ersten Start: Standardplan, Plan mit dem Assistenten oder leer starten.
- Einheiten: Übungen hinzufügen, entfernen, tauschen, Sätze und Wiederholungen ändern, Dauer und Schwierigkeit (leichter/schwerer = ein Satz weniger/mehr pro Übung). Tage und Anzahl der Trainingstage über den Wochenplan.
- Ersetzt der Assistent oder „Standardplan laden“ den Wochenplan, fragt die App vorher und sichert den alten Plan. Unter **Plan** lässt er sich wiederherstellen. Der Trainingsverlauf bleibt immer erhalten.

## Sprachen

Deutsch steht direkt im Code, Italienisch und Englisch liegen zentral in `i18n/it.js` und `i18n/en.js` (Oberfläche, Übungen, Rezepte, Knie-Phasen, Einheiten, Wochentage). Die Sprache wählt man unter Einstellungen; sie wird pro Person gespeichert (mit Konto im Konto, ohne Konto in den Daten dieses Browsers).
Neue Texte im Code mit `tx('Deutscher Text')` schreiben und in beiden Sprachdateien unter `ui` ergänzen. `node tools/i18n-check.js` meldet fehlende Übersetzungen.

## Konten und Datenschutz (Supabase)

Ohne Einrichtung läuft die App wie bisher nur auf dem Gerät. Mit Supabase (kostenloser Plan reicht):

| Was | Wo es liegt | Wer darauf zugreifen kann |
|---|---|---|
| Plan, Verlauf, Einstellungen, Sprache | Tabelle `user_data`, eine Zeile pro Person | nur die angemeldete Person selbst, erzwungen in der Datenbank (Row Level Security), nicht nur in der App |
| Kopie auf dem Gerät | `localStorage`, eigener Schlüssel pro Konto | wird beim Abmelden gelöscht |
| Anthropic-API-Schlüssel | Secret der Edge Function | nur der Server, nie der Browser |
| Angaben an die KI | Ziele, Level, Zeit, Geräte, Notiz, Übungsliste | Anthropic, nur zum Erstellen des Vorschlags; kein Verlauf, keine E-Mail-Adresse |

Mit Konto ist die GitHub-Gist-Synchronisation abgeschaltet, damit nichts in einem gemeinsamen Gist landet. Daten, die ohne Konto auf einem Gerät liegen, wandern nur nach ausdrücklicher Bestätigung in ein Konto und werden dann vom Gerät entfernt. „Konto löschen“ entfernt das Konto samt allen Daten.

Links aus E-Mails (Bestätigung, Passwort vergessen) nutzen das PKCE-Verfahren: Ein Link meldet nur in dem Browser an, in dem er angefordert wurde. So kann niemand einer anderen Person einen Link schicken, der sie unbemerkt in ein fremdes Konto einloggt. Öffnet sich der Link woanders (auf dem iPhone z. B. in Safari statt in der App auf dem Home-Bildschirm), ist die E-Mail trotzdem bestätigt; man meldet sich dann einfach mit Passwort an. Ein neues Passwort fordert man in dem Browser an, in dem man den Link öffnet.

### Einrichtung

1. Projekt auf [supabase.com](https://supabase.com) anlegen.
2. Im **SQL Editor** den Inhalt von `supabase/schema.sql` ausführen. Danach `supabase/tests/isolation_test.sql` ausführen: Es legt zwei Test-Personen an, prüft die Trennung und nimmt alles wieder zurück. Erwartet werden drei Meldungen, die mit `OK:` beginnen; jede `FEHLER:`-Meldung heißt, dass etwas nicht stimmt.
3. **Authentication → URL Configuration**: Site URL und Redirect URL auf die Adresse der App setzen (z. B. `https://blackbrunso.github.io/Trainingsplan_app/`). E-Mail-Bestätigung eingeschaltet lassen. Unter **Authentication → Providers → Email** die Mindestlänge für Passwörter auf 8 setzen.
4. In `config.js` die **Project URL** und den **Publishable key** (oder den alten `anon`-Key) eintragen, beides unter **Project Settings → API Keys**. Dieser Schlüssel ist für den Browser gedacht. Den `secret`/`service_role`-Key niemals eintragen.

### KI-Trainingsassistent

Ohne KI erstellt der Assistent Pläne mit festen Regeln aus der Übungsbibliothek. Für Vorschläge und freie Änderungswünsche per KI die Edge Function `supabase/functions/coach` mit der [Supabase CLI](https://supabase.com/docs/guides/cli) einrichten:

```
supabase login
supabase link --project-ref <projekt-ref>
supabase secrets set ANTHROPIC_API_KEY=<schlüssel aus der Claude Console>
supabase secrets set ALLOWED_ORIGINS=https://blackbrunso.github.io
supabase functions deploy coach --no-verify-jwt
```

Den API-Schlüssel gibt es in der [Claude Console](https://console.anthropic.com) unter API Keys. `--no-verify-jwt` ist richtig so: Die Funktion prüft die Anmeldung selbst bei Supabase Auth und lehnt alles ohne gültige Sitzung ab.

Optionale Secrets:

- `COACH_MODEL`: Standard `claude-opus-5-5`. Günstiger: `claude-sonnet-5-5`.
- `COACH_EFFORT`: `low`, `medium` (Standard), `high`, `xhigh` oder `max`.
- `COACH_DAILY_LIMIT`: KI-Anfragen pro Person und Tag, Standard 20.

Lehnt das Modell eine Anfrage aus Sicherheitsgründen ab, springt serverseitig automatisch ein Ersatzmodell ein (`fallbacks: "default"`). Kommt trotzdem keine Antwort, zeigt die App einen Hinweis.
