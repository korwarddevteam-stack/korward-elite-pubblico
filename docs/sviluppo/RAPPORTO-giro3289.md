# Giro 3289 · PO-3516 · Nel contrasto in piedi il piede arriva e il pallone va

**Richiesta** (Antonio, 27/12): gesti ancora più naturali negli highlights.

**Difetto** (partita vera, seme 445 hl 1, «Chiusura immediata» persa): la caviglia arrivava a 0,33-0,35 u dal pallone, poco oltre la soglia di 0,32: niente tocco, pallone fermo e gamba tesa fino a 1,08 s mentre l'eroe arretrava.

**Correzione** (`src/12`, blocco del giro 605, rosso `__CPM_NO_G3289`): se il piede ricomincia ad allontanarsi dopo essere arrivato entro 0,5 u, quello è il tocco. Esiti e probabilità invariati.

**Misura**: il pallone parte a 0,78 s invece di 1,08.

**Guardiano**: `npm run piede-pallone-3289` (verde e rosso).

**Verdi**: affondo-2335, contrasto-terra-3202, gesti-difesa-2321, allungo-2431, scivolata-riparte-3265, spalla-1599, recupero-dietro-3158, mappa-unica.

**Non giudicato**: inseguimento-1495 (al suo seme la scena non c'è più, già da prima).

**Non girati**: allungo-605, piede-598, catena completa, partita-vera.
