# Giri 2660-2662 (PO-2887, PO-2888, PO-2889): dopo la respinta il portiere non sta a guardare

Antonio, 23/12: «le parate dei portieri» irreali; 25/12: «ora concentriamoci sul realismo, la fluidità dei movimenti». Difetti visti nella
revisione della 7.999.714 (volée gi88, rigore gi58) e ritrovati al banco. Solo aspetto: esiti, probabilità e salvataggi invariati.

- **2660, respinta col corpo.** Il pallone restava libero a 3-5 u e il portiere stava fermo in piedi 1,6 s, finché un compagno lo portava via. Ora,
  se nessun attaccante è chiaramente più vicino e il pallone è entro 6 u, scatta, lo raccoglie a terra e se lo porta al petto; il difensore glielo
  lascia. Raccolto dopo 1,0-1,4 s; col rosso `__CPM_NO_G2660` mai.
- **2661, respinta in tuffo.** Toccata terra, si rialza a 1,6 volte la velocità di prima: in piedi 93-95 fotogrammi dopo il contatto invece di 120-122.
  Poi vale la regola del 2660. Rosso `__CPM_NO_G2661`.
- **2662, il difensore non attraversa il portiere.** Chi va sul pallone è fuori dalla regola che separa i corpi: col portiere sulla retta gli
  passava dentro (0,09 u). Ora gli gira intorno (1,0-1,1 u). Rosso `__CPM_NO_G2662`.

Guardiano unico `npm run pallone-libero-2660` (~2 min e mezzo). La scena C mette il difensore dietro al portiere col gancio `__CPM_K62` (solo cpmtest).

Non provato sul telefono. Sul rigore parato in tuffo la regola è la stessa ma non è stata filmata: al banco gi58 dà respinta col corpo o presa.
