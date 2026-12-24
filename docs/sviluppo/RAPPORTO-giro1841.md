# Giro 1841 · PO-2068 — Riccioli dello stesso colore dei capelli

**Difetto.** Nelle scene fuori partita (spogliatoio, ufficio, ritiro, presentazione, autografi e le altre) chi ha i capelli ricci castani aveva riccioli quasi neri, staccati dalla chioma.

**Causa (misurata).** Il colore dei riccioli è già nello spazio lineare; `sviluppoColore178` (src/11), che gira in tutte quelle scene, lo prendeva per sRGB e lo convertiva di nuovo: 0,109 diventava 0,012. In partita quella funzione non gira: lì i riccioli erano già giusti e non cambiano.

**Correzione.** `_lin1841` (src/16) segna come «già lineari» riccioli, nodo dei capelli raccolti e tenda dei capelli lunghi. Rosso `__CPM_NO_G1841`.

**Prove.** `riccioli-1841` (nuovo): luminanza riccioli / chioma 1,16 e 1,10; col rosso 0,20 e 0,17. `teste-496` e `capelli-1798` verdi. Nodo e tenda: stessa causa e stessa correzione, non misurati da soli. Non girati: gate, partita-vera, sentinelle, pelle-240.

Foto: `giro1841-prima-dopo.jpg` (a sinistra prima, a destra dopo).
