# Giro 3767 / PO-3994 — Conclusione murata: chi raccoglie il pallone esce subito

**Richiesta (Antonio, dal coordinatore, 27/12):** colpi di testa e scene più naturali.

**Difetto (partita vera, seme 546 hl 4, «Colpo di testa piazzato» murato):** il difensore raccoglieva il pallone e restava piantato per circa un secondo a un passo dall'eroe, fermo anche lui. Lo segnalavano due guardiani già rossi (testa-insegue-3631 e murato-guarda-3646).

**Causa:** il giro 3671 lo fa uscire dal lato del pallone; qui era proprio la linea fra camera ed eroe, che la regola 1806 tiene libera spingendo via i corpi. Corsa e spinta si annullavano.

**Correzione (src/12, raccoglitore 1263):** esce dal lato in cui già sta rispetto a quella linea. Vale solo per chi ha murato (`_rac71`). Rosso `__CPM_NO_G3767`.

**Misura:** strada del pallone fra 2,4 e 3,4 s: 6,0-6,2 u in tre prove, prima 0,7-0,9 u (una volta su tre, a macchina carica, 5,4). Distanza media eroe-pallone nel finale 2,1 u, prima 4,1. Guardato con la camera vera: esce col pallone e l'eroe lo rincorre.

**Guardiano:** `npm run murato-esce-3767` (~60 s; il rosso si ripete fino a 3 volte, il verde una sola).

**Verdi:** murato-esce-3767, testa-insegue-3631 e murato-guarda-3646 (tornati verdi), murato-pallone-3630, duello-testa-3670, compagno-testa-3648, molla-testa-3346, compagno-largo-3766, ladro-continua-3673, mappa-unica.

**Rosso già prima, stessi numeri senza questo giro:** murata-raccolta-3671, solo il braccio rosso (il verde passa: preso a 2,18 s, 7,2 u).

**Non girati:** gate completo, partita-vera, career-critical.
