# Giro 3582 · PO-3809 — nessun compagno dentro l'eroe mentre controlla un cross e tira

**Richiesta** (Antonio, riportata dal coordinatore il 27/12): «gli highlights secondo me sono ancora migliorabili, i tiri, colpi di testa ecc possono diventare ancora più naturali»; «la preparazione dei gesti in generale».

**Difetto.** Partita vera, seme 536 hl 5 «Controllo e tiro fermo»: mentre l'eroe stoppava il cross e tirava, un compagno era disegnato dentro il suo corpo (0,3-0,6 u) per circa 1,2 s; il tiro non si leggeva.

**Causa.** Il compagno, nella logica, stava a 3,5 u. Era il blocco 2848 (nessuno fra la camera e l'eroe) a spostare il corpo disegnato: sceglieva il lato una volta sola, al primo fotogramma del cross; poi la camera girava, il compagno era già libero dalla parte opposta e veniva trascinato fino a 5 u verso il lato vecchio, attraverso l'eroe.

**Correzione** (`src/12`, blocchi 2848 e 3267). Se il corpo è già oltre 0,35 u dall'altra parte, il lato si aggiorna. Per 0,8 s dopo il cambio lo scarto rientra da fermo, a 5 u/s al massimo: senza questo un difensore passava da 6,7 a 13,3 u/s in due fotogrammi (seme 6, visto da `scatti-2212`). Solo disegno: esiti, bersagli e tempi non cambiano. Rosso `__CPM_NO_G3582`.

**Misura dopo** (seme 536 hl 5, primi 2,6 s). Tempo con un compagno a meno di 0,8 u dall'eroe: 0 s (spento 0,66-0,89 s). Distanza minima: 3,3 u (spento 0,5 u).

**Guardiano.** `npm run compagno-cross-3582` (verde + rosso, circa 45 s).

**Verdi.** compagno-cross-3582, scatti-2212, calcio-scoperto-2848, spazio-tiro-2845, spazio-passaggio-3261, compagno-cede-3402, compagno-largo-3379, festa-ferma-3267, cross-incontro-3581, largo-eroe-3255, corsia-volo-2864, mappa-unica, test:logic.

**Adeguato.** `largo-eroe-3255`: il braccio rosso spegne anche il 3582, che da solo allarga i corpi (seme 429: 1,16-1,23 u con, 0,48 senza).

**Non girati.** Gate completo, partita-vera, career-critical.
