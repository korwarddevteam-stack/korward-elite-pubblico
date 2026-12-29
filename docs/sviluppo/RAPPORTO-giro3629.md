# Giro 3629 · PO-3856 — Le scene che capitano durante «Vai al prossimo momento» arrivano pronte

Antonio 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento… altrimenti i player si annoiano.»

**Partenza.** Il robot di un altro thread vedeva due attese (1,15 e 1,71 s) sulla presentazione al club nuovo. Era il banco: con `?cpmtest=1` firma e visite sono spente e l'arrivo si apre a freddo. Nel gioco vero (robot `censo-3559`, processore 4 volte più lento) l'arrivo è già pronto: 0,58 s. Lo stesso robot ha trovato però una scena a freddo da 3,6 s poco dopo, durante la corsa delle settimane.

**Causa.** Durante «Vai al prossimo momento» la scena di una scelta (staff, investimento, vita privata…) e quella di un impegno (scuola, ospedale, spot) si aprivano subito, ancora da montare, sotto il velo.

**Correzione** (src/18). Le settimane continuano a scorrere, la scena si monta dietro e la corsa si ferma quando è pronta. La copia usa il giocatore com'era alla scelta (`foto3629`): le settimane che passano gli cambiano i valori e l'avrebbero fatta rimontare ogni volta. L'infermeria resta com'era: nel frattempo si guarirebbe. Sotto 4 GB resta tutto com'era.

| CPU ×2, scheda grafica simulata | prima | dopo |
|---|---|---|
| scena di una scelta, schermo coperto dal caricamento | 7,30 s | 0,22 s |
| impegno (scuola) | 5,47 s | 0,31 s |

La scena arriva 7-9 s dopo la scelta sul banco: se la corsa si ferma prima (infortunio, partita chiave), si apre nella Home appena pronta.

**Controllo:** `pronta-3629` (verde e rosso `__CPM_NO_G3629`), nella riga di src/18 della mappa.

**Rifatti e verdi:** pausa-1242, pausa-1944, una-alla-volta-3598, pronta-3597, pronta-3563, pronta-3437 (verde), mercato-2120, salto-1013, mappa-unica. Non girati: gate completo, partita-vera, mappa intera. Telefono vero non provato.
