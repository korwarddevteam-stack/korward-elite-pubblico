# Rapporto · caccia ai difetti della carriera (29/12)

Base: main 7.999.814 (6cdd0b6b). Numeri di giro e PO: da assegnare dal treno (marcatori provvisori «bug carriera 29/12»).
Voce nuova: due difetti di carriera trovati con carriere lunghe giocate dal robot (`carriere-intere-1245.mjs` + sonda settimana per settimana).

## 1. Europeo/Mondiale da svincolato
- Sintomo: un giocatore senza club riceve la convocazione e presenze in Nazionale all'Europeo/Mondiale (veterano svincolato per 6 stagioni: presenze 13 → 29). Riprodotto 4 volte (sonde c S2, b S4, d S4, profilo «veterano»).
- Causa: in src/18 il controllo `_sv1052` (regola PO-155 «da svincolato niente Nazionale») escludeva solo la Coppa delle Nazioni, non il ramo Europeo/Mondiale.
- Correzione: lo stesso controllo anche sul ramo Europeo/Mondiale. Rosso `window.__CPM_NO_GEMSV` = come prima.
- Misura dopo: nessuna presenza da svincolato nelle sonde c2 e b2.

## 2. L'infortunio dell'eroe non guarisce d'estate
- Sintomo: infortunato a fine stagione con 2 settimane di stop, alla settimana 1 della stagione nuova ne ha ancora 2 e salta le prime partite. Riprodotto 2 volte (sonde d S3W1, s1 S3W1).
- Causa: al passaggio di stagione i compagni hanno «l'estate vale 8 settimane di recupero» (giro 914, src/07), l'eroe no.
- Correzione: `estateInfortunio(p)` in src/17 (8 settimane tolte allo stop, penalità del rientro azzerata), chiamata nei due passaggi di stagione di src/18 (`doStartNewSeason` e `onProChoose`). Rosso `window.__CPM_NO_GESTATE` = come prima.
- Nota: nessuna decisione del PO trovata su questo punto; la regola è allineata a quella dei compagni. Se era voluto, il rosso la spegne.
- Misura dopo: sonde d2 e s12, alla S3W1 infortunio guarito.

## Controlli girati (sul banco, build di questo ramo)
test:logic verde · save-compat 15/0 · career-critical verde (estate-2692 rosso atteso rifatto da solo: 4 rossi → OK) · nazionale-155 · infortunio-263 · svincolato-264 · mondiale-706 · estate-723 verdi.
Non girati: gate completo e partita-vera (nessuna modifica al motore o alla partita).

## Visti ma non toccati
- Rinnovo non completato da svincolato veterano: il club rifiuta il rinnovo (scelta di progetto, il robot non cerca club).
- PARTITA-SALTATA S2W8 nei profili «piccolo» e «fondo» di carriere-intere: non indagato, da riprendere.

## Seguito (30/12, richiesta del coordinatore dal collaudo 814)

### 3. Possesso dei primi minuti fuori misura
- Sintomo: «13% · 87% al 9'» (collaudo 814), «3% · 97% al 5'» (test critico 24/12).
- Causa: `tabellino()` in src/14 usa la quota dei passaggi con la partenza 50/50 del giro 2249 solo da 40 passate in su; prima valeva il possesso a tempo puro. Riprodotto in 60 partite del motore (al 5' da 8% a 100%, 26 su 60 fuori 30-70; al 9' da 15% a 88%, 13 su 60).
- Correzione: anche sotto le 40 passate si usa la quota dei passaggi con la partenza 50/50. Al 5' ora 39-65, al 9' 38-66, nessuna fuori 30-70; dal 25' i numeri sono identici a prima, il possesso finale non cambia. L'esito non legge questo numero (il ritmo interno usa `possession`, tenuto fra 20 e 80). Rosso `window.__CPM_NO_GPOSS`.
- Guardiano nuovo `npm run possesso-inizio` (senza browser, ~10 s, verde + rosso), nella riga di src/14 della mappa.
- Il 27% · 73% al 43' coi tiri 5-2 non si riproduce nel motore da solo (al 43' 44-60 su 60 partite): in partita vera a quel minuto le passate sono più di 40 e il numero è quello del gioco. Non toccato.

### Partita saltata alla settimana 8 (S2W8, profili piccolo e fondo)
- Non è un difetto: in quella settimana l'eroe non era convocato («La riconquista»: finito nelle retrovie), `startMatch` avvisa «Non sei convocato» e non apre la partita. Il robot conta la partita come saltata perché `playMatch` risponde comunque true.

Controlli dopo il seguito: test:logic, tabellino-228, replay, possesso-inizio (verde + rosso), mappa-unica verdi.
