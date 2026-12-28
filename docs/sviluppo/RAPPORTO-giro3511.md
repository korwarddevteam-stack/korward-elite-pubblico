# Giro 3511 / PO-3738: calciato il pallone, il tempo torna vero

**Richiesta (Antonio, 25/12):** «le conclusioni sono veramente poco naturali … rendere più naturali le conclusioni».

**Causa misurata.** Dopo la costruzione dell'azione il rallentatore riparte da 0,28 e impiega 1,6 s a tornare a tempo vero. Il tiro partiva dentro quella rampa: da vicino il volo finiva prima, e il pallone si vedeva a circa metà della velocità giusta. Su 28 tiri del catalogo la velocità nella scena era corretta (24-32 u/s); sullo schermo, dopo una costruzione, 5-13 u/s.

**Correzione (src/12).** La preparazione resta rallentata. Dal contatto il tempo torna vero in 0,15 s, solo sul tiro di piede dell'eroe con costruzione. A tempo vero alcuni tiri di prima volavano a 38-44 u/s: tetto a 32, lo stesso dei tiri fuori. Esiti e probabilità non cambiano. Rosso `__CPM_NO_G3511`.

**Guardiano `tiro-vivo-3511`** (sette scene forzate): velocità sullo schermo divisa per velocità nella scena, mediana.

| | mediana | intervallo |
|---|---|---|
| verde | 0,94 | 0,87-1,04 |
| rosso | 0,63 | 0,44-0,69 |

**Prova riparata.** `distanza-tiro-2762`, parte «scambio e tiro»: sul runner restavano due coppie su tre richieste. Le scene mancanti si rigiocano da sole, una pagina per scena. Soglie invariate.
