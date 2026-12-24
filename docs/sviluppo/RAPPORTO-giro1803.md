# Giro 1803 · PO-2030 · Anche l'azione sbagliata si chiude sull'eroe

Voce nuova: Antonio 23/12 23:33 «la grafica degli highlights eroe deve essere bella spinta, devono dire WOW».

**Prima** (16 giocate d'attacco fallite forzate, passo fisso, corpi accesi, 412 px, 8 s di esito): eroe di spalle, alto 0,11-0,18 dell'immagine (mediana per scena, 0,13 nella maggior parte),
camera a 3-6,5 u d'altezza e sotto solo prato.

**Dopo** (rosso `__CPM_NO_G1803`, src/12, blocco `_o1800`, caso 4): 0,6 s dopo l'esito dichiarato e a pallone senza volo (e senza primo piano sul portiere) la camera scende e gira davanti all'eroe,
come nelle giocate riuscite: eroe alto 0,258, camera a 1,9 u, spalti dietro. Nessuno stacco, nessuna attesa aggiunta.

**Limiti**: chi va a prendere il pallone puo' passare vicino alla camera per qualche fotogramma (visto in gi1, gi3, gi105). Quando la camera gira davanti all'eroe il pallone perso
esce dal quadro. In gi16 (presa alta del portiere) il finale parte tardi, solo a volo concluso.

**Controlli**: `fallita-1803` (verde + rosso, circa 50 secondi). `camera-241`, solo braccio verde: 21 azioni su 22 e gi55 3 su 3; rossa gi77 «Deviazione rasoterra» finita sul palo,
eroe intero nel 71-75% dei fotogrammi. Rifatta con il giro spento: rossa uguale (72-74%), quindi non nasce qui. Fluidita' su scheda grafica vera non misurabile qui.
