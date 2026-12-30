# Giro 3920 · PO-4147 · Il monitor del battito manda solo la striscia che cambia

**Richiesta (Antonio, 29/12):** «ora spingi sul gioco!» (velocità delle scene).

**Causa misurata.** Nella sala del preparatore (club medio e grande) il monitor alla parete rimandava alla scheda grafica l'intero quadro
(768x492 o 896x556 punti) ogni due fotogrammi. Cambiano solo il tracciato del cuore e i battiti: un terzo del quadro.

**Correzione** (`src/16`, `pannello`): tracciato e battiti si disegnano su una tela alta quella fascia, copiata al suo posto con
`copyTextureToTexture`. Rosso `__CPM_NO_G3920` (si rimanda tutto).

**Misura** (dist-web, sala media, braccia alternate, due aperture per parte, processore non rallentato): mediana di un invio 5,2 e 5,4 ms
prima, 1,2 e 1,1 ms dopo, con lo stesso numero di invii (26-27 in 9 s). La scheda grafica del banco è simulata: sul telefono non è misurato.

**Stessa immagine.** Il quadro riletto dalla scheda grafica: 0 punti diversi nella fascia, 0 punti cambiati fuori, in tutte e due le sale.

**Censimento degli invii a regime** (6 s a scena): oltre alle sale del preparatore (e all'invito «su», che usa la stessa stanza) nessuna scena fra
mentale, casa, casa al mare, ristorante, accademia, murale, nascita, matrimonio, contestazione, vacanza, preparazione e barca rimanda di continuo
una tela: solo le ossa dei corpi, che cambiano davvero.

**Guardiano** `npm run striscia-3920`: A quadro mai rimandato intero, B la striscia si muove, C immagine giusta, E errori. Rosso: 48 invii interi in 96 fotogrammi.
