# Giro 3645 · PO-3872 — Vinta la scivolata, il compagno va dritto sul pallone

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili … possono diventare ancora più naturali».

**Difetto.** Partita vera, seme 563 hl 2 («Scivolata netta» riuscita): il pallone si fermava a 1,7 u dal compagno, ma per tutto il finale (3 s) restava di nessuno in mezzo agli avversari; l'eroe si rialzava e restava fermo a guardare.

**Causa.** Il compagno designato stava correndo dall'altra parte. Con l'inerzia dei giocatori senza pallone faceva un giro largo di 5 u prima di puntare il pallone. L'eroe riparte solo quando un compagno arriva sul pallone.

**Correzione** (`src/12`, rosso `__CPM_NO_G3645`).
- Finché non ha preso il pallone, il compagno designato corre come chi marca (tetto 9,6 u/s, si gira senza giro largo).
- Se l'eroe finisce di rialzarsi col pallone già al piede del compagno, riparte senza aspettare altri 0,4 s.

Chi prende il pallone, il punto e l'esito non cambiano.

**Misura.** Presa del compagno a 1,72 s dalla scelta (prima: mai nel finale). Strada dell'eroe fra 1,6 e 3,2 s: 6,3 u (prima 0).

**Guardiano.** `npm run compagno-prende-3645` (~50 s, verde + rosso).

**Verdi.** vicino-riparte-3632, scivolata-riparte-3265, spazzato-riparte-3400, anticipo-riparte-3293, padrone-visibile-3487, recupero-dietro-3158, vinto-corre-3348, limite-porta-3541, spazza-subito-3543 (al secondo giro, il primo «non giudicato»), battuto-largo-3540 (da solo; insieme ad altri il rosso non separa), vinto-quadro-3421, mappa-unica, test:logic.

**Rosso già prima.** passo-continuo-2958, parte A (cross, seme 893): stessi numeri col giro spento.

**Non girati.** Gate completo, partita-vera, career-critical.
