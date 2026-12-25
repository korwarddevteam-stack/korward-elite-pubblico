# Giro 2260 (PO-2487): il muro dietro la tribuna non esce piu' fra i posti

**Visto nelle foto del giro 2258:** una striscia bianca a denti di sega fra le file alte. Negli stadi con la curva a muro (tedesco) era un muro grigio al posto delle ultime file, coi tifosi tagliati a meta'.
**Causa (misurata):** il blocco di cemento che chiude la tribuna da dietro ha lo spigolo alto davanti sopra il piano dei posti. Usciva in tutti i 18 modelli di stadio, almeno a capienza grande: da 0,02 a 5,62 u (tedesco da 60.000), 0,99 u nel moderno italiano, 4,83 nel catino.
**Correzione** (`src/11`, `buildStadium`): lo spigolo arretra fin dove il piano dei posti e' gia' piu' alto del blocco. Stessa sagoma da dietro, nessun triangolo, materiale o disegno in piu'. In cima, dove il tetto e' alto, ora si vede una striscia di cielo.
**Guardiano:** `npm run retro-2260` (MAPPA `src/11`): 18 modelli x 3 capienze, 216 tribune di 78 altezze. Verde: il blocco resta almeno 0,23 u sotto i posti. Rosso `CPM_ROSSO=1` / `__CPM_NO_G2260`: visto rosso.
**Foto:** `foto-giro2260/prima-dopo.jpg` (stadio tedesco, corpi spenti).
**Verdi:** retro-2260, leggero-2258, tribune-1672, folla-499, luce-1676, mappa-unica, test:logic. Prima di questa modifica, coi corpi di oggi: budget-1631 notte gi14 e gi50 verde (132.612 e 50.006 triangoli). Con quella del 2259 il controllo e' completo: giorno, notte, pioggia (la pioggia e' gia' di notte).
**Non girati:** gate completo, sentinelle, telefono vero.
