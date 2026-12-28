# Giro 3484 · PO-3711 — il compagno che segna di testa ha la molla

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «i tiri, colpi di testa ecc possono diventare ancora più naturali».

**Difetto** (partite vere, semi 494 momento 7, 495 momento 6, 503 momento 6): il compagno che segna di testa sul cross passava da terra a mezzo metro in un decimo di secondo senza piegarsi, e toccava terra con le gambe dritte. La molla del giro 3346 era solo dell'eroe.

**Correzione** (src/12): `_molla3484` e `_salto3484` piegano le gambe sopra la clip negli ultimi 0,4 s del cross e dopo l'atterraggio. L'ammortizzo vale per chiunque suoni la clip di testa, portieri esclusi. In `_gambe3345` il corpo ora scende di quanto salgono davvero i piedi: con le ginocchia già piegate dalla clip restavano 13 cm sopra il prato (vale anche per l'eroe). Salto, istante del colpo, corsa ed esito non cambiano.

**Limite**: il carico prima dello stacco c'è quando il cross arriva direttamente sul compagno; nella consegna in due tempi c'è solo l'ammortizzo.

**Misura dopo** (prima → dopo): la testa scende prima dello stacco 0 → 0,18-0,20 u, dopo l'atterraggio 0,02-0,03 → 0,26-0,27 u; quota massima della testa invariata (1,915 e 1,994 u). Rivisto con la camera vera.

**Guardiano**: `npm run molla-compagno-3484`, rosso `__CPM_NO_G3484`.

**Verdi**: molla-compagno-3484, molla-testa-3346, salto-gol-3345, marcatore-esulta-3423, marcatore-rete-3155, incornata-al-volo-2969, pallone-testa-3292, test:logic, mappa-unica.

**Rosso non di questo giro**: testa-fronte-1890, braccio verde a posto (0,17-0,19 u); il braccio rosso misura 0,59-0,73 contro la soglia 0,6 e fallisce uguale col 3484 spento.

**Non girati**: gate completo, partita-vera.
