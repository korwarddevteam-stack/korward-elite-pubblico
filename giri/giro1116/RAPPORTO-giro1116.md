# Giro 1116 · PO-1347 (provvisorio) · portatore-293 rosso (noto del runner) — primo pezzo

## Causa 1 (strumento, corretta)
- Runner e banco: i 5 casi «foto» erano «non giudicati: il testimone del conflitto è a zero, la provocazione non ha preso».
- Sonda `_p293` su gi6: dal giro 424 la scena forzata ha un ricevente di ripiego (compagno vicino all'eroe, `S.g424`, i=9); il gancio di
  prova `__CPM_RIC293='batt'` (src/12) sostituiva il ricevente solo se `S.i<0`, quindi non faceva più nulla.
- Correzione (src/12, solo banco `?cpmtest`): il gancio sostituisce anche il ricevente di ripiego del 424, mai quello del cast del motore.
  Rosso `__CPM_NO_G1116`. Nessun effetto sul gioco vero (il gancio esiste solo sotto `_CPM_TEST/_SIT_TEST`).
- Dopo: testimone del conflitto 93-97 in tutti i casi «foto»; nel verde 0 inversioni, nel rosso `__CPM_NO_G293` gi6/gi76/gi77 a 8,6-8,8
  inversioni/s. test:logic 51/51.

## Resta rosso (NON corretto stanotte)
- Verde: 4 difetti su 14 scene, tutti DIFENSIVI: gi129 e gi44 (due corse ciascuna) «il pallone cambia padrone 1-2 volte» col portatore
  avversario MARCHETTI e il testimone «portatore lontano» a 145-154. Va capito se è un difetto del gioco (passaggi di padrone nella lettura
  difensiva) o una regola del guardiano superata da un giro successivo. Lavoro da Opus col flusso della scena difensiva.
- Rosso: i casi «foto» in fase `hl_move` (gi50, gi37) hanno il conflitto ma non oscillano (0 inversioni): 3 su 5 invece di almeno 4.
  Da capire se nella fase move un'altra regola tiene già fermo il battitore.
