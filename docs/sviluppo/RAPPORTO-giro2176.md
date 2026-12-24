# Giro 2176 · PO-2403 — L'ombra della tribuna sta ferma sul campo

**Difetto trovato (mio, dal giro 1676):** three r128 non passa `cameraPosition` ai materiali Lambert, quindi valeva zero. L'ombra della
tribuna si spostava sul campo insieme alla telecamera; per lo stesso motivo grana e taglio dell'erba (1671) e i dettagli delle tribune
(1672) misuravano la distanza dal centro del campo invece che da chi guarda. Il 1671 e il 1672 sono già online, il 1676 no.

**Correzione:** `_cam2176()` (src/11) ricava la posizione da `viewMatrix`. Un materiale Lambert usa sempre quella. Il sole di giorno è più
basso: con l'ombra al posto giusto, a 45 gradi la tribuna media non arrivava al campo.

**Alleggerimento:** la luce del prato si cuoce una volta dall'alto (896x640) e il prato la legge con una lettura invece di due o tre per
punto. Il bordo dell'ombra diventa morbido e senza grana.

**Misura** (stessa scena ferma, prato cotto contro calcolo pieno, due versi del campo): 99,96-100% dei punti uguali. Col difetto: 65-68% di
giorno e al tramonto, 95,6% di notte. Ombra sul campo di giorno 35% nello stadio di prova.

**Interruttori:** `__CPM_NO_G2176` (luce cotta), `__CPM_NO_G2176C` (posizione della telecamera e sole di prima).
**Guardiano:** `npm run prato-2176`, rossi `CPM_ROSSO=1` e `CPM_ROSSO=C`, entrambi rossi come devono.
**Verdi:** prato-2176, luce-1676, prato-1671, tribune-1672, lieve-1675, mappa-unica, test:logic. pelle-240 (di notte, braccio verde, a pezzi):
parata, serata e partita verdi; il braccio rosso e il controllo 606 non girati.
**Non girati:** budget-1631 su questo commit, gate completo, sentinelle, telefono vero.
Foto: `foto-giro2176/prima-dopo.jpg` (sinistra prima, destra dopo; giorno e tramonto).
