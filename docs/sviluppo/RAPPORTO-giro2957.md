# Giro 2957 · PO-3184 · Il gol del compagno entra in rete veloce

**Nota di versione:** il tiro del compagno che segna entra in rete con tutta la sua velocità: prima il pallone rallentava a un metro dalla porta.

**Richiesta (Antonio, 25/12):** «rendere più naturali le conclusioni.»

**Difetto misurato (partite vere, semi 887, 893, 897).** Il tiro viaggia a 22 u/s, a un metro dalla linea scende a 6-12 e poi entra a 15.

**Causa (src/12).** Il volo finiva un metro prima della linea a metà di un fotogramma; la rete (giro 1701) prendeva come velocità del tiro quel passo tronco.

**Correzione.** La rete riceve la velocità vera del volo e il pallone completa il passo di quel fotogramma. Esito, punto della porta e probabilità non cambiano. Rosso `__CPM_NO_G2957`.

**Dopo:** 22-23 u/s fino alla rete.

**Guardiano** `npm run gol-compagno-veloce-2957` (seme 887 azione 3, seme 893 azione 6; verde e rosso insieme, circa 3 minuti).

**Fuori ambito:** colpo di testa dell'eroe che rallenta da 13 a 10 u/s verso la porta (altro volo).

**Video:** `giri/giro2956/prima-dopo.mp4`, seconda parte.
