# Giro 2462 · PO-2689 — Vigilia di semifinale e finale del torneo

Seguito di PO-2688 (giro 2461), stessa richiesta di Antonio del 25/12: «Le convocazioni in nazionale in particolare per
le fasi finali di un torneo devono essere molto coinvolgenti e scenografiche!». Voce nuova per il BACKLOG.

## Cosa c'era (misurato nel codice, main 7.999.708)
Dopo il girone di Europeo/Mondiale le gare a eliminazione diretta partivano senza niente: `convocazione848` restituiva
`null` per la fase KO (nessun avviso e nessuna festa), anche per semifinale e finale.

## Cosa cambia
Semifinale e finale hanno la loro vigilia, una volta per edizione e per turno (chiave «Mondiale|2|final» nel campo
`convocazioni848.tornei`, già esistente), con la scena del giro 2461:
1. la notte prima: cielo stellato, «SEMIFINALE»/«FINALE», le due bandiere, «Domani si gioca per il titolo»;
2. il cammino fin qui: girone coi punti e i turni passati coi risultati veri (`euroMondiale.koResults`, rigori indicati),
   ultima riga dorata «domani»;
3. la riunione tecnica: il CT della nazione con una frase da vigilia (tre per la finale, tre per la semifinale, scelte
   col seme della chiave);
4. i messaggi sul telefono a mezzanotte (madre, primo allenatore, curva, un bambino…) e «Verso la finale».
Saltabile come la scena del 2461. ~16 s. Ottavi e quarti restano senza scena (scelta mia: tenerla rara per non
stancare). Rosso `__CPM_NO_G2462`.

File: `src/17-menu-creazione-pannelli.jsx` (vigilia2462, rami nuovi in convocazione848 e Convocati2461).

## Controlli
- `convocati-2461`: verdi A, B, C (giro 2461) e D vigilia della semifinale (4 momenti, cammino letto, 384/384 px), E
  vigilia della finale, F finale già vista → niente scena; rossi A, B (__CPM_NO_G2461) e D (__CPM_NO_G2462) cadono.
- `festa-848` verde (6/6) e rosso cade · design-system OK · test:logic 81/81 · mappa-unica verde.
- save-compat PASS · career-critical PASS (uscita 0).
- Non girati: gate completo, partita-vera (la partita non è toccata).

Foto: `docs/sviluppo/vigilia-2462-momenti.jpg`.

## Aperto
- La vigilia vale solo per Europeo/Mondiale; Coppa delle Nazioni no.
