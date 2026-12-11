# Trainingsplan App

Trainingsplan für Außenangreifer im Volleyball mit drei Zielen: härterer Schlag, Jumper's Knee loswerden, höher springen. Dazu Ernährung und Rezepte.
Eine Seite (`index.html`) ohne Installation, auf Deutsch, Italienisch und Englisch. Ohne Konto bleiben die Daten im Browser (optional per GitHub-Gist zwischen Geräten). Mit eingerichtetem Supabase gibt es Benutzerkonten mit streng getrennten Daten und einen KI-Trainingsassistenten.

## Bereiche

- **Heute**: Trainings-Serie, Wochenleiste, Knie-Check am Morgen, die Einheit des Tages zum Abhaken (Satz für Satz, mit Gewicht), Abschluss mit Knieschmerz und Gefühl.
- **Plan**: Wochenplan, Einheiten bearbeiten (Übungen, Sätze, Dauer, Schwierigkeit), Trainingsassistent, Standardplan als Vorlage, Knie-Programm ein- und ausschaltbar mit Phasen 1 bis 4 und Schmerz-Ampel, Übungsbibliothek.
- **Fortschritt**: Trainingskalender, Einheiten pro Woche, Sprunghöhe, Knie-Verlauf, Kraft-Bestwerte, Körpergewicht, Meilensteine.
- **Essen**: Eiweiß-Ziel, Wasser, 7 Gewohnheiten, Grundwissen zur Sporternährung.
- **Rezepte**: 16 Rezepte, davon 12 mit Nudeln, Portionsrechner, Favoriten, Einkaufsliste.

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
