# Giro 1623 · PO-1850 — il portiere si tuffa anche se il tiro parte mentre sta tornando al suo posto

**Cosa vede il giocatore.** Su un tiro sul palo che gli passa vicino il portiere ci prova. Prima, se il tiro partiva mentre correva al suo
punto, a volte restava in piedi a guardare un pallone raggiungibile.

**Misura** (`portiere-223`, gi1 rovesciata sul palo). All'armo dell'arco il pallone gli passava a 5,2-5,4 u, al calcio (0,24 s dopo) a 4,3-4,5 u;
la portata è 4,5 u.
**Causa.** Il verdetto «a portata» usava la posizione del portiere all'armo, non quella al calcio.
**Correzione.** `src/12`, `_corsaPortiere1623`: si rifà la sua corsa per la durata del caricamento con le regole di `animOne`; il pallone è a portata
se lo è da uno dei due punti. Sul palo sempre, sul fuori solo se esce entro 2 m. Previsto -0,7, misurato -0,59.
**Guardiano.** `npm run portiere-calcio-1623` (~2 min): verde 4 tuffi su 4, rosso `__CPM_NO_G1623` fermo 4 volte su 4 a 4,1-4,4 u.
**Controlli corretti.** `portiere-223` e `gk-miss-229`: l'interpolazione seguiva il pallone oltre la soglia di linea che il controllo stesso
dichiara, e su un tiro obliquo lo contava fino a 0,7 u più vicino (gi62). Ora si ferma alla soglia; soglie invariate.
