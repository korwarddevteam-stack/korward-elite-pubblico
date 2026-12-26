# Giro 2970 (PO-3197) · passaggio intercettato, la camera resta dietro l'eroe

**Difetto** (partita vera, seme 328, highlight 1, uno-due con un compagno, momento normale): dopo l'intercetto la camera girava di lato e negli ultimi due secondi c'era solo l'eroe
fermo nel prato vuoto. Porta, compagni e chi aveva rubato palla non si vedevano più.

**Correzione** (`src/12`, blocco del finale O9): negli highlight normali, se il passaggio (o il cross) è intercettato e l'eroe è nella metà avversaria, il finale è quello del tiro parato
(giro 2206): 11 u dietro di lui, verso la porta. Nei momenti che contano non cambia nulla. Nessun primo piano nuovo, durata uguale, nessun costo per fotogramma. Rosso `__CPM_NO_G2970`.

**Misura** (banco, esito imposto): porta nel quadro nei fotogrammi dell'esito, da 64 % a 100 % (gi21), da 62 % a 100 % (gi60), da 75 % a 100 % (gi61). In altre scene la camera era già lì e non cambia.

**Controlli**: `npm run intercetto-porta-2970` (nuovo, verde e rosso, due volte), intercetto-prato-2637, punizione-larga-2494, parata-porta-2206, mappa-unica. Non girati: gate completo, partita-vera.
Guardate 15 azioni di partite vere (semi 320-333, quattro ruoli, giorno, tramonto, notte, pioggia): nessun altro difetto di camera.
