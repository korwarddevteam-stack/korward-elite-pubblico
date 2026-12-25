# Giro 2387 · PO-2614 · Una finestra di mercato intera con tutte le novità del procuratore

## Come è stato provato
Riserva di 28 anni con due stagioni da 6 e 3 presenze, squadra del cuore dichiarata e raggiungibile. Quattro carriere giocate con gli handler
e i tasti veri a 384×758, settimana per settimana, estate (1-6) e inverno (18-24), col procuratore pronto a parlare a ogni settimana:
«a vita», «Resto e mi gioco il posto», cessione, prestito. Sonda e guardiano: `mercato-2387` (`CPM_INTERO=1` = anche l'inverno).

## Cosa si contraddiceva
1. Firma «a vita» alla settimana 1: alla 2 il procuratore diceva «se non giochi…, andiamo via», alla 3 chiedeva della squadra del cuore.
2. Dopo la firma restavano aperte la pista («Avvia il contatto») e la ricerca di offerte assegnata prima.
3. Nella stessa stagione della firma «Chiedi al procuratore» faceva partire una trattativa con un altro club.
4. Dopo «Resto e mi gioco il posto» la settimana dopo arrivava la domanda sulla squadra del cuore.
5. La volontà di restare scadeva dopo 12 settimane anche se era una firma «a vita».
Finestre sovrapposte: nessuna, in nessuna delle quattro carriere, né d'estate né d'inverno.

## Cosa cambia (`src/06`, `src/03`)
- Chi ha detto al procuratore o al mister di voler restare non riceve da lui proposte di andarsene. «Resto» vale dodici settimane (regola
  già esistente, giro 769). Un no a un club qualunque non è un no alla squadra del cuore.
- «A vita» vale finché resti in quel club e non dici il contrario (altra dichiarazione più recente o lista trasferimenti).
- La firma chiude pista, ricerca, offerta in sospeso e trattativa aperta. Gli altri compiti del procuratore restano.
- Nella stagione della firma il procuratore non chiama nessuno e lo dice; dalla stagione dopo, se glielo chiedi tu, tratta.
- Le offerte spontanee degli altri club arrivano ancora: la tentazione resta, decidi tu.
Nessun cambio di aspetto della scheda Agente. `vita2384.a` è un campo opzionale: i salvataggi vecchi funzionano (caso A3).

## Controlli
`mercato-2387` verde con rosso `__CPM_NO_G2387` visto (proposte contraddittorie alle settimane 2-5). Verdi: panchina-2385, vita-2384,
prestito-2383, cuore-2278, impulsi-769, agente-198, agente-cuore, agente-1007, rinnovo-354, test:logic, save-compat, mappa-unica,
design-system, career-critical, tripath-chokepoint.
`salto-1060` è uscito rosso una volta su tre: nelle settimane 5-6 può uscire a caso un momento con una firma, che dal giro 2386 ferma apposta
la corsa. Il controllo ora lo distingue dalla finestra di routine, che deve comunque aver ricevuto la risposta da sola; poi verde.
Non girati: gate 14/14, partita-vera, mappa intera.

## Resta così
Dopo «resto» detto in estate, a gennaio la domanda sulla squadra del cuore può arrivare (sono passate più di dodici settimane): un no la
chiude per sempre.
