# Rapporto · sonde lasciate a metà (PO-888, PO-1073, PO-1113, PO-1114)

Solo controlli: nessun file del gioco, nessuna soglia e nessuna sonda modificati. Base: main a31249f. Giro locale, Chromium 1194, GLB acceso dove serve.
Giro 994 (numero assegnato dal treno).

## PO-1113 · gavettone-887 (giro 902) → girato, verde
`node gavettone-887.mjs`: braccio verde (tu e compagno) tutti i controlli veri, in particolare REAZIONE e ROVESCIA con la lettura fra i fotogrammi (`reazGap902` 0,18 e 0,34 s, `ang` 3,55 ≥ 1,5, `incassa` 0,32 ≥ 0,2, `brivido` 0,08 ≥ 0,04). Braccio rosso (`__CPM_NO_G887`) rosso su PRESA/ALZA/REAZIONE/POSA: PASS. Una sola corsa; non ripetuta.
Non girati: catena grafica e mappa-unica (dicono il resto al treno). ALZA e sopraTesta restano aperti come dichiarato dal 902 (dipendono dalle ossa): qui sono verdi, ma una corsa sola non prova la stabilità.

## PO-1114 · sonde con falso blocco a W39 (giro 906) → 4 su 5 girate, nessun falso blocco
- `career-sim-test`: 2 stagioni, 163 step, due rollover, 0 pageerror, «CARRIERA OK».
- `misura-669`: 4 stagioni, buchi europei 0, errori pagina 0.
- `patrimonio-281` e `acquisti-281-2stagioni`: completate, nessun «BLOCCO».
- `tests/codex/career-matrix`: **NON giudicata**: interrotta dal mio tetto di 280 s senza uscita. Va girata dal treno (o con tetto più lungo).
Limite: «nessun blocco» in una corsa non prova l'assenza del rischio dichiarato dal 906 (stagione davvero ferma dopo un passo `nat:` non segnalata). Il 906 ha anche detto che il censimento era per pattern, non per lettura.

## PO-1073 · misura su 26 scene dei tetti per scrittore (giro 831) → fatta
`CPM_TETTI825=1 CPM_SCENES=26 node ball-jump-census.mjs`: 26/26 scene giocate su 5 partite, 5.783 fotogrammi, 1.388 voci del varco, 2x, GLB acceso, 1.004 s. Esito: «misura valida», salti veri scoperti fuori dalle prove 0, non giudicate 0.

| scrittore | n | p50 | p95 | max u/s | tetto oggi | max×1,25 |
|---|---|---|---|---|---|---|
| buildup-volo | 233 | 20,0 | 22,0 | 22,0 | 34 | 28 |
| continuo | 214 | 6,0 | 16,3 | 18,2 | 34 | 23 |
| inseguitore | 252 | 34,0 | 34,0 | 34,0 | 34 | (è il suo tetto) |
| vincitore | 114 | 8,0 | 8,0 | 36,0 | 20 | — |
| esito:deflect | 32 | 10,0 | 14,6 | 14,6 | 15 | — |
| esito:in_net | 79 | 10,0 | 32,6 | 32,6 | 34 | — |
| testa | 34 | 10,0 | 66,7 | 66,7 | 34 | riposizionamento |

Proposta (NON applicata, la decide chi tocca il censimento): `buildup-volo` 34→28 e `continuo` 34→23, con rosso `CPM_NO_G825`. Attenzione: `vincitore` ha max 36 contro tetto 20 (p95 8): una voce isolata sopra il tetto, che il censimento non ha contato come salto vero (0 scoperti): da guardare prima di dire che il tetto 20 regge. I valori p95 «avvicinamento/scena/consegna» sono dentro lo stacco e non sono moto.

## PO-888 · sonde a tempo fisso e portiere logico → coperta dal giro 688, verificata
Il difetto di fondo (il ciclo del pressing, src/15, portava il portiere verso l'eroe a ogni giro, quindi a orologio di parete) ha il tetto di 4 passi dal giro 688 (`_NO_G688`). `npm run portiere-688`: verde 7 controlli; rosso 1 controllo rosso come atteso (gi130 3,50 ≥ 3; senza il tetto il portiere si muove con i giri). Con il tetto, y del portiere = funzione di (base, passi, eroe), non del tempo di lettura: le sonde su `scene598` non dipendono più dal tempo fisso per quel motivo. Non ho riletto una per una le ~20 sonde su `scene598`: lo dichiaro come limite.

## Cosa chiudere (proposta)
- PO-1113: chiudibile (verde+rosso girati), salvo l'esito del treno sulla mappa.
- PO-888: chiudibile (garantito dal 688, verde+rosso).
- PO-1073: la misura è fatta; chiudibile come misura. Il restringimento dei tetti è una voce nuova.
- PO-1114: tenere aperta solo per `career-matrix` non giudicata.

Voce nuova: restringere `buildup-volo` (28) e `continuo` (23) nel censimento dei salti, e capire la voce `vincitore` a 36 u/s (tetto 20). Voce nuova: girare `tests/codex/career-matrix` con un tetto sopra i 280 s.
