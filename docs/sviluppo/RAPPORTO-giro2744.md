# Giro 2744: cross dal fondo, si vede la porta quando il compagno tira

Voce nuova (PO-2971): sul cross dal fondo la camera mostra il compagno, la porta e il portiere.

- **Sintomo** (partita vera, seme 226, terzo highlight «Cross a rientrare»): la porta e il portiere restavano al bordo o fuori dal quadro mentre il compagno tirava.
- **Causa**: la camera guardava lungo il cross, quindi quasi parallela alla linea di fondo.
- **Correzione** (src/12, giro 1281): la direzione della camera punta sempre almeno a 45 gradi circa verso la porta.
- **Misura**: compagno e almeno un palo insieme nel quadro durante il tiro, 35% -> 100% dei fotogrammi.
- **Guardiano**: `npm run porta-cross-2744`; rosso `__CPM_NO_G2744`.
- Rifatti e verdi: cross-area-1281, cross-vicino-1808, tiro-compagno-2721, respinta-lunga-2275, scatto-cross-2133, mappa-unica. Non girato: gate completo.
