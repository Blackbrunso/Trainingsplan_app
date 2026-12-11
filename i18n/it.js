/* Italienisch für die Trainingsplan-App, zentral an einer Stelle.
   ui: Oberfläche, Schlüssel = deutscher Text im Code (tx('…')). data: Übungen, Rezepte, Knie-Phasen, Einheiten.
   sets: Wörter in Satzangaben. qty: Mengeneinheiten ('EL+' = Mehrzahl). days: Wochentage und Monate.
   Nach Änderungen prüfen: node tools/i18n-check.js */
(window.I18N = window.I18N || {}).it = {
 "ui": {
  "Aktualisieren": "Aggiorna",
  "Dauer {n} Min.": "Durata {n} min.",
  "Einkauf": "Spesa",
  "Essen fotografieren": "Fotografa il pasto",
  "Foto": "Foto",
  "Gewicht in kg": "Peso in kg",
  "Home Workout erledigt": "Allenamento a casa fatto",
  "Home Workout": "Allenamento a casa",
  "Home": "Casa",
  "Höhe in cm": "Altezza in cm",
  "Meal Prep": "Meal prep",
  "Neue Version verfügbar": "Nuova versione disponibile",
  "Nährwerte": "Valori nutrizionali",
  "Offline – alles ist auf dem Gerät gespeichert und wird später gesichert": "Offline – tutto è salvato sul dispositivo e verrà sincronizzato più tardi",
  "Sicherung bei {x} gerade nicht möglich, lokal gespeichert – wird nachgeholt": "Backup su {x} non possibile ora, salvato in locale – verrà ripetuto",
  "Spiel/Turnier": "Partita/torneo",
  "Synchron mit {x}": "Sincronizzato con {x}",
  "Zwei verschiedene Stände – bitte auswählen": "Due versioni diverse – scegli quale tenere",
  "{x} gerade nicht erreichbar, lokal gespeichert": "{x} non raggiungibile ora, salvato in locale",
  "+ Übung": "+ Esercizio",
  "+3 cm Sprung": "+3 cm di salto",
  "+5 cm Sprung": "+5 cm di salto",
  "+{n} g Eiweiß": "+{n} g di proteine",
  "+{n} g Eiweiß eingetragen": "+{n} g di proteine registrati",
  "1 Glas": "1 bicchiere",
  "10 Einheiten": "10 allenamenti",
  "100 Einheiten": "100 allenamenti",
  "12 Wochen Ziel": "Obiettivo 12 settimane",
  "20 Wochen": "20 settimane",
  "30 Tage Serie": "Streak di 30 giorni",
  "4 Wochen Ziel": "Obiettivo 4 settimane",
  "5 Rezepte gekocht": "5 ricette cucinate",
  "50 Einheiten": "50 allenamenti",
  "7 Tage Serie": "Streak di 7 giorni",
  "7 gesunde Tage": "7 giorni sani",
  "Ab 4 blendet die App Sprünge automatisch aus.": "Da 4 in su, l’app nasconde automaticamente i salti.",
  "Ab 5 von 7 zählt der Tag als gesund. Gesunde Tage in Folge: <b>{n}</b>": "Da 5 su 7 il giorno conta come sano. Giorni sani di fila: <b>{n}</b>",
  "Ab dem zweiten Eintrag erscheint die Kurve.": "Dal secondo inserimento compare il grafico.",
  "Ab der zweiten Messung erscheint die Kurve.": "Dalla seconda misurazione compare il grafico.",
  "Abbrechen": "Annulla",
  "Abgeschlossen": "Completato",
  "Abmelden": "Esci",
  "Abnehmen": "Dimagrire",
  "Abschließen": "Completa",
  "Aktiv seit {date} ({n} Tage)": "Attivo da {date} ({n} giorni)",
  "Aktiv: Die Knie-Übungen der aktuellen Phase stehen automatisch in deinen Einheiten, Sprünge werden nach Phase und Knie-Check freigegeben.": "Attivo: gli esercizi per il ginocchio della fase attuale compaiono automaticamente nei tuoi allenamenti; i salti vengono sbloccati in base alla fase e al controllo del ginocchio.",
  "Alle": "Tutti",
  "Alle Daten als Text kopieren, zum Beispiel in eine Notiz. Zum Wiederherstellen den Text unten einfügen.": "Copia tutti i dati come testo, ad esempio in una nota. Per ripristinarli, incolla il testo qui sotto.",
  "Alle Daten löschen": "Elimina tutti i dati",
  "Alle Daten löschen?": "Eliminare tutti i dati?",
  "Alle Einträge der Einkaufsliste werden entfernt.": "Tutte le voci della lista della spesa verranno rimosse.",
  "Alles erledigt": "Tutto fatto",
  "Alles erledigt. Tippe auf „Training abschließen“.": "Tutto fatto. Tocca “Completa allenamento”.",
  "Alles zurückgesetzt": "Tutto azzerato",
  "Als Favorit merken": "Salva tra i preferiti",
  "Am Tag vor dem Volleyball keine schweren Beine.": "Il giorno prima della partita di volley niente gambe pesanti.",
  "An welchen Tagen am liebsten?": "In quali giorni preferisci allenarti?",
  "Anfänger": "Principiante",
  "Angaben ändern": "Modifica dati",
  "Angemeldet als {mail}": "Accesso effettuato come {mail}",
  "Anlauf": "Rincorsa",
  "Anmelden": "Accedi",
  "Anmelden oder registrieren": "Accedi o crea account",
  "Ansehen": "Guarda",
  "Arme": "Braccia",
  "Art": "Tipo",
  "Athletik und Sprünge": "Atletica e salti",
  "Auf Standard zurücksetzen": "Ripristina lo standard",
  "Auf diesem Gerät gibt es Trainingsdaten ohne Konto. Übernimm sie nur, wenn es deine eigenen sind. Danach liegen sie nur noch in deinem Konto.": "Su questo dispositivo ci sono dati di allenamento senza account. Trasferiscili solo se sono tuoi. Dopo, resteranno solo nel tuo account.",
  "Aus deinen Angaben erstellt, ohne KI: {n} Tage mit je etwa {m} Minuten. Tausche Übungen, die dir nicht passen.": "Creato dai tuoi dati, senza IA: {n} giorni da circa {m} minuti ciascuno. Sostituisci gli esercizi che non ti piacciono.",
  "Aus: Keine Knie-Übungen und kein Knie-Check. Schalte es ein, wenn du ein Jumper’s Knee hast oder vorbeugen willst.": "Disattivato: nessun esercizio per il ginocchio e nessun controllo. Attivalo se hai un Jumper’s Knee o vuoi prevenirlo.",
  "Ausblenden": "Nascondi",
  "Ausschalten": "Disattiva",
  "Backup": "Backup",
  "Backup einfügen": "Incolla backup",
  "Backup wiederhergestellt": "Backup ripristinato",
  "Bei den Beinübungen Gewicht und Sätze reduzieren.": "Negli esercizi per le gambe riduci peso e serie.",
  "Beim nächsten Beintraining etwas weniger Gewicht und Sätze.": "Al prossimo allenamento gambe, un po’ meno peso e serie.",
  "Beine": "Gambe",
  "Beinübungen langsam: 3 Sek. runter, 1 Sek. Pause, 3 Sek. hoch.": "Esercizi per le gambe lenti: 3 s in discesa, 1 s di pausa, 3 s in salita.",
  "Beinübungen leichter und mit weniger Sätzen, heute keine Sprünge.": "Esercizi per le gambe più leggeri e con meno serie, oggi niente salti.",
  "Beinübungen nur sehr leicht oder weglassen, Isometrie ist okay.": "Esercizi per le gambe solo molto leggeri o da saltare; l’isometria va bene.",
  "Bereiche": "Aree",
  "Bereit für Knie-Phase {n}?": "Pronto per la fase ginocchio {n}?",
  "Bestwert": "Record personale",
  "Bestwert {v} kg · {n} Einträge": "Record {v} kg · {n} voci",
  "Bestwerte": "Record personali",
  "Beweglichkeit": "Mobilità",
  "Bitte Eiweiß in Gramm angeben.": "Inserisci le proteine in grammi.",
  "Bitte bestätige zuerst deine E-Mail-Adresse. Der Link ist in deinem Postfach.": "Conferma prima il tuo indirizzo e-mail. Il link è nella tua casella di posta.",
  "Bitte ein Gewicht in kg eingeben.": "Inserisci un peso in kg.",
  "Bitte ein Token einfügen.": "Incolla un token.",
  "Bitte eine Höhe in cm eingeben.": "Inserisci un’altezza in cm.",
  "Bitte gib dein Passwort ein.": "Inserisci la password.",
  "Bitte gib eine gültige E-Mail-Adresse ein.": "Inserisci un indirizzo e-mail valido.",
  "Bitte melde dich erneut an.": "Accedi di nuovo.",
  "Box oder Bank": "Box o panca",
  "Breiter Rücken, Rumpf-Rotation und schnelle Würfe für einen härteren Angriffsschlag, dazu Schulterschutz.": "Dorsali larghi, rotazione del busto e tiri veloci per una schiacciata più potente, più protezione per le spalle.",
  "Brust": "Petto",
  "Circa pro Portion · {n} Minuten": "Circa a porzione · {n} minuti",
  "Das Passwort braucht mindestens 8 Zeichen.": "La password deve avere almeno 8 caratteri.",
  "Das Passwort ist zu schwach. Nimm mindestens 8 Zeichen mit Buchstaben und Zahlen.": "La password è troppo debole. Usa almeno 8 caratteri tra lettere e numeri.",
  "Das Tageslimit für den KI-Assistenten ist erreicht. Morgen geht es weiter.": "Hai raggiunto il limite giornaliero dell’assistente IA. Si riprende domani.",
  "Das Wochenziel zählt Gym- und Volleyball-Einheiten. Tippe einen Tag an, um seine Einheit zu wechseln.": "L’obiettivo settimanale conta gli allenamenti di palestra e volley. Tocca un giorno per cambiarne l’allenamento.",
  "Das hat nicht geklappt. Bitte versuch es noch einmal.": "Non ha funzionato. Riprova.",
  "Das ist kein gültiges Backup.": "Questo non è un backup valido.",
  "Das neue Passwort muss sich vom alten unterscheiden.": "La nuova password deve essere diversa da quella vecchia.",
  "Das neueste Gewicht bestimmt dein Eiweißziel.": "Il peso più recente determina il tuo obiettivo di proteine.",
  "Daten auf diesem Gerät": "Dati su questo dispositivo",
  "Daten in dein Konto übernommen": "Dati trasferiti nel tuo account",
  "Daten kopieren": "Copia dati",
  "Datum": "Data",
  "Dauer": "Durata",
  "Dazu kann der Assistent keinen Plan erstellen. Formuliere deinen Wunsch bitte anders.": "Su questo l’assistente non può creare un piano. Riformula la richiesta.",
  "Dehnen danach": "Stretching dopo",
  "Dein Browser blockiert das Speichern. Sichere deine Daten über Einstellungen › Backup.": "Il browser blocca il salvataggio. Salva i tuoi dati da Impostazioni › Backup.",
  "Dein Knie ist seit einer Woche ruhig": "Il ginocchio è tranquillo da una settimana",
  "Dein Konto und alle Daten darin (Plan, Verlauf, Einstellungen) werden endgültig gelöscht. Das lässt sich nicht rückgängig machen.": "Il tuo account e tutti i dati al suo interno (piano, cronologia, impostazioni) verranno eliminati definitivamente. L’operazione non si può annullare.",
  "Dein Konto wird geladen …": "Caricamento del tuo account …",
  "Dein Konto wurde gelöscht.": "Il tuo account è stato eliminato.",
  "Dein aktueller Wochenplan wird durch den neuen ersetzt. Deine bisherigen Einheiten und dein Verlauf bleiben, und unter Plan kannst du den alten Plan wiederherstellen.": "Il tuo piano settimanale attuale verrà sostituito da quello nuovo. I tuoi allenamenti e la cronologia restano; in Piano puoi ripristinare il vecchio piano.",
  "Dein vorheriger Plan ist gesichert.": "Il tuo piano precedente è stato salvato.",
  "Deine Daten bleiben dann nur in diesem Browser. Du kannst später jederzeit ein Konto anlegen.": "I tuoi dati resteranno solo in questo browser. Potrai creare un account in qualsiasi momento.",
  "Deine Daten liegen im Browser dieses Geräts. Mit einem GitHub-Token (nur Recht „gist“) werden sie in einem privaten Gist gesichert und auf all deinen Geräten abgeglichen.": "I tuoi dati sono nel browser di questo dispositivo. Con un token GitHub (solo permesso “gist”) vengono salvati in un Gist privato e sincronizzati su tutti i tuoi dispositivi.",
  "Deine Daten liegen in deinem Konto. Sobald das Internet wieder da ist, geht es weiter.": "I tuoi dati sono nel tuo account. Appena torna internet, si riprende.",
  "Deine Sitzung ist abgelaufen. Bitte melde dich erneut an.": "La tua sessione è scaduta. Accedi di nuovo.",
  "Deine Werte passen": "I tuoi valori vanno bene",
  "Deine bisherigen Daten wurden übernommen": "I tuoi dati precedenti sono stati trasferiti",
  "Deine drei Ziele": "I tuoi tre obiettivi",
  "Deine letzten Änderungen konnten nicht im Konto gesichert werden. Beim Abmelden gehen sie auf diesem Gerät verloren.": "Le ultime modifiche non sono state salvate nell’account. Uscendo, andranno perse su questo dispositivo.",
  "Der Assistent fragt nach Ziel, Zeit und Geräten und schlägt einen Plan vor. Der Standardplan ist die Volleyball-Vorlage für Schlag, Knie und Sprung. Dein Verlauf bleibt immer erhalten.": "L’assistente chiede obiettivo, tempo e attrezzi e propone un piano. Il piano standard è il modello di volley per schiacciata, ginocchio e salto. La cronologia resta sempre salva.",
  "Der KI-Assistent ist noch nicht eingerichtet. Dieser Vorschlag ist ohne KI entstanden.": "L’assistente IA non è ancora configurato. Questo suggerimento è stato creato senza IA.",
  "Der Knie-Block kommt automatisch": "Il blocco ginocchio si aggiunge automaticamente",
  "Der Link ist ungültig oder abgelaufen. Fordere einen neuen an.": "Il link non è valido o è scaduto. Richiedine uno nuovo.",
  "Der Plan hat keine Übungen.": "Il piano non ha esercizi.",
  "Der Plan wird mit KI erstellt. Deine Angaben werden dafür an den KI-Dienst geschickt, nicht aber dein Verlauf.": "Il piano viene creato con l’IA. A tale scopo i tuoi dati vengono inviati al servizio IA, ma non la tua cronologia.",
  "Die Einheit „{x}“ bekommt wieder die Standard-Übungen. Deine Trainingsdaten bleiben erhalten.": "L’allenamento “{x}” torna agli esercizi standard. I tuoi dati di allenamento restano.",
  "Die KI war gerade nicht erreichbar. Bitte versuch es gleich noch einmal.": "L’IA non era raggiungibile. Riprova tra poco.",
  "Die KI war gerade nicht erreichbar. Dieser Vorschlag ist ohne KI entstanden.": "L’IA non era raggiungibile. Questo suggerimento è stato creato senza IA.",
  "Die Knie-Übungen deiner aktuellen Phase stehen von selbst am Anfang der Einheit. Du musst sie hier nicht eintragen.": "Gli esercizi per il ginocchio della fase attuale compaiono da soli all’inizio dell’allenamento. Non devi inserirli qui.",
  "Die Liste ist leer. Öffne ein Rezept und tippe auf „Zutaten auf die Einkaufsliste“.": "La lista è vuota. Apri una ricetta e tocca “Ingredienti in lista della spesa”.",
  "Die Volleyball-Vorlage für Schlag, Knie und Sprung wird dein Wochenplan. Die Standard-Einheiten bekommen wieder ihre Vorlagen-Übungen. Eigene Einheiten und dein Verlauf bleiben, und du kannst den bisherigen Plan wiederherstellen.": "Il modello di volley per schiacciata, ginocchio e salto diventa il tuo piano settimanale. Gli allenamenti standard tornano agli esercizi del modello. Gli allenamenti personalizzati e la cronologia restano, e puoi ripristinare il piano precedente.",
  "Die letzten Morgen-Checks lagen alle bei 2 oder weniger.": "Gli ultimi controlli del mattino erano tutti pari o inferiori a 2.",
  "Diese Einheit bearbeiten": "Modifica questo allenamento",
  "Diese Woche {a} von {b} Einheiten.": "Questa settimana {a} di {b} allenamenti.",
  "Dieser Plan ersetzt keine Diagnose. Wird es über Wochen nicht besser: Sportarzt oder Physiotherapie.": "Questo piano non sostituisce una diagnosi. Se per settimane non migliora: medico sportivo o fisioterapista.",
  "Dieser Tag kommt noch. Abhaken geht ab {day}.": "Questo giorno deve ancora arrivare. Puoi spuntarlo da {day}.",
  "Dieser Tag kommt noch. Du kannst dir die Einheit schon ansehen oder tauschen.": "Questo giorno deve ancora arrivare. Puoi già vedere o cambiare l’allenamento.",
  "Doch trainieren": "Allenati comunque",
  "Du bist abgemeldet. Deine Daten bleiben sicher in deinem Konto.": "Sei uscito. I tuoi dati restano al sicuro nel tuo account.",
  "Du legst deine Einheiten selbst an": "Crei tu i tuoi allenamenti",
  "Du nutzt die App ohne Konto. Deine Daten liegen nur in diesem Browser.": "Usi l’app senza account. I tuoi dati sono solo in questo browser.",
  "Du siehst {date}.": "Stai vedendo {date}.",
  "E-Mail": "E-mail",
  "E-Mail oder Passwort stimmt nicht.": "E-mail o password non corrette.",
  "Eigene Einheit": "Allenamento personalizzato",
  "Eigene Übung": "Esercizio personalizzato",
  "Eigene Übung hinzufügen": "Aggiungi esercizio personalizzato",
  "Eigener Eintrag": "Voce personalizzata",
  "Eigener Eintrag, z. B. Bananen": "Voce personalizzata, es. banane",
  "Eigener Plan mit dem Assistenten": "Piano personalizzato con l’assistente",
  "Eigenes": "Personalizzato",
  "Ein Glas sind 250 ml. Tippe auf ein Glas, um bis dorthin aufzufüllen.": "Un bicchiere sono 250 ml. Tocca un bicchiere per riempire fino a quel punto.",
  "Ein Stufenplan für die Patellasehne (Jumper’s Knee). Die Übungen der aktiven Phase stehen automatisch in deinen Einheiten.": "Un programma a fasi per il tendine rotuleo (Jumper’s Knee). Gli esercizi della fase attiva compaiono automaticamente nei tuoi allenamenti.",
  "Ein paar Fragen zu Ziel, Zeit und Geräten, dann ein Vorschlag für dich": "Qualche domanda su obiettivo, tempo e attrezzi, poi un suggerimento per te",
  "Eine einbeinige Kniebeuge auf einer Schräge oder Treppenkante, bis etwa 60°. Wie stark meldet sich die Sehne?": "Un squat su una gamba su un piano inclinato o sul bordo di una scala, fino a circa 60°. Quanto si fa sentire il tendine?",
  "Einen Moment …": "Un attimo …",
  "Einen Moment, deine Daten kommen.": "Un attimo, arrivano i tuoi dati.",
  "Einheit": "Allenamento",
  "Einheit bearbeiten": "Modifica allenamento",
  "Einheit für diesen Tag getauscht": "Allenamento di questo giorno cambiato",
  "Einheit für {day}": "Allenamento per {day}",
  "Einheit löschen": "Elimina allenamento",
  "Einheit löschen?": "Eliminare l’allenamento?",
  "Einheiten": "Allenamenti",
  "Einheiten gesamt": "Allenamenti totali",
  "Einheiten pro Woche": "Allenamenti a settimana",
  "Einkaufsliste": "Lista della spesa",
  "Einkaufsliste ({n})": "Lista della spesa ({n})",
  "Einschalten": "Attiva",
  "Einstellungen": "Impostazioni",
  "Eintrag löschen": "Elimina voce",
  "Eintragen": "Registra",
  "Eiweiß": "Proteine",
  "Eiweiß in g": "Proteine in g",
  "Eiweiß pro kg Körpergewicht": "Proteine per kg di peso corporeo",
  "Endgültig löschen": "Elimina definitivamente",
  "Entfernen": "Rimuovi",
  "Erledigte entfernen": "Rimuovi completati",
  "Erneut versuchen": "Riprova",
  "Erste Einheit": "Primo allenamento",
  "Erstelle Plan …": "Creazione piano …",
  "Essen": "Alimentazione",
  "Essen heute": "Alimentazione di oggi",
  "Fast geschafft: Wir haben dir eine E-Mail geschickt. Bestätige dein Konto über den Link darin.": "Quasi fatto: ti abbiamo inviato un’e-mail. Conferma il tuo account con il link al suo interno.",
  "Fertiger Plan für einen härteren Schlag, ein starkes Knie und höhere Sprünge": "Piano pronto per una schiacciata più potente, un ginocchio più forte e salti più alti",
  "Fett": "Grassi",
  "Fitness und Ausdauer": "Fitness e resistenza",
  "Fortgeschritten": "Avanzato",
  "Fortschritt": "Progressi",
  "Frage {n} von {m}": "Domanda {n} di {m}",
  "Für diese E-Mail gibt es schon ein Konto. Melde dich an.": "Esiste già un account con questa e-mail. Accedi.",
  "Ganze Liste löschen": "Elimina tutta la lista",
  "Ganzkörper": "Total body",
  "Gefühl: {x}.": "Sensazione: {x}.",
  "Gegessen": "Mangiato",
  "Gelb": "Giallo",
  "Gelöscht": "Eliminato",
  "Genau richtig": "Giusto così",
  "Geräte im Studio": "Attrezzi in palestra",
  "Gesichert bei {x}": "Salvato su {x}",
  "Gesäß": "Glutei",
  "Gesäß, Rückseite und Waden als Sprungmotor. Echte Sprünge schalten sich ab Knie-Phase 3 frei.": "Glutei, catena posteriore e polpacci come motore del salto. I salti veri si sbloccano dalla fase ginocchio 3.",
  "Getrennt. Daten bleiben auf diesem Gerät.": "Disconnesso. I dati restano su questo dispositivo.",
  "Gewicht": "Peso",
  "Gewicht für {name} in kg": "Peso per {name} in kg",
  "Gewicht gespeichert": "Peso salvato",
  "Gewichtsverlauf": "Andamento del peso",
  "Gewohnheiten": "Abitudini",
  "Geändert": "Modificato",
  "Gib deine E-Mail ein. Du bekommst einen Link, mit dem du ein neues Passwort setzt.": "Inserisci la tua e-mail. Riceverai un link per impostare una nuova password.",
  "Gib der Übung einen Namen.": "Dai un nome all’esercizio.",
  "GitHub nicht erreichbar, lokal gespeichert": "GitHub non raggiungibile, salvato in locale",
  "GitHub-Token": "Token GitHub",
  "GitHub-Token ungültig oder ohne Gist-Recht": "Token GitHub non valido o senza permesso Gist",
  "Grün": "Verde",
  "Guter Anfang. Ab der Hälfte der Sätze zählt die Einheit.": "Buon inizio. Dalla metà delle serie l’allenamento conta.",
  "Gym": "Palestra",
  "Gym erledigt": "Palestra fatta",
  "Hart": "Difficile",
  "Hauptteil": "Parte principale",
  "Heute": "Oggi",
  "Heute Volleyball. Hak das Training ab, dann zählt es für die Serie.": "Oggi volley. Spunta l’allenamento così conta per lo streak.",
  "Heute erledigt. Stark, die Serie steht bei {n}.": "Fatto oggi. Bravo, lo streak è a {n}.",
  "Heute gegessen (1 Portion)": "Mangiato oggi (1 porzione)",
  "Heute ist ein guter Tag, eine Serie zu starten.": "Oggi è un buon giorno per iniziare uno streak.",
  "Heute nur Isometrie und Oberkörper, keine Sprünge. Bleibt es mehrere Tage so, ärztlich abklären lassen.": "Oggi solo isometria e parte superiore, niente salti. Se la situazione dura più giorni, fatti visitare da un medico.",
  "Heute trainieren bringt die Serie auf {n}.": "Allenandoti oggi, lo streak sale a {n}.",
  "Heutige Einheit": "Allenamento di oggi",
  "Hinzufügen": "Aggiungi",
  "Härterer Schlag": "Schiacciata più potente",
  "Höher springen": "Saltare più in alto",
  "Ich habe schon ein Konto": "Ho già un account",
  "Idee: {name}": "Idea: {name}",
  "In deinen Einheiten: {list}": "Nei tuoi allenamenti: {list}",
  "In keiner deiner Einheiten.": "In nessuno dei tuoi allenamenti.",
  "In mein Konto übernehmen": "Trasferisci nel mio account",
  "Isometrie vor dem Training wirkt wie ein Schmerzdämpfer für die Sehne.": "L’isometria prima dell’allenamento agisce come un antidolorifico per il tendine.",
  "Isometrie vor jedem Training und schwere, langsame Beinarbeit nach Knie-Phasen gegen das Jumper’s Knee.": "Isometria prima di ogni allenamento e lavoro sulle gambe lento e pesante, per fasi, contro il Jumper’s Knee.",
  "KW {n}": "Sett. {n}",
  "Kabelzug": "Cavi",
  "Keine Daten gefunden.": "Nessun dato trovato.",
  "Keine Verbindung zum Konto": "Nessuna connessione all’account",
  "Keine Verbindung. Prüfe dein Internet.": "Nessuna connessione. Controlla la rete.",
  "Keine zusätzlichen Sprünge im Gym vor Phase 3. Volleyball liefert genug Sprünge.": "Niente salti extra in palestra prima della fase 3. Il volley ne offre abbastanza.",
  "Keine Übung gefunden.": "Nessun esercizio trovato.",
  "Keine Übungen mehr an diesem Tag.": "Nessun altro esercizio per questo giorno.",
  "Klimmzugstange": "Sbarra per trazioni",
  "Knie": "Ginocchio",
  "Knie danach {n}/10.": "Ginocchio dopo: {n}/10.",
  "Knie stärken (Jumper’s Knee)": "Rinforzo ginocchio (Jumper’s Knee)",
  "Knie während und nach dem Training": "Ginocchio durante e dopo l’allenamento",
  "Knie {n}/10": "Ginocchio {n}/10",
  "Knie {n}/10: Sprünge sind heute ausgeblendet": "Ginocchio {n}/10: i salti oggi sono nascosti",
  "Knie · Phase {n}": "Ginocchio · Fase {n}",
  "Knie-Check": "Controllo ginocchio",
  "Knie-Phase 3": "Fase ginocchio 3",
  "Knie-Phase {n} ist aktiv": "La fase ginocchio {n} è attiva",
  "Knie-Phasen": "Fasi ginocchio",
  "Knie-Programm": "Programma ginocchio",
  "Knie-Programm ist an": "Programma ginocchio attivo",
  "Knie-Programm ist aus": "Programma ginocchio disattivato",
  "Knie-Verlauf": "Andamento ginocchio",
  "Kniebeuge und Beinpresse zuerst nur bis 60 bis 90°.": "Squat e pressa inizialmente solo fino a 60–90°.",
  "Knieschmerz am Morgen": "Dolore al ginocchio al mattino",
  "Kohlenh.": "Carb.",
  "Konto": "Account",
  "Konto erstellen": "Crea account",
  "Konto gerade nicht erreichbar. Änderungen bleiben auf diesem Gerät.": "Account al momento non raggiungibile. Le modifiche restano su questo dispositivo.",
  "Konto löschen": "Elimina account",
  "Konto löschen?": "Eliminare l’account?",
  "Kopiert": "Copiato",
  "Kraft": "Forza",
  "Krafttraining": "Allenamento di forza",
  "Kurzhanteln": "Manubri",
  "Körpergewicht": "Peso corporeo",
  "Körpergewicht in kg": "Peso corporeo in kg",
  "Kürzer": "Più corto",
  "Langhantel": "Bilanciere",
  "Lass dir vom Assistenten einen Plan erstellen, nimm den Volleyball-Standardplan oder leg deine Einheiten selbst an.": "Fatti creare un piano dall’assistente, usa il piano standard di volley o crea tu i tuoi allenamenti.",
  "Leer starten": "Inizia da zero",
  "Leicht": "Facile",
  "Leichter": "Più leggero",
  "Leichter und Schwerer ändern die Satzzahl jeder Übung um eins.": "Più leggero e Più difficile cambiano di una unità il numero di serie di ogni esercizio.",
  "Link senden": "Invia link",
  "Liste kopieren": "Copia lista",
  "Liste löschen": "Elimina lista",
  "Liste löschen?": "Eliminare la lista?",
  "Länger": "Più lungo",
  "Löschen": "Elimina",
  "Mach morgens den Knie-Check auf „Heute“. Hier siehst du dann, ob die Sehne ruhiger wird.": "Al mattino fai il controllo ginocchio da “Oggi”. Qui vedrai se il tendine si sta calmando.",
  "Mahlzeit": "Pasto",
  "Mahlzeit eintragen": "Registra pasto",
  "Markiere den Text und kopiere ihn.": "Seleziona il testo e copialo.",
  "Medizinball": "Palla medica",
  "Mehr": "Altro",
  "Mehr Kraft": "Più forza",
  "Mehr Portionen": "Più porzioni",
  "Mehrere möglich.": "Sono possibili più scelte.",
  "Meilensteine": "Traguardi",
  "Mein Plan: {n} Tage": "Il mio piano: {n} giorni",
  "Messung gespeichert": "Misurazione salvata",
  "Messung löschen": "Elimina misurazione",
  "Mindestens 8 Zeichen.": "Almeno 8 caratteri.",
  "Mit GitHub verbunden": "Collegato a GitHub",
  "Mit Konto gehören dein Plan und dein Fortschritt nur dir und sind auf all deinen Geräten da. Niemand sonst sieht deine Daten.": "Con un account, il tuo piano e i tuoi progressi sono solo tuoi e disponibili su tutti i tuoi dispositivi. Nessun altro vede i tuoi dati.",
  "Mobility": "Mobility",
  "Mobility und Dehnen": "Mobility e stretching",
  "Morgen früh unbedingt den Knie-Check machen. Bleibt er bei 5 oder mehr: nur Isometrie und Oberkörper.": "Domani mattina fai assolutamente il controllo ginocchio. Se resta a 5 o più: solo isometria e parte superiore.",
  "Morgen-Check, 90 Tage": "Controllo mattutino, 90 giorni",
  "Muskelaufbau": "Ipertrofia",
  "Muskelaufbau-Training": "Allenamento di ipertrofia",
  "Nach oben": "Verso l’alto",
  "Nach unten": "Verso il basso",
  "Name": "Nome",
  "Name und Gramm": "Nome e grammi",
  "Neu anfangen": "Ricomincia",
  "Neu hier? Konto erstellen": "Sei nuovo? Crea account",
  "Neue Einheit": "Nuovo allenamento",
  "Neue Konten sind gerade nicht möglich.": "Al momento non è possibile creare nuovi account.",
  "Neuer Plan aktiv": "Nuovo piano attivo",
  "Neuer Plan übernommen": "Nuovo piano applicato",
  "Neues Passwort": "Nuova password",
  "Nichts gefunden.": "Niente trovato.",
  "Noch kein Trainingsplan": "Ancora nessun piano di allenamento",
  "Noch keine Favoriten. Tippe im Rezept auf das Herz.": "Ancora nessun preferito. Tocca il cuore nella ricetta.",
  "Noch keine Messung. Miss alle 2 bis 4 Wochen unter gleichen Bedingungen.": "Ancora nessuna misurazione. Misura ogni 2–4 settimane sempre nelle stesse condizioni.",
  "Noch keine Übung.": "Ancora nessun esercizio.",
  "Normal": "Normale",
  "Notiz": "Nota",
  "Nur Körpergewicht": "Solo peso corporeo",
  "Nur für diesen Tag. Schon abgehakte Übungen bleiben erhalten.": "Solo per questo giorno. Gli esercizi già spuntati restano.",
  "Nächster Tag": "Giorno successivo",
  "Nährwerte sind Circa-Werte pro Portion.": "I valori nutrizionali sono indicativi per porzione.",
  "Oberkörper": "Parte superiore",
  "Ohne Konto nutzen": "Usa senza account",
  "Ohne Konto oder eingerichtete KI erstellt die App den Plan mit festen Regeln.": "Senza account o IA configurata, l’app crea il piano con regole fisse.",
  "Ohne Konto weiter": "Continua senza account",
  "Okay, wenn der Schmerz innerhalb von 24 Stunden abklingt und der nächste Morgen nicht schlechter ist.": "Va bene se il dolore passa entro 24 ore e il mattino dopo non è peggiore.",
  "Optional. Ohne Auswahl trainierst du den ganzen Körper.": "Facoltativo. Senza scelta ti alleni su tutto il corpo.",
  "Optional. Sonst verteilt der Assistent die Tage.": "Facoltativo. Altrimenti l’assistente distribuisce i giorni.",
  "Passe an …": "Adatta …",
  "Passwort": "Password",
  "Passwort gespeichert": "Password salvata",
  "Passwort speichern": "Salva password",
  "Passwort vergessen": "Password dimenticata",
  "Passwort vergessen?": "Password dimenticata?",
  "Pause": "Pausa",
  "Pause für die Beine. Bei Schwellung, Ruhe- oder Nachtschmerz ärztlich abklären lassen.": "Riposo per le gambe. In caso di gonfiore, dolore a riposo o notturno, fatti visitare da un medico.",
  "Pausentag, Mobility optional": "Giorno di riposo, mobility facoltativa",
  "Pausentag. Die Serie bleibt stehen, die Sehne erholt sich.": "Giorno di riposo. Lo streak resta fermo, il tendine si recupera.",
  "Pausentag: normale Portion Pasta, dafür viel Gemüse.": "Giorno di riposo: porzione normale di pasta, ma tanta verdura.",
  "Phase {n} starten": "Avvia fase {n}",
  "Phase {n}: {name}": "Fase {n}: {name}",
  "Plan": "Piano",
  "Plan anpassen lassen": "Fatti adattare il piano",
  "Plan erstellen": "Crea piano",
  "Plan mit Assistent erstellen": "Crea piano con l’assistente",
  "Plan neu aufsetzen": "Reimposta il piano",
  "Plan übernehmen": "Applica piano",
  "Plan übernehmen?": "Applicare il piano?",
  "Plan, Einstellungen und Fortschritt gehören zu deinem Konto. Andere Personen sehen sie nicht, auch nicht auf diesem Gerät.": "Piano, impostazioni e progressi appartengono al tuo account. Altre persone non li vedono, nemmeno su questo dispositivo.",
  "Plan, Verlauf und Einstellungen von diesem Gerät": "Piano, cronologia e impostazioni di questo dispositivo",
  "Profi": "Esperto",
  "Regeln fürs Knie": "Regole per il ginocchio",
  "Reichhöhe": "Altezza di tocco da fermo",
  "Rekord-Serie": "Record di streak",
  "Rezept oder Zutat suchen": "Cerca ricetta o ingrediente",
  "Rezepte": "Ricette",
  "Rezepte durchsuchen": "Cerca ricette",
  "Rezepte kannst du im Rezept mit „Heute gegessen“ eintragen.": "Nelle ricette puoi registrare con “Mangiato oggi”.",
  "Rot": "Rosso",
  "Rumpf": "Core",
  "Rücken": "Schiena",
  "Satz {n}": "Serie {n}",
  "Schließen": "Chiudi",
  "Schmerz von 0 bis 10": "Dolore da 0 a 10",
  "Schmerz-Ampel": "Semaforo del dolore",
  "Schnell hinzufügen": "Aggiungi rapido",
  "Schnitt letzte 7 Tage: <b>{a}</b>": "Media ultimi 7 giorni: <b>{a}</b>",
  "Schreib kurz, was sich ändern soll.": "Scrivi brevemente cosa vuoi cambiare.",
  "Schultern": "Spalle",
  "Schwerer": "Più difficile",
  "Schwierigkeit": "Difficoltà",
  "Selbst zusammenstellen": "Componi da solo",
  "Serie in Tagen": "Streak in giorni",
  "Sicherung bei {x} aktiv": "Backup attivo su {x}",
  "Sicherung bei {x} fehlgeschlagen, lokal gespeichert": "Backup su {x} non riuscito, salvato in locale",
  "So misst du": "Come misurare",
  "Sonst noch etwas?": "Altro?",
  "Speichern": "Salva",
  "Sprachdatei konnte nicht geladen werden.": "Impossibile caricare il file della lingua.",
  "Sprache": "Lingua",
  "Sprunghöhe": "Altezza di salto",
  "Sprünge": "Salti",
  "Sprünge (mit Knie-Freigabe)": "Salti (con sblocco ginocchio)",
  "Standardplan geladen": "Piano standard caricato",
  "Standardplan laden": "Carica piano standard",
  "Standardplan laden?": "Caricare il piano standard?",
  "Standsprung": "Salto da fermo",
  "Standsprung: an der Wand die Reichhöhe im Stand markieren, dann mit Armschwung so hoch wie möglich springen und abschlagen. Die Differenz ist die Sprunghöhe. Oder eine Video-App wie My Jump nutzen. Anlauf: genauso, aber mit deinem Angriffsanlauf. Reichhöhe: die absolute Höhe, die du beim Angriff mit der Schlaghand erreichst. Immer aufwärmen, 3 Versuche, der beste zählt.": "Salto da fermo: segna al muro l’altezza di tocco da fermo, poi salta con slancio delle braccia il più in alto possibile e tocca il muro. La differenza è l’altezza di salto. Oppure usa un’app video come My Jump. Rincorsa: uguale, ma con la tua rincorsa d’attacco. Altezza di tocco: l’altezza assoluta che raggiungi in attacco con la mano di schiacciata. Riscaldati sempre, 3 tentativi, conta il migliore.",
  "Sync zwischen Geräten": "Sincronizzazione tra dispositivi",
  "Sätze und Wiederholungen für {name}": "Serie e ripetizioni per {name}",
  "Sätze × Wdh.": "Serie × rip.",
  "Tag": "Giorno",
  "Tag Trainings-Serie": "giorno di fila",
  "Tage": "Giorni",
  "Tage Trainings-Serie": "giorni di fila",
  "Tagebuch": "Diario",
  "Tauschen": "Cambia",
  "Tipp": "Suggerimento",
  "Tippe auf die Pfeile, um eine Übung zu tauschen. Freie Wünsche versteht der Assistent, sobald die KI eingerichtet ist.": "Tocca le frecce per cambiare un esercizio. Le richieste libere le capisce l’assistente, appena l’IA è configurata.",
  "Tippe einen Tag an, um ihn zu öffnen und nachzutragen.": "Tocca un giorno per aprirlo e registrare a posteriori.",
  "Token erstellen unter <a href=\"https://github.com/settings/tokens/new?scopes=gist&amp;description=Trainingsplan\" target=\"_blank\" rel=\"noopener\">github.com/settings/tokens</a>, nur „gist“ anhaken.": "Crea un token su <a href=\"https://github.com/settings/tokens/new?scopes=gist&amp;description=Trainingsplan\" target=\"_blank\" rel=\"noopener\">github.com/settings/tokens</a>, spunta solo “gist”.",
  "Trag beim Training dein Gewicht ein, dann erscheinen hier Kurven und Bestwerte.": "Inserisci il peso durante l’allenamento, poi qui compaiono grafici e record personali.",
  "Trainiere wie geplant.": "Allenati come previsto.",
  "Training abschließen": "Completa allenamento",
  "Training noch nicht abgehakt": "Allenamento non ancora spuntato",
  "Trainings, Knie-Werte, Messungen, Ernährung und Einkaufsliste werden gelöscht, auch in der Cloud-Sicherung. Das lässt sich nicht rückgängig machen. Tipp: vorher „Daten kopieren“.": "Allenamenti, valori del ginocchio, misurazioni, alimentazione e lista della spesa verranno eliminati, anche dal backup nel cloud. L’operazione non si può annullare. Suggerimento: prima usa “Copia dati”.",
  "Trainings, Knie-Werte, Messungen, Ernährung und Einkaufsliste werden gelöscht. Das lässt sich nicht rückgängig machen. Tipp: vorher „Daten kopieren“.": "Allenamenti, valori del ginocchio, misurazioni, alimentazione e lista della spesa verranno eliminati. L’operazione non si può annullare. Suggerimento: prima usa “Copia dati”.",
  "Trainings-Serie": "Streak di allenamento",
  "Trainings-Serie von {name}": "Streak di allenamento di {name}",
  "Trainingsassistent": "Assistente di allenamento",
  "Trainingskalender": "Calendario allenamenti",
  "Trainingstag: Pasta 2 bis 3 Stunden vorher füllt die Speicher.": "Giorno di allenamento: la pasta 2–3 ore prima riempie le scorte.",
  "Trennen": "Disconnetti",
  "Trotzdem abmelden?": "Uscire comunque?",
  "Unterkörper": "Parte inferiore",
  "Verbinde mit deinem Konto …": "Collegamento al tuo account …",
  "Verbinde …": "Collegamento …",
  "Verbinden": "Collega",
  "Verbindung fehlgeschlagen": "Collegamento non riuscito",
  "Verbunden.": "Collegato.",
  "Verlauf": "Cronologia",
  "Volleyball": "Volley",
  "Volleyball erledigt": "Volley fatto",
  "Volleyball-Standardplan": "Piano standard di volley",
  "Volleyball-Tag": "Giorno di volley",
  "Von {x} geladen": "Caricato da {x}",
  "Vorheriger Plan wiederhergestellt": "Piano precedente ripristinato",
  "Vorschau": "Anteprima",
  "Vorschlag ohne KI": "Suggerimento senza IA",
  "Vorschlag vom KI-Assistenten": "Suggerimento dell’assistente IA",
  "Vorsicht: Gewicht und Sätze bei den Beinübungen reduzieren.": "Attenzione: riduci peso e serie negli esercizi per le gambe.",
  "Vortag": "Giorno prima",
  "Waden": "Polpacci",
  "Wann weiter?": "Quando si riprende?",
  "Was ist dein Ziel?": "Qual è il tuo obiettivo?",
  "Was lief gut, was nicht?": "Cosa è andato bene, cosa no?",
  "Was?": "Cosa?",
  "Wasser": "Acqua",
  "Wasserziel": "Obiettivo acqua",
  "Weiter": "Avanti",
  "Welche Art von Training magst du?": "Che tipo di allenamento preferisci?",
  "Welche Einheit steht jeden {day} im Plan?": "Quale allenamento c’è ogni {day} nel piano?",
  "Welche Geräte hast du?": "Quali attrezzi hai?",
  "Welche Muskelgruppen?": "Quali gruppi muscolari?",
  "Weniger": "Meno",
  "Weniger Portionen": "Meno porzioni",
  "Wenn es ein Konto mit dieser E-Mail gibt, kommt gleich eine E-Mail mit einem Link.": "Se esiste un account con questa e-mail, riceverai subito un’e-mail con un link.",
  "Widerstandsband": "Elastico di resistenza",
  "Wie anstrengend war es?": "Quanto è stato faticoso?",
  "Wie erfahren bist du?": "Quanta esperienza hai?",
  "Wie möchtest du starten? Du kannst alles später im Plan ändern.": "Come vuoi iniziare? Potrai cambiare tutto più tardi nel piano.",
  "Wie oft pro Woche?": "Quante volte a settimana?",
  "Wie viel Zeit pro Einheit?": "Quanto tempo per allenamento?",
  "Wieder öffnen": "Riapri",
  "Wiederherstellen": "Ripristina",
  "Willkommen": "Benvenuto",
  "Wissen": "Conoscenze",
  "Woche": "Settimana",
  "Wochen Ziel in Folge": "settimane di fila con obiettivo",
  "Wochenziel erhöhen": "Aumenta obiettivo settimanale",
  "Wochenziel erreicht: {a} von {b}.": "Obiettivo settimanale raggiunto: {a} di {b}.",
  "Wochenziel verringern": "Riduci obiettivo settimanale",
  "Wähle mindestens ein Ziel.": "Scegli almeno un obiettivo.",
  "Wünsche oder Änderungen": "Richieste o modifiche",
  "Ziel": "Obiettivo",
  "Ziel {n}": "Obiettivo {n}",
  "Ziel {t} g ({p} g pro kg bei {kg} kg)": "Obiettivo {t} g ({p} g per kg con {kg} kg)",
  "Ziel {t} g. Trag dein Gewicht in den Einstellungen ein, dann passt das Ziel genau.": "Obiettivo {t} g. Inserisci il tuo peso nelle impostazioni, così l’obiettivo sarà preciso.",
  "Ziele": "Obiettivi",
  "Zirkeltraining": "Circuito",
  "Zu Einheit hinzufügen": "Aggiungi all’allenamento",
  "Zu viele Versuche. Bitte warte ein paar Minuten.": "Troppi tentativi. Attendi qualche minuto.",
  "Zu „{x}“ hinzugefügt": "Aggiunto a “{x}”",
  "Zu: {name}": "A: {name}",
  "Zubereitung": "Preparazione",
  "Zum Beispiel Schmerzen, Verletzungen oder Wünsche": "Ad esempio dolori, infortuni o richieste",
  "Zum Beispiel: mehr Rücken, kein Kreuzheben, Freitag frei": "Ad esempio: più schiena, niente stacco da terra, venerdì libero",
  "Zurück": "Indietro",
  "Zurück im Spiel": "Di nuovo in campo",
  "Zurück zu heute": "Torna a oggi",
  "Zurück zum Plan: {name}": "Torna al piano: {name}",
  "Zurück zur App": "Torna all’app",
  "Zurückgesetzt": "Ripristinato",
  "Zurücksetzen": "Azzera",
  "Zurücksetzen?": "Azzerare?",
  "Zutaten auf der Einkaufsliste": "Ingredienti nella lista della spesa",
  "Zutaten auf die Einkaufsliste": "Ingredienti in lista della spesa",
  "Zutaten für 1 Portion": "Ingredienti per 1 porzione",
  "Zutaten für {n} Portionen": "Ingredienti per {n} porzioni",
  "ab Knie-Phase {n}": "dalla fase ginocchio {n}",
  "ab Phase {n}": "dalla fase {n}",
  "davor {v}": "prima {v}",
  "deinem Konto": "il tuo account",
  "diese Woche": "questa settimana",
  "frei ab Knie-Phase {n}": "libero dalla fase ginocchio {n}",
  "genau richtig": "giusto",
  "gewählt": "selezionato",
  "hart": "duro",
  "heute Pause: Knie {n}/10": "oggi riposo: ginocchio {n}/10",
  "kcal (optional)": "kcal (facoltativo)",
  "kein Schmerz": "nessun dolore",
  "leicht": "leggero",
  "mit Gewicht": "con peso",
  "morgens, 10 Sek.": "al mattino, 10 s",
  "nicht im Plan": "non nel piano",
  "nicht trainiert": "non allenato",
  "offen": "aperto",
  "optional": "facoltativo",
  "seit {date}": "da {date}",
  "stabil": "stabile",
  "stärkster": "più forte",
  "teilweise": "parzialmente",
  "von {t} g": "di {t} g",
  "wird besser": "migliora",
  "wird schlechter": "peggiora",
  "z. B. Döner mit Hähnchen": "es. kebab di pollo",
  "z. B. Pistol Squat an der Box": "es. pistol squat sul box",
  "zuletzt <b>{v} kg</b>": "ultimo <b>{v} kg</b>",
  "{a} von {b}": "{a} di {b}",
  "{a} von {b} Sätzen": "{a} di {b} serie",
  "{name} abhaken": "Spunta {name}",
  "{name} erledigt": "{name} fatto",
  "{n} Gläser": "{n} bicchieri",
  "{n} Min.": "{n} min",
  "{n} Tage": "{n} giorni",
  "{n} g Eiweiß": "{n} g di proteine",
  "{n} kcal aus erfassten Mahlzeiten": "{n} kcal dai pasti registrati",
  "{n} Übungen": "{n} esercizi",
  "{t} Min. · {p} g Eiweiß · {k} kcal": "{t} min · {p} g proteine · {k} kcal",
  "{v} von {t} g Eiweiß": "{v} di {t} g di proteine",
  "{x} entfernen": "Rimuovi {x}",
  "{x} tauschen": "Cambia {x}",
  "Öffnen": "Apri",
  "Übung": "Esercizio",
  "Übung hinzufügen": "Aggiungi esercizio",
  "Übung suchen": "Cerca esercizio",
  "Übung wählen": "Scegli esercizio",
  "Übungen": "Esercizi",
  "Übungen durchsuchen": "Cerca esercizi",
  "„{x}“ hinzugefügt": "“{x}” aggiunto",
  "„{x}“ wird gelöscht. Tage, an denen sie im Plan steht, werden zu Pausentagen.": "“{x}” verrà eliminato. I giorni in cui compare nel piano diventeranno giorni di riposo.",
  "…": "…",
  "← Zurück zum Plan": "← Torna al piano",
  "GitHub": "GitHub",
  "Falls du gerade deine E-Mail bestätigt hast: Melde dich jetzt an. Für ein neues Passwort fordere den Link hier noch einmal an.": "Se hai appena confermato la tua e-mail, accedi ora. Per una nuova password, richiedi di nuovo il link qui."
 },
 "data": {
  "lib": {
   "bank": {
    "name": "Panca piana o panca inclinata",
    "hint": "Carichi pesanti con tecnica pulita. Scapole unite e in basso."
   },
   "klim": {
    "name": "Trazioni alla sbarra",
    "hint": "Inserisci il carico extra, 0 per solo corpo. Il gran dorsale porta il braccio verso il basso nella schiacciata."
   },
   "sd": {
    "name": "Shoulder press con manubri",
    "hint": "Core fermo, niente iperlordosi."
   },
   "rud": {
    "name": "Rematore al cavo o con bilanciere",
    "hint": "Tira verso la parte bassa del petto, scapole unite."
   },
   "sq": {
    "name": "Squat (bilanciere o goblet)",
    "hint": "Controllato, profondità in base alla sensazione al ginocchio. Con tendinopatia rotulea irritata, scendi in profondità solo dalla fase 3."
   },
   "lunge": {
    "name": "Affondi indietro",
    "hint": "Il passo indietro protegge il ginocchio."
   },
   "stepup": {
    "name": "Step-up sulla panca",
    "hint": "Salita con piede alto, busto eretto, in alto distendi bene l'anca."
   },
   "dl": {
    "name": "Stacco (trap bar o bilanciere)",
    "hint": "Schiena neutra, bilanciere vicino al corpo."
   },
   "rdl": {
    "name": "Stacco rumeno",
    "hint": "Spingi il bacino indietro, ginocchia leggermente flesse, schiena dritta. La catena posteriore alleggerisce il ginocchio durante lo stacco."
   },
   "bsq": {
    "name": "Bulgarian split squat",
    "hint": "Profondità limitata. Se il dolore al ginocchio supera 3 su 10, salta l'esercizio."
   },
   "hipth": {
    "name": "Hip thrust",
    "hint": "In alto contrai i glutei per 1 sec. I glutei sono il tuo motore del salto."
   },
   "nc": {
    "name": "Nordic curl o leg curl da macchina",
    "hint": "Scendi lentamente in avanti. Protegge i femorali durante sprint e salti."
   },
   "sl": {
    "name": "Affondi laterali",
    "hint": "Lento, il ginocchio resta sopra il piede."
   },
   "gb": {
    "name": "Glute bridge monopodalico",
    "hint": "In alto tieni 2 sec, il bacino resta dritto."
   },
   "sldl": {
    "name": "Stacco rumeno monopodalico",
    "hint": "Bacino indietro, schiena dritta, bacino non ruotato."
   },
   "cs": {
    "name": "Calf raise in piedi",
    "hint": "Lento e con massima escursione. Polpacci forti ammortizzano l'atterraggio."
   },
   "csi": {
    "name": "Calf raise da seduto",
    "hint": "Allena il soleo, il muscolo profondo del polpaccio che lavora in ogni atterraggio."
   },
   "cop": {
    "name": "Copenhagen plank",
    "hint": "Adduttori e core. Protegge l'inguine."
   },
   "farm": {
    "name": "Farmer’s Walk",
    "hint": "Cammina eretto e con calma, spalle basse."
   },
   "ohp": {
    "name": "Shoulder press in piedi",
    "hint": "Core contratto, niente iperlordosi."
   },
   "pu": {
    "name": "Piegamenti sulle braccia",
    "hint": "Il corpo resta in linea retta."
   },
   "row1": {
    "name": "Rematore con manubrio monolaterale",
    "hint": "Tira la spalla indietro e in basso."
   },
   "latp": {
    "name": "Lat machine",
    "hint": "Tira verso la parte alta del petto, senza dondolare."
   },
   "dip": {
    "name": "Dip o panca stretta",
    "hint": "Tieni le spalle basse e stabili."
   },
   "mbs": {
    "name": "Lancio di palla medica sopra la testa",
    "hint": "Come una schiacciata: carica l'arco, poi lancia esplosivamente dall'anca e dal core verso il pavimento."
   },
   "mbr": {
    "name": "Lanci rotazionali con palla medica contro il muro",
    "hint": "Lancia in modo esplosivo. La forza viene dall'anca, non dalle braccia."
   },
   "mbc": {
    "name": "Passaggio al petto con palla medica contro il muro",
    "hint": "Spingi veloce."
   },
   "cabs": {
    "name": "Tirata alta al cavo monolaterale: simulazione di schiacciata",
    "hint": "Parti con la maniglia dietro la testa e tira in avanti e in basso in modo esplosivo, come in una schiacciata."
   },
   "lm": {
    "name": "Landmine press o snatch con manubrio",
    "hint": "Esplosivo verso l'alto, controllato in discesa."
   },
   "lie": {
    "name": "Piegamenti esplosivi",
    "hint": "Spingi così veloce che le mani si staccano per un attimo."
   },
   "fpu": {
    "name": "Face pull e rotazione esterna",
    "hint": "Leggero. Protegge la spalla dell'attaccante."
   },
   "er90": {
    "name": "Rotazione esterna 90/90 con elastico",
    "hint": "Gomito all'altezza della spalla, torna indietro lentamente."
   },
   "yt": {
    "name": "Sollevamenti Y-T-W a terra",
    "hint": "Scapole attive, senza peso o con peso molto leggero."
   },
   "pullo": {
    "name": "Pullover con manubrio",
    "hint": "Core contratto, braccia quasi tese."
   },
   "sera": {
    "name": "Serratus wall slides",
    "hint": "Avambracci contro il muro, spingi le scapole in avanti."
   },
   "tpp": {
    "name": "Landmine press monolaterale",
    "hint": "La scapola guida il movimento."
   },
   "cuban": {
    "name": "Cuban rotation con manubri",
    "hint": "Leggero e controllato."
   },
   "ar": {
    "name": "Rotazione esterna della spalla con elastico",
    "hint": "Prima dell'allenamento, leggero. Gomito vicino al corpo."
   },
   "vbtrain": {
    "name": "Allenamento di pallavolo",
    "hint": "Spunta quando sei stato all'allenamento. Poi annota il dolore al ginocchio."
   },
   "rhythm": {
    "name": "Ritmo della rincorsa senza salto",
    "hint": "Destrorso: sinistra, poi destra-sinistra. L'ultimo doppio passo è il più veloce, le braccia si portano ampie all'indietro. I mancini invertono."
   },
   "wallspike": {
    "name": "Schiacciate contro il muro (wall spikes)",
    "hint": "Colpisci la palla contro il pavimento davanti al muro, così rimbalza dal muro. Gomito alto, il polso si chiude sopra la palla. Allena la frustata del braccio e il topspin."
   },
   "armswing": {
    "name": "Frustata del braccio con elastico",
    "hint": "Fissa l'elastico dietro di te. Carica l'arco: gomito alto e indietro, poi frusta in avanti sopra la spalla."
   },
   "land2": {
    "name": "Allenamento di atterraggio bipodalico",
    "hint": "Da bassa altezza, ginocchia sopra le punte, atterraggio silenzioso."
   },
   "land1": {
    "name": "Atterraggio monopodalico con stop",
    "hint": "Tieni 2 sec, il ginocchio resta stabile."
   },
   "cmj": {
    "name": "Salto da fermo con swing delle braccia",
    "hint": "Massima altezza, atterraggio morbido, breve pausa tra i salti."
   },
   "boxj": {
    "name": "Box jump (box media)",
    "hint": "Atterra morbido, scendi invece di saltare giù."
   },
   "appr": {
    "name": "Rincorsa d'attacco con salto, senza palla",
    "hint": "Tre o quattro passi, braccia in swing. Pausa completa tra i salti."
   },
   "broad": {
    "name": "Salto in lungo da fermo",
    "hint": "Con swing delle braccia, atterraggio stabile."
   },
   "jsq": {
    "name": "Squat jump con carico leggero",
    "hint": "Esplosivo in alto, controllato in discesa."
   },
   "pogo": {
    "name": "Pogo-hop",
    "hint": "Contatti brevi e morbidi a terra, ginocchia quasi tese."
   },
   "tuck": {
    "name": "Tuck jump",
    "hint": "Ginocchia al petto, atterraggio morbido."
   },
   "sljump": {
    "name": "Salto monopodalico in avanti",
    "hint": "Blocca l'atterraggio in modo stabile."
   },
   "depth": {
    "name": "Drop jump",
    "hint": "Solo con ginocchio tranquillo: lasciati cadere dal box e salta subito in alto."
   },
   "bal": {
    "name": "Equilibrio monopodalico su superficie instabile",
    "hint": "Ginocchio morbido, sguardo avanti."
   },
   "plank": {
    "name": "Plank",
    "hint": "Il corpo resta in linea."
   },
   "sst": {
    "name": "Plank laterale",
    "hint": "Tieni il bacino alto."
   },
   "sp": {
    "name": "Plank laterale con sollevamento gamba",
    "hint": "Tieni il bacino alto."
   },
   "pal": {
    "name": "Pallof press",
    "hint": "Il core resiste alla rotazione."
   },
   "dead": {
    "name": "Dead bug",
    "hint": "La zona lombare resta a terra."
   },
   "hb": {
    "name": "Sollevamento gambe appeso",
    "hint": "Senza slancio, il bacino si arrotola."
   },
   "bird": {
    "name": "Bird dog",
    "hint": "Lento, bacino fermo."
   },
   "hollow": {
    "name": "Hollow hold",
    "hint": "La zona lombare resta a terra."
   },
   "wood": {
    "name": "Woodchopper al cavo",
    "hint": "Rotazione da anca e core."
   },
   "rt": {
    "name": "Russian twist con palla medica",
    "hint": "Petto aperto."
   },
   "ab": {
    "name": "Ab wheel o rollout",
    "hint": "Solo fino a dove la schiena resta dritta."
   },
   "sprint": {
    "name": "Sprint brevi 10 m",
    "hint": "Pausa completa, accelera in modo esplosivo."
   },
   "shuffle": {
    "name": "Passi laterali (shuffle)",
    "hint": "Resta basso, non incrociare i piedi."
   },
   "ladder": {
    "name": "Scaletta di coordinazione",
    "hint": "Contatti rapidi e silenziosi."
   },
   "react": {
    "name": "Partenza di reazione al segnale",
    "hint": "Il compagno dà il segnale, parti subito esplosivo."
   },
   "mob": {
    "name": "Mobilità: anca, caviglia, colonna toracica",
    "hint": "Anche e caviglie mobili permettono uno stacco più profondo e potente."
   },
   "r-sh2": {
    "name": "Spalla: rotazione esterna con elastico vicino al corpo",
    "hint": "Gomito vicino al corpo, lento."
   },
   "r-sh3": {
    "name": "Spalla: retrazione delle scapole",
    "hint": "Scapole unite e in basso."
   },
   "r-sh4": {
    "name": "Spalla: pull-apart con elastico",
    "hint": "Braccia tese, elastico leggero."
   },
   "r-an2": {
    "name": "Caviglia: calf raise bipodalico",
    "hint": "Lento su e giù."
   },
   "r-an4": {
    "name": "Caviglia: eversione e inversione con elastico",
    "hint": "Ruota il piede contro l'elastico."
   },
   "r-ru4": {
    "name": "Schiena: glute bridge",
    "hint": "In alto tieni 2 sec."
   },
   "r-hu1": {
    "name": "Anca: clamshell con elastico",
    "hint": "Il bacino resta stabile."
   },
   "r-hu3": {
    "name": "Anca: squeeze adduttori con palla",
    "hint": "Spingi la palla tra le ginocchia."
   },
   "r-hu5": {
    "name": "Anca: monster walk con elastico",
    "hint": "Cammina di lato, ginocchia verso l'esterno."
   },
   "r-fi1": {
    "name": "Mano: flessione ed estensione del polso",
    "hint": "Peso molto leggero."
   },
   "r-el1": {
    "name": "Gomito: estensione eccentrica del polso",
    "hint": "Scendi lentamente."
   },
   "s-cross": {
    "name": "Stretching spalla cross-body",
    "hint": "Porta il braccio trasversalmente davanti al petto, la spalla resta bassa. Prima il braccio di attacco."
   },
   "s-door": {
    "name": "Stretching petto nello stipite",
    "hint": "Avambraccio sullo stipite, gomito all'altezza della spalla, ruota lentamente il busto in avanti."
   },
   "s-door2": {
    "name": "Stretching petto nello stipite, due altezze",
    "hint": "Una volta con il gomito all'altezza della spalla, una volta un po' più in alto."
   },
   "s-lat": {
    "name": "Stretching dorsali in posizione del bambino",
    "hint": "Porta entrambe le braccia in avanti e le mani verso un lato, finché il fianco tira."
   },
   "s-latpost": {
    "name": "Stretching dorsali al palo",
    "hint": "Una mano sul palo, spingi i glutei indietro e lascia cedere il fianco."
   },
   "s-tri": {
    "name": "Stretching tricipite sopra la testa",
    "hint": "Il gomito punta al soffitto, con l'altra mano tira dolcemente indietro."
   },
   "s-forearm": {
    "name": "Stretching avambraccio e polso",
    "hint": "Tendi il braccio e tira dolcemente indietro le dita."
   },
   "s-book": {
    "name": "Open book",
    "hint": "Posizione laterale, ginocchia sovrapposte, apri ampiamente il braccio superiore. Lo sguardo segue la mano."
   },
   "s-thread": {
    "name": "Thread the needle",
    "hint": "In quadrupedia, fai passare un braccio sotto il corpo."
   },
   "s-hipflex": {
    "name": "Flessori dell'anca in semi-inginocchio",
    "hint": "Contrai i glutei e spingi il bacino in avanti. Niente iperlordosi."
   },
   "s-calf": {
    "name": "Stretching polpaccio al muro",
    "hint": "Prima con il ginocchio posteriore disteso, poi leggermente flesso."
   },
   "s-calf2": {
    "name": "Polpacci tesi e flessi",
    "hint": "Il tallone resta a terra."
   },
   "s-neck": {
    "name": "Stretching collo laterale",
    "hint": "Orecchio verso la spalla, l'altra spalla resta rilassata."
   },
   "s-kid": {
    "name": "Posizione del bambino",
    "hint": "Glutei verso i talloni, respira calmo nella schiena. Con dolore al ginocchio, metti un cuscino tra polpacci e cosce."
   },
   "s-ninety": {
    "name": "Rotazione anca 90/90",
    "hint": "Entrambe le ginocchia flesse a 90°, inclina lentamente verso l'altro lato."
   },
   "s-frog": {
    "name": "Adduttori in posizione della rana",
    "hint": "In quadrupedia, ginocchia divaricate, glutei lentamente indietro."
   },
   "s-butterfly": {
    "name": "Adduttori da seduto",
    "hint": "Piante dei piedi unite, lascia scendere le ginocchia."
   },
   "s-ham": {
    "name": "Femorali sdraiato con elastico",
    "hint": "Supino, elastico attorno al piede, tira la gamba verso l'alto."
   },
   "s-fig4": {
    "name": "Stretching glutei figura 4",
    "hint": "Appoggia la caviglia sull'altro ginocchio e tira la gamba inferiore verso il petto."
   },
   "s-quad": {
    "name": "Quadricipiti in piedi",
    "hint": "Solo fino a che il ginocchio non tira. Con dolore, salta l'esercizio."
   },
   "s-wall": {
    "name": "Gambe appoggiate al muro",
    "hint": "Supino, le gambe appoggiate al muro. Respira calmo."
   },
   "s-side": {
    "name": "Stretching laterale del tronco",
    "hint": "Un braccio si tende sopra la testa verso il lato."
   },
   "s-catcow": {
    "name": "Gatto e mucca",
    "hint": "Lento, arrotondato e incavato, al ritmo del respiro."
   },
   "s-sphinx": {
    "name": "Sfinge",
    "hint": "Appoggiati sugli avambracci, spalle lontane dalle orecchie."
   },
   "s-pigeon": {
    "name": "Piccione",
    "hint": "Se tira il ginocchio, meglio la figura 4 sdraiato."
   },
   "s-squat": {
    "name": "Mantenere lo squat profondo",
    "hint": "Talloni a terra. Solo tanto in basso quanto il ginocchio resta tranquillo."
   },
   "s-ankle": {
    "name": "Caviglia: ginocchio al muro",
    "hint": "Piede a un palmo dal muro, il tallone resta a terra."
   },
   "s-twist": {
    "name": "Rotazione del tronco sdraiato",
    "hint": "Le ginocchia cadono di lato, entrambe le spalle restano a terra."
   },
   "s-tsp": {
    "name": "Colonna toracica sul rullo",
    "hint": "Rullo trasversale sotto la schiena alta, mani dietro la testa. Niente iperlordosi."
   }
  },
  "cats": {
   "kraft": "Forza",
   "schlag": "Attacco e spalla",
   "technik": "Tecnica di pallavolo",
   "sprung": "Salto e atterraggio",
   "knie": "Ginocchio",
   "rumpf": "Core",
   "speed": "Velocità e mobilità",
   "dehnen": "Stretching",
   "reha": "Riabilitazione",
   "eigen": "Personali"
  },
  "gl": {
   "schlag": "Attacco",
   "knie": "Ginocchio",
   "sprung": "Salto"
  },
  "kph": [
   {
    "name": "Calmare",
    "when": "ca. settimana 1–3",
    "goal": "Calmare il tendine e rendere stabili anca e polpacci. Gli esercizi isometrici di tenuta riducono il dolore e sono ben tollerati.",
    "next": "Prosegui quando l'isometria riesce con al massimo 2 su 10 di dolore e il ginocchio la mattina dopo non sta peggio (almeno 1–2 settimane).",
    "items": {
     "iso": {
      "name": "Isometria: squat spagnolo o leg extension",
      "hint": "Ginocchio flesso a circa 60°, circa 70% di sforzo, 2 min di pausa. Nei giorni di pallavolo, 30–60 min prima dell'allenamento."
     },
     "gb": {
      "name": "Glute bridge",
      "hint": "Lento, in alto tieni 2 sec. Un'anca forte toglie carico al ginocchio."
     },
     "cs": {
      "name": "Calf raise bipodalico, lento",
      "hint": "3 sec su, 3 sec giù."
     },
     "bike": {
      "name": "Bici leggera o camminata",
      "hint": "Resistenza minima. Mantiene il tendine irrorato."
     }
    }
   },
   {
    "name": "Forza",
    "when": "ca. settimana 3–8",
    "goal": "Rendere il tendine più resistente con lavoro di forza lento e pesante. Pesante 3 giorni a settimana, negli altri giorni isometria e anca.",
    "next": "Prosegui quando riesci con la leg press a un carico nettamente superiore a quello iniziale, con al massimo 3 su 10 di dolore, e il ginocchio la mattina dopo è tranquillo.",
    "items": {
     "iso": {
      "name": "Isometria come riscaldamento",
      "hint": "Squat spagnolo o leg extension, ginocchio a circa 60°, circa 70% di sforzo."
     },
     "bp": {
      "name": "Leg press lenta e pesante",
      "hint": "Tempo 3 sec in discesa, 1 sec di pausa, 3 sec in salita, fino a circa 90°. Aumenta il carico finché il dolore resta al massimo tra 3 e 4."
     },
     "ext": {
      "name": "Leg extension lenta",
      "hint": "3 sec su, 3 sec giù. Con dolore riduci l'escursione."
     },
     "cs1": {
      "name": "Calf raise monopodalico",
      "hint": "Escursione completa, lento."
     },
     "gb": {
      "name": "Glute bridge",
      "hint": "Lento, in alto tieni 2 sec."
     }
    }
   },
   {
    "name": "Molla",
    "when": "ca. settimana 8–14",
    "goal": "Riallenare il tendine a fare da molla: forza monopodalica e poi brevi forme di salto, con cautela.",
    "next": "Prosegui quando pogo-hop e corda riescono con al massimo 2 su 10 di dolore e lo squat monopodalico è pulito e poco doloroso.",
    "items": {
     "iso": {
      "name": "Isometria prima dell'allenamento",
      "hint": "Mantiene il tendine tranquillo e riscaldato."
     },
     "ss": {
      "name": "Squat monopodalico sulla pedana inclinata",
      "hint": "Tempo 3-0-3, solo fino a dove si scende senza dolore."
     },
     "bp": {
      "name": "Leg press pesante",
      "hint": "Continua ad aumentare fino a circa 90°."
     },
     "pogo": {
      "name": "Pogo-hop",
      "hint": "Contatti brevi e morbidi a terra. Nella prima settimana solo metà quantità."
     },
     "rope": {
      "name": "Salto con la corda",
      "hint": "Rilassato e basso. Con dolore smetti subito."
     }
    }
   },
   {
    "name": "Giocare",
    "when": "da ca. settimana 14",
    "goal": "Aumentare gradualmente i salti nella pallavolo e mantenere la forza nel tempo.",
    "next": "Resti in questa fase: forza 2 volte a settimana, isometria come riscaldamento.",
    "items": {
     "iso": {
      "name": "Isometria prima dell'allenamento",
      "hint": "Prima di pallavolo e giorni di salto."
     },
     "vb": {
      "name": "Aumentare gli attacchi in allenamento",
      "hint": "Le prime 2 settimane solo il 50–70% degli attacchi. Poi ogni settimana il 10–20% in più, finché il ginocchio la mattina dopo resta tranquillo."
     },
     "bp": {
      "name": "Leg press o squat pesante",
      "hint": "Controllato, non esplosivo. Fino a circa 90°."
     },
     "ss": {
      "name": "Squat monopodalico",
      "hint": "Profondità senza dolore."
     },
     "box": {
      "name": "Atterraggi e box jump",
      "hint": "Prima l'atterraggio morbido, poi il salto. Niente box alti."
     }
    }
   }
  ],
  "t0": {
   "vb": {
    "name": "Pallavolo e prehab",
    "note": "La pallavolo è il tuo allenamento di salto. Oggi non caricare extra le gambe, così salti freschi. L'isometria del ginocchio 30–60 minuti prima attenua il dolore al tendine."
   },
   "ober": {
    "name": "Attacco: forza e rotazione",
    "note": "Carichi pesanti con tecnica pulita. Il gran dorsale porta il braccio di attacco, la rotazione viene da anca e core."
   },
   "bein": {
    "name": "Ginocchio: gambe pesanti e lente",
    "note": "Giorno principale per il ginocchio. L'allenamento lento e pesante rende resistente il tendine rotuleo ed è la base per salti più alti."
   },
   "power": {
    "name": "Attacco: potenza e spalla",
    "note": "Velocità prima del peso. Lanci e tirate al cavo imitano la schiacciata, gli esercizi leggeri per la spalla proteggono il braccio di attacco."
   },
   "sprung": {
    "name": "Salto: anca e catena posteriore",
    "note": "Glutei e femorali forniscono la forza per lo stacco e alleggeriscono il ginocchio. I salti si sbloccano con la tua fase del ginocchio."
   },
   "ganz": {
    "name": "Total body compatto",
    "note": "Per settimane con poco tempo: tutti e tre gli obiettivi in una sessione."
   },
   "rest": {
    "name": "Riposo e mobilità",
    "note": "Tendini e muscoli si rafforzano durante il riposo. Muoviti rilassato, non forzare nulla."
   }
  },
  "habits": {
   "prot": {
    "name": "Proteine a ogni pasto",
    "hint": "Un palmo di carne, pesce, uova, skyr, quark o legumi"
   },
   "veg": {
    "name": "Due manciate di verdura",
    "hint": "A pranzo e a cena una porzione ciascuno"
   },
   "fruit": {
    "name": "Frutta o frutti di bosco",
    "hint": "La vitamina C aiuta la formazione di collagene nei tendini"
   },
   "carb": {
    "name": "Carboidrati prima dell'allenamento",
    "hint": "2–3 ore prima, per esempio pasta"
   },
   "post": {
    "name": "Proteine dopo l'allenamento",
    "hint": "Entro 2 ore, 25–40 g"
   },
   "nosoda": {
    "name": "Niente bibite gassate",
    "hint": "Acqua, acqua con succo diluito, tè non zuccherato"
   },
   "sleep": {
    "name": "8 ore di sonno",
    "hint": "Durante il sonno si rigenerano tendini e forza di salto"
   }
  },
  "snacks": [
   "Skyr 150 g",
   "3 uova",
   "Proteine in shake",
   "Quark magro 250 g",
   "Pollo 150 g",
   "Tonno, 1 scatoletta",
   "Fiocchi di latte 200 g",
   "Latte 500 ml"
  ],
  "know": [
   {
    "title": "Il tuo piatto",
    "text": "Nei giorni di allenamento: un terzo carboidrati (pasta, riso, patate), un terzo proteine, un terzo verdura. Nei giorni di riposo un po' meno pasta e più verdura."
   },
   {
    "title": "Proteine",
    "text": "Circa 1,6–2 g per kg di peso corporeo al giorno, divisi in 4 pasti da 25–40 g ciascuno. Costruisce muscoli e aiuta il tendine."
   },
   {
    "title": "Prima dell'allenamento",
    "text": "2–3 ore prima un pasto ricco di carboidrati e povero di grassi, per esempio spaghetti con sugo di pomodoro e pollo. 30–60 minuti prima basta una banana."
   },
   {
    "title": "Dopo l'allenamento",
    "text": "Entro 1–2 ore proteine più carboidrati: uno shake con banana, skyr con fiocchi d'avena o una pasta con pollo."
   },
   {
    "title": "Tendine e ginocchio",
    "text": "I primi studi mostrano che 10–15 g di gelatina o collagene con un po' di vitamina C, circa un'ora prima dell'allenamento per il tendine, possono favorire la formazione di collagene. Le prove sono ancora scarse, l'allenamento di forza stesso è l'effetto più forte. Mangia abbastanza: la carenza di energia rallenta la guarigione."
   },
   {
    "title": "Pasta furba",
    "text": "Cuoci al dente, 80–125 g crudi a porzione, meglio integrale o a metà. Abbina sempre a proteine e verdura. La pasta la sera va benissimo."
   },
   {
    "title": "Bere",
    "text": "Circa 2,5–3 litri al giorno, più mezzo litro per ogni ora di allenamento. Urina giallo chiaro significa: va bene."
   },
   {
    "title": "Sonno",
    "text": "8–9 ore. Ormone della crescita e riparazione dei tendini lavorano di notte. Dormire poco costa forza di salto e tempi di reazione."
   }
  ],
  "recipes": {
   "chick": {
    "t": "Pasta al limone con pollo e broccoli",
    "ing": [
     "Penne integrali",
     "Petto di pollo",
     "Broccoli",
     "Aglio",
     "Olio d'oliva",
     "Parmigiano",
     "Limone bio",
     "Peperoncino in scaglie",
     "Sale, pepe"
    ],
    "steps": [
     "Metti sul fuoco l'acqua per la pasta e salala bene. Taglia il pollo a strisce, salalo e pepalo.",
     "Cuoci le penne. 4 minuti prima della fine aggiungi le cimette di broccolo nell'acqua.",
     "Rosola il pollo nell'olio per 5–6 minuti fino a dorarlo, aggiungi aglio e peperoncino per 1 minuto.",
     "Prelevane una tazza di acqua di cottura, scola pasta e broccoli e mettili in padella.",
     "Aggiungi scorza di limone grattugiata, 2 cucchiai di succo di limone, parmigiano e un goccio di acqua di cottura: manteca finché tutto diventa cremoso e lucido."
    ],
    "tip": "L'acqua di cottura ricca di amido rende il sugo cremoso, senza panna."
   },
   "bolo": {
    "t": "Bolognese di lenticchie",
    "ing": [
     "Spaghetti",
     "Carne macinata di manzo magra",
     "Lenticchie rosse",
     "Cipolla",
     "Carota",
     "Aglio",
     "Concentrato di pomodoro",
     "Passata di pomodoro",
     "Olio d'oliva",
     "Origano",
     "Sale, pepe, basilico"
    ],
    "steps": [
     "Trita finemente cipolla, carota e aglio.",
     "Rosola la carne macinata nell'olio fino a sbriciolarla, aggiungi le verdure e falle insaporire per 3 minuti.",
     "Fai tostare brevemente il concentrato, poi aggiungi passata, lenticchie, origano e 250 ml di acqua.",
     "Lascia sobbollire piano per 20 minuti, finché le lenticchie sono morbide. Assaggia e aggiusta.",
     "Cuoci gli spaghetti al dente e servili con il sugo e basilico fresco."
    ],
    "tip": "Le lenticchie addensano il sugo, apportano fibre e rendono la carne più abbondante. Si conserva 4 giorni in frigorifero."
   },
   "salmon": {
    "t": "Pasta al salmone e spinaci con limone",
    "ing": [
     "Tagliatelle",
     "Filetto di salmone senza pelle",
     "Spinacino baby",
     "Formaggio fresco light",
     "Aglio",
     "Limone bio",
     "Aneto, sale, pepe"
    ],
    "steps": [
     "Cuoci le tagliatelle. Taglia il salmone a cubetti e salalo.",
     "Rosola il salmone in padella antiaderente per 3 minuti, poi toglilo.",
     "Fai appassire brevemente l'aglio, sciogli il formaggio fresco con 100 ml di acqua di cottura fino a ottenere una crema liscia.",
     "Fai appassire gli spinaci, aggiungi scorza e succo di limone.",
     "Unisci pasta e salmone, servi con aneto e pepe."
    ],
    "tip": "Il salmone apporta acidi grassi omega-3, che possono attenuare i processi infiammatori."
   },
   "tuna": {
    "t": "Pasta al tonno in 15 minuti",
    "ing": [
     "Spaghetti",
     "Tonno al naturale",
     "Pomodori a pezzi",
     "Capperi",
     "Olive nere",
     "Aglio",
     "Olio d'oliva",
     "Prezzemolo"
    ],
    "steps": [
     "Cuoci gli spaghetti.",
     "Fai appassire l'aglio nell'olio, aggiungi pomodori, capperi e olive e cuoci a fuoco lento per 8 minuti.",
     "Scola il tonno, sfilacciandolo grossolanamente, incorporalo e scaldalo solo.",
     "Metti la pasta con un po' di acqua di cottura nel sugo, spolvera con prezzemolo."
    ],
    "tip": "Il tonno in scatola è una delle fonti proteiche più economiche. Tieni sempre qualche scatoletta in dispensa."
   },
   "fagioli": {
    "t": "Pasta e fagioli",
    "ing": [
     "Ditalini",
     "Fagioli bianchi",
     "Cipolla",
     "Carote",
     "Sedano",
     "Aglio",
     "Pomodori a pezzi",
     "Brodo vegetale",
     "Olio d'oliva",
     "Rosmarino",
     "Parmigiano"
    ],
    "steps": [
     "Taglia cipolla, carote e sedano a dadini piccoli e falli appassire nell'olio per 5 minuti.",
     "Aggiungi aglio e rosmarino per un attimo, poi pomodori e brodo.",
     "Sciacqua i fagioli e aggiungili, schiacciandone grossolanamente metà prima.",
     "Cuoci la pasta direttamente nella pentola per 10 minuti, se serve aggiungi acqua.",
     "Servi con parmigiano e un filo di olio d'oliva."
    ],
    "tip": "Zuppa all'italiana: scalda, sazia a lungo e il giorno dopo è ancora più buona."
   },
   "mac": {
    "t": "Mac and cheese proteico",
    "ing": [
     "Maccheroni",
     "Broccoli",
     "Fiocchi di latte",
     "Formaggio di montagna grattugiato",
     "Latte parzialmente scremato (1,5 %)",
     "Senape",
     "Paprica in polvere",
     "Noce moscata, sale, pepe"
    ],
    "steps": [
     "Cuoci i maccheroni, 4 minuti prima della fine aggiungi i broccoli.",
     "Frulla finemente fiocchi di latte, latte e senape fino a ottenere una crema liscia.",
     "Scalda dolcemente la crema in pentola e fai sciogliere il formaggio. Non far bollire.",
     "Aggiusta con noce moscata, sale e pepe, incorpora pasta e broccoli.",
     "Spolvera con paprica."
    ],
    "tip": "La crema di fiocchi di latte frullati sostituisce la panna e raddoppia le proteine."
   },
   "pesto": {
    "t": "Pasta al pesto di piselli con pollo",
    "ing": [
     "Fusilli",
     "Piselli surgelati",
     "Petto di pollo",
     "Basilico",
     "Parmigiano",
     "Pinoli",
     "Olio d'oliva",
     "Aglio",
     "Limone"
    ],
    "steps": [
     "Tosta i pinoli senza grassi. Cuoci i fusilli, 3 minuti prima della fine aggiungi i piselli.",
     "Rosola il pollo a strisce.",
     "Frulla due terzi dei piselli con basilico, parmigiano, pinoli, aglio, olio, succo di limone e 4 cucchiai di acqua di cottura.",
     "Mescola pasta, piselli rimasti, pesto e pollo."
    ],
    "tip": "Versione vegetariana: sostituisci il pollo con una scatola di fagioli bianchi."
   },
   "shrimp": {
    "t": "Linguine con gamberi e zucchine",
    "ing": [
     "Linguine",
     "Gamberetti surgelati (scongelati)",
     "Zucchine",
     "Pomodorini",
     "Aglio",
     "Peperoncino in scaglie",
     "Olio d'oliva",
     "Limone",
     "Prezzemolo"
    ],
    "steps": [
     "Cuoci le linguine. Taglia le zucchine a mezzelune, dividi a metà i pomodorini.",
     "Fai saltare le zucchine nell'olio a fuoco vivo per 4 minuti.",
     "Aggiungi gamberi, aglio e peperoncino, cuoci 2–3 minuti finché sono rosa.",
     "Fai saltare brevemente i pomodorini, unisci la pasta con un po' di acqua di cottura.",
     "Aggiusta con succo di limone e prezzemolo."
    ],
    "tip": "I gamberi hanno tante proteine e pochissimo grasso. Non cuocerli troppo a lungo, altrimenti diventano gommosi."
   },
   "asia": {
    "t": "Padella di noodles con manzo e sesamo",
    "ing": [
     "Spaghetti integrali o noodles all'uovo",
     "Girello di manzo",
     "Peperone rosso",
     "Taccole",
     "Carota",
     "Salsa di soia",
     "Olio di sesamo",
     "Zenzero",
     "Aglio",
     "Cipollotti",
     "Lime",
     "Sesamo"
    ],
    "steps": [
     "Cuoci i noodles. Taglia il manzo a strisce sottili e le verdure a julienne.",
     "Rosola il manzo nell'olio di sesamo caldo a fuoco vivo per 2 minuti, poi toglilo.",
     "Fai saltare verdure, zenzero e aglio per 3 minuti mescolando.",
     "Aggiungi noodles, manzo, salsa di soia e succo di lime e salta bene.",
     "Cospargi con cipollotti e sesamo."
    ],
    "tip": "Il manzo apporta ferro e zinco, importanti per resistenza e rigenerazione."
   },
   "salad": {
    "t": "Insalata di pasta da meal prep con pollo e feta",
    "ing": [
     "Fusilli",
     "Petto di pollo",
     "Feta",
     "Cetriolo",
     "Pomodorini",
     "Peperone rosso",
     "Cipolla rossa",
     "Olio d'oliva",
     "Limone",
     "Senape",
     "Origano"
    ],
    "steps": [
     "Cuoci i fusilli e passali subito in acqua fredda.",
     "Condisci il pollo, rosolalo e taglialo a cubetti.",
     "Taglia finemente cetriolo, pomodori, peperone e cipolla.",
     "Mescola olio, succo di limone, senape, origano, sale e pepe in una vinaigrette.",
     "Unisci tutto, sbriciola la feta sopra e riempi 4 contenitori."
    ],
    "tip": "Si conserva 3–4 giorni. Perfetta per la palestra o la scuola."
   },
   "onepot": {
    "t": "Pasta al pomodoro in one-pot con pollo",
    "ing": [
     "Penne",
     "Petto di pollo",
     "Pomodori a pezzi",
     "Brodo vegetale",
     "Cipolla",
     "Aglio",
     "Spinacino baby",
     "Mozzarella light",
     "Olio d'oliva",
     "Origano"
    ],
    "steps": [
     "Taglia il pollo a cubetti e rosolalo nell'olio in una pentola capiente.",
     "Aggiungi cipolla e aglio, falli insaporire brevemente.",
     "Unisci pomodori, brodo, origano e le penne crude.",
     "Cuoci senza coperchio per 12–14 minuti, mescolando spesso, finché la pasta è al dente e il sugo si addensa.",
     "Incorpora gli spinaci, sbriciola la mozzarella sopra e falla sciogliere 2 minuti con il coperchio."
    ],
    "tip": "Una sola pentola, pochissimi piatti da lavare. L'amido della pasta lega il sugo."
   },
   "pre": {
    "t": "Spaghetti al pomodoro pre-partita",
    "ing": [
     "Spaghetti",
     "Petto di pollo",
     "Passata di pomodoro",
     "Olio d'oliva",
     "Aglio",
     "Parmigiano",
     "Basilico, sale"
    ],
    "steps": [
     "Cuoci gli spaghetti.",
     "Taglia il pollo a strisce sottili e rosolalo nell'olio.",
     "Fai insaporire brevemente l'aglio, aggiungi la passata e cuoci per 5 minuti.",
     "Servi con la pasta, basilico e poco parmigiano."
    ],
    "tip": "2–3 ore prima dell'allenamento o della partita: tanti carboidrati, pochi grassi e fibre. Così lo stomaco è vuoto quando salti e le riserve sono piene."
   },
   "oats": {
    "t": "Overnight oats allo skyr con frutti di bosco",
    "ing": [
     "Fiocchi d'avena",
     "Skyr",
     "Latte",
     "Frutti di bosco surgelati",
     "Semi di chia",
     "Miele"
    ],
    "steps": [
     "Mescola fiocchi d'avena, skyr, latte, chia e miele.",
     "Versa sopra i frutti di bosco surgelati.",
     "Metti in frigorifero per la notte. Al mattino mescola e mangia."
    ],
    "tip": "Prepara subito per 3 giorni: colazione in 30 secondi."
   },
   "wrap": {
    "t": "Wrap con uova strapazzate e spinaci",
    "ing": [
     "Uova",
     "Wrap integrale",
     "Spinacino baby",
     "Feta",
     "Pomodoro",
     "Pepe"
    ],
    "steps": [
     "Sbatti le uova e pepale.",
     "Fai appassire brevemente gli spinaci in padella, aggiungi le uova e lascia rapprendere lentamente.",
     "Scalda brevemente il wrap in padella.",
     "Metti le uova strapazzate, i dadini di pomodoro e la feta sopra, poi arrotola."
    ],
    "tip": "Le uova contengono tutti gli amminoacidi essenziali. Ideali dopo un allenamento del mattino."
   },
   "shake": {
    "t": "Shake di recupero con banana e cacao",
    "ing": [
     "Latte parzialmente scremato (1,5 %)",
     "Skyr",
     "Banana",
     "Fiocchi d'avena",
     "Cacao"
    ],
    "steps": [
     "Metti tutto nel frullatore.",
     "Frulla per 30 sec, fatto."
    ],
    "tip": "Subito dopo l'allenamento: proteine per i muscoli, carboidrati per riempire le riserve vuote."
   },
   "ofen": {
    "t": "Salmone al forno con patate dolci e dip allo yogurt",
    "ing": [
     "Filetto di salmone",
     "Patate dolci",
     "Broccoli",
     "Olio d'oliva",
     "Yogurt greco (2 %)",
     "Limone",
     "Aglio",
     "Paprica in polvere"
    ],
    "steps": [
     "Preriscalda il forno a 200 °C. Taglia le patate dolci a cubetti e mettile in teglia con olio e paprica.",
     "Cuoci per 20 minuti.",
     "Aggiungi broccoli e salmone, condisci il salmone con limone e sale, cuoci altri 12 minuti.",
     "Mescola lo yogurt con aglio, succo di limone e sale e servilo a parte."
    ],
    "tip": "Una teglia, poca fatica. Le patate dolci riempiono le riserve, il salmone apporta omega-3."
   }
  },
  "tags": {
   "alle": "Tutte",
   "fav": "Preferiti",
   "nudeln": "Pasta",
   "protein": "Ricco di proteine",
   "schnell": "Veloce",
   "pre": "Prima dell'allenamento",
   "post": "Dopo l'allenamento",
   "prep": "Meal prep",
   "veg": "Vegetariano",
   "frueh": "Colazione"
  }
 },
 "sets": {
  "je Bein": "per gamba",
  "je Seite": "per lato",
  "je Haltung": "per posizione",
  "je Höhe": "per altezza",
  "Sek.": "s",
  "Min.": "min",
  "Durchgang": "giro",
  "Schritte": "passi",
  "Training": "Allenamento"
 },
 "qty": {
  "Bund": "mazzo",
  "Bund+": "mazzi",
  "Dose": "lattina",
  "Dosen": "lattine",
  "EL": "cucchiaio",
  "EL+": "cucchiai",
  "TL": "cucchiaino",
  "TL+": "cucchiaini",
  "Prise": "pizzico",
  "Prisen": "pizzichi",
  "Zehe": "spicchio",
  "Zehen": "spicchi",
  "Zweig": "rametto",
  "Zweige": "rametti"
 },
 "days": {
  "DS": [
   "Lu",
   "Ma",
   "Me",
   "Gi",
   "Ve",
   "Sa",
   "Do"
  ],
  "DL": [
   "Lunedì",
   "Martedì",
   "Mercoledì",
   "Giovedì",
   "Venerdì",
   "Sabato",
   "Domenica"
  ],
  "MON": [
   "Gen",
   "Feb",
   "Mar",
   "Apr",
   "Mag",
   "Giu",
   "Lug",
   "Ago",
   "Set",
   "Ott",
   "Nov",
   "Dic"
  ]
 }
};
