# Giro 3766 / PO-3993 — Contrasto perso: il compagno rincorre di fianco all'eroe

**Richiesta (Antonio, dal coordinatore, 27/12):** gesti e scene più naturali.

**Difetto (partita vera, seme 613 hl 1, «Chiusura immediata» persa):** eroe e compagno inseguivano lo stesso uomo a circa 1,4 u l'uno dall'altro per un secondo e mezzo; i due corpi si coprivano.

**Causa:** la regola 3539/3723 tiene i compagni al largo di chi scappa, ma nessuna li teneva lontani dall'eroe durante la rincorsa.

**Correzione (src/12, blocco 3539):** il compagno affiancato (entro 2,2 u in lunghezza) sta a 2,6 u di lato, dalla parte in cui è arrivato. Rosso `__CPM_NO_G3766`.

**Misura (corpi disegnati, fra 1 e 2,6 s):** tempo con un compagno sotto 1,8 u dall'eroe: 2-8 % in sei film, anche con cinque film insieme; prima 21-42 %, e 0 % in un film in cui il compagno parte già largo. Guardato con la camera vera.

**Guardiano:** `npm run compagno-largo-3766` (~60 s; il rosso si ripete fino a 3 volte, il verde una sola).

**Verdi:** compagno-largo-3766, rincorsa-corpo-3539, compagno-duello-3723, battuto-parte-3347, vinto-libero-3724, ladro-continua-3673, rincorsa-lunga-3580, perso-subito-3422, finta-resta-3298, ladro-scappa-3483, ladro-pronto-3579, filtrante-gira-3674, anticipo-incrocio-3765, difesa-343, mappa-unica, test:logic.

**Rossi già prima, stessi numeri senza questo giro:** testa-insegue-3631, murato-guarda-3646 (scena B, seme 546 hl 4). Da guardare nel prossimo giro.

**Non girati:** gate completo, partita-vera, career-critical.
