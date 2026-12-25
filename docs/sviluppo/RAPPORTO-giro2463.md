# Giro 2463 · PO-2690 — il torneo della Nazionale dall'inizio alla fine

Seguito di PO-2688/2689 (richiesta di Antonio del 25/12: «Le convocazioni in nazionale in particolare per le fasi finali di un torneo devono essere molto coinvolgenti e scenografiche!»).

## Cosa cambia
- **Prima del girone simulata**: prima la scena della fase finale compariva solo se la prima gara del girone era giocata; se veniva simulata (Simula / Vai al prossimo momento) la scena spariva per sempre. Ora arriva alla prima gara giocata, una volta sola per edizione (stessa chiave `Mondiale|2`), con «Prossima» e «La prossima è contro X» al posto di «Primo match / Si comincia».
- **Vigilia legata ai fatti veri**: i messaggi dei tifosi usano il nome vero del padre (`p.famiglia.padre`), i gol veri nel torneo (girone + eliminazione diretta), la fascia solo se sei capitano (stessa regola del gioco: 55 presenze e 27 anni) e il primo allenatore solo dalla terza stagione. Nel cammino una riga «I tuoi gol nel torneo: N» (oppure «Il tuo primo gol nel torneo può arrivare domani»).

## Prove
- `npm run convocati-2461`: verde 8 casi (A-F + M nuovo: prima del girone simulata), rossi A, B, D, M cadono (`__CPM_NO_G2463` = comportamento di prima: niente scena dopo una prima simulata, tifosi a frasi fisse).
- festa-848 verde + rosso, design-system ok, test:logic 81/81, save-compat 15/15, career-critical PASS, griglia-mobile uscita 0 (14×5), mappa-unica verde.
- Non girati: gate completo, partita-vera (nessun cambio al motore di partita).

## Voce nuova
Nessuna.
