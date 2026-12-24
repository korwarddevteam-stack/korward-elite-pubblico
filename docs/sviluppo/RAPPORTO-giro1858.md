# Giro 1858 / PO-2085: la rovesciata si chiude a terra

**Nota di versione:** dopo la rovesciata il giocatore ricade sulla schiena e si rialza; se ha segnato, esulta solo quando è in piedi.

- **Richiesta** (Antonio, 23/12): «i tiri sbagliati li vede sempre un pò irreali e sbilenchi».
- **Misura** (gi1, gi55, gi68, ossa del corpo disegnato, passo di 33 ms): 0,25 s dopo il calcio il gesto moriva e in 0,3 s il corpo passava da sdraiato in aria a dritto in piedi. Bacino mai sotto 0,73 u.
- **Causa:** la clip contiene già la ricaduta (1,2-1,9 s) e la rialzata (fino a 2,8 s), ma la finestra dell'azione la tagliava.
- **Correzione** (`src/12`, scelta del gesto dell'eroe): la clip resta fino in fondo e il gesto di delusione non la interrompe. Sul gol la rialzata va a 1,6 volte e l'esultanza aspetta che sia in piedi (circa 0,5 s); `src/15` allunga la chiusura della scena dello stesso tempo. Rosso `__CPM_NO_G1858`. Esito e probabilità non cambiano.
- **Guardiano:** `npm run ricaduta-1858` (bacino minimo 0,09-0,13 u col verde, 0,73-0,74 col rosso).
- **Video:** `/mnt/project-files/giri/giro1858/prima-dopo.mp4` (rallentato, vale anche per il 1859).
