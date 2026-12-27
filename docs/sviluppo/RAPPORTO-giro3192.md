# Giro 3192 / PO-3419: partita 2D col testo al 200%

Origine: `testo-grande-400` sulla 7.999.773 (difetti segnalati da «Rendere affidabili i controlli automatici»).

**Misurato prima** (partita, testo al 200%): voce del commentatore coi puntini a 375 e 412 px; numeri della striscia in fondo sovrapposti (45%) a 360 px; `striscia918` coperta (34% e 79%) a 430 px dalla linguetta di gol e cartellini (`sovra1987`).

**Correzione** (`src/15`): vale la regola del 3190, niente in basso cambia altezza. Testata della telecronaca, riga in fondo e statistiche in alto riducono il carattere (`stringi3192`, variabile `--k3192`, minimo 0,45) e tengono l'altezza. La riga in fondo si misura sulla zona col nome piu' lungo e sull'energia al 100%, cosi' il carattere non cambia durante la partita (senza questo il voto si spostava di 2 px). Solo col testo grande, le statistiche si nascondono sotto la linguetta per i 4,5 s in cui c'e'.

**Dopo:** `testo-grande-400` completo VERDE, 180 misure, 1 difetto noto (`barra-nome-182`, non toccato); tolti dai noti i due `post-nome-squadra`, guariti. `fermo-3190` ha il caso nuovo 375x812 al 200%: 0 spostamenti fino al 50'. Testo normale: 17 riquadri su 17 identici fra verde e rosso a 360x800, 384x758, 412x915.

**Rosso:** `__CPM_NO_G3192` (`CPM_ROSSO400=3192`): tornano 5 difetti nuovi. `fermo-3190 --rosso` cade.

**Altri verdi:** tabellone-1373, telecronaca-1545, griglia-mobile, design-system, panchina-1372, partita-v2, tasti-498, cronaca-testo-533 (il suo braccio rosso ora spegne anche il 3190, che stringeva gia' il testo).

**Rosso non di questo giro:** `linguetta-2750`, braccio verde («la linguetta non e' mai scesa»), 2 corse su 2 rosse anche senza il 3192 (versione 7.999.775 col ramo unito). Causa non cercata.

**Non girati:** gate completo, partita-vera, treno grande.
