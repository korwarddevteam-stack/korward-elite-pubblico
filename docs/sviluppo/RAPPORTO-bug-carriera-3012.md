# Rapporto · giro sulle altre aree della carriera (30/12)

Ramo claude/project-thread-q3samk, sopra e1740097 (base main 7.999.814). Numeri di giro e PO: dal treno (marcatori provvisori «bug carriera 30/12»).
Metodo: sonda settimana per settimana sugli handler veri (`__CPM_CAREER.step`), partendo dai salvataggi di prova in project-files/saves-test o da eroi creati; ogni difetto riprodotto prima di correggerlo, causa nel codice, rosso per tornare a prima.

## Difetti corretti

### A. Scadenza del contratto sbagliata al rientro e al riscatto dal prestito (src/18, passaggio di stagione)
- Regola PO 11/11 (giro 159 B4): la scadenza scritta è stagione + durata − 1.
- Riprodotto tre volte dal salvataggio del prestito al Lens (S2 W23), con i tre tipi di prestito:
  - semplice, rientro al Caen in S3: durata 1, «scade a fine stagione 4», ma il contratto scadeva a fine S3;
  - con opzione, opzione esercitata: durata 2, scadenza 5 invece di 4;
  - con obbligo, obbligo scattato: durata 2, scadenza 5 invece di 4.
- Effetto: la scheda Contratto e l'Agente dicevano una stagione in più, e il controllo «è l'ultimo anno» (`_scadeAg`, src/06) non lo riconosceva.
- Dopo la correzione: 3, 4 e 4. Rosso `window.__CPM_NO_GSCAD`.
- Non corretto: chi ha già un salvataggio con la scadenza sbagliata la tiene finché non firma di nuovo (nessuna migrazione).

### B. La Coppa delle Nazioni non entrava nel diario (src/18, fine torneo)
- Coppa vinta in S.1 (trofeo e finestra a fine torneo ci sono), nel diario niente. L'uscita dall'Europeo in S.2 invece c'era (giro 1780). Nel codice la fine della Coppa delle Nazioni scrive trofeo e memoria, ma non il diario.
- Ora c'è una riga per vittoria, finale persa o uscita nel girone. Rosso `window.__CPM_NO_GNCD`.
- Misura dopo: due carriere, «Coppa delle Nazioni VINTA! · Italia vince la finale con Francia, 2-2, poi i rigori.».
- Riprodotto una volta giocando; il resto della prova viene dal codice (nessun ramo scrive il diario).

### C. Obiettivo gol del primo anno da pro preso dalla Primavera (src/18, `_histPrima1480`)
- La regola (7.40.0) dice che alla prima stagione da pro l'obiettivo gol nasce da quello del club. Dal giro 1480 invece si prendeva la stagione migliore dello storico, Primavera compresa.
- Riprodotto due volte (salvataggio primavera-s1-w20 con due nomi): 13 e 15 gol in Primavera 2 → «Almeno 14 gol» e «Almeno 16 gol» da riserva in Lega B (stagione chiusa a 3 e 5).
- Ora contano solo le stagioni da pro: «Prima stagione da pro: almeno 10 gol». Rosso `window.__CPM_NO_GPRIM`.

## Aree battute senza difetti
- Squalifiche fra competizioni: la squalifica si sconta alla gara di club successiva, anche di coppa o d'Europa. È la regola scritta (giro 310, decisione PO 21/11). La Nazionale ne è esclusa.
- Rinnovi e clausole: nel gioco non ci sono clausole rescissorie. Se all'ultimo anno non si rinnova si resta svincolati nel club (S6→S7), ed è previsto.
- Retrocessione e promozione: Salento in Lega A S1 → retrocesso, Lega B S2 → promosso, Lega A S3; lega, coppa e diario coerenti.
- Dalla Primavera alla prima squadra: contratto da pro corretto (durata 2, scadenza 3 firmato in S2), presentazione al club, ruolo da riserva a rotazione.
- Trasferimento a metà coppa europea: guardiani cammini-950, europa-717, europa-725 verdi.
- Premi e record di fine stagione: record (gol, assist, OVR) e trofei coerenti con lo storico in tre carriere.

## Controlli (sul banco, build di questo ramo)
career-critical verde (compreso estate-2692 rosso atteso) · test:logic · save-compat · prestito-2383 · testi-1480 · testi-1963 · testi-1965 · pers-1388 · obiettivo-646 · cammini-950 · europa-717 · europa-725 · coppa-nazioni.
Non girati: gate completo e partita-vera (la partita non è stata toccata).

---

# Terzo giro (30/12, notte): salvataggi già sbagliati, coppa, cartellini, simulate, soldi, ritiro, slot

## D. Scadenza dopo il prestito, salvataggi già scritti (src/17, migrazione al caricamento)
- La correzione A vale per i prestiti che finiscono da ora in poi. Chi aveva già la data sbagliata la teneva.
- Ora si ripara al caricamento, ma solo quando il caso è certo, cioè quando valgono tutte queste condizioni:
  - nessun prestito in corso;
  - contratto valido con scadenza uguale a stagione + durata (una firma giusta dà sempre stagione + durata − 1, e il passaggio di stagione conserva la differenza);
  - nel diario c'è la riga di fine prestito di una stagione passata («Fine del prestito…» o «Resti…», settimana 38, giro 1924).
  Senza quella riga non si tocca niente.
- Misura: salvataggio prodotto col difetto (obbligo scattato al Lens, S3) → al caricamento durata 2, scadenza 4 (era 5). Stesso salvataggio senza la riga del diario → resta 5. Il salvataggio col prestito ancora in corso → invariato.
- Rosso `__CPM_NO_GSCAD`, lo stesso della correzione A.
- Guardiano nuovo `npm run scadenza-3012`: verde + rosso. Fixture `fixtures/scadenza-prestito-3012.json`, eroe «Marco Prova».

## E. Cartellini delle gare europee giocate (src/18, fine partita europea)
- Il ramo di fine gara europea esce prima del blocco dei cartellini. Un rosso o il 5° giallo presi DAL VIVO in Europa non contavano, mentre la stessa gara simulata li conta (giro 311, punto E).
- Riprodotto con `fine2464`, partendo da 4 gialli accumulati:
  - rosso in campionato: squalificato;
  - rosso nel girone europeo: niente;
  - 5° giallo in campionato: squalificato, conto a zero;
  - 5° giallo nel girone o nel turno a eliminazione: accumulo fermo a 4, niente squalifica.
- Ora valgono le regole del campionato: il rosso vale una giornata senza azzerare i gialli, 5 gialli valgono una giornata e il conto torna a zero. C'è l'avviso «in Europa».
- Rosso `__CPM_NO_GCARTEU`. Guardiano nuovo `npm run cartellini-europa-3012`: cinque casi, verde + rosso.

## Aree battute senza difetti
- **Rigori di coppa:** la serie in campo e l'esito in carriera usano lo stesso seme in tutte le competizioni a eliminazione (coppa, Europa, Europeo/Mondiale, Coppa delle Nazioni).
- **Supplementari:** nel gioco non esistono, il pari va subito ai rigori. Non toccato: se va cambiato, lo decide Antonio.
- **Simulate contro giocate:** gol, assist e presenze si contano allo stesso modo nel ramo europeo dal vivo e in quello simulato. La differenza era solo nei cartellini (E). Il tasto «Simula» dentro la partita usa sempre il percorso della carriera.
- **Soldi:** in due stagioni il saldo cresce ogni settimana di stipendio + sponsor − 10% del procuratore (9.360 su 10.400). Un −150.000 in una sola corsa era l'«auto sportiva» dell'impulso settimanale, scelta dal robot: non è un difetto. Gli sponsor dell'eroe non scadono e nessun testo promette una durata: è previsto.
- **Ritiro e nuova carriera:**
  - «Inizia la carriera di tuo figlio» e «Nuova Partita+» usano lo slot del padre, come da scelta del giro 850;
  - «Nuova carriera» azzera la ripresa della partita;
  - la ripresa e il risultato in sospeso sono legati a nome e stagione, quindi due slot non se li scambiano.
- **Sostituzioni dell'eroe:** i minuti sono giusti per cambio, panchina ed espulsione in una scena.

## Visto nel codice, non riprodotto, non corretto
- Se l'eroe viene espulso nel resto di partita simulato con «Simula» a metà gara (giro 215, `_continua215` in src/15), i minuti registrati restano 90. Il minuto dell'espulsione non viene salvato.
- Effetti: fatica e rischio d'infortunio da partita intera, e 90' nello storico.
- Non riprodotto: serve un'espulsione dentro il resto simulato, che non so provocare dal banco.

## Controlli (build di questo ramo)
- Verdi: career-critical (compreso il rosso atteso di estate-2692), test:logic, save-compat, prestito-2383, europa-717, europa-725, testi-1965, scadenza-3012 e cartellini-europa-3012 (verde + rosso).
- `tripath-chokepoint-test.mjs` è rosso anche su questa base senza le mie modifiche («PATH NON TROVATO: doAdvanceWeek»): il controllo va aggiornato.
- Non girati: gate completo e partita-vera.
