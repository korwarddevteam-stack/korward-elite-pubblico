# Giro 2717 · PO-2944 — Il camice del medico è un capo solo

**Cosa si vedeva.** In infermeria il medico è di spalle o di lato, vicino alla camera. In vita il camice faceva uno scalino: la parte bassa sembrava un tubo infilato sul busto. Sul davanti i pantaloni blu bucavano la stoffa.

**Causa misurata.** `_falda2053` (src/16) prendeva un raggio unico per direzione, il massimo su 7 cm di maglia (maniche comprese), più 7 mm: salto di 1,6 cm (mediana) e 2,1 cm (nove direzioni su dieci) in 5 mm di altezza. La lisciatura abbassava poi le punte delle gambe sotto la stoffa vera.

**Correzione.** `_taglio2717` taglia i triangoli veri (maglia senza maniche, calzoncini, gambe) a ogni altezza della falda. La falda nasce 3 mm dentro il busto, ne esce nel primo centimetro e cade allargandosi, mai più stretta di sopra e mai sotto la gamba. Tinta portata al tono del busto. Si calcola una volta, quando il medico si veste; nessun disegno in più. Rosso `__CPM_NO_G2717`.

**Controllo.** `npm run camice-2717` (~15 s): raggi in 36 direzioni ogni 5 mm.

| | prima (rosso) | dopo |
|---|---|---|
| salto in vita, mediana | 1,61 cm | 0,34 cm |
| salto, nove direzioni su dieci | 2,13 cm | 0,71 cm |
| punti dei pantaloni fuori dal camice | 7 | 0 |

**Girati e verdi:** camice-2717, mappa-unica, infermeria-pelle-2506, mani-pulite-2666, infermeria-1018, infermeria-1029, infermeria-1183, infermeria-1753, maniche-2014, maglia-scene-2451, pannelli-1578, dettagli-2053 (sola infermeria). persone-1902: infermeria, fisio, firma, autografi e parata ok, le altre scene non finite nel tempo (il camice c'è solo in infermeria).
**Non girati:** gate, partita-vera, sentinelle.
**Resta:** qualche puntino scuro isolato (1-2 pixel) su stoffe bianche; non dipende da ombre né da rilievi della stoffa.
