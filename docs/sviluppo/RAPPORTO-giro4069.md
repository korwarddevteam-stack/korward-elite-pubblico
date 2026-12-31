# Giro 4069 / PO-4296: la freccia Indietro del telefono ha sempre un effetto

Richiesta di Antonio, 31/12 21:36: «Deve essere sempre possibile tornare indietro con il tasto freccia indietro del cellulare, altrimenti il player viene bloccato e costretto a fare entra in campo. Questo accorgimento è necessario in tutte le schermate.»

## Causa
- La foto è la schermata «Analisi pre-partita» (aperta da «Studia l'avversario»), non la pre-partita vecchia: il suo unico tasto diceva «Entra in campo» ma tornava alla pre-partita.
- Con la partita aperta la carriera rispondeva «stay»: nell'analisi, nell'ingresso, in pausa, nei provini, nelle offerte e davanti a una scelta la freccia mostrava solo un avviso.
- Sul titolo di chi non ha ancora una carriera la freccia non portava all'uscita.

## Cosa fa ora
| Dove | Indietro |
|---|---|
| Analisi, formazioni | pre-partita |
| Pre-partita | Home della carriera, la gara resta da giocare |
| Ingresso in campo | domanda «Vuoi uscire dalla partita?» |
| In gioco | pausa, poi domanda; un altro Indietro fa riprendere |
| «Esci» in partita (dal 3' all'89') | menu; «Continua» riporta in campo allo stesso punto |
| «Esci» prima del 3' | Home della carriera, la gara si rigioca |
| «Esci» durante i rigori finali | la gara si chiude col suo risultato, non si rigioca (giro 4070) |
| Fine partita | chiude i dettagli, poi carriera |
| Provini, offerte dei club | domanda; dalla Home «Riprendi i provini» / «Torna alle offerte dei club» |
| Scelta obbligata | domanda; nessuna risposta viene data al posto del giocatore |
| Titolo senza carriera | avviso, poi esce |

Codice: src/15 (`__CPM_BACK_MATCH`), src/17 (tasto di ripresa), src/18 (`_alMenu4069`), src/19 (`_domanda4069`, `_esce4069`). Rosso `__CPM_NO_G4069`. Unita la punta 0f42f8d7 (freccia visibile nell'analisi, giro 4043).

## Controlli
- `indietro-4069` verde (browser e modalità app `cpm-app-twa`) e rosso.
- Aggiornati perché ora si apre la domanda al posto dell'avviso: `indietro-1570`, `twa-120`, `sugg-1574`. Verdi e rossi a posto.
- Verdi: indietro-2797, saltato-indietro-3798, scambio-indietro-2742, menu-salva-3012, provini-915, analisi-217, lingua-3410, design-system.
- `ripresa-55` è rosso anche su 04287eff (7.999.842): la partita dell'Europeo non si apre nella sonda. Non viene da qui.

## Limiti
- Provato su Chromium con `page.goBack` e con la modalità app attivata nella pagina, non su un telefono vero con l'app di Google Play.
- Non girati: gate, catena completa.

## Giro 4070 / PO-4297: uscire dai rigori finali
- Al fischio il risultato è già deciso (stesso seme della carriera) e scritto in `cpm-pending-mr`; la serie è solo da vedere, nessun tiro lo sceglie il giocatore. Chiudere l'app lo salvava, «Esci» invece lasciava la gara da rigiocare.
- Ora «Esci» registra quel risultato. Mentre la domanda è aperta i tiri aspettano; con «Resta» il rigore in corso si rivede da capo.
- Riprendere la serie a metà non serve: l'esito non può cambiare.
- Prova: parte `rigori` di `indietro-4069`; rosso `__CPM_NO_G4070` (`CPM_ROSSO=1 CPM_PARTI=rigori`).
