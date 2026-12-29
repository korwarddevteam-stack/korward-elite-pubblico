# Giro 3716 · PO-3943 · L'ingresso in campo aspetta meno

Antonio, 28/12: «Mi raccomando, all'ottimizzazione 3D, altrimenti i player si annoiano». 29/12: «ora spingi sul gioco!».

**Causa.** Chi tocca subito «Salta formazioni e ingresso» aspettava due metà una dopo l'altra: prima il montaggio di formazione e panchina (8-9 s, scheda grafica ferma), poi la prova dei materiali (8-10 s, processore fermo). Metà dei materiali era già disponibile all'inizio del montaggio.

**Correzione** (src/12, `_semina3716`). Fra un pezzo di corpi e il successivo si mandano alla scheda grafica fino a 8 combinazioni nuove, senza aspettarle: una barriera dice quando il gruppo è finito. La tela è nascosta sotto l'attesa finché la prova non è finita, altrimenti il browser la ricompone a ogni gruppo e ferma il filo. Prima del tocco non cambia nulla.

**Misura** (banco, scheda grafica simulata, CPU x2, save-1541, prima partita, bracci alternati): attesa 18,8 · 19,0 · 21,3 · 21,8 → 14,9 · 16,6 · 17,1 · 18,9 s. Media 20,2 → 16,9 s. Dentro: prova del disegno 8,5 → 4,0 s. Telefono vero non confermato.

**Scartati.** Provare i rappresentanti con un solo triangolo: nessun guadagno. Disegnare la semina fuori dallo schermo: attesa più corta, ma la prima azione 3D si ferma 2,7-3,4 s invece di 0,8-1,1, perché la scheda rifà il lavoro per il formato dello schermo. Con la versione scelta quel fermo resta com'era (0,8 s contro 0,8 nella stessa serie).

**Rosso** `__CPM_NO_G3716`. **Guardiano** `npm run semina-3716` (combinazioni rimaste alla prova finale: poche col verde, tutte col rosso; tela visibile dopo).
