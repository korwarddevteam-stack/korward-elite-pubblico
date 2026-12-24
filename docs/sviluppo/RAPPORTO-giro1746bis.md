# Giro 1746-bis: volti a mosaico fuori partita

**Difetto (online con la 7.999.674):** in spogliatoio, autografi, ufficio e nelle altre scene fuori partita i volti uscivano a mosaico e senza capelli.

**Causa misurata:** `TESTE470.LOD` riconosceva la testa dal suo numero di vertici (4866, 1825, 680). Le saldature dei giri 1745-1746 lo cambiano: la testa non era piu' riconosciuta, la geometria del ritratto non arrivava e la sua trama finiva sulla testa del corpo. In partita non si vedeva.

**Correzione:** al caricamento la testa prende il nome del suo corpo (`_segna470`, src/11), prima di ogni saldatura; `_lod470` (src/16) legge quello. Il numero dei vertici resta solo per i corpi non passati di li'. Le saldature del 1746 e le mani del 1747 restano accese.

**Guardiano** `npm run lod-testa-1749` (rosso `__CPM_NO_LOD1749`): spogliatoio 0 volti sbagliati su 2 (rosso 2 su 2), autografi 0 su 9 (rosso 9 su 9).

**teste-470:** era rosso (144 prove) dal giro 1740, non da prima come avevo scritto. Il suo banco carica solo il blocco TESTE470 di src/16 e li' `_collo1740` (src/11) non esiste: la testa non veniva montata. Difetto del banco, non del gioco; la chiamata ora controlla che la funzione ci sia. Verde 0 su tutte le figurine, bracci CPM_ROSSO e CPM_NO478 rossi come atteso.

**Non girati:** gate, partita-vera, sentinelle.
