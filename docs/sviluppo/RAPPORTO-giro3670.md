# Giro 3670 (PO-3897) · Sul colpo di testa il difensore salta con l'eroe

**Richiesta** (Antonio, riportata dal coordinatore il 27/12): «gli highlights secondo me sono ancora migliorabili, i tiri, colpi di testa ecc possono diventare ancora più naturali».

**Difetto.** Partite vere, semi 576 hl 2, 580 hl 3, 582 hl 3: l'eroe staccava 0,35 s prima di colpire; il difensore alzava le braccia solo a pallone gia' colpito, a 2,5-3,2 u, senza staccare i piedi da terra (testa ferma a 1,6-1,7 u).

**Causa.** La regola del 343 (nessun intervento prima del calcio, nata per i tiri) valeva anche per la testa. La clip di testa non solleva il corpo: per l'avversario nessuno dava la quota del salto. In piu' il marcatore correva via, guidato dal copione della costruzione.

**Correzione** (`src/12`, blocco `_d70`, rosso `__CPM_NO_G3670`). Mentre il cross arriva, il difensore piu' vicino (entro 7 u) va a fianco dell'eroe, fuori dalla strada del cross e del tiro; si carica, stacca con lui, piu' basso e appena in ritardo, e ammortizza. Su tiri e cross la regola del 343 resta uguale. Esito e probabilita' non cambiano.

**Misura.** Testa del difensore al momento del colpo: 2,05-2,09 u (prima 1,56-1,74), distanza 1,3-1,8 u (prima 2,5); eroe 2,21. Guardate tutte e tre anche con la camera del gioco.

**Guardiano.** `duello-testa-3670`, verde + rosso.

**Verdi.** difesa-343, squad-react, reazione-252, testa-murata-2933, stacco-testa-3201, corsa-testa-3264, frustata-testa-3296, molla-testa-3346, molla-compagno-3484, testa-insegue-3631, murato-guarda-3646, compagno-testa-3648, pallone-testa-3292, angolo-eroe-3165, volee-incontro-3583, compagno-cross-3582, marcatore-esulta-3423, testa-fuori-2274, mappa-unica, test:logic.

**Non girati.** Gate completo, partita-vera, career-critical, testa-342, prestacco-422, angolo-117, testa-419, salti-274, testa-569 (lunghi).
