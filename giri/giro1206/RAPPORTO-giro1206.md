# Giro 1206 (numero provvisorio) — pulsanti-263: un controllo rimasto indietro rispetto a una decisione del PO

## Rimisura sulla 7.999.528
Il braccio verde dà 4 rossi, tutti sul caso «nazionale» (360/375/412/1366): «Simula acceso (atteso spento); motivo del pulsante spento assente». Il braccio rosso cade come deve.

## Causa: è il controllo, non il gioco
- Il caso «nazionale» del giro 263 si aspettava il Simula spento.
- Antonio ha deciso il 10/12 che le partite della Nazionale si simulano come quelle del club («deve essere uguale al club»), in vigore dalla 7.999.289.
- In più, dal giro 723 i tornei della Nazionale si giocano d'estate. Nella settimana del salvataggio di prova la Home mostra quindi la gara del club anche col Mondiale attivo. La foto `dopo-nazionale-360` è identica a `dopo-club-360`: «Gioca vs FC Lariano» con «Simula» acceso.
- Il rapporto del giro 1133 (sezione C) lo aveva già segnalato.

## Correzione (solo controllo)
- Caso «nazionale»: `spento:false`.
- Il rosso (`__CPM_NO_G263`) si giudica sui casi club e nazionale al telefono, perché il solo caso nazionale non è più un caso a sé.

## Misura
- Braccio verde: 20/20 controlli, 0 rossi.
- Braccio rosso: club e nazionale al telefono caduti 6/6, rossi totali 20/20.

## Limite dichiarato
Il caso «nazionale» oggi non mostra una partita della Nazionale. Per vederne una servirebbe una settimana d'estate nel salvataggio di prova. Non l'ho fatto: per il pulsante il comportamento ora è lo stesso del club.
