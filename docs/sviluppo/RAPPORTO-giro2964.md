# Giro 2964 · PO-3191 · I capelli scuri degli stempiati restano scuri

**Cosa si vedeva.** I giocatori stempiati con i capelli neri o castani scuri (111 figurine con taglio stempiato corto, escluse bionde, rosse e grigie) nelle scene 3D avevano i capelli castano-rossi o grigi.

**Causa misurata.** Il colore dei capelli era la media dentro la chioma della figurina. Nel taglio corto degli stempiati fra i capelli si vede la cute: la media era un misto (luce mediana 72-95 contro 30-50 degli altri tagli).

**Correzione** (`src/16`, `_pieni2964`): si prende la parte scura della chioma (dal 5 al 28 % dei punti piu' scuri), cioe' i capelli. Biondi, rossi e grigi restano uguali punto per punto.
L'attaccatura si continua a leggere col colore di prima (`_tempia2158`, `_k502`): la sua forma non cambia. I riflessi della figurina dentro la chioma piena si stringono attorno al nuovo colore (passata del giro 2936).

**Misura** (guardiano `capelli-stempiati-2964`, colore letto a parte dal file della figurina): distanza di luce fra chioma 3D e figurina da 16-39 punti a meno di 6 su 8 teste; copertura dei capelli identica; 5 teste di controllo identiche. Tempo di cottura per testa invariato nel rumore (bracci misurati insieme).
Rosso: `__CPM_NO_G2964`.

**Controlli esistenti cambiati, e perche'**
- `teste-470`, chiazze nella chioma: contava anche il contorno della testa, dove il bordo sfumato mescola capelli e sfondo (figurina 29: 287 punti su 288). Ora conta solo l'interno e la soglia scende da 1,9 a 0,5 (verde fino a 0,02, rosso 474 fino a 1,6).
- `capelli-luce-2929`: Luca Marin stava fra le teste chiare solo per questo difetto; ora e' fra le scure e fra le chiare entra Tom Walker.

**Resta.** La figurina 812 e' molto migliorata ma ancora un po' grigia: 62 contro 57.

**Non girati qui** (al treno): gate, partita-vera, sentinelle, pelle-240, memoria.

Foto: `giro2964-prima-dopo.jpg`.
