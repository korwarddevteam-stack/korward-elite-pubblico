# Giro 2856 (PO-3083): trattini scuri lungo le cuciture degli abiti

**Difetto.** Da vicino, giubbotto e altri abiti dei ruoli (giornalisti, tifosi, staff) avevano una fila di trattini scuri lungo la spalla, accanto al collo e sui fianchi.

**Causa (misurata sulla trama).** Gli abiti si disegnano a strati (`strati1902`, src/12). Dove uno strato non si disegna (il davanti per lo strato di dietro, oltre un certo angolo) la distanza vale 1 fissa. `cop1106` ricava la larghezza dello sfumato dalla pendenza coi vicini: quel salto entrava nella pendenza e, lungo il confine, dava una copertura parziale a punti che non dovevano averne.

**Correzione.** Negli abiti a strati un vicino che salta di 0,2 o piu' non conta nella pendenza. Rosso `__CPM_NO_G2856`. Nessun costo in partita: la trama si disegna una volta sola.

**Misura** (punti sottili sulla trama, dopo contro prima): giubbotto 1190 / 1548, giacca 1460 / 1627, maglione 215 / 308; camice, polo e felpa calano poco. I punti colorati del disegno restano (scarto massimo 1,2 %).

**Guardiano** `npm run cuciture-abiti-2856` (sei abiti, due bracci).

**Provati e verdi:** giubbotto-cucitura-2854, zona-mista-2048, viso-zona-2665, abito-573, abito-581, mister-tuta, tuta-1106, maniche-2014, camice-2717, autografi-gemelli-2621, mappa-unica.
**Non girati:** gate, partita-vera, sentinelle.

**Resta:** la cucitura davanti finisce a puntini verso l'ascella; il bordo tra cravatta/camicia e giacca e' spezzettato in basso.
