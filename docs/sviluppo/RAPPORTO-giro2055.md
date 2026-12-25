# Giro 2055 · PO-2282 — Le scene non si chiudono prima sui dispositivi lenti

**Sintomo.** `ritmo-2051` rosso anche sulla 7.999.698: infermeria aperta 5,9 s, attesi 6-7.

**Causa misurata.** Il tempo sotto il velo di caricamento non deve contare, ma il conto del velo partiva alla prima lettura (dopo 100 ms, o al primo fotogramma). Col dispositivo occupato quella lettura arriva tardi e il velo già passato veniva tolto alla scena. Coi modelli in ritardo e la pagina occupata per 1,2 s: 4.969 ms senza velo su 6.800.

**Correzione.** `_vl2055()` (src/16): il conto parte dal montaggio, in tutte le scene che usano il velo (11 punti: parata, spogliatoio, impegni, infermeria, firma, autografi). Stessa prova: 6.870 ms. Rosso `__CPM_NO_G2055`.

**Prove.** Guardiano `npm run attesa-2055` (verde e rosso, riga di `src/16`). `ritmo-2051` verde: dove la scena scrive i suoi tempi usa quelli, non il momento in cui la sonda la vede aperta; soglie uguali. Verdi: infermeria-1753, spot-1773, impegni-863 (da solo, 5 scene fra 7,1 e 7,3 s), mappa-unica.

GIÀ ROSSO sul commit di partenza (0091ea7c), stesso esito: autografi-883 (`G: coachTrust 70 → 69`), un effetto della carriera, non della scena. Non girata la catena completa.
