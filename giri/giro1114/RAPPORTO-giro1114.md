# Giro 1114 · PO-1345 (provvisorio) · ingresso-285 rosso (noto del runner)

## Causa misurata
- Riprodotto sul banco, non solo sul runner: verde «scena di 8,95 s fuori banda [14,18]», verde503 8,98 s.
- Il gioco dichiara `scenaDich` 9 s: dal giro 206 (PO-412) la scena dell'ingresso dipende dal tipo di partita (`INGRESSO206`, src/08:
  normale 9 · big/europea 16 · derby/Nazionale 19 · finale 23) e la partita del salvataggio di prova oggi è «normale». La banda fissa
  14-18 del guardiano è quella della scena unica di ~16 s del giro 80. Il gioco fa quello che è stato deciso; il guardiano era rimasto indietro.

## Correzione (solo guardiano)
- `ingresso-285.mjs`: senza `CPM_DMIN/CPM_DMAX` la banda è la scena DICHIARATA dal gioco ± 2 s (la stessa ampiezza di 14-18 attorno a 16),
  presa dal braccio verde; la scena dichiarata deve essere uno dei tipi della tabella (9/16/19/23), altrimenti è rosso. Velocità, schieramento,
  stacchi e bracci 503 invariati. `CPM_NO_G1114=1` rimette la banda fissa (= la corsa di prima, rossa).

## Misure (`node ingresso-285.mjs`, quattro bracci)
- «banda della scena dal gioco: 9 s dichiarati → [7,11]» · «✅ ingresso-285 verde (scena 7-11 s con stacchi, passo ≤ 2,3 u/s in quadro,
  squadra schierata) e il rosso si vede».
- Prima della modifica (stessa base): verde 8,95 s e verde503 8,98 s fuori banda [14,18] → rosso.
