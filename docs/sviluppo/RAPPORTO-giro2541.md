# Giro 2541 · PO-2768 · Il pallone recuperato da lontano non scatta

**Nota di versione:** dopo un contrasto o un intercetto riuscito, il pallone arriva all'eroe alla velocità di un passaggio e non più di scatto.

- **Segnalazione:** `fine-arco-711` rosso una corsa su due sul banco lento: gi31 «Intercetta!», 2,7 u in un fotogramma (54 u/s).
- **Causa:** il tetto di velocità del rinvio (giro 22, 26 u/s) veniva applicato prima del ripiego del giro 31 («il pallone resta all'eroe, un tocco avanti»), che rimetteva la durata a 0,4 s anche col pallone lontano.
- **Correzione** (`src/12`, rosso `__CPM_NO_G2541`): stesso tetto dopo il ripiego, sulla strada vera. Da vicino non cambia nulla. Gli esiti non cambiano.
- **Guardiano:** `npm run recupero-lontano-2541`, che mette il pallone a 15 u dall'eroe (`__CPM_LONT2541`, solo banco).
- **Riparato anche:** `scatto-1860`, il cui rosso ora spegne pure il giro 2370 (che toglie a monte uno dei salti).
- **Seconda parte:** il volo parte 0,35 s dopo l'armo e intanto il pallone si sposta (armato a 3 u, partito da 20): il tetto si rifà dal punto vero di partenza. Rosso provocato 55 u/s, verde 26.
