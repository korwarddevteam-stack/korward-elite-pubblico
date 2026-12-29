# Giro 3294 · PO-3521 — Dopo un dribbling riuscito l'eroe se ne va col pallone

**Richiesta** (Antonio, 27/12): «gli highlights secondo me sono ancora migliorabili, i tiri, colpi di testa ecc possono diventare ancora più naturali».

**Difetto** (partita vera, seme 452, quinta azione «Finta e cambio di passo», riuscita con occasione): il blocco che fa ripartire chi ha il pallone eleggeva il giocatore più vicino al pallone. Con un compagno a un passo il pallone se lo portava via lui; l'eroe lo superava, tornava indietro e restava fermo, girato verso la propria porta, mentre la scritta diceva «Bruciato in velocità, ora la porta ti guarda!».

**Correzione** (`src/12-three-match-view.jsx`, blocco `_ric92`): se l'azione è un dribbling chi riparte è sempre l'eroe; parte dalla velocità che ha già (scende a 5 u/s, non riparte da zero), corre fino a 18 u invece di 10 e il pallone lo portano i tocchi in corsa del giro 3200. Le altre azioni (dai e vai, terzo uomo) non cambiano. Durata della scena, esiti e probabilità non cambiano.

**Misura** (fra 1,0 e 3,3 s dell'esito): pallone al massimo a 1,0 u dall'eroe (prima 4,0); strada 11,9 u (prima 2,9); passo indietro 0 (prima 0,6).

**Guardiano**: `npm run dribbling-suo-3294` (verde + rosso `__CPM_NO_G3294`), circa 1,5 minuti.

**Verdi**: dribbling-suo-3294, balzo-2533, frena-2336, tocchi-corsa-3200, saltato-fuga-2640, occasione-dietro-2820, dribbling-perso-3251, contrasto-1978 (rosso su gi155 insieme a un altro controllo, verde da solo), mappa-unica.

**Rosso non di questo giro**: daievai-92 (stesso rosso col giro spento).

**Non girati**: gate completo, partita-vera, mappa intera.
