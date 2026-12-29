# Giro 3646 (PO-3873) · Tiro o testa murati: l'eroe guarda il pallone e si muove

**Richiesta** (Antonio, riportata dal coordinatore il 27/12): «gli highlights secondo me sono ancora migliorabili, i tiri, colpi di testa ecc possono diventare ancora più naturali».

**Difetto.** Partite vere. Seme 568 hl 3 («Roulette e tiro» murata): col pallone libero a 2,4 u l'eroe restava 0,9 s fermo di spalle. Seme 546 hl 4 (testa murata): rincorreva chi aveva raccolto a 8 u/s correndo all'indietro per oltre 1 s.

**Causa.** Il giro 3631 lo ferma a 2,2 u finche' il pallone e' libero, e da fermo il corpo disegnato non si gira. Sul colpo di testa la mira del giro 419 lo teneva girato alla porta per tutto il finale.

**Correzione** (`src/12`, rosso `__CPM_NO_G3646`). A pallone libero il corpo guarda il pallone dal lato corto (al piu' 7 rad/s) e fa passi corti attorno; se un avversario sta per raccoglierlo resta pronto; se il pallone gli viene addosso fa un passo indietro. Finito lo stacco, sulla testa murata la mira alla porta si scioglie.

**Misura.** A (568 hl 3, 2,5-3 s): angolo dal pallone 4 gradi (prima 75-118), strada 0,9 u (prima 0-0,44). B (546 hl 4, 3,3-4,6 s): fotogrammi di corsa all'indietro 0 (prima 17-31, balla col carico).

**Guardiano.** `murato-guarda-3646`, verde + rosso, ~2 min.

**Verdi.** murato-pallone-3630, testa-insegue-3631, finta-reagisce-3420, ladro-scappa-3483, rincorsa-corpo-3539, stacco-testa-3201, corsa-testa-3264, frustata-testa-3296, molla-testa-3346, pallone-testa-3292, testa-murata-2933, murato-corpo-1855, testa-fuori-2274, mappa-unica, test:logic.

**Rossi già prima** (stesso esito sul commit precedente): tiro-murato-1349 (il braccio rosso non mostra il difetto), murale-pronto-3257 (tifosi).

**Non girati.** Gate completo, partita-vera, career-critical.
