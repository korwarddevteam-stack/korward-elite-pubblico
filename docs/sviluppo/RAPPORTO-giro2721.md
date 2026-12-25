# Giro 2721: sul tiro del compagno parato restano insieme chi tira, il portiere e il pallone

Voce nuova (PO-2948): dopo il cross dell'eroe, quando il portiere para il tiro del compagno, la camera non insegue piu' il pallone per poi tornare indietro.

- **Sintomo** (partita vera, seme 198, quarto saliente, Difensore, «Cross sul secondo palo»): dal tiro in poi lo sguardo correva col pallone, perdeva sia il compagno sia il pallone respinto e per circa 0,7 s c'era solo il prato. Della parata si vedeva mezzo portiere sul bordo.
- **Causa**: sul telefono in verticale il quadro e' largo 26 gradi; fra compagno e pallone ce n'erano 35. Il giro 2275 interveniva solo dopo la parata, quando lo sguardo era gia' andato via.
- **Correzione**: src/12, blocco 1281: dal tiro alla fine della respinta l'ottica si apre quanto basta per tenere insieme compagno e pallone (al massimo 70 gradi in verticale) e la camera arretra di 2,5 u. Se il pallone va ancora piu' lontano vale il giro 2275. Nessuno stacco, durata invariata.
- **Misura**: compagno intero e pallone insieme nel quadro: 13-14% -> 100% dei 71 fotogrammi.
- **Guardiano**: `npm run tiro-compagno-2721`; rosso `__CPM_NO_G2721`.
- `respinta-lunga-2275`: il braccio rosso ora spegne anche il 2721, che copre gia' la stessa scena (soglie invariate).
- Rifatti e verdi: respinta-lunga-2275, cross-vicino-1808, testa-fuori-2274, esito-parata-2207, cross-area-1281, mappa-unica. Non girato: gate completo (lo fa il treno).
