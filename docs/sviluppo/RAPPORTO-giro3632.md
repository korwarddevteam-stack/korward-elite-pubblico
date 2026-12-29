# Giro 3632 · PO-3859 — Vinta la scivolata, l'eroe riparte anche se il pallone resta vicino

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili … possono diventare ancora più naturali».

**Difetto.** Partita vera, seme 550 hl 1 (scivolata riuscita): l'eroe si rialzava e restava fermo in piedi per oltre 2 secondi; il compagno arrivava col pallone e si bloccava accanto a lui.

**Causa.** La ripartenza del giro 3265 aspettava che il pallone fosse a più di 5 u dall'eroe. Se finiva a 3 u, non partiva mai.

**Correzione** (`src/12`, blocco 3265, rosso `__CPM_NO_G3632`). L'eroe riparte appena un compagno arriva sul pallone (1,6 u), anche se è vicino. Il controllo gira solo finché non è ripartito.

**Misura dopo.** Strada dell'eroe fra 1,4 e 2,8 s: 6,4 u (prima 0). Pallone portato via dal compagno: 5,5 u (prima 1,7-1,9).

**Guardiano.** `npm run vicino-riparte-3632` (~1 min, verde + rosso, due giri uguali).

**Verdi.** scivolata-riparte-3265, spazzato-riparte-3400, padrone-visibile-3487, battuto-largo-3540 (al secondo giro: il braccio rosso balla sotto carico), anticipo-riparte-3293, vinto-corre-3348, limite-porta-3541, spazza-subito-3543, recupero-dietro-3158, vinto-quadro-3421 (da solo, due volte; insieme ad altri «non giudicato»), mappa-unica, test:logic.

**Non girati.** Gate completo, partita-vera, career-critical.
