# Giri 1865-1867 (PO-2092-2094) — Nazionale e finali contro i fatti

Tre carriere vere di cinque stagioni con `misura-racconti-1480` (24/12): Italia, da FC Felsineo a FC Islington (Premier) nella
seconda stagione; Argentina, da FC Amsterdam ad AT Manzanares (Liga Ibérica) nella terza; Olanda a FC Brabantia. Dentro: due
qualificazioni all'Europeo e due al Mondiale per carriera, un Europeo fuori ai gironi, un Mondiale mancato all'ultima giornata, un
Mondiale vinto (Argentina), un Mondiale fuori ai gironi (Olanda), finali di KCC e di Coppa.

## Corretti
- **1865 · PO-2092 (src/17, Home).** Italia terza nel girone di qualificazione al Mondiale con 14 punti dopo il pareggio dell'ottava
  giornata: nessuna riga in Home diceva che l'Italia era fuori. La regola del giro 1666 nascondeva la card del girone appena il torneo
  era chiuso (`done`), anche quando si chiudeva perché la Nazionale non si era qualificata. Ora la regola vale solo per la qualificata
  (la frase «la fase finale si gioca in estate» c'è solo lì) e la card «l'Europeo / il Mondiale si guarda da casa» resta nella finestra
  della sosta. Rosso `__CPM_NO_G1865`.
- **1866 · PO-2093 (src/07, intervista).** Dopo quel pareggio il giornalista chiedeva «Il mister sembra deluso del pareggio. Condividi
  la sua delusione?», come per una gara qualunque. `esitoTurno211` non conosceva le qualificazioni: ora l'ultima giornata che lascia
  fuori è «eliminato» (stessa regola dell'handler: girone del cammino con la gara aggiunta, poi `riempi440`) e la domanda è
  «Fuori dalle qualificazioni: la fase finale si guarda da casa. Cosa è mancato?», mai «esce dal torneo» (il torneo non l'ha giocato).
  Rosso `__CPM_NO_G1866`.
- **1867 · PO-2094 (src/17 + src/18, avvisi e Notizie).** La finale di KCC persa 1-3 (Olanda) diceva «KCC (sim): 1–3 vs FC Lisboa —
  ❌ ELIMINATO». Lo stesso nella finale di Coppa (avviso giocato, avviso simulato e Notizie, due percorsi) e nella finale di
  Europeo/Mondiale («eliminato · Finale»). Il diario diceva già «finale persa». Ora `perso1867` dà «🥈 FINALE PERSA» / «finale persa».
  Rosso `__CPM_NO_G1867`.

## Guardiano
`npm run testi-1865` (fixture nuova `fixtures/estero-1865.json`: la carriera Italia salvata alla settimana 25 della stagione del
trasferimento, solo nomi generati dal gioco). Verde: card «fuori» con «l'Europeo si guarda da casa» (girone chiuso fuori, 3ª con 16
punti), esito «eliminato» e domanda della qualificazione mancata, finale di Mondiale simulata coi gestori veri (`simEM713`) che dice
«finale persa». Rosso: niente card, domanda «Pareggio utile o sprecato?», «eliminato · Finale». Più il conto statico delle sei frasi.
`testi-1351` riallineato: la sua frase del KO europeo simulato ora porta `perso1867` (cambio voluto).

## Controlli girati (verdi)
testi-1865, testi-1351, cammino-440, mondiale-713, mondiale-ko-849, testi-1666, testi-1668, interviste-211, simula-215, save-compat,
test:logic, career-invariants.

## Guardati, non difetti
- «Ultima: … Colombia 0-2 Brasile · Cile 0-5 Brasile · Colombia 0-1 Uruguay»: tre partite delle altre con Brasile due volte è la
  doppia giornata dell'ultima sosta (giro 1254), voluta.
- Il risultato degli ottavi di KCC simulati dopo il trasferimento non finisce nelle Notizie: la gara c'è (calendario e storico,
  verificato su un salvataggio a settimana 25), l'avviso sì.

## Voce nuova (regola, non toccata)
Trasferimento alla settimana 5 in un club che gioca la coppa europea: la riga dice «il club ha superato il girone — entri agli Ottavi
(Settimana 23)», ma il girone comincia proprio quella settimana. Per regola il club nuovo entra dagli ottavi senza giocare il girone;
cambiare la frase o la regola è una scelta da chiedere.
