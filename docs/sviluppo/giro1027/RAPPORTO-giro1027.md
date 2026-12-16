# Giro 1027 · PO-1216 — la pre-partita non si salta mai

**Richiesta (Antonio, 15/12):** «Non deve essere saltata questa schermata se decido di giocare! Bisogna dare la possibilità di scegliere».

**Causa (misurata giocando):** il modo ricordato del giro 903 (PO-454): dalla seconda partita «⚽ Gioca» applicava da solo l'ultima scelta (intera / salta / solo) e la pre-partita non compariva; l'unico modo per rivederla era tornare indietro dalle Formazioni. Nel gioco vero, 2ª partita dopo «intera»: fase `formations` subito, nessuna pre-partita.

**Correzione:** `src/18-career-app.jsx`, i due punti che calcolano `_mem903` ora richiedono `_g1027()`: il modo ricordato è spento di default. «⚽ Gioca» porta sempre alla pre-partita con «Gioca la partita», «Gioca solo i momenti salienti», «Salta formazioni e ingresso», «Analisi dell'avversario». La scelta si salva ancora nel salvataggio (nessun bump SAVE). La finestra «Cambia» del giro 1006 NON è rimessa. Percorsi controllati: Home, calendario, «Vai al prossimo momento» passano tutti da `startMatch` → stessa strada.

**Guardiano:** `npm run prepartita-1027` (gioca 3 partite al telefono 412×915): verde = pre-partita ferma con i 3 tasti + Analisi alla 2ª e 3ª partita, nessun modo applicato da solo, salvataggio coerente. Rosso `window.__CPM_NO_G1027=true`: la 2ª partita salta la pre-partita (fase `formations`) → bocciata come atteso. `modo-903` ora prova il vecchio percorso accendendolo con `__CPM_NO_G1027=true` (verde + rosso invariati). Entrambi in MAPPA (riga src/17-18).

**Foto:** `1027-prima-dopo-412.jpg` (a sinistra col difetto: 2ª partita salta alle Formazioni; a destra la pre-partita).

**Non girati:** gate completo, partita-vera, catena grafica (cambio solo di flusso, nessun 3D).

## Aggiunta 16/12 — playing-mdref rosso su main
Due cause, una nella sonda e una nel gioco. (1) Sonda: dopo il giro 1006 «⚽ Gioca» porta dritto alla pre-partita; la sonda premeva ancora «Gioca la partita» (→ Formazioni, dove «← Indietro» torna alla pre-partita e non esce) e trovava «Gioca vs» anche nel sottotitolo di «Vai al prossimo momento» (giro 1013): ora apre con «Gioca» ancorato, aspetta la pre-partita e esce con «Torna alla home». (2) **Bug vero del gioco** (giro 1006): dopo «Torna alla home» il secondo «⚽ Gioca» non faceva nulla: la gara è lo stesso oggetto del calendario, l'effetto di `fatto1006Ref` la credeva già fatta e restava una finestra invisibile che bloccava Gioca e Avanza. Ora il «fatto» si dimentica quando il prompt si chiude. Rosso `__CPM_NO_G1027B` (braccio ROSSO 3 di playing-mdref). playing-mdref verde, prepartita-1027 verde+rosso.
