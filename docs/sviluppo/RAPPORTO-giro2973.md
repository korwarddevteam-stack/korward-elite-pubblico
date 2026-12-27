# Giro 2973 · PO-3200 — una visita sola della scena per tre elenchi

**Da dove viene.** Misura dell'esultanza a processore 4 volte più lento (banco gi50, gol, 14 s): il fotogramma mediano è come in un'azione fallita (100-150 ms), ma 3-4 s dopo il gol c'è uno scatto di 266-349 ms. Nessun programma grafico e nessuna trama nuova in quel momento: la ripresa si allarga e i corpi disegnati passano da 4 a 17.

**Pezzo toglibile.** Quando la scena cambia forma, controllo texture, ombre e maglie rifacevano ognuno il proprio elenco visitando 13.486 nodi. Ora il primo fa la visita e gli altri usano lo stesso elenco. L'elenco sta appeso alla scena, quindi non la tiene in memoria dopo la partita.

| 14 s di esultanza, CPU x4, bracci alternati | prima | dopo |
|---|---|---|
| visite dall'avvio | 24 / 24 | 9 / 9 |
| tempo nelle visite | 100 / 48 ms | 36 / 41 ms |
| scatto peggiore | 283 / 316 ms | 349 / 266 ms |

**Limite.** Lo scatto dopo il gol NON è risolto: la differenza nel fotogramma peggiore sta dentro la variazione fra prove.

**Prove.** `visita-2973` verde e rosso (`__CPM_NO_G2973`): 27 elenchi confrontati con una visita completa, 0 diversi. Verdi elenco-2195, ombre-2197, test:logic 81/0, mappa-unica. Non girati: gate completo, partita-vera, career-critical.
