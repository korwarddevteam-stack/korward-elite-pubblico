# Giri 2513-2514 · PO-2740/2741 — le finali di coppa col club

Seguito di PO-2688 (richiesta di Antonio del 25/12 sulle convocazioni scenografiche); idea del coordinatore, «spingi spingi» di Antonio.

## Cosa c'era (misurato su main)
- Prima della finale di Coppa Nazionale o di una coppa europea (Champions, Europa, Conference): capitolo del diario «La vigilia della finale», conferenza stampa e discorso del mister.
- Dopo: finale vinta = premiazione in campo (trofeo); finale persa = un avviso di una riga. Parata col pullman solo a fine stagione per campionato o coppa europea.

## Cosa cambia (nessun doppione)
- **Giro 2513 · vigilia** (`vigiliaClub2513`, src/17; aggancio in `startMatch`, src/18): toccando «Gioca» per una finale si apre la scena dei giri 2461-2464 in versione club, una volta per finale, mai sulla ripresa: notte prima (squadra contro avversaria, colori del club) → cammino coi risultati veri della coppa → il mister con la sua frase → messaggi coi fatti della carriera (padre, gol in questa coppa, capitano, primo allenatore dalla terza stagione). Alla chiusura l'ingresso in campo riprende con le stesse scelte (conferenza, discorso, modo di gioco). Chiave `club|<stagione>|cup|euro` in `convocazioni848.tornei`.
- **Giro 2514 · chiusura** (`chiusuraClub2514`, src/17; agganci nei rami di fine partita di Coppa ed Europa, src/18): solo gare giocate. Finale persa: argento · cammino · i tuoi numeri della coppa (gare, gol, voto medio) e frase del mister · messaggi. Finale vinta: la premiazione c'è già, quindi niente titolo: solo cammino, numeri, messaggi. «Torna al club» porta alla Home e poi all'intervista.
- Testi della scena comune: «La tua Coppa Nazionale», «della Korward Champions Cup», «1 gara», nel titolo scorrevole i gol solo se ce ne sono.

## Prove (384×758)
- `npm run convocati-2461`: verde 11 casi (nuovi V Coppa, W Champions Cup, X finale già vista), rossi A, B, D, M, V cadono (V con `__CPM_NO_G2513`).
- `npm run chiusura-2464`: verde 7 casi (nuovi Y finale di Coppa persa, Z Champions Cup vinta senza titolo), rossi G e Y cadono (Y con `__CPM_NO_G2514`).
- festa-848 verde + rosso, test:logic 81/81, design-system, save-compat, career-critical, griglia-mobile (14×5), mappa-unica: verdi.
- Non girati: gate completo, partita-vera (motore non toccato).
- Foto: `finali-club-2513-momenti.jpg`.

## Limiti
- In Coppa il mister può farti partire dalla panchina: la vigilia si vede lo stesso.
- Numero 2515 / PO-2742 non usato.
