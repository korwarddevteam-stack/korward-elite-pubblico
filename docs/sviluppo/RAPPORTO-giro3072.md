# Giro 3072 · PO-3299 — ricci neri dopo la perdita della memoria grafica

**Sintomo.** Se il telefono perde le trame tenute dalla scheda grafica, le teste tornavano a posto da sole ma i ricci restavano neri.

**Causa.** Dal giro 2090 l'atlante dei ricci è una DataTexture (punti pronti) e non una tela. Il controllo del giro 590 (`gpu590`, `chiedi1035`, `raccogli1035`) voleva una tela e non lo giudicava mai: niente ricarica.

**Correzione.** src/16: la riga letta dalla scheda si confronta coi punti dell'atlante (`_punti3072`, `_riga3072`). Nessun disegno, programma o lettura per fotogramma in più: è la stessa lettura asincrona già prevista. Rosso `__CPM_NO_G3072`.

**Misura** (`npm run volti-gpu-590`, tre bracci, trame azzerate sulla scheda nella partita vera):
- verde: 0 teste nere su 11, atlante sano, una ricarica dell'atlante; nessuna ricarica a vuoto prima della perdita;
- rosso 590: 10 su 11 nere, atlante perso;
- rosso 3072: 0 teste nere su 12, atlante NERO.

Il guardiano legge l'atlante anche da sé: prima «non letto» passava per sano.

**Altri controlli:** check-src IDENTICO, mappa-unica, riccioli-1841, crespi-2935, gola-3070 verdi. Non girati: gate, partita-vera, sentinelle, memoria.

Foto: `giro3072-ricci.jpg` (prima e dopo).
