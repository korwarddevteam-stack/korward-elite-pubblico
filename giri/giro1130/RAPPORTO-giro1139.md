> Numero assegnato dal treno: giro 1139, PO-1365 (nel ramo provvisorio 1130, PO-1361; i marcatori nel codice restano 1130).

# Giro 1130 (PO-1361) — agent-lifecycle: DIFETTO VERO, finestre che si aspettano in cerchio

**Segnalato** (RAPPORTO-giro1133, sez. D): «il confronto compare ma non e' rispondibile: nessuna risposta proposta».

## Misura
- Banco da solo: verde 1 volta, rosso 1 volta (dipende dai tempi). Con 4 copie in parallelo: 4/4 rosso.
- A schermo (S2W22): Home vuota con «chiudi prima la finestra aperta» sotto «Vai al prossimo momento», nessuna finestra.
  Testimone solo-collaudo `__CPM_FILA1130` (src/18): confronto del procuratore dovuto, `interviewModal` (settimanale), `transferOffer`
  e `monthlyReviewModal` tutti aperti, nessuno disegnato.
- Causa: un cerchio di attese. Il confronto aspetta la fila (`_filaProc984`: intervista, offerta…); verifica del mister e settimana si
  nascondono mentre il confronto e' dovuto (giro 984, `!_proc984`); l'intervista aspettava verifica e settimana (coda 23). Nessuno parte:
  il giocatore resta bloccato (il tasto principale e' fermo per «chiudi prima la finestra aperta»).

## Correzione (src/18)
- `_cerchio1130 = _proc984`: quando verifica e settimana sono nascoste per il procuratore, l'intervista non le aspetta. Ordine:
  intervista → offerta → confronto → verifica/settimana. Rosso `__CPM_NO_G1130`.
- Testimone `__CPM_FILA1130` (solo `_CPM_TEST`).

## Guardiano (agent-lifecycle-test.mjs)
- La sonda risponde anche alle decisioni della Home «Da decidere» che stanno nella fila (storia, sponsor, offerta).
- Nuovo braccio «cerchio provocato»: confronto dovuto + verifica + intervista + offerta dagli strumenti. Verde: una finestra a schermo
  e, rispondendo, la domanda del procuratore arriva. Rosso `CPM_ROSSO1130=1`: nessuna finestra a schermo.
- Verde: cerchio {aSchermo 1, domanda vera}, CICLO OK; 4 copie in parallelo 4/4 verdi. Rosso: {aSchermo 0, domanda falsa}.
- test:logic 51/51.
