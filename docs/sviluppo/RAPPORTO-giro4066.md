# Giro 4066 · PO-4293 · Esultanza: il trenino

**Cosa vede il giocatore.** L'eroe si mette carponi, tre compagni arrivano di corsa e si attaccano in fila con le mani sulle caviglie di chi sta davanti; il treno avanza e il primo tira la corda del fischio. Nessun nome di club nei testi.

**Come è fatto.** `src/12`: `TRENO4066`, `_treno4066`, spettacolo `treno` in `SPETT4063`. Il treno parte quando sono tutti a terra (attesa massima 3 s).

**Misura.** Guardiano `npm run esultanza-trenino-4066`: quattro attaccati per 4,1 s, ginocchia sul prato (scarto massimo 0,09), strada 2,2, braccia fuori dai limiti 0% su 2.346, mani sulle caviglie entro 0,3. Rosso `__CPM_NO_G4066`: 0 fotogrammi.

**Riparato lungo la strada:** `provini-577` (usato da `esultanze-577`) cadeva gia' su main: mancava la funzione `_sterzata570`, come negli altri provini.


Gesti resi piu' naturali su richiesta di Antonio (31/12 21:28): vedi RAPPORTO-giro4063.
