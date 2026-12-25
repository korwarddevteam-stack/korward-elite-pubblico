# Giri 2549-2558 · PO-2776-2785 — via le informazioni ridondanti, inutili e fuori contesto

Richiesta (25/12): «le schermate del gioco, sia 2D, 3D, schermate grafiche, bisogna evitare informazioni ridondanti, inutili e fuori contesto.»

Regola: ogni dato sta una volta sola, dove serve a decidere. Nessuna funzione tolta. Ogni giro ha il suo rosso `__CPM_NO_G<n>`.

| Giro | Schermata | Cosa e' cambiato |
|---|---|---|
| 2549 | Testata di Club, Profilo, Nazionale | niente stemma, club, lega e posto: sono gia' nella schermata (o non c'entrano). Home e Stagione come prima |
| 2550 | Club | fiducia e popolarita' solo in Home; numeri interi; obiettivo scritto una volta; obiettivi del club e traguardi personali separati |
| 2551 | Profilo | si apre con la figurina; tre numeri di stagione + valore; Record di carriera senza doppi |
| 2552 | Nazionale | prossima gara di qualificazione una volta, col suo tasto |
| 2553 | Calendario e Coppe | tabellone raccolto; durante le qualificazioni niente «Fase a gironi · 0/3»; Primavera senza date del calendario vecchio |
| 2554 | Pre-partita | il punto debole del piano del mister non e' ripetuto fra i consigli; «Ex squadra» solo se manca la riga che lo spiega |
| 2555 | Bilancio di stagione | «5/18» diventa «su 18 squadre»; qualificazione europea detta una volta; film della stagione senza infortuni dei compagni; «sett. 12» invece di «W12» |
| 2556 | Dopo partita, chimica, girone di coppa | migliore in campo solo nella testata del risultato; minuto una volta nei momenti chiave; niente «cresce vincendo» a chimica 100 |
| 2557 | Settimana di apertura | titolo su una riga; il testo del passo non ripete icona e nome del passo |
| 2558 | Formazioni | tolta la riga «A VS B» (stemmi e nomi stanno nella fascia di ogni formazione); lo spazio va ai campetti. Corretto il nome della lega dopo una promozione: diceva quella vecchia |

Difetto trovato e corretto nel 2558: in campionato la testata delle formazioni prendeva la lega dai dati della squadra di casa
(«Ligue Nationale 2») e non da quella del giocatore («Ligue Nationale»), come fa il pre-partita.

## Controlli
- Nuovi: `ridondanze-2549` (Club, Profilo, Nazionale, Coppe, Primavera) e `ridondanze-2554` (bilancio, apertura, pre-partita, formazioni,
  dopo partita), verde + rosso, 384x758, testo normale e 130% (il dopo partita solo a testo normale).
- Adeguati alla nuova disposizione: stat-1385, profilo-1293, bug-ovunque, club-337, stagione-1389, gradini-1384, grafica-v2, contrasto-517.
- Esiti dei guardiani: oltre 60 script rifatti fra cui career-critical, griglia-mobile, grafica-v2, design-system, save-compat, testo-2256, breve-2238, fine-2007, bilancio-2521: verdi
- Rosso gia' sulla base 7.999.712, non toccato: prepartita-naz-1120 (la partita della Nazionale non si apre: «non giudicato»);
  rassegna-224 (scenario fisso FC Koln-FC Altmuhl, 10/12 anche sulla base).

## Fuori da questo lavoro
Home, Agente, Ufficio e telecronaca in partita sono di altri lavori: i rilievi sono stati passati a chi li segue.
Non provato: schermate larghe da computer riviste a occhio (coperte solo dai guardiani di sempre).
