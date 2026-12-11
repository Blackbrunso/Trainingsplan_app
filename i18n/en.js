/* Englisch für die Trainingsplan-App, zentral an einer Stelle.
   ui: Oberfläche, Schlüssel = deutscher Text im Code (tx('…')). data: Übungen, Rezepte, Knie-Phasen, Einheiten.
   sets: Wörter in Satzangaben. qty: Mengeneinheiten ('EL+' = Mehrzahl). days: Wochentage und Monate.
   Nach Änderungen prüfen: node tools/i18n-check.js */
(window.I18N = window.I18N || {}).en = {
 "ui": {
  "Aktualisieren": "Update",
  "Dauer {n} Min.": "Duration {n} min.",
  "Einkauf": "Shopping",
  "Essen fotografieren": "Photograph your meal",
  "Foto": "Photo",
  "Gewicht in kg": "Weight in kg",
  "Home Workout erledigt": "Home workout done",
  "Home Workout": "Home workout",
  "Home": "Home",
  "Höhe in cm": "Height in cm",
  "Meal Prep": "Meal prep",
  "Neue Version verfügbar": "New version available",
  "Nährwerte": "Nutrition",
  "Offline – alles ist auf dem Gerät gespeichert und wird später gesichert": "Offline – everything is saved on this device and will be backed up later",
  "Sicherung bei {x} gerade nicht möglich, lokal gespeichert – wird nachgeholt": "Backup to {x} not possible right now, saved locally – will retry",
  "Spiel/Turnier": "Match/tournament",
  "Synchron mit {x}": "In sync with {x}",
  "Zwei verschiedene Stände – bitte auswählen": "Two different versions – please choose",
  "{x} gerade nicht erreichbar, lokal gespeichert": "{x} not reachable right now, saved locally",
  "+ Übung": "+ Exercise",
  "+3 cm Sprung": "+3 cm jump",
  "+5 cm Sprung": "+5 cm jump",
  "+{n} g Eiweiß": "+{n} g protein",
  "+{n} g Eiweiß eingetragen": "+{n} g protein logged",
  "1 Glas": "1 glass",
  "10 Einheiten": "10 sessions",
  "100 Einheiten": "100 sessions",
  "12 Wochen Ziel": "12-week goal",
  "20 Wochen": "20 weeks",
  "30 Tage Serie": "30-day streak",
  "4 Wochen Ziel": "4-week goal",
  "5 Rezepte gekocht": "5 recipes cooked",
  "50 Einheiten": "50 sessions",
  "7 Tage Serie": "7-day streak",
  "7 gesunde Tage": "7 healthy days",
  "Ab 4 blendet die App Sprünge automatisch aus.": "From 4, the app hides jumps automatically.",
  "Ab 5 von 7 zählt der Tag als gesund. Gesunde Tage in Folge: <b>{n}</b>": "From 5 of 7, the day counts as healthy. Healthy days in a row: <b>{n}</b>",
  "Ab dem zweiten Eintrag erscheint die Kurve.": "The curve appears from the second entry.",
  "Ab der zweiten Messung erscheint die Kurve.": "The curve appears from the second measurement.",
  "Abbrechen": "Cancel",
  "Abgeschlossen": "Completed",
  "Abmelden": "Sign out",
  "Abnehmen": "Lose weight",
  "Abschließen": "Finish",
  "Aktiv seit {date} ({n} Tage)": "Active since {date} ({n} days)",
  "Aktiv: Die Knie-Übungen der aktuellen Phase stehen automatisch in deinen Einheiten, Sprünge werden nach Phase und Knie-Check freigegeben.": "On: the knee exercises for the current phase are added to your sessions automatically; jumps are unlocked based on phase and knee check.",
  "Alle": "All",
  "Alle Daten als Text kopieren, zum Beispiel in eine Notiz. Zum Wiederherstellen den Text unten einfügen.": "Copy all data as text, for example into a note. To restore, paste the text below.",
  "Alle Daten löschen": "Delete all data",
  "Alle Daten löschen?": "Delete all data?",
  "Alle Einträge der Einkaufsliste werden entfernt.": "All items on the shopping list will be removed.",
  "Alles erledigt": "All done",
  "Alles erledigt. Tippe auf „Training abschließen“.": "All done. Tap “Finish training”.",
  "Alles zurückgesetzt": "Everything reset",
  "Als Favorit merken": "Save as favourite",
  "Am Tag vor dem Volleyball keine schweren Beine.": "No heavy legs the day before volleyball.",
  "An welchen Tagen am liebsten?": "Which days do you prefer?",
  "Anfänger": "Beginner",
  "Angaben ändern": "Change details",
  "Angemeldet als {mail}": "Signed in as {mail}",
  "Anlauf": "Approach",
  "Anmelden": "Sign in",
  "Anmelden oder registrieren": "Sign in or register",
  "Ansehen": "View",
  "Arme": "Arms",
  "Art": "Type",
  "Athletik und Sprünge": "Athletics and jumps",
  "Auf Standard zurücksetzen": "Reset to default",
  "Auf diesem Gerät gibt es Trainingsdaten ohne Konto. Übernimm sie nur, wenn es deine eigenen sind. Danach liegen sie nur noch in deinem Konto.": "There is training data on this device without an account. Only take it over if it is your own. Afterwards it will only be in your account.",
  "Aus deinen Angaben erstellt, ohne KI: {n} Tage mit je etwa {m} Minuten. Tausche Übungen, die dir nicht passen.": "Created from your details, without AI: {n} days of about {m} minutes each. Swap exercises that don’t suit you.",
  "Aus: Keine Knie-Übungen und kein Knie-Check. Schalte es ein, wenn du ein Jumper’s Knee hast oder vorbeugen willst.": "Off: no knee exercises and no knee check. Turn it on if you have jumper’s knee or want to prevent it.",
  "Ausblenden": "Hide",
  "Ausschalten": "Turn off",
  "Backup": "Backup",
  "Backup einfügen": "Paste backup",
  "Backup wiederhergestellt": "Backup restored",
  "Bei den Beinübungen Gewicht und Sätze reduzieren.": "Reduce weight and sets for the leg exercises.",
  "Beim nächsten Beintraining etwas weniger Gewicht und Sätze.": "Slightly less weight and fewer sets at your next leg session.",
  "Beine": "Legs",
  "Beinübungen langsam: 3 Sek. runter, 1 Sek. Pause, 3 Sek. hoch.": "Leg exercises slowly: 3 s down, 1 s pause, 3 s up.",
  "Beinübungen leichter und mit weniger Sätzen, heute keine Sprünge.": "Leg exercises lighter and with fewer sets, no jumps today.",
  "Beinübungen nur sehr leicht oder weglassen, Isometrie ist okay.": "Leg exercises very light or skipped; isometrics are fine.",
  "Bereiche": "Areas",
  "Bereit für Knie-Phase {n}?": "Ready for knee phase {n}?",
  "Bestwert": "Personal best",
  "Bestwert {v} kg · {n} Einträge": "Personal best {v} kg · {n} entries",
  "Bestwerte": "Personal bests",
  "Beweglichkeit": "Mobility",
  "Bitte Eiweiß in Gramm angeben.": "Please enter protein in grams.",
  "Bitte bestätige zuerst deine E-Mail-Adresse. Der Link ist in deinem Postfach.": "Please confirm your email address first. The link is in your inbox.",
  "Bitte ein Gewicht in kg eingeben.": "Please enter a weight in kg.",
  "Bitte ein Token einfügen.": "Please paste a token.",
  "Bitte eine Höhe in cm eingeben.": "Please enter a height in cm.",
  "Bitte gib dein Passwort ein.": "Please enter your password.",
  "Bitte gib eine gültige E-Mail-Adresse ein.": "Please enter a valid email address.",
  "Bitte melde dich erneut an.": "Please sign in again.",
  "Box oder Bank": "Box or bench",
  "Breiter Rücken, Rumpf-Rotation und schnelle Würfe für einen härteren Angriffsschlag, dazu Schulterschutz.": "Broad back, trunk rotation and quick throws for a harder spike, plus shoulder protection.",
  "Brust": "Chest",
  "Circa pro Portion · {n} Minuten": "Approx. per serving · {n} minutes",
  "Das Passwort braucht mindestens 8 Zeichen.": "The password needs at least 8 characters.",
  "Das Passwort ist zu schwach. Nimm mindestens 8 Zeichen mit Buchstaben und Zahlen.": "The password is too weak. Use at least 8 characters, including letters and numbers.",
  "Das Tageslimit für den KI-Assistenten ist erreicht. Morgen geht es weiter.": "The daily limit for the AI assistant has been reached. Carry on tomorrow.",
  "Das Wochenziel zählt Gym- und Volleyball-Einheiten. Tippe einen Tag an, um seine Einheit zu wechseln.": "The weekly goal counts gym and volleyball sessions. Tap a day to change its session.",
  "Das hat nicht geklappt. Bitte versuch es noch einmal.": "That didn’t work. Please try again.",
  "Das ist kein gültiges Backup.": "That is not a valid backup.",
  "Das neue Passwort muss sich vom alten unterscheiden.": "The new password must differ from the old one.",
  "Das neueste Gewicht bestimmt dein Eiweißziel.": "Your latest weight sets your protein goal.",
  "Daten auf diesem Gerät": "Data on this device",
  "Daten in dein Konto übernommen": "Data moved to your account",
  "Daten kopieren": "Copy data",
  "Datum": "Date",
  "Dauer": "Duration",
  "Dazu kann der Assistent keinen Plan erstellen. Formuliere deinen Wunsch bitte anders.": "The assistant can’t create a plan for that. Please rephrase your request.",
  "Dehnen danach": "Stretch afterwards",
  "Dein Browser blockiert das Speichern. Sichere deine Daten über Einstellungen › Backup.": "Your browser is blocking saving. Back up your data via Settings › Backup.",
  "Dein Knie ist seit einer Woche ruhig": "Your knee has been calm for a week",
  "Dein Konto und alle Daten darin (Plan, Verlauf, Einstellungen) werden endgültig gelöscht. Das lässt sich nicht rückgängig machen.": "Your account and all data in it (plan, history, settings) will be permanently deleted. This cannot be undone.",
  "Dein Konto wird geladen …": "Loading your account …",
  "Dein Konto wurde gelöscht.": "Your account has been deleted.",
  "Dein aktueller Wochenplan wird durch den neuen ersetzt. Deine bisherigen Einheiten und dein Verlauf bleiben, und unter Plan kannst du den alten Plan wiederherstellen.": "Your current weekly plan will be replaced by the new one. Your existing sessions and history stay, and you can restore the old plan under Plan.",
  "Dein vorheriger Plan ist gesichert.": "Your previous plan has been saved.",
  "Deine Daten bleiben dann nur in diesem Browser. Du kannst später jederzeit ein Konto anlegen.": "Your data will then stay only in this browser. You can create an account at any time later.",
  "Deine Daten liegen im Browser dieses Geräts. Mit einem GitHub-Token (nur Recht „gist“) werden sie in einem privaten Gist gesichert und auf all deinen Geräten abgeglichen.": "Your data is stored in this device’s browser. With a GitHub token (“gist” permission only), it is backed up to a private Gist and synced across all your devices.",
  "Deine Daten liegen in deinem Konto. Sobald das Internet wieder da ist, geht es weiter.": "Your data is in your account. Once the internet is back, things carry on.",
  "Deine Sitzung ist abgelaufen. Bitte melde dich erneut an.": "Your session has expired. Please sign in again.",
  "Deine Werte passen": "Your values look good",
  "Deine bisherigen Daten wurden übernommen": "Your existing data has been moved over",
  "Deine drei Ziele": "Your three goals",
  "Deine letzten Änderungen konnten nicht im Konto gesichert werden. Beim Abmelden gehen sie auf diesem Gerät verloren.": "Your latest changes couldn’t be saved to your account. If you sign out, they will be lost on this device.",
  "Der Assistent fragt nach Ziel, Zeit und Geräten und schlägt einen Plan vor. Der Standardplan ist die Volleyball-Vorlage für Schlag, Knie und Sprung. Dein Verlauf bleibt immer erhalten.": "The assistant asks about goal, time and equipment and suggests a plan. The default plan is the volleyball template for spiking, knees and jumping. Your history is always kept.",
  "Der KI-Assistent ist noch nicht eingerichtet. Dieser Vorschlag ist ohne KI entstanden.": "The AI assistant isn’t set up yet. This suggestion was made without AI.",
  "Der Knie-Block kommt automatisch": "The knee block is added automatically",
  "Der Link ist ungültig oder abgelaufen. Fordere einen neuen an.": "The link is invalid or has expired. Request a new one.",
  "Der Plan hat keine Übungen.": "The plan has no exercises.",
  "Der Plan wird mit KI erstellt. Deine Angaben werden dafür an den KI-Dienst geschickt, nicht aber dein Verlauf.": "The plan is created with AI. Your details are sent to the AI service for this, but not your history.",
  "Die Einheit „{x}“ bekommt wieder die Standard-Übungen. Deine Trainingsdaten bleiben erhalten.": "The session “{x}” gets its default exercises back. Your training data is kept.",
  "Die KI war gerade nicht erreichbar. Bitte versuch es gleich noch einmal.": "The AI wasn’t reachable just now. Please try again shortly.",
  "Die KI war gerade nicht erreichbar. Dieser Vorschlag ist ohne KI entstanden.": "The AI wasn’t reachable just now. This suggestion was made without AI.",
  "Die Knie-Übungen deiner aktuellen Phase stehen von selbst am Anfang der Einheit. Du musst sie hier nicht eintragen.": "The knee exercises for your current phase appear automatically at the start of the session. You don’t need to add them here.",
  "Die Liste ist leer. Öffne ein Rezept und tippe auf „Zutaten auf die Einkaufsliste“.": "The list is empty. Open a recipe and tap “Add ingredients to shopping list”.",
  "Die Volleyball-Vorlage für Schlag, Knie und Sprung wird dein Wochenplan. Die Standard-Einheiten bekommen wieder ihre Vorlagen-Übungen. Eigene Einheiten und dein Verlauf bleiben, und du kannst den bisherigen Plan wiederherstellen.": "The volleyball template for spiking, knees and jumping becomes your weekly plan. The default sessions get their template exercises back. Your own sessions and history stay, and you can restore the previous plan.",
  "Die letzten Morgen-Checks lagen alle bei 2 oder weniger.": "The last morning checks were all 2 or lower.",
  "Diese Einheit bearbeiten": "Edit this session",
  "Diese Woche {a} von {b} Einheiten.": "This week {a} of {b} sessions.",
  "Dieser Plan ersetzt keine Diagnose. Wird es über Wochen nicht besser: Sportarzt oder Physiotherapie.": "This plan does not replace a diagnosis. If it doesn’t improve over several weeks: see a sports doctor or physiotherapist.",
  "Dieser Tag kommt noch. Abhaken geht ab {day}.": "This day is still to come. You can tick it off from {day}.",
  "Dieser Tag kommt noch. Du kannst dir die Einheit schon ansehen oder tauschen.": "This day is still to come. You can already look at the session or swap it.",
  "Doch trainieren": "Train anyway",
  "Du bist abgemeldet. Deine Daten bleiben sicher in deinem Konto.": "You’re signed out. Your data stays safe in your account.",
  "Du legst deine Einheiten selbst an": "You create your sessions yourself",
  "Du nutzt die App ohne Konto. Deine Daten liegen nur in diesem Browser.": "You’re using the app without an account. Your data is only in this browser.",
  "Du siehst {date}.": "You are viewing {date}.",
  "E-Mail": "Email",
  "E-Mail oder Passwort stimmt nicht.": "Email or password is incorrect.",
  "Eigene Einheit": "Custom session",
  "Eigene Übung": "Custom exercise",
  "Eigene Übung hinzufügen": "Add custom exercise",
  "Eigener Eintrag": "Custom entry",
  "Eigener Eintrag, z. B. Bananen": "Custom entry, e.g. bananas",
  "Eigener Plan mit dem Assistenten": "Custom plan with the assistant",
  "Eigenes": "Custom",
  "Ein Glas sind 250 ml. Tippe auf ein Glas, um bis dorthin aufzufüllen.": "One glass is 250 ml. Tap a glass to fill up to it.",
  "Ein Stufenplan für die Patellasehne (Jumper’s Knee). Die Übungen der aktiven Phase stehen automatisch in deinen Einheiten.": "A phased plan for the patellar tendon (jumper’s knee). The exercises of the active phase are added to your sessions automatically.",
  "Ein paar Fragen zu Ziel, Zeit und Geräten, dann ein Vorschlag für dich": "A few questions about goal, time and equipment, then a suggestion for you",
  "Eine einbeinige Kniebeuge auf einer Schräge oder Treppenkante, bis etwa 60°. Wie stark meldet sich die Sehne?": "A single-leg squat on a slope or stair edge, down to about 60°. How much does the tendon flare up?",
  "Einen Moment …": "One moment …",
  "Einen Moment, deine Daten kommen.": "One moment, your data is on its way.",
  "Einheit": "Session",
  "Einheit bearbeiten": "Edit session",
  "Einheit für diesen Tag getauscht": "Session swapped for this day",
  "Einheit für {day}": "Session for {day}",
  "Einheit löschen": "Delete session",
  "Einheit löschen?": "Delete session?",
  "Einheiten": "Sessions",
  "Einheiten gesamt": "Total sessions",
  "Einheiten pro Woche": "Sessions per week",
  "Einkaufsliste": "Shopping list",
  "Einkaufsliste ({n})": "Shopping list ({n})",
  "Einschalten": "Turn on",
  "Einstellungen": "Settings",
  "Eintrag löschen": "Delete entry",
  "Eintragen": "Log",
  "Eiweiß": "Protein",
  "Eiweiß in g": "Protein in g",
  "Eiweiß pro kg Körpergewicht": "Protein per kg body weight",
  "Endgültig löschen": "Delete permanently",
  "Entfernen": "Remove",
  "Erledigte entfernen": "Remove completed",
  "Erneut versuchen": "Try again",
  "Erste Einheit": "First session",
  "Erstelle Plan …": "Creating plan …",
  "Essen": "Food",
  "Essen heute": "Food today",
  "Fast geschafft: Wir haben dir eine E-Mail geschickt. Bestätige dein Konto über den Link darin.": "Almost there: we’ve sent you an email. Confirm your account using the link in it.",
  "Fertiger Plan für einen härteren Schlag, ein starkes Knie und höhere Sprünge": "Ready-made plan for a harder spike, a strong knee and higher jumps",
  "Fett": "Fat",
  "Fitness und Ausdauer": "Fitness and endurance",
  "Fortgeschritten": "Advanced",
  "Fortschritt": "Progress",
  "Frage {n} von {m}": "Question {n} of {m}",
  "Für diese E-Mail gibt es schon ein Konto. Melde dich an.": "An account already exists for this email. Sign in.",
  "Ganze Liste löschen": "Delete whole list",
  "Ganzkörper": "Full body",
  "Gefühl: {x}.": "Feeling: {x}.",
  "Gegessen": "Eaten",
  "Gelb": "Yellow",
  "Gelöscht": "Deleted",
  "Genau richtig": "Just right",
  "Geräte im Studio": "Equipment at the studio",
  "Gesichert bei {x}": "Backed up to {x}",
  "Gesäß": "Glutes",
  "Gesäß, Rückseite und Waden als Sprungmotor. Echte Sprünge schalten sich ab Knie-Phase 3 frei.": "Glutes, back of the thigh and calves as the jump engine. Real jumps unlock from knee phase 3.",
  "Getrennt. Daten bleiben auf diesem Gerät.": "Disconnected. Data stays on this device.",
  "Gewicht": "Weight",
  "Gewicht für {name} in kg": "Weight for {name} in kg",
  "Gewicht gespeichert": "Weight saved",
  "Gewichtsverlauf": "Weight history",
  "Gewohnheiten": "Habits",
  "Geändert": "Changed",
  "Gib deine E-Mail ein. Du bekommst einen Link, mit dem du ein neues Passwort setzt.": "Enter your email. You’ll get a link to set a new password.",
  "Gib der Übung einen Namen.": "Give the exercise a name.",
  "GitHub nicht erreichbar, lokal gespeichert": "GitHub unreachable, saved locally",
  "GitHub-Token": "GitHub token",
  "GitHub-Token ungültig oder ohne Gist-Recht": "GitHub token invalid or missing Gist permission",
  "Grün": "Green",
  "Guter Anfang. Ab der Hälfte der Sätze zählt die Einheit.": "Good start. The session counts from half of the sets.",
  "Gym": "Gym",
  "Gym erledigt": "Gym done",
  "Hart": "Hard",
  "Hauptteil": "Main workout",
  "Heute": "Today",
  "Heute Volleyball. Hak das Training ab, dann zählt es für die Serie.": "Volleyball today. Tick off the training and it counts towards your streak.",
  "Heute erledigt. Stark, die Serie steht bei {n}.": "Done for today. Nice, your streak is at {n}.",
  "Heute gegessen (1 Portion)": "Eaten today (1 serving)",
  "Heute ist ein guter Tag, eine Serie zu starten.": "Today is a good day to start a streak.",
  "Heute nur Isometrie und Oberkörper, keine Sprünge. Bleibt es mehrere Tage so, ärztlich abklären lassen.": "Today only isometrics and upper body, no jumps. If this lasts several days, get it checked by a doctor.",
  "Heute trainieren bringt die Serie auf {n}.": "Training today takes the streak to {n}.",
  "Heutige Einheit": "Today’s session",
  "Hinzufügen": "Add",
  "Härterer Schlag": "Harder spike",
  "Höher springen": "Jump higher",
  "Ich habe schon ein Konto": "I already have an account",
  "Idee: {name}": "Idea: {name}",
  "In deinen Einheiten: {list}": "In your sessions: {list}",
  "In keiner deiner Einheiten.": "In none of your sessions.",
  "In mein Konto übernehmen": "Move to my account",
  "Isometrie vor dem Training wirkt wie ein Schmerzdämpfer für die Sehne.": "Isometrics before training act as a pain reliever for the tendon.",
  "Isometrie vor jedem Training und schwere, langsame Beinarbeit nach Knie-Phasen gegen das Jumper’s Knee.": "Isometrics before every session and heavy, slow leg work after knee phases against jumper’s knee.",
  "KW {n}": "Wk {n}",
  "Kabelzug": "Cable machine",
  "Keine Daten gefunden.": "No data found.",
  "Keine Verbindung zum Konto": "No connection to account",
  "Keine Verbindung. Prüfe dein Internet.": "No connection. Check your internet.",
  "Keine zusätzlichen Sprünge im Gym vor Phase 3. Volleyball liefert genug Sprünge.": "No extra jumps in the gym before phase 3. Volleyball gives enough jumps.",
  "Keine Übung gefunden.": "No exercise found.",
  "Keine Übungen mehr an diesem Tag.": "No more exercises on this day.",
  "Klimmzugstange": "Pull-up bar",
  "Knie": "Knee",
  "Knie danach {n}/10.": "Knee afterwards {n}/10.",
  "Knie stärken (Jumper’s Knee)": "Strengthen knee (jumper’s knee)",
  "Knie während und nach dem Training": "Knee during and after training",
  "Knie {n}/10": "Knee {n}/10",
  "Knie {n}/10: Sprünge sind heute ausgeblendet": "Knee {n}/10: jumps are hidden today",
  "Knie · Phase {n}": "Knee · phase {n}",
  "Knie-Check": "Knee check",
  "Knie-Phase 3": "Knee phase 3",
  "Knie-Phase {n} ist aktiv": "Knee phase {n} is active",
  "Knie-Phasen": "Knee phases",
  "Knie-Programm": "Knee programme",
  "Knie-Programm ist an": "Knee programme is on",
  "Knie-Programm ist aus": "Knee programme is off",
  "Knie-Verlauf": "Knee history",
  "Kniebeuge und Beinpresse zuerst nur bis 60 bis 90°.": "Squats and leg press only to 60–90° at first.",
  "Knieschmerz am Morgen": "Knee pain in the morning",
  "Kohlenh.": "Carbs",
  "Konto": "Account",
  "Konto erstellen": "Create account",
  "Konto gerade nicht erreichbar. Änderungen bleiben auf diesem Gerät.": "Account not reachable right now. Changes stay on this device.",
  "Konto löschen": "Delete account",
  "Konto löschen?": "Delete account?",
  "Kopiert": "Copied",
  "Kraft": "Strength",
  "Krafttraining": "Strength training",
  "Kurzhanteln": "Dumbbells",
  "Körpergewicht": "Body weight",
  "Körpergewicht in kg": "Body weight in kg",
  "Kürzer": "Shorter",
  "Langhantel": "Barbell",
  "Lass dir vom Assistenten einen Plan erstellen, nimm den Volleyball-Standardplan oder leg deine Einheiten selbst an.": "Have the assistant create a plan, take the default volleyball plan or set up your sessions yourself.",
  "Leer starten": "Start empty",
  "Leicht": "Light",
  "Leichter": "Lighter",
  "Leichter und Schwerer ändern die Satzzahl jeder Übung um eins.": "Lighter and Heavier change the number of sets of each exercise by one.",
  "Link senden": "Send link",
  "Liste kopieren": "Copy list",
  "Liste löschen": "Delete list",
  "Liste löschen?": "Delete list?",
  "Länger": "Longer",
  "Löschen": "Delete",
  "Mach morgens den Knie-Check auf „Heute“. Hier siehst du dann, ob die Sehne ruhiger wird.": "Do the knee check on “Today” in the morning. Here you’ll see whether the tendon is calming down.",
  "Mahlzeit": "Meal",
  "Mahlzeit eintragen": "Log meal",
  "Markiere den Text und kopiere ihn.": "Select the text and copy it.",
  "Medizinball": "Medicine ball",
  "Mehr": "More",
  "Mehr Kraft": "More strength",
  "Mehr Portionen": "More servings",
  "Mehrere möglich.": "Multiple allowed.",
  "Meilensteine": "Milestones",
  "Mein Plan: {n} Tage": "My plan: {n} days",
  "Messung gespeichert": "Measurement saved",
  "Messung löschen": "Delete measurement",
  "Mindestens 8 Zeichen.": "At least 8 characters.",
  "Mit GitHub verbunden": "Connected to GitHub",
  "Mit Konto gehören dein Plan und dein Fortschritt nur dir und sind auf all deinen Geräten da. Niemand sonst sieht deine Daten.": "With an account, your plan and progress belong only to you and are available on all your devices. Nobody else sees your data.",
  "Mobility": "Mobility",
  "Mobility und Dehnen": "Mobility and stretching",
  "Morgen früh unbedingt den Knie-Check machen. Bleibt er bei 5 oder mehr: nur Isometrie und Oberkörper.": "Be sure to do the knee check tomorrow morning. If it stays at 5 or higher: isometrics and upper body only.",
  "Morgen-Check, 90 Tage": "Morning check, 90 days",
  "Muskelaufbau": "Muscle building",
  "Muskelaufbau-Training": "Muscle-building training",
  "Nach oben": "Up",
  "Nach unten": "Down",
  "Name": "Name",
  "Name und Gramm": "Name and grams",
  "Neu anfangen": "Start again",
  "Neu hier? Konto erstellen": "New here? Create account",
  "Neue Einheit": "New session",
  "Neue Konten sind gerade nicht möglich.": "New accounts aren’t possible right now.",
  "Neuer Plan aktiv": "New plan active",
  "Neuer Plan übernommen": "New plan applied",
  "Neues Passwort": "New password",
  "Nichts gefunden.": "Nothing found.",
  "Noch kein Trainingsplan": "No training plan yet",
  "Noch keine Favoriten. Tippe im Rezept auf das Herz.": "No favourites yet. Tap the heart in a recipe.",
  "Noch keine Messung. Miss alle 2 bis 4 Wochen unter gleichen Bedingungen.": "No measurement yet. Measure every 2 to 4 weeks under the same conditions.",
  "Noch keine Übung.": "No exercise yet.",
  "Normal": "Normal",
  "Notiz": "Note",
  "Nur Körpergewicht": "Bodyweight only",
  "Nur für diesen Tag. Schon abgehakte Übungen bleiben erhalten.": "Only for this day. Exercises already ticked off are kept.",
  "Nächster Tag": "Next day",
  "Nährwerte sind Circa-Werte pro Portion.": "Nutrition values are approximate per serving.",
  "Oberkörper": "Upper body",
  "Ohne Konto nutzen": "Use without account",
  "Ohne Konto oder eingerichtete KI erstellt die App den Plan mit festen Regeln.": "Without an account or a set-up AI, the app creates the plan using fixed rules.",
  "Ohne Konto weiter": "Continue without account",
  "Okay, wenn der Schmerz innerhalb von 24 Stunden abklingt und der nächste Morgen nicht schlechter ist.": "Fine if the pain settles within 24 hours and the next morning is no worse.",
  "Optional. Ohne Auswahl trainierst du den ganzen Körper.": "Optional. If nothing is selected, you train the whole body.",
  "Optional. Sonst verteilt der Assistent die Tage.": "Optional. Otherwise the assistant spreads the days.",
  "Passe an …": "Adjust …",
  "Passwort": "Password",
  "Passwort gespeichert": "Password saved",
  "Passwort speichern": "Save password",
  "Passwort vergessen": "Forgot password",
  "Passwort vergessen?": "Forgot password?",
  "Pause": "Rest",
  "Pause für die Beine. Bei Schwellung, Ruhe- oder Nachtschmerz ärztlich abklären lassen.": "Rest for the legs. If there is swelling, or pain at rest or at night, see a doctor.",
  "Pausentag, Mobility optional": "Rest day, mobility optional",
  "Pausentag. Die Serie bleibt stehen, die Sehne erholt sich.": "Rest day. The streak stays put, the tendon recovers.",
  "Pausentag: normale Portion Pasta, dafür viel Gemüse.": "Rest day: normal portion of pasta, but plenty of vegetables.",
  "Phase {n} starten": "Start phase {n}",
  "Phase {n}: {name}": "Phase {n}: {name}",
  "Plan": "Plan",
  "Plan anpassen lassen": "Have plan adjusted",
  "Plan erstellen": "Create plan",
  "Plan mit Assistent erstellen": "Create plan with assistant",
  "Plan neu aufsetzen": "Set up plan again",
  "Plan übernehmen": "Apply plan",
  "Plan übernehmen?": "Apply plan?",
  "Plan, Einstellungen und Fortschritt gehören zu deinem Konto. Andere Personen sehen sie nicht, auch nicht auf diesem Gerät.": "Plan, settings and progress belong to your account. Other people can’t see them, not even on this device.",
  "Plan, Verlauf und Einstellungen von diesem Gerät": "Plan, history and settings from this device",
  "Profi": "Pro",
  "Regeln fürs Knie": "Rules for the knee",
  "Reichhöhe": "Standing reach",
  "Rekord-Serie": "Record streak",
  "Rezept oder Zutat suchen": "Search recipe or ingredient",
  "Rezepte": "Recipes",
  "Rezepte durchsuchen": "Search recipes",
  "Rezepte kannst du im Rezept mit „Heute gegessen“ eintragen.": "You can log recipes via “Eaten today” in the recipe.",
  "Rot": "Red",
  "Rumpf": "Core",
  "Rücken": "Back",
  "Satz {n}": "Set {n}",
  "Schließen": "Close",
  "Schmerz von 0 bis 10": "Pain from 0 to 10",
  "Schmerz-Ampel": "Pain traffic light",
  "Schnell hinzufügen": "Quick add",
  "Schnitt letzte 7 Tage: <b>{a}</b>": "Average last 7 days: <b>{a}</b>",
  "Schreib kurz, was sich ändern soll.": "Briefly write what should change.",
  "Schultern": "Shoulders",
  "Schwerer": "Heavier",
  "Schwierigkeit": "Difficulty",
  "Selbst zusammenstellen": "Put together yourself",
  "Serie in Tagen": "Streak in days",
  "Sicherung bei {x} aktiv": "Backup to {x} active",
  "Sicherung bei {x} fehlgeschlagen, lokal gespeichert": "Backup to {x} failed, saved locally",
  "So misst du": "How to measure",
  "Sonst noch etwas?": "Anything else?",
  "Speichern": "Save",
  "Sprachdatei konnte nicht geladen werden.": "Language file could not be loaded.",
  "Sprache": "Language",
  "Sprunghöhe": "Jump height",
  "Sprünge": "Jumps",
  "Sprünge (mit Knie-Freigabe)": "Jumps (with knee clearance)",
  "Standardplan geladen": "Default plan loaded",
  "Standardplan laden": "Load default plan",
  "Standardplan laden?": "Load default plan?",
  "Standsprung": "Standing jump",
  "Standsprung: an der Wand die Reichhöhe im Stand markieren, dann mit Armschwung so hoch wie möglich springen und abschlagen. Die Differenz ist die Sprunghöhe. Oder eine Video-App wie My Jump nutzen. Anlauf: genauso, aber mit deinem Angriffsanlauf. Reichhöhe: die absolute Höhe, die du beim Angriff mit der Schlaghand erreichst. Immer aufwärmen, 3 Versuche, der beste zählt.": "Standing jump: on the wall, mark your standing reach, then jump as high as you can with an arm swing and touch the wall. The difference is your jump height. Or use a video app such as My Jump. Approach: the same, but with your attacking approach run. Standing reach: the absolute height you reach with your hitting hand when attacking. Always warm up; 3 attempts, the best one counts.",
  "Sync zwischen Geräten": "Sync between devices",
  "Sätze und Wiederholungen für {name}": "Sets and reps for {name}",
  "Sätze × Wdh.": "Sets × reps",
  "Tag": "Day",
  "Tag Trainings-Serie": "day streak",
  "Tage": "Days",
  "Tage Trainings-Serie": "day streak",
  "Tagebuch": "Diary",
  "Tauschen": "Swap",
  "Tipp": "Tip",
  "Tippe auf die Pfeile, um eine Übung zu tauschen. Freie Wünsche versteht der Assistent, sobald die KI eingerichtet ist.": "Tap the arrows to swap an exercise. The assistant will understand free-form requests once AI is set up.",
  "Tippe einen Tag an, um ihn zu öffnen und nachzutragen.": "Tap a day to open it and log it afterwards.",
  "Token erstellen unter <a href=\"https://github.com/settings/tokens/new?scopes=gist&amp;description=Trainingsplan\" target=\"_blank\" rel=\"noopener\">github.com/settings/tokens</a>, nur „gist“ anhaken.": "Create a token at <a href=\"https://github.com/settings/tokens/new?scopes=gist&amp;description=Trainingsplan\" target=\"_blank\" rel=\"noopener\">github.com/settings/tokens</a>, tick only “gist”.",
  "Trag beim Training dein Gewicht ein, dann erscheinen hier Kurven und Bestwerte.": "Log your weight during training, then curves and personal bests will appear here.",
  "Trainiere wie geplant.": "Train as planned.",
  "Training abschließen": "Finish training",
  "Training noch nicht abgehakt": "Training not yet ticked off",
  "Trainings, Knie-Werte, Messungen, Ernährung und Einkaufsliste werden gelöscht, auch in der Cloud-Sicherung. Das lässt sich nicht rückgängig machen. Tipp: vorher „Daten kopieren“.": "Training, knee values, measurements, nutrition and shopping list will be deleted, including in the cloud backup. This cannot be undone. Tip: first tap “Copy data”.",
  "Trainings, Knie-Werte, Messungen, Ernährung und Einkaufsliste werden gelöscht. Das lässt sich nicht rückgängig machen. Tipp: vorher „Daten kopieren“.": "Training, knee values, measurements, nutrition and shopping list will be deleted. This cannot be undone. Tip: first tap “Copy data”.",
  "Trainings-Serie": "Training streak",
  "Trainings-Serie von {name}": "{name}’s training streak",
  "Trainingsassistent": "Training assistant",
  "Trainingskalender": "Training calendar",
  "Trainingstag: Pasta 2 bis 3 Stunden vorher füllt die Speicher.": "Training day: pasta 2 to 3 hours before fills your energy stores.",
  "Trennen": "Disconnect",
  "Trotzdem abmelden?": "Sign out anyway?",
  "Unterkörper": "Lower body",
  "Verbinde mit deinem Konto …": "Connecting to your account …",
  "Verbinde …": "Connecting …",
  "Verbinden": "Connect",
  "Verbindung fehlgeschlagen": "Connection failed",
  "Verbunden.": "Connected.",
  "Verlauf": "History",
  "Volleyball": "Volleyball",
  "Volleyball erledigt": "Volleyball done",
  "Volleyball-Standardplan": "Default volleyball plan",
  "Volleyball-Tag": "Volleyball day",
  "Von {x} geladen": "Loaded from {x}",
  "Vorheriger Plan wiederhergestellt": "Previous plan restored",
  "Vorschau": "Preview",
  "Vorschlag ohne KI": "Suggestion without AI",
  "Vorschlag vom KI-Assistenten": "Suggestion from the AI assistant",
  "Vorsicht: Gewicht und Sätze bei den Beinübungen reduzieren.": "Caution: reduce weight and sets for the leg exercises.",
  "Vortag": "Previous day",
  "Waden": "Calves",
  "Wann weiter?": "When to continue?",
  "Was ist dein Ziel?": "What is your goal?",
  "Was lief gut, was nicht?": "What went well, what didn’t?",
  "Was?": "What?",
  "Wasser": "Water",
  "Wasserziel": "Water goal",
  "Weiter": "Next",
  "Welche Art von Training magst du?": "What kind of training do you like?",
  "Welche Einheit steht jeden {day} im Plan?": "Which session is in the plan every {day}?",
  "Welche Geräte hast du?": "What equipment do you have?",
  "Welche Muskelgruppen?": "Which muscle groups?",
  "Weniger": "Less",
  "Weniger Portionen": "Fewer servings",
  "Wenn es ein Konto mit dieser E-Mail gibt, kommt gleich eine E-Mail mit einem Link.": "If there is an account with this email, an email with a link will arrive shortly.",
  "Widerstandsband": "Resistance band",
  "Wie anstrengend war es?": "How hard was it?",
  "Wie erfahren bist du?": "How experienced are you?",
  "Wie möchtest du starten? Du kannst alles später im Plan ändern.": "How would you like to start? You can change everything later in the plan.",
  "Wie oft pro Woche?": "How often per week?",
  "Wie viel Zeit pro Einheit?": "How much time per session?",
  "Wieder öffnen": "Reopen",
  "Wiederherstellen": "Restore",
  "Willkommen": "Welcome",
  "Wissen": "Knowledge",
  "Woche": "Week",
  "Wochen Ziel in Folge": "week goal in a row",
  "Wochenziel erhöhen": "Increase weekly goal",
  "Wochenziel erreicht: {a} von {b}.": "Weekly goal reached: {a} of {b}.",
  "Wochenziel verringern": "Decrease weekly goal",
  "Wähle mindestens ein Ziel.": "Choose at least one goal.",
  "Wünsche oder Änderungen": "Requests or changes",
  "Ziel": "Goal",
  "Ziel {n}": "Goal {n}",
  "Ziel {t} g ({p} g pro kg bei {kg} kg)": "Goal {t} g ({p} g per kg at {kg} kg)",
  "Ziel {t} g. Trag dein Gewicht in den Einstellungen ein, dann passt das Ziel genau.": "Goal {t} g. Enter your weight in the settings and the goal will fit exactly.",
  "Ziele": "Goals",
  "Zirkeltraining": "Circuit training",
  "Zu Einheit hinzufügen": "Add to session",
  "Zu viele Versuche. Bitte warte ein paar Minuten.": "Too many attempts. Please wait a few minutes.",
  "Zu „{x}“ hinzugefügt": "Added to “{x}”",
  "Zu: {name}": "To: {name}",
  "Zubereitung": "Preparation",
  "Zum Beispiel Schmerzen, Verletzungen oder Wünsche": "For example pain, injuries or wishes",
  "Zum Beispiel: mehr Rücken, kein Kreuzheben, Freitag frei": "For example: more back, no deadlifts, Friday off",
  "Zurück": "Back",
  "Zurück im Spiel": "Back in the game",
  "Zurück zu heute": "Back to today",
  "Zurück zum Plan: {name}": "Back to plan: {name}",
  "Zurück zur App": "Back to app",
  "Zurückgesetzt": "Back to default",
  "Zurücksetzen": "Reset",
  "Zurücksetzen?": "Reset?",
  "Zutaten auf der Einkaufsliste": "Ingredients on the shopping list",
  "Zutaten auf die Einkaufsliste": "Add ingredients to shopping list",
  "Zutaten für 1 Portion": "Ingredients for 1 serving",
  "Zutaten für {n} Portionen": "Ingredients for {n} servings",
  "ab Knie-Phase {n}": "from knee phase {n}",
  "ab Phase {n}": "from phase {n}",
  "davor {v}": "before that {v}",
  "deinem Konto": "your account",
  "diese Woche": "this week",
  "frei ab Knie-Phase {n}": "free from knee phase {n}",
  "genau richtig": "just right",
  "gewählt": "selected",
  "hart": "hard",
  "heute Pause: Knie {n}/10": "rest today: knee {n}/10",
  "kcal (optional)": "kcal (optional)",
  "kein Schmerz": "no pain",
  "leicht": "light",
  "mit Gewicht": "with weight",
  "morgens, 10 Sek.": "mornings, 10 s",
  "nicht im Plan": "not in plan",
  "nicht trainiert": "not trained",
  "offen": "open",
  "optional": "optional",
  "seit {date}": "since {date}",
  "stabil": "stable",
  "stärkster": "strongest",
  "teilweise": "partly",
  "von {t} g": "of {t} g",
  "wird besser": "improving",
  "wird schlechter": "getting worse",
  "z. B. Döner mit Hähnchen": "e.g. chicken döner",
  "z. B. Pistol Squat an der Box": "e.g. pistol squat on a box",
  "zuletzt <b>{v} kg</b>": "last <b>{v} kg</b>",
  "{a} von {b}": "{a} of {b}",
  "{a} von {b} Sätzen": "{a} of {b} sets",
  "{name} abhaken": "Tick off {name}",
  "{name} erledigt": "{name} done",
  "{n} Gläser": "{n} glasses",
  "{n} Min.": "{n} min",
  "{n} Tage": "{n} days",
  "{n} g Eiweiß": "{n} g protein",
  "{n} kcal aus erfassten Mahlzeiten": "{n} kcal from logged meals",
  "{n} Übungen": "{n} exercises",
  "{t} Min. · {p} g Eiweiß · {k} kcal": "{t} min · {p} g protein · {k} kcal",
  "{v} von {t} g Eiweiß": "{v} of {t} g protein",
  "{x} entfernen": "Remove {x}",
  "{x} tauschen": "Swap {x}",
  "Öffnen": "Open",
  "Übung": "Exercise",
  "Übung hinzufügen": "Add exercise",
  "Übung suchen": "Search exercise",
  "Übung wählen": "Choose exercise",
  "Übungen": "Exercises",
  "Übungen durchsuchen": "Search exercises",
  "„{x}“ hinzugefügt": "“{x}” added",
  "„{x}“ wird gelöscht. Tage, an denen sie im Plan steht, werden zu Pausentagen.": "“{x}” will be deleted. Days on which it appears in the plan will become rest days.",
  "…": "…",
  "← Zurück zum Plan": "← Back to plan",
  "GitHub": "GitHub",
  "Falls du gerade deine E-Mail bestätigt hast: Melde dich jetzt an. Für ein neues Passwort fordere den Link hier noch einmal an.": "If you’ve just confirmed your email, sign in now. For a new password, request the link again here."
 },
 "data": {
  "lib": {
   "bank": {
    "name": "Bench press or incline bench press",
    "hint": "Heavy sets with clean technique. Shoulder blades together and down."
   },
   "klim": {
    "name": "Pull-ups",
    "hint": "Enter extra weight, 0 for bodyweight. The lats pull your arm down on the spike."
   },
   "sd": {
    "name": "Dumbbell shoulder press",
    "hint": "Keep your core tight, no arched back."
   },
   "rud": {
    "name": "Cable row or barbell row",
    "hint": "Pull to your lower chest, shoulder blades together."
   },
   "sq": {
    "name": "Squat (barbell or goblet)",
    "hint": "Controlled, depth based on how your knee feels. With an irritated patellar tendon, only go deep from phase 3."
   },
   "lunge": {
    "name": "Reverse lunges",
    "hint": "Stepping back spares the knee."
   },
   "stepup": {
    "name": "Step-ups onto the bench",
    "hint": "High step, upright torso, fully extend your hip at the top."
   },
   "dl": {
    "name": "Deadlift (trap bar or barbell)",
    "hint": "Neutral back, bar close to your body."
   },
   "rdl": {
    "name": "Romanian deadlift",
    "hint": "Push your hips back, knees slightly bent, back straight. The back of the legs takes load off the knee on takeoff."
   },
   "bsq": {
    "name": "Bulgarian split squats",
    "hint": "Shallow depth. If knee pain is above 3 out of 10, skip this."
   },
   "hipth": {
    "name": "Hip thrust",
    "hint": "Squeeze your glutes hard for 1 sec at the top. Your glutes are your jump engine."
   },
   "nc": {
    "name": "Nordic curl or leg curl machine",
    "hint": "Lower slowly forward. Protects the back of your thighs when sprinting and jumping."
   },
   "sl": {
    "name": "Lateral lunges",
    "hint": "Slow, knee tracks over the foot."
   },
   "gb": {
    "name": "Single-leg glute bridge",
    "hint": "Hold 2 sec at the top, pelvis stays level."
   },
   "sldl": {
    "name": "Single-leg Romanian deadlift",
    "hint": "Hips back, back straight, don't rotate the pelvis."
   },
   "cs": {
    "name": "Standing calf raises",
    "hint": "Slow and all the way up. Strong calves cushion the landing."
   },
   "csi": {
    "name": "Seated calf raises",
    "hint": "Trains the deep calf muscle (soleus), which works on every landing."
   },
   "cop": {
    "name": "Copenhagen plank",
    "hint": "Inner thigh and core. Protects the groin."
   },
   "farm": {
    "name": "Farmer’s Walk",
    "hint": "Walk tall and steady, shoulders down."
   },
   "ohp": {
    "name": "Standing overhead press",
    "hint": "Core tight, no arched back."
   },
   "pu": {
    "name": "Push-ups",
    "hint": "Your body stays in a straight line."
   },
   "row1": {
    "name": "Single-arm dumbbell row",
    "hint": "Pull the shoulder back and down."
   },
   "latp": {
    "name": "Lat pulldown",
    "hint": "Pull to your upper chest, don't swing."
   },
   "dip": {
    "name": "Dips or close-grip bench press",
    "hint": "Keep shoulders down and stable."
   },
   "mbs": {
    "name": "Medicine ball overhead slam",
    "hint": "Like an attacking spike: load the bow, then throw explosively from hips and core onto the floor."
   },
   "mbr": {
    "name": "Medicine ball rotational throws against the wall",
    "hint": "Throw explosively. The power comes from the hips, not the arms."
   },
   "mbc": {
    "name": "Medicine ball chest pass against the wall",
    "hint": "Push off fast."
   },
   "cabs": {
    "name": "High cable pull, single arm: spike simulation",
    "hint": "Start with the handle behind your head and pull explosively forward and down, like an attacking spike."
   },
   "lm": {
    "name": "Landmine press or dumbbell snatch",
    "hint": "Explosively up, controlled back down."
   },
   "lie": {
    "name": "Explosive push-ups",
    "hint": "Push up fast enough that your hands briefly leave the floor."
   },
   "fpu": {
    "name": "Face pulls and external rotation",
    "hint": "Light. Protects the shoulder of your attacking arm."
   },
   "er90": {
    "name": "90/90 external rotation with band",
    "hint": "Elbow at shoulder height, slowly back."
   },
   "yt": {
    "name": "Floor Y-T-W raises",
    "hint": "Shoulder blades active, no weight or very light weight."
   },
   "pullo": {
    "name": "Dumbbell pullover",
    "hint": "Core tight, arms almost straight."
   },
   "sera": {
    "name": "Serratus wall slides",
    "hint": "Forearms on the wall, push your shoulder blades forward."
   },
   "tpp": {
    "name": "Single-arm landmine press",
    "hint": "Your shoulder blade leads the movement."
   },
   "cuban": {
    "name": "Cuban rotation with dumbbells",
    "hint": "Light and controlled."
   },
   "ar": {
    "name": "Shoulder external rotation with band",
    "hint": "Before training, light. Elbow tucked to your side."
   },
   "vbtrain": {
    "name": "Volleyball training",
    "hint": "Tick it off when you've been to training. Then log your knee pain."
   },
   "rhythm": {
    "name": "Approach rhythm without jump",
    "hint": "Right-handers: left, then right-left. The last double step is the fastest, and your arms swing far back. Left-handers mirror this."
   },
   "wallspike": {
    "name": "Wall spikes",
    "hint": "Hit the ball into the floor in front of a wall so it bounces back off the wall. High elbow, wrist snaps over the ball. Trains arm swing and topspin."
   },
   "armswing": {
    "name": "Arm swing with band",
    "hint": "Anchor the band behind you. Load the bow: elbow up and back, then whip forward over the shoulder."
   },
   "land2": {
    "name": "Two-leg landing training",
    "hint": "From a low height, knees over toes, land quietly."
   },
   "land1": {
    "name": "Single-leg landing hold",
    "hint": "Hold for 2 sec, the knee stays stable."
   },
   "cmj": {
    "name": "Standing jump with arm swing",
    "hint": "Jump as high as you can, land softly, short rest between jumps."
   },
   "boxj": {
    "name": "Box jumps (medium box)",
    "hint": "Land softly, step down instead of jumping down."
   },
   "appr": {
    "name": "Attack approach with jump, no ball",
    "hint": "Three or four steps, swing your arms. Take a full rest between jumps."
   },
   "broad": {
    "name": "Standing long jump",
    "hint": "With arm swing, land stably."
   },
   "jsq": {
    "name": "Jump squats with light load",
    "hint": "Explosive up, controlled down."
   },
   "pogo": {
    "name": "Pogo hops",
    "hint": "Short ground contacts, knees almost straight."
   },
   "tuck": {
    "name": "Tuck jumps",
    "hint": "Knees to chest, land softly."
   },
   "sljump": {
    "name": "Single-leg forward jump",
    "hint": "Hold the landing still and quiet."
   },
   "depth": {
    "name": "Drop jump",
    "hint": "Only with a stable knee: drop off the box and jump up immediately."
   },
   "bal": {
    "name": "Single-leg balance on unstable surface",
    "hint": "Soft knee, eyes forward."
   },
   "plank": {
    "name": "Plank",
    "hint": "Keep your body in one line."
   },
   "sst": {
    "name": "Side plank",
    "hint": "Keep your hips up."
   },
   "sp": {
    "name": "Side plank with leg lift",
    "hint": "Keep your hips up."
   },
   "pal": {
    "name": "Pallof press",
    "hint": "Your core resists the rotation."
   },
   "dead": {
    "name": "Dead bug",
    "hint": "Lower back stays on the floor."
   },
   "hb": {
    "name": "Hanging leg raise",
    "hint": "No swinging, roll the pelvis in."
   },
   "bird": {
    "name": "Bird dog",
    "hint": "Slow, pelvis calm."
   },
   "hollow": {
    "name": "Hollow hold",
    "hint": "Lower back stays on the floor."
   },
   "wood": {
    "name": "Cable woodchopper",
    "hint": "Rotation from hips and core."
   },
   "rt": {
    "name": "Medicine ball Russian twist",
    "hint": "Keep your chest open."
   },
   "ab": {
    "name": "Ab wheel or rollout",
    "hint": "Only as far as your back stays straight."
   },
   "sprint": {
    "name": "10 m sprints",
    "hint": "Full rest, accelerate explosively."
   },
   "shuffle": {
    "name": "Lateral shuffle steps",
    "hint": "Stay low, don't cross your feet."
   },
   "ladder": {
    "name": "Agility ladder",
    "hint": "Fast, quiet contacts."
   },
   "react": {
    "name": "Reaction start on signal",
    "hint": "Partner gives the signal, go explosively right away."
   },
   "mob": {
    "name": "Mobility: hips, ankles, thoracic spine",
    "hint": "Mobile hips and ankles allow a deeper, stronger takeoff."
   },
   "r-sh2": {
    "name": "Shoulder: band external rotation at side",
    "hint": "Elbow tucked to your side, slowly."
   },
   "r-sh3": {
    "name": "Shoulder: scapular retraction",
    "hint": "Shoulder blades together and down."
   },
   "r-sh4": {
    "name": "Shoulder: band pull-aparts",
    "hint": "Arms straight, light band."
   },
   "r-an2": {
    "name": "Ankle: two-leg calf raise",
    "hint": "Slowly up and down."
   },
   "r-an4": {
    "name": "Ankle: band eversion and inversion",
    "hint": "Turn the foot against the band."
   },
   "r-ru4": {
    "name": "Back: glute bridge",
    "hint": "Hold for 2 sec at the top."
   },
   "r-hu1": {
    "name": "Hip: clamshell with band",
    "hint": "Keep the pelvis stable."
   },
   "r-hu3": {
    "name": "Hip: adductor squeeze with ball",
    "hint": "Squeeze the ball between your knees."
   },
   "r-hu5": {
    "name": "Hip: monster walk with band",
    "hint": "Walk sideways, knees out."
   },
   "r-fi1": {
    "name": "Hand: wrist flexion and extension",
    "hint": "Very light weight."
   },
   "r-el1": {
    "name": "Elbow: eccentric wrist extension",
    "hint": "Lower slowly."
   },
   "s-cross": {
    "name": "Cross-body shoulder stretch",
    "hint": "Pull the arm across your chest, keep the shoulder down. Do the spiking arm first."
   },
   "s-door": {
    "name": "Chest stretch in doorway",
    "hint": "Forearm on the frame, elbow at shoulder height, slowly rotate your upper body forward."
   },
   "s-door2": {
    "name": "Chest stretch in doorway, two heights",
    "hint": "Once with the elbow at shoulder height, once a bit higher."
   },
   "s-lat": {
    "name": "Lat stretch in child's pose",
    "hint": "Walk both arms forward and to one side with your hands until your flank pulls."
   },
   "s-latpost": {
    "name": "Lat stretch on a post",
    "hint": "One hand on the post, push your glutes back and let your flank sag."
   },
   "s-tri": {
    "name": "Overhead triceps stretch",
    "hint": "Elbow points to the ceiling, gently pull back with the other hand."
   },
   "s-forearm": {
    "name": "Forearm and wrist stretch",
    "hint": "Straighten the arm and gently pull the fingers back."
   },
   "s-book": {
    "name": "Open book",
    "hint": "Side lying, knees stacked, open the top arm wide. Your gaze follows the hand."
   },
   "s-thread": {
    "name": "Thread the needle",
    "hint": "On all fours, thread one arm under your body."
   },
   "s-hipflex": {
    "name": "Hip flexor stretch in half kneel",
    "hint": "Squeeze your glutes and push the pelvis forward. No arched back."
   },
   "s-calf": {
    "name": "Calf stretch against the wall",
    "hint": "First with the back knee straight, then with it slightly bent."
   },
   "s-calf2": {
    "name": "Calves straight and bent",
    "hint": "Keep the heel on the floor."
   },
   "s-neck": {
    "name": "Side neck stretch",
    "hint": "Ear to shoulder, the other shoulder hangs loose."
   },
   "s-kid": {
    "name": "Child's pose",
    "hint": "Sit your hips toward your heels, breathe calmly into your back. With knee pain, place a pillow between calves and thighs."
   },
   "s-ninety": {
    "name": "90/90 hip rotation",
    "hint": "Both knees bent to 90°, slowly tip over to the other side."
   },
   "s-frog": {
    "name": "Frog stretch for adductors",
    "hint": "On all fours, knees apart, slowly push your glutes back."
   },
   "s-butterfly": {
    "name": "Seated adductor stretch",
    "hint": "Soles of the feet together, let the knees sink."
   },
   "s-ham": {
    "name": "Lying hamstring stretch with band",
    "hint": "Lie on your back, band around the foot, pull the leg up."
   },
   "s-fig4": {
    "name": "Figure 4 glute stretch",
    "hint": "Place the ankle on the other knee and pull the lower leg toward your chest."
   },
   "s-quad": {
    "name": "Standing quad stretch",
    "hint": "Only as far as nothing pulls at the knee. Skip it if it hurts."
   },
   "s-wall": {
    "name": "Legs up the wall",
    "hint": "Lie on your back, legs resting against the wall. Breathe calmly."
   },
   "s-side": {
    "name": "Side body stretch",
    "hint": "One arm reaches over your head to the side."
   },
   "s-catcow": {
    "name": "Cat and cow",
    "hint": "Slowly round and arch, in rhythm with your breathing."
   },
   "s-sphinx": {
    "name": "Sphinx",
    "hint": "Prop yourself on your forearms, shoulders away from your ears."
   },
   "s-pigeon": {
    "name": "Pigeon pose",
    "hint": "If it pulls on the knee, do figure 4 lying down instead."
   },
   "s-squat": {
    "name": "Deep squat hold",
    "hint": "Heels on the floor. Only as deep as the knee stays calm."
   },
   "s-ankle": {
    "name": "Ankle: knee to wall",
    "hint": "Foot a hand's width from the wall, heel stays on the floor."
   },
   "s-twist": {
    "name": "Lying spinal twist",
    "hint": "Knees fall to the side, both shoulders stay on the floor."
   },
   "s-tsp": {
    "name": "Thoracic spine over foam roller",
    "hint": "Roller across the upper back, hands behind your head. No arched back."
   }
  },
  "cats": {
   "kraft": "Strength",
   "schlag": "Spike and shoulder",
   "technik": "Volleyball technique",
   "sprung": "Jump and landing",
   "knie": "Knee",
   "rumpf": "Core",
   "speed": "Speed and mobility",
   "dehnen": "Stretching",
   "reha": "Rehab",
   "eigen": "Custom"
  },
  "gl": {
   "schlag": "Spike",
   "knie": "Knee",
   "sprung": "Jump"
  },
  "kph": [
   {
    "name": "Calm down",
    "when": "approx. weeks 1–3",
    "goal": "Calm the tendon and make hips and calves stable. Isometric holds dampen the pain and are well tolerated.",
    "next": "Move on when the isometric holds work with at most 2 out of 10 pain and the knee is no worse the next morning (at least 1 to 2 weeks).",
    "items": {
     "iso": {
      "name": "Isometric: Spanish squat or leg extension",
      "hint": "Knee bent about 60°, about 70% effort, 2 min rest. On volleyball days, 30 to 60 min before training."
     },
     "gb": {
      "name": "Glute bridge",
      "hint": "Slow, hold 2 sec at the top. A strong hip takes load off the knee."
     },
     "cs": {
      "name": "Calf raises, two legs, slow",
      "hint": "3 sec up, 3 sec down."
     },
     "bike": {
      "name": "Easy cycling or walking",
      "hint": "Hardly any resistance. This keeps blood flowing to the tendon."
     }
    }
   },
   {
    "name": "Strength",
    "when": "approx. weeks 3–8",
    "goal": "Make the tendon more load-capable with slow, heavy strength work. Heavy on 3 days, isometrics and hip work on the others.",
    "next": "Move on when you can do the leg press with a clearly higher load than at the start, with at most 3 out of 10 pain, and the knee is calm the next morning.",
    "items": {
     "iso": {
      "name": "Isometrics as warm-up",
      "hint": "Spanish squat or leg extension, knee at about 60°, about 70% effort."
     },
     "bp": {
      "name": "Leg press, slow and heavy",
      "hint": "Tempo: 3 sec down, 1 sec pause, 3 sec up, to about 90°. Increase the weight as long as pain stays at 3 to 4 at most."
     },
     "ext": {
      "name": "Leg extension, slow",
      "hint": "3 sec up, 3 sec down. If it hurts, reduce the range of motion."
     },
     "cs1": {
      "name": "Single-leg calf raise",
      "hint": "Full range of motion, slow."
     },
     "gb": {
      "name": "Glute bridge",
      "hint": "Slow, hold 2 sec at the top."
     }
    }
   },
   {
    "name": "Spring",
    "when": "approx. weeks 8–14",
    "goal": "Train the tendon as a spring again: single-leg strength, then short, careful jumping forms.",
    "next": "Move on when pogo hops and skipping rope work with at most 2 out of 10 pain and the single-leg squat is clean and pain-free.",
    "items": {
     "iso": {
      "name": "Isometrics before training",
      "hint": "Keeps the tendon calm and warm."
     },
     "ss": {
      "name": "Single-leg squat on a decline board",
      "hint": "Tempo 3-0-3, only as deep as you can go with little pain."
     },
     "bp": {
      "name": "Leg press, heavy",
      "hint": "Keep increasing until about 90°."
     },
     "pogo": {
      "name": "Pogo hops",
      "hint": "Short, soft ground contacts. In the first week, only half the amount."
     },
     "rope": {
      "name": "Skipping rope",
      "hint": "Relaxed and flat. Stop immediately if it hurts."
     }
    }
   },
   {
    "name": "Play",
    "when": "from approx. week 14",
    "goal": "Build up the jumps in volleyball step by step and keep the strength long-term.",
    "next": "You stay in this phase: strength 2 times per week, isometrics as warm-up.",
    "items": {
     "iso": {
      "name": "Isometrics before training",
      "hint": "Before volleyball and jump days."
     },
     "vb": {
      "name": "Build up attack jumps in training",
      "hint": "The first 2 weeks, only 50 to 70% of your attack jumps. Then 10 to 20% more per week, as long as the knee stays calm the next morning."
     },
     "bp": {
      "name": "Leg press or squat, heavy",
      "hint": "Controlled, not explosive. Down to about 90°."
     },
     "ss": {
      "name": "Single-leg squat",
      "hint": "Pain-free depth."
     },
     "box": {
      "name": "Landings and box jumps",
      "hint": "Soft landing first, then jump. No high boxes."
     }
    }
   }
  ],
  "t0": {
   "vb": {
    "name": "Volleyball and prehab",
    "note": "Volleyball is your jump training. Don't add extra leg load today, so you jump fresh. The knee isometric 30 to 60 minutes beforehand dampens tendon pain."
   },
   "ober": {
    "name": "Spike: strength and rotation",
    "note": "Heavy sets with clean technique. The lats pull the attacking arm, and rotation comes from hips and core."
   },
   "bein": {
    "name": "Knee: heavy, slow legs",
    "note": "Most important knee day. Slow, heavy training makes the patellar tendon load-capable and is the foundation for higher jumps."
   },
   "power": {
    "name": "Spike: power and shoulder",
    "note": "Speed before weight. Throws and cable pulls mimic the attacking spike, and the light shoulder exercises protect the attacking arm."
   },
   "sprung": {
    "name": "Jump: hips and hamstrings",
    "note": "Glutes and back of the thighs supply the power for takeoff and take load off the knee. Jumps unlock with your knee phase."
   },
   "ganz": {
    "name": "Full body compact",
    "note": "For weeks with little time: all three goals in one session."
   },
   "rest": {
    "name": "Rest and mobility",
    "note": "Tendons and muscles get stronger during rest. Move gently and don't force anything."
   }
  },
  "habits": {
   "prot": {
    "name": "Protein with every meal",
    "hint": "One palm-sized portion of meat, fish, eggs, Skyr, curd cheese or legumes"
   },
   "veg": {
    "name": "Two handfuls of vegetables",
    "hint": "One portion at lunch and one at dinner"
   },
   "fruit": {
    "name": "Fruit or berries",
    "hint": "Vitamin C helps build tendon collagen"
   },
   "carb": {
    "name": "Carbs before training",
    "hint": "2 to 3 hours before, for example pasta"
   },
   "post": {
    "name": "Protein after training",
    "hint": "25 to 40 g within 2 hours"
   },
   "nosoda": {
    "name": "No soft drinks",
    "hint": "Water, sparkling water with a splash of juice, unsweetened tea"
   },
   "sleep": {
    "name": "8 hours of sleep",
    "hint": "Tendons and jump power recover during sleep"
   }
  },
  "snacks": [
   "Skyr 150 g",
   "3 eggs",
   "Protein shake",
   "Low-fat curd cheese 250 g",
   "Chicken 150 g",
   "Tuna, 1 can",
   "Cottage cheese 200 g",
   "Milk 500 ml"
  ],
  "know": [
   {
    "title": "Your plate",
    "text": "On training days: one third carbs (pasta, rice, potatoes), one third protein, one third vegetables. On rest days, a bit less pasta and more vegetables."
   },
   {
    "title": "Protein",
    "text": "About 1.6 to 2 g per kg of body weight per day, spread over 4 meals with 25 to 40 g each. This builds muscle and helps the tendon."
   },
   {
    "title": "Before training",
    "text": "2 to 3 hours before, a carb-rich, low-fat meal, for example spaghetti with tomato sauce and chicken. 30 to 60 minutes before, a banana is enough."
   },
   {
    "title": "After training",
    "text": "Within 1 to 2 hours, protein plus carbs: a shake with banana, Skyr with rolled oats, or pasta with chicken."
   },
   {
    "title": "Tendon and knee",
    "text": "Early studies show: 10 to 15 g gelatin or collagen with some vitamin C about one hour before tendon training may support collagen formation. The evidence is still thin, and strength training itself works best. Eat enough: an energy deficit slows healing."
   },
   {
    "title": "Smart pasta",
    "text": "Cook al dente, 80 to 125 g raw per portion. Whole wheat or a half-and-half mix is fine. Always combine with protein and vegetables. Pasta in the evening is totally fine."
   },
   {
    "title": "Fluids",
    "text": "About 2.5 to 3 liters a day, plus half a liter per hour of training. Pale yellow urine means you're on track."
   },
   {
    "title": "Sleep",
    "text": "8 to 9 hours. Growth hormone and tendon repair work at night. Too little sleep costs jump power and reaction time."
   }
  ],
  "recipes": {
   "chick": {
    "t": "Lemon chicken pasta with broccoli",
    "ing": [
     "Whole wheat penne",
     "Chicken breast",
     "Broccoli",
     "Garlic",
     "Olive oil",
     "Parmesan",
     "Organic lemon",
     "Chili flakes",
     "Salt, pepper"
    ],
    "steps": [
     "Bring the pasta water to a boil and salt it well. Cut the chicken into strips, season with salt and pepper.",
     "Cook the penne. 4 minutes before the end, add the broccoli florets to the water.",
     "Fry the chicken in the oil for 5 to 6 minutes until golden brown. Add garlic and chili for the last minute.",
     "Set aside a cup of pasta water, then drain the pasta and broccoli and add them to the pan.",
     "Stir in the lemon zest, 2 tbsp lemon juice, Parmesan and a splash of pasta water until everything looks creamy and glossy."
    ],
    "tip": "The starchy pasta water makes the sauce creamy, with no cream needed."
   },
   "bolo": {
    "t": "Lentil bolognese",
    "ing": [
     "Spaghetti",
     "Lean ground beef",
     "Red lentils",
     "Onion",
     "Carrot",
     "Garlic",
     "Tomato paste",
     "Passata",
     "Olive oil",
     "Oregano",
     "Salt, pepper, basil"
    ],
    "steps": [
     "Finely dice the onion, carrot and garlic.",
     "Brown the mince in the oil until crumbly, add the vegetables and cook for 3 minutes.",
     "Briefly fry the tomato paste, then add the tomatoes, lentils, oregano and 250 ml water.",
     "Simmer gently for 20 minutes until the lentils are soft. Season to taste.",
     "Cook the spaghetti al dente and serve with the sauce and fresh basil."
    ],
    "tip": "The lentils thicken the sauce, add fiber and stretch the meat. Keeps 4 days in the fridge."
   },
   "salmon": {
    "t": "Salmon spinach pasta with lemon",
    "ing": [
     "Tagliatelle",
     "Skinless salmon fillet",
     "Baby spinach",
     "Light cream cheese",
     "Garlic",
     "Organic lemon",
     "Dill, salt, pepper"
    ],
    "steps": [
     "Cook the tagliatelle. Cut the salmon into cubes and salt it.",
     "Sear the salmon in a nonstick pan for 3 minutes, then take it out.",
     "Sweat the garlic briefly, then stir the cream cheese smooth with 100 ml pasta water.",
     "Let the spinach wilt in it, then add the lemon zest and juice.",
     "Fold in the pasta and salmon, serve with dill and pepper."
    ],
    "tip": "Salmon provides omega-3 fatty acids, which may help dampen inflammatory processes."
   },
   "tuna": {
    "t": "15-minute tuna pasta",
    "ing": [
     "Spaghetti",
     "Plain tuna",
     "Chopped tomatoes",
     "Capers",
     "Black olives",
     "Garlic",
     "Olive oil",
     "Parsley"
    ],
    "steps": [
     "Cook the spaghetti.",
     "Sweat the garlic in the oil, add the tomatoes, capers and olives, and simmer for 8 minutes.",
     "Drain the tuna, flake it roughly and fold it in, just warming it through.",
     "Add the pasta with a little pasta water to the sauce, and sprinkle parsley on top."
    ],
    "tip": "Canned tuna is one of the cheapest sources of protein. Always keep a few cans in the pantry."
   },
   "fagioli": {
    "t": "Pasta e Fagioli",
    "ing": [
     "Small pasta (ditalini)",
     "White beans",
     "Onion",
     "Carrots",
     "Celery stalks",
     "Garlic",
     "Chopped tomatoes",
     "Vegetable stock",
     "Olive oil",
     "Rosemary",
     "Parmesan"
    ],
    "steps": [
     "Dice the onion, carrots and celery small and sweat them in the oil for 5 minutes.",
     "Add the garlic and rosemary for a short while, then the tomatoes and stock.",
     "Rinse the beans and add them, after mashing half of them roughly.",
     "Cook the pasta right in the pot for 10 minutes, adding water as needed.",
     "Serve with Parmesan and a drizzle of olive oil."
    ],
    "tip": "Italian one-pot stew: warming, very filling, and it tastes even better the next day."
   },
   "mac": {
    "t": "Protein mac and cheese",
    "ing": [
     "Macaroni",
     "Broccoli",
     "Cottage cheese",
     "Alpine cheese, grated",
     "Milk (1.5% fat)",
     "Mustard",
     "Paprika powder",
     "Nutmeg, salt, pepper"
    ],
    "steps": [
     "Cook the macaroni, adding the broccoli 4 minutes before the end.",
     "Blend the cottage cheese, milk and mustard until smooth.",
     "Gently warm the sauce in the pot and melt the cheese in it. Don't let it boil.",
     "Season with nutmeg, salt and pepper, then stir in the pasta and broccoli.",
     "Dust with paprika powder."
    ],
    "tip": "The blended cottage cheese replaces cream and doubles the protein."
   },
   "pesto": {
    "t": "Pea pesto pasta with chicken",
    "ing": [
     "Fusilli",
     "Frozen peas",
     "Chicken breast",
     "Basil",
     "Parmesan",
     "Pine nuts",
     "Olive oil",
     "Garlic",
     "Lemon"
    ],
    "steps": [
     "Toast the pine nuts without fat. Cook the fusilli, adding the peas 3 minutes before the end.",
     "Fry the chicken in strips.",
     "Blend two thirds of the peas with basil, Parmesan, pine nuts, garlic, oil, lemon juice and 4 tbsp pasta water.",
     "Toss the pasta, remaining peas, pesto and chicken together."
    ],
    "tip": "Vegetarian: replace the chicken with a can of white beans."
   },
   "shrimp": {
    "t": "Shrimp and zucchini linguine",
    "ing": [
     "Linguine",
     "Shrimp (frozen, thawed)",
     "Zucchini",
     "Cherry tomatoes",
     "Garlic",
     "Chili flakes",
     "Olive oil",
     "Lemon",
     "Parsley"
    ],
    "steps": [
     "Cook the linguine. Cut the zucchini into half-moons and halve the tomatoes.",
     "Sear the zucchini in the oil on high heat for 4 minutes.",
     "Add the shrimp, garlic and chili, and fry for 2 to 3 minutes until they turn pink.",
     "Toss in the tomatoes briefly, then add the pasta with a little pasta water.",
     "Season with lemon juice and parsley."
    ],
    "tip": "Shrimp are high in protein and very low in fat. Don't fry them too long, or they get tough."
   },
   "asia": {
    "t": "Sesame noodle stir-fry with beef",
    "ing": [
     "Whole wheat spaghetti or egg noodles",
     "Beef rump",
     "Red bell pepper",
     "Snow peas",
     "Carrot",
     "Soy sauce",
     "Sesame oil",
     "Ginger",
     "Garlic",
     "Spring onions",
     "Lime",
     "Sesame seeds"
    ],
    "steps": [
     "Cook the noodles. Cut the beef into thin strips and the vegetables into fine strips.",
     "Sear the beef in hot sesame oil for 2 minutes on high heat, then take it out.",
     "Stir-fry the vegetables, ginger and garlic for 3 minutes.",
     "Add the noodles, beef, soy sauce and lime juice and toss well.",
     "Sprinkle with spring onions and sesame seeds."
    ],
    "tip": "Beef provides iron and zinc, both important for endurance and recovery."
   },
   "salad": {
    "t": "Meal prep pasta salad with chicken and feta",
    "ing": [
     "Fusilli",
     "Chicken breast",
     "Feta",
     "Cucumber",
     "Cherry tomatoes",
     "Red bell pepper",
     "Red onion",
     "Olive oil",
     "Lemon",
     "Mustard",
     "Oregano"
    ],
    "steps": [
     "Cook the fusilli and rinse with cold water.",
     "Season the chicken, fry it and cut it into cubes.",
     "Finely chop the cucumber, tomatoes, pepper and onion.",
     "Mix the oil, lemon juice, mustard, oregano, salt and pepper into a dressing.",
     "Toss everything together, crumble feta on top and portion into 4 containers."
    ],
    "tip": "Keeps 3 to 4 days. Perfect for the gym or school."
   },
   "onepot": {
    "t": "One-pot tomato pasta with chicken",
    "ing": [
     "Penne",
     "Chicken breast",
     "Chopped tomatoes",
     "Vegetable stock",
     "Onion",
     "Garlic",
     "Baby spinach",
     "Light mozzarella",
     "Olive oil",
     "Oregano"
    ],
    "steps": [
     "Cube the chicken and brown it in oil in a large pot.",
     "Add the onion and garlic and sear briefly.",
     "Add the tomatoes, stock, oregano and the raw penne.",
     "Simmer uncovered for 12 to 14 minutes, stirring often, until the pasta is al dente and the sauce thickens.",
     "Fold in the spinach, tear the mozzarella over it and let it melt for 2 minutes with the lid on."
    ],
    "tip": "One pot, hardly any dishes. The starch from the pasta thickens the sauce."
   },
   "pre": {
    "t": "Pre-game spaghetti pomodoro",
    "ing": [
     "Spaghetti",
     "Chicken breast",
     "Passata",
     "Olive oil",
     "Garlic",
     "Parmesan",
     "Basil, salt"
    ],
    "steps": [
     "Cook the spaghetti.",
     "Cut the chicken into thin strips and fry in the oil.",
     "Briefly fry the garlic, add the tomatoes and simmer for 5 minutes.",
     "Serve with the pasta, basil and a little Parmesan."
    ],
    "tip": "2 to 3 hours before training or a game: lots of carbs, little fat and fiber. This way your stomach is empty when you jump and your energy stores are full."
   },
   "oats": {
    "t": "Skyr overnight oats with berries",
    "ing": [
     "Rolled oats",
     "Skyr",
     "Milk",
     "Frozen berries",
     "Chia seeds",
     "Honey"
    ],
    "steps": [
     "Stir together the oats, Skyr, milk, chia seeds and honey.",
     "Add the frozen berries on top.",
     "Put it in the fridge overnight. In the morning, stir and eat."
    ],
    "tip": "Prepare 3 days at once: breakfast in 30 seconds."
   },
   "wrap": {
    "t": "Scrambled egg and spinach wrap",
    "ing": [
     "Eggs",
     "Whole wheat wrap",
     "Baby spinach",
     "Feta",
     "Tomato",
     "Pepper"
    ],
    "steps": [
     "Whisk the eggs and season with pepper.",
     "Briefly wilt the spinach in the pan, add the eggs and let them set slowly.",
     "Warm the wrap briefly in the pan.",
     "Put the scrambled eggs, diced tomato and feta on the wrap and roll it up."
    ],
    "tip": "Eggs contain all essential amino acids. Ideal after a morning training session."
   },
   "shake": {
    "t": "Recovery shake with banana and cocoa",
    "ing": [
     "Milk (1.5% fat)",
     "Skyr",
     "Banana",
     "Rolled oats",
     "Cocoa"
    ],
    "steps": [
     "Put everything in the blender.",
     "Blend for 30 seconds, done."
    ],
    "tip": "Right after training: protein for your muscles, carbs to refill your empty energy stores."
   },
   "ofen": {
    "t": "Oven-baked salmon with sweet potatoes and yogurt dip",
    "ing": [
     "Salmon fillet",
     "Sweet potatoes",
     "Broccoli",
     "Olive oil",
     "Greek yogurt (2% fat)",
     "Lemon",
     "Garlic",
     "Paprika powder"
    ],
    "steps": [
     "Preheat the oven to 200 °C. Cube the sweet potatoes and put them on a tray with oil and paprika.",
     "Bake for 20 minutes.",
     "Add the broccoli and salmon. Season the salmon with lemon and salt and bake for 12 more minutes.",
     "Stir the yogurt with garlic, lemon juice and salt, and serve alongside."
    ],
    "tip": "One tray, little work. Sweet potatoes refill your energy stores, and salmon provides omega-3."
   }
  },
  "tags": {
   "alle": "All",
   "fav": "Favorites",
   "nudeln": "Pasta",
   "protein": "High protein",
   "schnell": "Quick",
   "pre": "Before training",
   "post": "After training",
   "prep": "Meal prep",
   "veg": "Vegetarian",
   "frueh": "Breakfast"
  }
 },
 "sets": {
  "je Bein": "per leg",
  "je Seite": "per side",
  "je Haltung": "per position",
  "je Höhe": "per height",
  "Sek.": "s",
  "Min.": "min",
  "Durchgang": "round",
  "Schritte": "steps",
  "Training": "Session"
 },
 "qty": {
  "Bund": "bunch",
  "Bund+": "bunches",
  "Dose": "can",
  "Dosen": "cans",
  "EL": "tbsp",
  "TL": "tsp",
  "Prise": "pinch",
  "Prisen": "pinches",
  "Zehe": "clove",
  "Zehen": "cloves",
  "Zweig": "sprig",
  "Zweige": "sprigs"
 },
 "days": {
  "DS": [
   "Mo",
   "Tu",
   "We",
   "Th",
   "Fr",
   "Sa",
   "Su"
  ],
  "DL": [
   "Monday",
   "Tuesday",
   "Wednesday",
   "Thursday",
   "Friday",
   "Saturday",
   "Sunday"
  ],
  "MON": [
   "Jan",
   "Feb",
   "Mar",
   "Apr",
   "May",
   "Jun",
   "Jul",
   "Aug",
   "Sep",
   "Oct",
   "Nov",
   "Dec"
  ]
 }
};
