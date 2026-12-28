# Giro 3379 (PO-3606): il compagno accompagna di lato, non dentro l'eroe

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili» e «Spingi di più […] cura le scene 3d» (26/12).

**Difetto misurato** (partita vera, seme 484 hl 2, «Finta e cambio di passo» riuscita). Mentre l'eroe portava palla verso la porta, un compagno gli correva dentro il corpo (0,05-1,2 u) da 1,1 a 2,7 s.

**Causa.** La regola che tiene gli altri al largo dell'eroe (giro 3255) parte solo a pallone calciato: nella corsa dopo il dribbling era spenta.

**Correzione** (src/12). Durante quella corsa la regola è accesa. Il compagno affiancato resta sul suo lato, a 2,4 u, e non taglia la strada. Rosso `__CPM_NO_G3379`. Pallone, eroe, esiti e durate invariati.

**Misura dopo.** Distanza minima 2,1 u (rosso 0,62 nella stessa prova).

**Guardiano** `npm run compagno-largo-3379` (verde e rosso, circa 45 s).

**Verdi:** compagno-largo-3379, dribbling-suo-3294, tocchi-corsa-3200, finta-resta-3298, occasione-dietro-2820, lancio-riparte-3378, largo-eroe-3255, test:logic, mappa-unica.

**Non girati:** gate completo, partita-vera.
