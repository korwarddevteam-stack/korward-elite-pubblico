# Giro 1351 · PO-1578 · I testi dicono i fatti

Richiesta (coordinatore, 22/12 sera): in carriere vere confrontare con i fatti interviste, social, giornale, mister, agente e
cronaca; correggere solo le frasi che contraddicono i fatti e che si riproducono, niente testi o funzioni nuove.

## Come si e' misurato
Sonda `tests/visual/misura-testi-1351.mjs`: cinque carriere (FC Manchester OVR 84 due volte, FC Bologna OVR 62, SS Roma Nord
OVR 78 due volte; due stagioni ciascuna, gare della Nazionale simulate). A ogni passo: righe nuove delle Notizie, del diario,
avvisi accodati, feed social, domande dell'intervista e messaggio del mister, accanto ai fatti (posizione, ultima gara,
casa/trasferta, infortunio, calendario della settimana). 360 testi diversi letti.

## Contraddizioni trovate e corrette (tutte riprodotte)
1. **La qualificazione chiamata «Amichevole».** La gara della sosta col CT che vale per le qualificazioni, simulata («Simula»
   o «Avanza»), finiva nelle Notizie come «🏳️ Amichevole (sim): 1-0 vs Svizzera» accanto a «Qualificazioni Europeo,
   giornata 1: Italia 1-0 Svizzera», nell'avviso e nello storico della Nazionale. Giocata dal vivo: la lobby del CT diceva
   «Amichevole internazionale» e l'avviso «· Amichevole». Ora si usa il nome che la voce di calendario ha gia'
   («Qualificazioni Europeo · giornata 1 di 8»); un'amichevole vera resta «Amichevole».
2. **Storico della Nazionale: «(andata)» anche al ritorno.** Ora andata per le giornate 1-4, ritorno per le 5-8.
3. **Punti delle qualificazioni sbagliati.** Al ritorno l'avviso contava solo i punti del ritorno («0pt» con 7 punti in
   classifica). Ora i punti sono quelli del girone vero.
4. **«Il CT ti avrebbe convocato, ma la Nazionale e' impegnata nel torneo»** nella sosta in cui la gara di qualificazione
   la giochi. Tolto in quel caso.
5. **Eliminazione ai rigori taciuta.** Coppa nazionale e KO europei simulati: un 1-1 perso ai rigori diceva solo
   «ELIMINATO» (il segno dei rigori c'era solo per chi passava). Ora «ELIMINATO ai rigori».
6. **Finale vinta = «passi il turno».** Coppa nazionale: ora «Coppa vinta»; finale persa nel diario «Coppa: finale persa»
   (era «eliminati ai FINALE»); KO europeo simulato: finale vinta «CAMPIONE».

## Controllati e coerenti
Feed social (risultato e gol), risultati di campionato e di coppa negli avvisi, obiettivi di stagione (primi 3/6 contro la
posizione finale), infortuni dell'eroe e dei compagni, messaggi del mister della settimana, convocazioni. Le domande delle
interviste hanno gia' i filtri dei giri 183/211/222/239/1024/classifica-chiusa; nelle carriere non ho trovato domande in
contraddizione (non le ho potute leggere dopo partite giocate dal vivo, solo con le funzioni vere sullo stato vero).

## Non corretti (non contraddicono un fatto, solo da segnalare)
- «Come vivi la transizione dal calcio giovanile al professionismo?» puo' uscire anche a un professionista di molte stagioni.
- «Come definiresti il calcio italiano…» esce anche a chi gioca in un altro campionato.

## Guardiano
`npm run testi-1351` (tests/visual/testi-1351.mjs): carriera vera fino alla prima sosta (nessun «Amichevole» per la
qualificazione), funzioni pure (nome, andata/ritorno, avviso del CT), punti fermi nel sorgente. Rosso
`window.__CPM_NO_G1351` (env `CPM_NO_G1351=1`): 5 controlli falliti.

Girati: testi-1351 (verde + rosso), test:logic, save-compat 15/15, cammino-440 (tre bracci), nazionale-giocata-768.
Non girati: gate completo, partita-vera, catena carriera completa.

Voce nuova: le due domande d'intervista sopra (fuori luogo, non false), da decidere se filtrarle.
